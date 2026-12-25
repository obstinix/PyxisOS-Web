# Internals

Simplified diagrams of how the main subsystems behave. They describe the design at a conceptual level, and the source in `src/core/` is the reference.

## App launch path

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

## Window lifecycle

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

## Workspaces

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

## Command palette and intent resolution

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

## Terminal (`psh`) pipeline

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

## Service lifecycle (simulated daemons)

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

## File lifecycle and Trash

```mermaid
stateDiagram-v2
    [*] --> Present: create
    Present --> InTrash: delete in Files
    InTrash --> Present: restore or undo
    InTrash --> Purged: delete from Trash
    Present --> Purged: rm in terminal
    Purged --> [*]
```

## Diagnostics and event correlation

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

## Astral consensus (simplified)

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

## Persistence: load, validate, recover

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

## Request trust boundaries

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
