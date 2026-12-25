import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import '../src/core/modules';
import { App } from '../src/App';
import { runtime } from '../src/core/system';
import { wm } from '../src/core/windows';
import { startService, stopService } from '../src/core/services';
import { HOME } from '../src/core/path';

beforeAll(() => {
  // jsdom lacks these browser APIs.
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as unknown as typeof ResizeObserver;
  window.matchMedia ??= ((q: string) => ({ matches: false, media: q, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia;
});

afterEach(() => {
  cleanup();
  runtime.resetForTests();
});

async function bootToDesktop() {
  render(<App />);
  const enter = await screen.findByRole('button', { name: /enter desktop/i }, { timeout: 5000 });
  await act(async () => {
    fireEvent.click(enter);
  });
  await screen.findByRole('dialog', { name: 'System Center' });
  // First-run setup appears on a fresh profile; skip it like a returning user would.
  const skip = screen.queryByRole('button', { name: 'Skip' });
  if (skip) {
    await act(async () => {
      fireEvent.click(skip);
    });
  }
}

async function runInTerminal(input: HTMLElement, command: string) {
  await act(async () => {
    fireEvent.change(input, { target: { value: command } });
    fireEvent.keyDown(input, { key: 'Enter' });
  });
}

describe('desktop integration', () => {
  it('boots, signs in, and shows System Center with diagnostics', async () => {
    await bootToDesktop();
    const center = screen.getByRole('dialog', { name: 'System Center' });
    await waitFor(() => expect(within(center).getByText(/\d+ pass · \d+ warn/)).toBeTruthy());
    expect(screen.getByRole('navigation', { name: 'Dock' })).toBeTruthy();
  });

  it('runs terminal commands that change the shared filesystem', async () => {
    await bootToDesktop();
    await act(async () => {
      wm.open('terminal');
    });
    const input = await screen.findByLabelText('Terminal command input');
    await runInTerminal(input, 'mkdir projects-demo');
    await runInTerminal(input, 'echo "integration" > projects-demo/test.txt');
    await runInTerminal(input, 'cat projects-demo/test.txt');
    const log = screen.getByRole('log', { name: 'Terminal output' });
    await waitFor(() => expect(log.textContent).toContain('integration'));
    expect(runtime.fs.readFile(`${HOME}/projects-demo/test.txt`)).toBe('integration\n');

    await runInTerminal(input, 'clear');
    await waitFor(() => expect(log.textContent).not.toContain('integration'));

    // The file manager sees the terminal's changes without a reload.
    await act(async () => {
      wm.open('files', { path: `${HOME}/projects-demo` });
    });
    const files = await screen.findByRole('grid', { name: /projects-demo/ });
    expect(within(files).getByText('test.txt')).toBeTruthy();

    // ...and updates live when the terminal removes the file.
    await runInTerminal(input, 'rm projects-demo/test.txt');
    await waitFor(() => expect(within(files).queryByText('test.txt')).toBeNull());
  });

  it('opens files in the editor and saves edits back to the filesystem', async () => {
    await bootToDesktop();
    runtime.fs.writeFile(`${HOME}/Documents/edit-me.txt`, 'before');
    await act(async () => {
      wm.open('editor', { path: `${HOME}/Documents/edit-me.txt` });
    });
    const area = (await screen.findByLabelText('Editing edit-me.txt')) as HTMLTextAreaElement;
    expect(area.value).toBe('before');
    await act(async () => {
      fireEvent.change(area, { target: { value: 'after' } });
    });
    expect(screen.getByText('Unsaved changes')).toBeTruthy();
    await act(async () => {
      fireEvent.keyDown(area, { key: 's', ctrlKey: true });
    });
    expect(runtime.fs.readFile(`${HOME}/Documents/edit-me.txt`)).toBe('after');
    await waitFor(() => expect(screen.queryByText('Unsaved changes')).toBeNull());

    // External change from another app reloads a clean document.
    await act(async () => {
      runtime.fs.writeFile(`${HOME}/Documents/edit-me.txt`, 'changed elsewhere');
    });
    await waitFor(() => expect(area.value).toBe('changed elsewhere'));
  });

  it('launcher searches and opens applications', async () => {
    await bootToDesktop();
    await act(async () => {
      fireEvent.keyDown(window, { key: ' ', altKey: true });
    });
    const search = await screen.findByLabelText('Search applications');
    await act(async () => {
      fireEvent.change(search, { target: { value: 'monitor' } });
    });
    await act(async () => {
      fireEvent.keyDown(search, { key: 'Enter' });
    });
    expect(await screen.findByRole('dialog', { name: 'System Monitor' })).toBeTruthy();
    expect(screen.queryByLabelText('Search applications')).toBeNull();
  });

  it('command palette runs allowlisted actions and natural-language commands', async () => {
    await bootToDesktop();
    await act(async () => {
      fireEvent.keyDown(window, { key: 'k', ctrlKey: true });
    });
    const input = await screen.findByLabelText('Command, app, file or sentence');
    await act(async () => {
      fireEvent.change(input, { target: { value: 'open the process explorer' } });
    });
    expect(screen.getByText(/Understood as/)).toBeTruthy();
    await act(async () => {
      fireEvent.keyDown(input, { key: 'Enter' });
    });
    expect(await screen.findByRole('dialog', { name: 'Process Explorer' })).toBeTruthy();
    expect(screen.queryByRole('dialog', { name: 'Command palette' })).toBeNull();
  });

  it('switches workspaces and keeps windows on their own workspace', async () => {
    await bootToDesktop();
    const center = screen.getByRole('dialog', { name: 'System Center' });
    await act(async () => {
      fireEvent.keyDown(window, { key: '2', code: 'Digit2', altKey: true });
    });
    expect(wm.state.activeWorkspace).toBe(1);
    expect(center.getAttribute('aria-hidden')).toBe('true');
    await act(async () => {
      wm.open('terminal');
    });
    expect(wm.windows.find((w) => w.appId === 'terminal')!.workspace).toBe(1);
    await act(async () => {
      fireEvent.keyDown(window, { key: '1', code: 'Digit1', altKey: true });
    });
    expect(center.getAttribute('aria-hidden')).toBeNull();
    expect(wm.windows.find((w) => w.appId === 'system-center')!.workspace).toBe(0);
  });

  it('closes windows from the title bar', async () => {
    await bootToDesktop();
    const center = screen.getByRole('dialog', { name: 'System Center' });
    await act(async () => {
      fireEvent.click(within(center).getByRole('button', { name: 'Close' }));
    });
    expect(screen.queryByRole('dialog', { name: 'System Center' })).toBeNull();
    expect(wm.windows).toHaveLength(0);
  });
});

describe('Pyxis Browser controls', () => {
  it('asks for text instead of ignoring an empty search, and only offers reload on a page', async () => {
    await bootToDesktop();
    await act(async () => {
      wm.open('browser');
    });
    const win = await screen.findByRole('dialog', { name: /Pyxis Browser/ });
    const input = within(win).getByLabelText('Search the web');
    expect(input).toHaveProperty('required', true);
    expect(within(win).getByRole('button', { name: 'Reload' })).toHaveProperty('disabled', true);
  });
});

describe('Launching over another window', () => {
  it('keeps the new window in front of the one that had focus', async () => {
    await bootToDesktop();
    await act(async () => {
      wm.open('terminal');
    });
    await waitFor(() => expect(document.activeElement?.closest('[data-app="terminal"]')).toBeTruthy());
    await act(async () => {
      fireEvent.click(screen.getByRole('button', { name: /open launcher/ }));
    });
    const search = document.activeElement as HTMLInputElement;
    await act(async () => {
      fireEvent.change(search, { target: { value: 'System Doctor' } });
    });
    await act(async () => {
      fireEvent.keyDown(search, { key: 'Enter' });
    });
    await waitFor(() => expect(document.querySelector('.window.focused')?.getAttribute('data-app')).toBe('doctor'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 50));
    });
    expect(document.querySelector('.window.focused')?.getAttribute('data-app')).toBe('doctor');
  });
});

describe('System Doctor', () => {
  it('reports a service stopped after boot, on opening and while open', async () => {
    await bootToDesktop();
    await act(async () => {
      stopService('pyxis-netd', { cascade: true });
      wm.open('doctor');
    });
    const win = await screen.findByRole('dialog', { name: 'System Doctor' });
    fireEvent.click(await within(win).findByText('Service dependencies', { selector: '.check-row *' }));
    await waitFor(() => expect(win.textContent).toContain('Stopped: pyxis-netd'));
    await act(async () => {
      startService('pyxis-netd');
      startService('astral-consensusd');
    });
    await waitFor(() => expect(win.textContent).not.toContain('Stopped:'));
  });
});
