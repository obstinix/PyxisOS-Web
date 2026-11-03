<div align="center">

<img src="public/favicon.svg" alt="PyxisOS logo" width="96" onerror="this.style.display='none'" />

# PyxisOS-Web

### A browser-based simulation of the PyxisOS desktop environment

**Windows, files, terminal, diagnostics, a consensus engine and a capability-based security model, all running in a single browser tab.**

[**Live Demo**](https://obstinix.github.io/PyxisOS-Web/) · [Features](#features) · [Architecture](#architecture) · [Getting Started](#getting-started) · [Native OS](https://github.com/obstinix/PyxisOS)

<br />

[![CI](https://img.shields.io/github/actions/workflow/status/obstinix/PyxisOS-Web/ci.yml?branch=main&style=for-the-badge&logo=githubactions&logoColor=white&label=CI)](https://github.com/obstinix/PyxisOS-Web/actions)
[![Deploy](https://img.shields.io/badge/Deploy-GitHub%20Pages-222?style=for-the-badge&logo=github&logoColor=white)](https://obstinix.github.io/PyxisOS-Web/)
[![License](https://img.shields.io/badge/License-AGPL--3.0-blue?style=for-the-badge)](LICENSE)
[![Version](https://img.shields.io/badge/Version-0.1.0%20Beta-orange?style=for-the-badge)](IMPLEMENTATION_STATUS.md)

[![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Vitest](https://img.shields.io/badge/Tested%20with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)](https://vitest.dev)
[![Node](https://img.shields.io/badge/Node.js-20%2B-339933?style=flat-square&logo=nodedotjs&logoColor=white)](https://nodejs.org)
[![No Telemetry](https://img.shields.io/badge/Telemetry-None-success?style=flat-square)](#security-and-privacy)
[![Stars](https://img.shields.io/github/stars/obstinix/PyxisOS-Web?style=flat-square&logo=github)](https://github.com/obstinix/PyxisOS-Web/stargazers)
[![Last Commit](https://img.shields.io/github/last-commit/obstinix/PyxisOS-Web?style=flat-square&logo=git&logoColor=white)](https://github.com/obstinix/PyxisOS-Web/commits/main)
[![Issues](https://img.shields.io/github/issues/obstinix/PyxisOS-Web?style=flat-square)](https://github.com/obstinix/PyxisOS-Web/issues)

</div>

---

## Table of Contents

- [Overview](#overview)
- [Real vs. Simulated](#real-vs-simulated)
- [Quick Tour](#quick-tour)
- [Features](#features)
- [Applications](#applications)
- [Architecture](#architecture)
- [Internals (Deep Dives)](#internals-deep-dives)
- [Design Principles](#design-principles)
- [Keyboard Shortcuts](#keyboard-shortcuts)
- [Terminal Reference](#terminal-reference)
- [Natural-Language Commands](#natural-language-commands)
- [Persistence](#persistence)
- [Getting Started](#getting-started)
- [Testing and CI](#testing-and-ci)
- [Security and Privacy](#security-and-privacy)
- [Known Limitations](#known-limitations)
- [Roadmap](#roadmap)
- [FAQ](#faq)
- [Troubleshooting](#troubleshooting)
- [Relationship to PyxisOS](#relationship-to-pyxisos)
- [Documentation](#documentation)
- [Contributing](#contributing)
- [License and Attribution](#license-and-attribution)

---

## Overview

**PyxisOS-Web** is a browser-based **simulation** of the PyxisOS desktop. It makes the project's system concepts (microkernel services, capability-based security, deterministic multi-agent consensus, explainable diagnostics) explorable without installing anything.

The native operating system, an x86_64 kernel with the **Lunar Core** microkernel, is developed separately in [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS).

> **This is not an emulator and it does not boot a kernel.**
> Everything runs as a single-page web application. Windows, files, the terminal, settings, diagnostics and the browser are real, working features of this app. Kernel, hardware, daemon and process behaviour is **simulated and clearly labelled** in the interface.

### Highlights

| | |
|---|---|
| **22 applications** | Files, terminal, editor, browser, system doctor, service manager, consensus visualizer and more |
| **Full window manager** | Drag, 8-edge resize, snapping, four workspaces, per-window crash recovery |
| **Honest by design** | Every value is labelled LIVE, PROJECT, SIMULATED or UNAVAILABLE |
| **Capability security** | Aegis broker with allow/ask/deny policy and an audit log |
| **Offline assistant** | Deterministic, rule-based, allowlisted actions you approve. No model, no network |
| **Private** | No analytics, no tracking, no telemetry, no `eval` |
| **Well tested** | Unit and integration suites with Vitest and Testing Library, run in CI on every push |

---

## Real vs. Simulated

Every value and feature in the UI carries one of these badges:

| Label | Meaning | Examples |
|---|---|---|
| ![LIVE](https://img.shields.io/badge/-LIVE-2ea043?style=flat-square) | Read from your browser, or a real operation of this web app | Uptime, logical CPUs, storage quota, battery (where exposed), files, windows, browser tabs |
| ![PROJECT](https://img.shields.io/badge/-PROJECT-1f6feb?style=flat-square) | Verified metadata of the native PyxisOS project | Release, architecture, component status |
| ![SIMULATED](https://img.shields.io/badge/-SIMULATED-d29922?style=flat-square) | Behaviour modelled for the demo | Kernel label, services (`pyxis-netd`, `aegis-policyd`), process resources, consensus rounds, Aegis policy |
| ![UNAVAILABLE](https://img.shields.io/badge/-UNAVAILABLE-6e7681?style=flat-square) | Not possible in a browser | Lunar Core kernel link, device access |

Simulated operations never touch your computer. Stopping a "service" changes the demo's model, and the terminal never runs host commands.

---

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

---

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

### Feature map

```mermaid
mindmap
  root((PyxisOS-Web))
    Desktop
      Window manager
      4 workspaces
      Dock
      Launcher
      Command palette
      Theme Studio
      Tray and quick settings
    Files and Editing
      Files with Trash
      Text Editor
      Config Editor
      Virtual filesystem
    Terminal
      psh shell
      40+ commands
      Pipes and redirection
    System Tools
      System Doctor
      System Monitor
      Process Explorer
      Service Manager
      System Journal
      Event Correlation
    PyxisOS Concepts
      Architecture Explorer
      Kernel and Boot Lab
      Astral Consensus
      Aegis Security
      Astral Intelligence
    Reliability
      Self-Test
      Versioned persistence
      Backups and recovery
      Export and import profile
    Web
      Pyxis Browser
      Sandboxed frames
```


---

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

---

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
├── IMPLEMENTATION_STATUS.md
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

---

## Internals (Deep Dives)

Simplified diagrams of how the main subsystems behave. They describe the design at a conceptual level, and the source in `src/core/` is the reference.

### App launch path

Every entry point (dock, launcher, palette, assistant, terminal `open`) goes through the same window manager and app registry.

```mermaid
flowchart LR
    D["Dock"] --> WM
    L["Launcher"] --> WM
    P["Command palette"] --> WM
    A["Assistant"] --> WM
    T["Terminal: open"] --> WM
    WM["Window manager<br/>windows.ts"] --> R["App registry<br/>apps.ts"]
    R --> CAP["Declared capabilities<br/>capabilities.ts"]
    CAP --> AEG["Aegis policy<br/>aegis.ts"]
    R --> UI["Render app UI<br/>apps/index.tsx"]
    WM --> ERR{"App throws?"}
    ERR -- Yes --> REC["Per-window crash recovery<br/>other windows unaffected"]
    ERR -- No --> OK["Window focused and stacked"]
```

### Window lifecycle

```mermaid
stateDiagram-v2
    [*] --> Normal: launch app
    Normal --> Minimised: Alt+M
    Minimised --> Normal: restore from dock
    Normal --> Maximised: maximise
    Maximised --> Normal: restore
    Normal --> Snapped: Alt+Shift+Arrow or edge drag
    Snapped --> Normal: drag away
    Normal --> Crashed: app error
    Crashed --> Normal: recover window
    Normal --> Closed: Alt+W
    Maximised --> Closed: Alt+W
    Snapped --> Closed: Alt+W
    Closed --> [*]
```

### Workspaces

Four virtual workspaces each keep their own window arrangement. Windows can be moved between them, and the layout is saved with the session.

```mermaid
flowchart LR
    subgraph W1["Workspace 1 · Alt+1"]
        a1["Terminal"]
        a2["Files"]
    end
    subgraph W2["Workspace 2 · Alt+2"]
        b1["Browser"]
    end
    subgraph W3["Workspace 3 · Alt+3"]
        c1["System Doctor"]
        c2["Journal"]
    end
    subgraph W4["Workspace 4 · Alt+4"]
        d1["Consensus Visualizer"]
    end
    W1 <-- "Alt+Shift+N moves a window" --> W2
    W2 <--> W3
    W3 <--> W4
```

### Command palette and intent resolution

```mermaid
flowchart TD
    IN["Ctrl+K · typed text"] --> FZ["Fuzzy search<br/>actions, apps, files"]
    IN --> NL["Sentence matched to an intent<br/>intents.ts"]
    FZ --> ACT
    NL --> ACT{"In the fixed allowlist?<br/>actions.ts"}
    ACT -- No --> REF["Refused"]
    ACT -- Yes --> CAPQ{"Needs a capability?"}
    CAPQ -- Yes --> AP["Wait for user approval"]
    CAPQ -- No --> DES
    AP -- approved --> DES{"Destructive?"}
    AP -- rejected --> REF
    DES -- Yes --> CONF["Always ask for confirmation"]
    DES -- No --> RUN["Execute"]
    CONF -- confirmed --> RUN
    CONF -- cancelled --> REF
    RUN --> LOG["Record in Assistant Activity"]
```

### Terminal (`psh`) pipeline

```mermaid
flowchart LR
    I["Input line"] --> TOK["Tokenise and parse"]
    TOK --> SEQ["Split on ; and &&"]
    SEQ --> PIPE["Pipes and redirection"]
    PIPE --> REG["Command registry<br/>40+ commands"]
    REG --> VFS[("Virtual filesystem")]
    REG --> SVC[("Service model and process table")]
    REG --> OUT["Output to terminal"]
    HELP["help"] -. generated from .-> REG
    TAB["Tab completion"] -. reads .-> REG
    TAB -. reads .-> VFS
```

The terminal never executes host commands. Every command is a function in the registry operating on in-browser state.

### Service lifecycle (simulated daemons)

```mermaid
stateDiagram-v2
    [*] --> Stopped
    Stopped --> Starting: start
    Starting --> Running: dependencies ready
    Starting --> Failed: start error
    Running --> Stopped: stop
    Running --> Starting: restart
    Running --> Failed: failure injection
    Failed --> Starting: restart
    Failed --> Stopped: stop
```

Each transition is written to the **System Journal** and visible in the Process Explorer and the Doctor. Services can also be flagged *enabled at boot*.

### File lifecycle and Trash

```mermaid
stateDiagram-v2
    [*] --> Present: create
    Present --> InTrash: delete in Files
    InTrash --> Present: restore or undo
    InTrash --> Purged: delete from Trash
    Present --> Purged: rm in terminal
    Purged --> [*]
```

### Diagnostics and event correlation

```mermaid
flowchart LR
    subgraph SRC["Sources"]
        S1["Runtime and browser data"]
        S2["Storage quota"]
        S3["Services and processes"]
        S4["Persistence validation"]
    end
    SRC --> CHK["Diagnostic checks<br/>diagnostics.ts"]
    CHK --> FND["Findings<br/>what, why, condition,<br/>evidence, severity,<br/>simulated or not"]
    FND --> REM["One-click remediation<br/>where safe"]
    FND --> EXP["Export or save to Documents"]
    EV["System events<br/>events.ts"] --> COR["Deterministic correlation rules<br/>correlation.ts"]
    COR --> INC["Incidents<br/>confidence + evidence +<br/>correlation is not causation note"]
    FND --> JR["System Journal"]
    INC --> JR
```

### Astral consensus (simplified)

```mermaid
flowchart TD
    PR["Proposal"] --> V["Agents cast votes"]
    V --> W["Domain weighting"]
    W --> SV{"Security veto?"}
    SV -- Yes --> REJ["Vetoed"]
    SV -- No --> CF{"Unresolved conflict?"}
    CF -- Yes --> ESC["Escalated"]
    CF -- No --> DEC["Deterministic decision"]
```

The arbitrator is deterministic: the same proposal and votes always produce the same result. The TypeScript port in `src/core/consensus.ts` derives from the native PyxisOS arbitrator.

### Persistence: load, validate, recover

```mermaid
flowchart TD
    START["App loads"] --> READ["Read record from IndexedDB<br/>fallback: localStorage, then memory"]
    READ --> VAL{"Valid shape and<br/>supported schema version?"}
    VAL -- Yes --> USE["Use stored data"]
    VAL -- No --> BK["Keep original as key.backup"]
    BK --> DEF["Fall back to defaults"]
    DEF --> REP["Report in boot log and System Doctor"]
    USE --> READY["Boot finishes"]
    REP --> READY
    READY --> SAVE["Saving enabled<br/>only after boot has loaded"]
```

### Request trust boundaries

```mermaid
flowchart LR
    subgraph BR["Browser tab · PyxisOS-Web"]
        direction TB
        UIX["UI and apps"] --> BRK["Aegis capability broker"]
        BRK --> CORE["Core: VFS, services, settings"]
        CORE --> ST[("Browser storage")]
        BF["Browser app<br/>sandboxed frames"]
    end
    BF -- "search and page loads only" --> NET["DuckDuckGo API · Wikipedia API · sites you open"]
    UIX -. "blocked: no host commands" .-> HOST["Your computer"]
    CORE -. "blocked: no telemetry" .-> TEL["Analytics or tracking"]
```

---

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

---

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

---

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

---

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

---

## Persistence

| Data | Storage |
|---|---|
| Virtual filesystem, settings, window layout and workspaces | IndexedDB (localStorage or memory fallback) |
| Favourites, recents, onboarding, browser tabs/history/bookmarks, service config, Aegis policy and audit, assistant activity, config history, Trash index | Versioned records `{ v, data }` in the same store |

- Records are **validated on load**. Invalid or newer-schema records fall back to defaults, and the original is kept under `<key>.backup`. The boot log and System Doctor report it.
- **Export and import** a full profile from Settings.

---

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

---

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

Current feature-by-feature status and test results: [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md).

---

## Security and Privacy

- **No analytics, tracking or telemetry.** The only network requests are those Pyxis Browser makes when you search or open a page (DuckDuckGo Instant Answer API, Wikipedia API and the sites you open).
- **No `eval`** or dynamic code execution. User content is rendered as text.
- The terminal and assistant **cannot run host commands**. Actions come from an allowlist.
- Paths are normalised so `..` cannot escape the virtual root, and `/system` is read-only.
- Browser frames are **sandboxed without top-navigation**. Non-http(s) URLs and PyxisOS-Web's own origin are refused.
- Aegis checks are **application-level controls inside this page**. They are not kernel isolation and not a replacement for browser or OS security.

---

## Known Limitations

- The Lunar Core kernel is **not booted**. Nothing runs on bare metal.
- Files live in this browser profile's storage, **not on your disk**. Clearing site data erases them, so export a backup first.
- Only text files are supported (1 MiB per file, 25 MiB total).
- Pyxis Browser cannot embed sites that forbid framing, and cannot see navigation inside embedded pages ([details](docs/BROWSER.md)).
- Process resources and simulated service states are models, not measurements.
- Astral Intelligence is deterministic and rule-based, **not a language model**.

---

## Roadmap

**Shipped in 0.1.0**

- [x] Desktop shell: window manager, four workspaces, dock, launcher, palette, tray, notifications
- [x] 22 applications on a shared virtual filesystem and service model
- [x] Aegis capability broker with audit log
- [x] Deterministic consensus visualizer (TypeScript port)
- [x] Explainable diagnostics, event correlation and 11 self-tests
- [x] Versioned persistence with backup and recovery
- [x] CI with typecheck, tests, build and GitHub Pages deploy

**Ideas for future versions** (edit to match your plans)

- [ ] Screenshots and a short demo GIF in this README
- [ ] End-to-end browser tests for the guided demo
- [ ] Binary file support in the virtual filesystem
- [ ] Deeper sync with the native PyxisOS component status
- [ ] More consensus scenarios and a shareable scenario link
- [ ] Localisation

Track status in [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md).

---

## FAQ

<details>
<summary><b>Is this an emulator? Does it boot PyxisOS?</b></summary>

No. It is a web app that simulates the desktop experience. The native kernel is not booted and nothing runs on bare metal. See [Real vs. Simulated](#real-vs-simulated).
</details>

<details>
<summary><b>Where are my files stored?</b></summary>

In your browser profile (IndexedDB, with fallbacks), not on your disk. Clearing site data erases them, so use the export in Settings to back up.
</details>

<details>
<summary><b>Does the terminal run real commands on my machine?</b></summary>

Never. `psh` operates only on the in-browser virtual filesystem and service model.
</details>

<details>
<summary><b>Is the assistant an AI model?</b></summary>

No. Astral Intelligence is deterministic and rule-based. It maps your sentence to a fixed allowlist of actions and works offline.
</details>

<details>
<summary><b>Does it send any data anywhere?</b></summary>

No analytics or telemetry. The only network requests are the ones Pyxis Browser makes when you search or open a page.
</details>

<details>
<summary><b>Does it work on a phone?</b></summary>

Yes, the window manager has a compact (phone) mode. Some metrics, such as JS heap and battery, depend on browser support.
</details>

<details>
<summary><b>How do I reset everything?</b></summary>

Use the targeted resets in **Self-Test and Recovery** or Settings, or follow [docs/RECOVERY.md](docs/RECOVERY.md).
</details>

<details>
<summary><b>Can I host my own copy?</b></summary>

Yes. `npm run build` produces a static site in `dist/` with relative asset paths. If you host a modified version for others over a network, the AGPL-3.0 requires you to offer the corresponding source.
</details>

---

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

---

## Relationship to PyxisOS

| | **PyxisOS** (native) | **PyxisOS-Web** (this repo) |
|---|---|---|
| Purpose | The operating system | Interactive, explorable demo of its concepts |
| Kernel | x86_64 kernel and Lunar Core microkernel | None, kernel behaviour is simulated and labelled |
| Consensus engine | Deterministic arbitrator | TypeScript port in the Astral Consensus Visualizer |
| Boot path | Real | Step-through in the Kernel and Boot Lab |
| Runs on | Bare metal | Any modern browser |
| Repository | [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS) | [obstinix/PyxisOS-Web](https://github.com/obstinix/PyxisOS-Web) |

---

## Documentation

| Document | Contents |
|---|---|
| [IMPLEMENTATION_STATUS.md](IMPLEMENTATION_STATUS.md) | Progress, feature-by-feature status, test results |
| [docs/BROWSER.md](docs/BROWSER.md) | Pyxis Browser design decision and its limits |
| [docs/RECOVERY.md](docs/RECOVERY.md) | In-app resets, and returning the source to its pre-expansion state |
| [NOTICE.md](NOTICE.md) | Provenance and third-party licences |

---

## Contributing

Issues and pull requests are welcome.

1. Fork the repository and create a branch from `main`.
2. Run `npm run typecheck && npm test` before committing.
3. Keep new simulated behaviour **labelled** (LIVE / PROJECT / SIMULATED / UNAVAILABLE).
4. Open a pull request describing what changed and why.

---

## License and Attribution

PyxisOS-Web is licensed under the **GNU Affero General Public License v3.0** (see [LICENSE](LICENSE)). If you host a modified version for others over a network, the AGPL requires you to offer them the corresponding source.

The consensus port and boot-path content derive from [obstinix/PyxisOS](https://github.com/obstinix/PyxisOS) (Apache-2.0). See [NOTICE.md](NOTICE.md) for provenance and third-party licences.

---

<div align="center">

**Built by [Obsti](https://github.com/obstinix)**

If this project helps you, consider giving it a ⭐

[![Star History](https://img.shields.io/github/stars/obstinix/PyxisOS-Web?style=social)](https://github.com/obstinix/PyxisOS-Web/stargazers)

</div>
