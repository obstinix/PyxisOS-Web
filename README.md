# PyxisOS-Web

A browser-based simulation of the PyxisOS desktop: windows, files, a terminal, diagnostics, a consensus engine and a capability-based security model, in one browser tab.

[Open it](https://obstinix.github.io/PyxisOS-Web/) | [Demo video](https://github.com/obstinix/PyxisOS-Web/releases/download/v0.1.1/pyxisos-web-demo.mp4)

![System Doctor next to the Service Manager after a service was stopped](assets/screenshots/desktop.png)

## Overview

**PyxisOS-Web** is a browser-based **simulation** of the PyxisOS desktop. It makes the project's system concepts (microkernel services, capability-based security, deterministic multi-agent consensus, explainable diagnostics) explorable without installing anything.

The native operating system, an x86_64 kernel with the **Lunar Core** microkernel, is developed separately in [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS).

> **This is not an emulator and it does not boot a kernel.**
> Everything runs as a single-page web application. Windows, files, the terminal, settings, diagnostics and the browser are real, working features of this app. Kernel, hardware, daemon and process behaviour is **simulated and clearly labelled** in the interface.

---|---|
| **22 applications** | Files, terminal, editor, browser, system doctor, service manager, consensus visualizer and more |
| **Full window manager** | Drag, 8-edge resize, snapping, four workspaces, per-window crash recovery |
| **Honest by design** | Every value is labelled LIVE, PROJECT, SIMULATED or UNAVAILABLE |
| **Capability security** | Aegis broker with allow/ask/deny policy and an audit log |
| **Offline assistant** | Deterministic, rule-based, allowlisted actions you approve. No model, no network |
| **Private** | No analytics, no tracking, no telemetry, no `eval` |
| **Well tested** | Unit and integration suites with Vitest and Testing Library, run in CI on every push |

## Real vs. Simulated

Every value and feature in the UI carries one of these badges:

| Label | Meaning | Examples |
|---|---|---|
| **LIVE** | Read from your browser, or a real operation of this web app | Uptime, logical CPUs, storage quota, battery (where exposed), files, windows, browser tabs |
| **PROJECT** | Verified metadata of the native PyxisOS project | Release, architecture, component status |
| **SIMULATED** | Behaviour modelled for the demo | Kernel label, services (`pyxis-netd`, `aegis-policyd`), process resources, consensus rounds, Aegis policy |
| **UNAVAILABLE** | Not possible in a browser | Lunar Core kernel link, device access |

Simulated operations never touch your computer. Stopping a "service" changes the demo's model, and the terminal never runs host commands.

## Quick Tour

New here? These two-minute walkthroughs show how the pieces fit together. The app also has a skippable 10-step guided demo (replayable from Settings).

### 1. Break something and watch the whole system react

1. Press `Alt+T` to open the **Terminal** and run `services` to list daemons.
2. Run `services stop pyxis-netd`.
3. Open the **Service Manager**, **Process Explorer**, **System Doctor** and **System Journal** (`Ctrl+K`, then type the app name). The stopped service shows up in all four, because they share one service model.
4. In the Doctor, apply the one-click remediation to bring it back.

### 2. Talk to the offline assistant

1. Press `Ctrl+K` and type `show me the boot warnings`.
2. Open **Assistant Activity** to see what was proposed, which capability it needed and the outcome.
3. In **Aegis Security Center**, change that capability from *allow* to *ask* and repeat the command. You are now prompted for approval.

### 3. Explore the consensus engine

1. Open the **Astral Consensus Visualizer** and load a demo scenario.
2. Watch agent votes, domain weighting and the security veto resolve into a decision.
3. Write your own proposal and see whether it is accepted, vetoed or escalated.

### 4. Try the safety nets

1. Delete a file in **Files**, open **Trash**, then restore it (or press undo).
2. Edit `settings.json` in the **Configuration Editor**, save, then use change history to restore the previous version.
3. Run the **Self-Test and Recovery** app to execute 11 functional self-tests on isolated instances.

## Features

### Desktop

| Feature | What works |
|---|---|
| **Boot sequence** | Real initialisation stages with timings (storage, settings, filesystem, user state, services, diagnostics). Firmware handoff is marked `[SIM]`. Skip with `Esc`, replay from Settings or the Boot Lab. |
| **Window manager** | Open, close, drag, 8-edge resize, minimise/maximise, focus and stacking, edge and keyboard snapping, title-bar context menu, compact (phone) mode, per-window crash recovery. |
| **Workspaces** | Four virtual workspaces with independent arrangements. Switch with `Alt+1`-`4`, move windows with `Alt+Shift+1`-`4`. Saved with the session. |
| **Dock** | Favourites (pin/unpin), running and active indicators, instance menus, tooltips, arrow-key navigation, bottom/left/right placement, auto-hide. |
| **System tray and quick settings** | Clock, storage, network, battery (where exposed), notifications, quick toggles (theme, do-not-disturb, reduced motion, high contrast), notification sound, wallpaper, site storage. Unavailable readings are labelled. |
| **Command palette** | `Ctrl+K`: fuzzy search over allowlisted actions, apps and files. Typed sentences are matched to actions ("open the process explorer"). |
| **Launcher** | `Alt+Space`: app grid with search, categories, favourites, recents and keyboard navigation. |
| **Notification center** | Read/unread, dismiss, filters, grouping by app, do-not-disturb. Only real app events and results. |
| **Wallpapers and Theme Studio** | Seven wallpapers (including animated and time-of-day), accent colours, typeface, corner radius, density, window opacity, blur, light/dark, all applied through design tokens. |
| **Context menus** | Desktop, title bars, dock items, files, launcher apps. Keyboard accessible (`Shift+F10`). |
| **First-run setup and guided demo** | Short, skippable onboarding and a 10-step walkthrough, both replayable. |

## Applications

22 apps share one set of stores, one virtual filesystem and one window manager.

### Productivity and files

| App | Highlights |
|---|---|
| **Files** | Places, breadcrumbs, sorting, search (names and contents), create/rename/copy/move, **Trash with restore and undo**, previews, metadata, import/export. |
| **Pyxis Terminal** | `psh` with pipes, redirection, `;` / `&&`, history, Tab completion and 40+ commands. |
| **Text Editor** | Tabs, line numbers, conflict detection, unsaved-change guards. |
| **Configuration Editor** | Edit `settings.json`, `services.json`, `aegis-policy.json` with JSON highlighting, validation, save-and-apply, revert and change history with restore. Read-only mirrors in `/system/config`. |
| **Pyxis Browser** | Tabs, back/forward, reload, home, bookmarks, history, suggestions. Search via DuckDuckGo and Wikipedia, pages in sandboxed frames. See [docs/BROWSER.md](docs/BROWSER.md). |

### System and diagnostics

| App | Highlights |
|---|---|
| **System Doctor** | Explainable diagnostics: what was checked, why, condition, evidence, severity, simulated or not, remediation (one click where safe), export or save to Documents. |
| **System Monitor** | Frame rate, event-loop lag, JS heap (LIVE where available) and labelled simulated load. |
| **Process Explorer** | Process tree (windows and tabs are real objects, daemons are modelled), search, sorting, details, end process. |
| **Service Manager** | Live subsystems (read-only) and simulated daemons with dependencies, start/stop/restart, enable at boot, failure injection and journal history. |
| **System Journal** | Searchable boot and system log with severity, component and actual/simulated filters, details, copy and export. |
| **Event Correlation** | Deterministic rules group related events into incidents with confidence, evidence and an explicit "correlation is not causation" note. |
| **System Information** | Project, build, runtime and browser data from central metadata, labelled by origin. |

### PyxisOS concepts

| App | Highlights |
|---|---|
| **Architecture Explorer** | Interactive map of PyxisOS components with native vs. web status and links to related apps. |
| **Kernel and Boot Lab** | Step-through of the native x86_64 boot path (from `docs/architecture/boot-flow.md`) with failure scenarios. |
| **Astral Consensus Visualizer** | TypeScript port of the PyxisOS deterministic arbitrator: agent votes, domain weighting, security veto, conflicts, escalation. Demo scenarios and custom proposals. |
| **Aegis Security Center** | Per-app capability declarations, policy (allow/ask/deny), request simulator and audit log. |
| **Astral Intelligence** | Offline rule-based assistant that explains components and diagnostics and proposes allowlisted actions for your approval. |
| **Assistant Activity** | What the assistant proposed, which capability each action needed, approvals, outcomes and permission history. |

### Reliability and settings

| App | Highlights |
|---|---|
| **Self-Test and Recovery** | 11 functional self-tests on isolated instances, plus targeted resets that explain what they remove. |
| **Settings, System Center, About** | Appearance, desktop, accessibility, shortcuts, notifications, privacy, storage, session and help. |

## Architecture

PyxisOS-Web is organised in layers. A **framework-free core** owns all system state, and every UI surface (shell, apps, terminal) reads from the same observable stores.

### System layers

```mermaid
flowchart TB
    subgraph UI["UI Layer · React 18"]
        direction LR
        SHELL["shell/<br/>desktop · dock · launcher<br/>palette · tray · onboarding"]
        APPS["apps/<br/>22 applications"]
        TERM["terminal/<br/>psh parser · sessions · commands"]
    end

    subgraph CORE["Core Layer · framework-free · unit tested"]
        direction LR
        WM["windows.ts<br/>window manager<br/>workspaces"]
        REG["apps.ts · capabilities.ts<br/>app registry"]
        ACT["actions.ts · intents.ts<br/>allowlisted actions<br/>NL intents"]
        AEGIS["aegis.ts<br/>capability broker<br/>audit log"]
        SVC["services.ts · processes.ts<br/>service model<br/>process table"]
        DIAG["diagnostics.ts · selftest.ts<br/>correlation.ts"]
        FS["vfs.ts · path.ts · trash.ts<br/>virtual filesystem"]
        MISC["config · browser · consensus<br/>settings · notifications · events"]
    end

    subgraph STATE["State and Persistence"]
        STORE["store.ts<br/>observable stores"]
        PERSIST["persisted.ts<br/>versioned records"]
        IDB[("IndexedDB<br/>localStorage or memory fallback")]
    end

    BOOT["system.ts · modules.ts<br/>runtime · boot stages<br/>composition root"]

    UI --> CORE
    CORE --> STORE
    STORE --> PERSIST
    PERSIST --> IDB
    BOOT -. wires .-> CORE
    BOOT -. wires .-> STATE
```

### Boot sequence

```mermaid
sequenceDiagram
    autonumber
    participant B as Browser
    participant S as system.ts
    participant P as persisted.ts
    participant C as Core modules
    participant U as Desktop shell

    B->>S: Load app
    S->>P: Open storage (IndexedDB)
    P-->>S: Records validated, defaults or .backup on failure
    S->>C: Init settings, filesystem, user state
    S->>C: Init services and diagnostics
    Note over S,C: Firmware handoff is marked SIM
    S-->>U: Boot complete, saving enabled
    U-->>B: Render desktop
```

Saving stays disabled until boot has finished loading, so hiding the tab during boot cannot overwrite stored data.

### Capability request flow (Aegis)

```mermaid
flowchart LR
    A["App or assistant<br/>requests an action"] --> B{"In the<br/>allowlist?"}
    B -- No --> R1["Refused"]
    B -- Yes --> C{"Aegis policy<br/>for capability"}
    C -- deny --> R2["Denied + audit entry"]
    C -- allow --> D["Execute action"]
    C -- ask --> E["User approval prompt"]
    E -- approve --> D
    E -- reject --> R2
    D --> F["Outcome recorded in<br/>Assistant Activity and journal"]
```

### Shared state model

Every app reads the same stores, so state stays consistent across the whole system:

```mermaid
flowchart LR
    T["Terminal<br/>services stop pyxis-netd"] --> SM["Service model"]
    SM --> SMGR["Service Manager"]
    SM --> PE["Process Explorer"]
    SM --> DR["System Doctor"]
    SM --> JR["System Journal"]
    FA["Files app<br/>create notes.txt"] --> VFS["Virtual filesystem"]
    VFS --> TLS["Terminal ls"]
    VFS --> ED["Text Editor"]
```

### Project structure

```
PyxisOS-Web/
├── .github/workflows/     CI: typecheck, test, build, deploy to Pages
├── docs/                  BROWSER.md (browser decision), RECOVERY.md
├── public/                Static assets
├── src/
│   ├── core/              Framework-free system layer (unit tested)
│   │   ├── store.ts, persisted.ts       Observable stores, versioned persisted state
│   │   ├── system.ts, modules.ts        Runtime, boot stages, composition root
│   │   ├── vfs.ts, path.ts, trash.ts    Virtual filesystem and Trash
│   │   ├── windows.ts                   Window manager and workspaces
│   │   ├── apps.ts, capabilities.ts     App registry with declared capabilities
│   │   ├── actions.ts, intents.ts       Allowlisted actions, natural-language intents
│   │   ├── aegis.ts                     Capability broker and audit log
│   │   ├── services.ts, processes.ts    Service model and process table
│   │   ├── diagnostics.ts, selftest.ts, correlation.ts
│   │   └── config.ts, browser.ts, consensus.ts, settings.ts, notifications.ts, events.ts
│   ├── terminal/          psh parser, sessions and commands
│   ├── shell/             Desktop, window chrome, dock, launcher, palette, tray, onboarding
│   ├── apps/              Application UIs registered in apps/index.tsx
│   └── styles/            Design tokens, base controls, shell, apps, feature styles
├── tests/                 Vitest unit and Testing Library integration tests
├── index.html
├── vite.config.ts
├── tsconfig.json
├── NOTICE.md
└── LICENSE
```

### Tech stack

| Layer | Technology |
|---|---|
| UI | React 18, TypeScript 5.9 |
| Build | Vite 7 (static build, relative asset paths) |
| Typography | IBM Plex Sans and IBM Plex Mono (`@fontsource`) |
| Storage | IndexedDB with localStorage and in-memory fallbacks |
| Testing | Vitest 4, Testing Library, jsdom, fake-indexeddb |
| CI/CD | GitHub Actions, GitHub Pages |

## Design Principles

| Principle | What it means in practice |
|---|---|
| **Honest by default** | Nothing pretends to be real. Every reading is tagged LIVE, PROJECT, SIMULATED or UNAVAILABLE. |
| **One source of truth** | A single set of observable stores feeds every app, so state never disagrees between the terminal, GUI and diagnostics. |
| **Framework-free core** | System logic in `src/core/` has no React dependency and is unit tested in isolation. |
| **Allowlist, not blocklist** | The terminal, palette and assistant can only perform actions that are explicitly registered. |
| **Least privilege** | Apps declare capabilities, and Aegis policy decides allow, ask or deny. |
| **Recoverable** | Trash and undo, config history, versioned records with `.backup`, targeted resets and profile export. |
| **Deterministic and explainable** | Consensus, correlation and the assistant are rule-based and show their evidence. |
| **Private** | No telemetry, no `eval`, no host access. |
| **Accessible** | Keyboard navigation everywhere, reduced motion, high contrast, density and theme controls. |

## Keyboard Shortcuts

| Shortcut | Action |
|---|---|
| `Ctrl+K` / `Ctrl+Shift+P` | Command palette |
| `Alt+Space` | Launcher |
| `Alt+1`...`Alt+4` / `Alt+Shift+1`...`4` | Switch workspace / move focused window |
| `Alt+T` / `Alt+E` / `Alt+,` | Terminal / Files / Settings |
| `Alt+W` / `Alt+M` / ``Alt+` `` | Close / minimise / cycle windows |
| `Alt+Shift+←/→/↑/↓` | Snap left / right, maximise, minimise |
| `Shift+F10` | Context menu for the focused window or dock item |
| **Browser app:** `Ctrl+L`, `Ctrl+R`, `Ctrl+D`, `Alt+←/→`, `Alt+N`, `Alt+Q` | Address bar, reload, bookmark, back/forward, new tab, close tab |

> Browsers reserve some shortcuts (such as `Ctrl+T` and `Ctrl+W`), so PyxisOS uses Alt-based alternatives.

## Terminal Reference

```text
Files    ls cd pwd cat mkdir touch rm rmdir cp mv tree find stat
Text     echo grep head tail wc sort
Shell    help clear history env export exit
System   whoami hostname date uptime uname neofetch open edit (nano, vi)
PyxisOS  pyxis <--version|info|doctor|status|runtime|hardware|apps|open>
         sysinfo  doctor  services [start|stop|restart|enable|disable <id>]
         ps (processes)  kill <pid>  journal [-n N] [-p warn|error] [-u source]
```

`help` is generated from the command registry. Filesystem commands share the same virtual filesystem as Files and the editor. `rm` deletes permanently (Files uses the Trash).

## Natural-Language Commands

The assistant and command palette map sentences to a **fixed allowlist** of actions:

```text
"open the system monitor"
"show me the boot warnings"
"find configuration files"
"change the wallpaper to lattice"
"run the system doctor"
"show active services"
"stop pyxis-netd"
"search the web for microkernels"
```

Anything else is refused. Actions that need a capability wait for your approval, and destructive ones always ask for confirmation. Every proposal and outcome is recorded in **Assistant Activity**.

## Persistence

| Data | Storage |
|---|---|
| Virtual filesystem, settings, window layout and workspaces | IndexedDB (localStorage or memory fallback) |
| Favourites, recents, onboarding, browser tabs/history/bookmarks, service config, Aegis policy and audit, assistant activity, config history, Trash index | Versioned records `{ v, data }` in the same store |

- Records are **validated on load**. Invalid or newer-schema records fall back to defaults, and the original is kept under `<key>.backup`. The boot log and System Doctor report it.
- **Export and import** a full profile from Settings.

## Getting Started

**Requirements:** Node.js 20+ and npm.

```bash
git clone https://github.com/obstinix/PyxisOS-Web.git
cd PyxisOS-Web
npm install
npm run dev
```

Then open **http://localhost:5173**.

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the Vite dev server |
| `npm test` | Run unit and integration tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run typecheck` | TypeScript check with no emit |
| `npm run build` | Typecheck, then production build into `dist/` |
| `npm run preview` | Serve the production build locally |

The build is static with relative asset paths, so it can be hosted anywhere that serves files.

**Supported browsers:** current Chrome, Edge, Firefox and Safari. The JS heap metric and battery status are available only in Chromium-based browsers.

## Testing and CI

The `CI` workflow runs on every push and pull request:

```mermaid
flowchart LR
    A["Push or PR"] --> B["Install"]
    B --> C["Typecheck"]
    C --> D["Tests<br/>Vitest"]
    D --> E["Build"]
    E --> F{"main branch?"}
    F -- Yes --> G["Deploy to<br/>GitHub Pages"]
    F -- No --> H["Done"]
```

To enable deployment on a fork: **Settings → Pages → Source: GitHub Actions**.

## Security and Privacy

- **No analytics, tracking or telemetry.** The only network requests are those Pyxis Browser makes when you search or open a page (DuckDuckGo Instant Answer API, Wikipedia API and the sites you open).
- **No `eval`** or dynamic code execution. User content is rendered as text.
- The terminal and assistant **cannot run host commands**. Actions come from an allowlist.
- Paths are normalised so `..` cannot escape the virtual root, and `/system` is read-only.
- Browser frames are **sandboxed without top-navigation**. Non-http(s) URLs and PyxisOS-Web's own origin are refused.
- Aegis checks are **application-level controls inside this page**. They are not kernel isolation and not a replacement for browser or OS security.

## Known Limitations

- The Lunar Core kernel is **not booted**. Nothing runs on bare metal.
- Files live in this browser profile's storage, **not on your disk**. Clearing site data erases them, so export a backup first.
- Only text files are supported (1 MiB per file, 25 MiB total).
- Pyxis Browser cannot embed sites that forbid framing, and cannot see navigation inside embedded pages ([details](docs/BROWSER.md)).
- Process resources and simulated service states are models, not measurements.
- Astral Intelligence is deterministic and rule-based, **not a language model**.

## Troubleshooting

| Symptom | Likely cause and fix |
|---|---|
| Desktop shows defaults after an update | A stored record had an invalid or newer schema. The original is kept as `<key>.backup`, and the boot log and System Doctor report it. |
| A site will not load in Pyxis Browser | The site forbids framing. This is a browser security restriction, see [docs/BROWSER.md](docs/BROWSER.md). |
| `Ctrl+T` or `Ctrl+W` close the real browser tab | Browsers reserve them. Use the Alt-based shortcuts. |
| JS heap or battery shows UNAVAILABLE | These APIs exist only in Chromium-based browsers. |
| Files disappeared | Site data was cleared. Restore from an exported profile. |
| Import rejected a file | Only text files are supported (1 MiB per file, 25 MiB total). |
| GitHub Pages deploy does not publish on a fork | Set **Settings → Pages → Source: GitHub Actions**. |
| `npm install` or `npm run dev` fails | Use Node.js 20 or newer, and delete `node_modules` and reinstall. |

## Relationship to PyxisOS

| | **PyxisOS** (native) | **PyxisOS-Web** (this repo) |
|---|---|---|
| Purpose | The operating system | Interactive, explorable demo of its concepts |
| Kernel | x86_64 kernel and Lunar Core microkernel | None, kernel behaviour is simulated and labelled |
| Consensus engine | Deterministic arbitrator | TypeScript port in the Astral Consensus Visualizer |
| Boot path | Real | Step-through in the Kernel and Boot Lab |
| Runs on | Bare metal | Any modern browser |
| Repository | [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS) | [obstinix/PyxisOS-Web](https://github.com/obstinix/PyxisOS-Web) |

## Documentation

| Document | Contents |
|---|---|
| [docs/INTERNALS.md](docs/INTERNALS.md) | Diagrams of windows, workspaces, the terminal, services, consensus and persistence |
| [docs/BROWSER.md](docs/BROWSER.md) | Pyxis Browser design decision and its limits |
| [docs/RECOVERY.md](docs/RECOVERY.md) | What each in-app reset removes and keeps |
| [NOTICE.md](NOTICE.md) | Provenance and third-party licences |

## License and Attribution

PyxisOS-Web is licensed under the **GNU Affero General Public License v3.0** (see [LICENSE](LICENSE)). If you host a modified version for others over a network, the AGPL requires you to offer them the corresponding source.

The consensus port and boot-path content derive from [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS) (Apache-2.0). See [NOTICE.md](NOTICE.md) for provenance and third-party licences.
