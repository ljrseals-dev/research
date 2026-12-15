# PureDarwin × Crispy Eureka Integration

**Status:** Architecture and interactive web-desktop prototype  
**Target repository:** `ljrseals-dev/research`  
**Purpose:** Place Crispy Eureka above PureDarwin as a desktop/workspace layer.  
**Not claimed:** A native PureDarwin port, a bootable OS image, or verified hardware compatibility.

## Product boundary

PureDarwin remains the operating-system foundation. Crispy Eureka is the desktop environment and application experience above it. Crispy Eureka does not replace, fork, or rebrand Darwin/XNU.

| Layer | Responsibility | Integration state |
|---|---|---|
| PureDarwin | Darwin/XNU base, boot, drivers, system frameworks | External upstream platform; target only |
| Display/session | Wayland compositor/session, display discovery, input, window management | Research and compatibility validation required |
| Crispy Eureka shell | Desktop shell, launcher, panels, workspace, settings | Interactive web concept implemented |
| System adapters | Native system information, notifications, file associations, power/session controls | Not implemented |
| StackAlign | Optional administration, update trust, security policy | Separate service; adapter design required |
| 5-Senses | Optional local cognitive services | UI surface only; no model connection |
| Creative apps | HUSH/audio, codecs, Unrealistic Engine and other tools | Candidate integrations; per-project validation required |

## Prototype

The root route presents a desktop-style shell with:
- PureDarwin menu bar and platform identity.
- Crispy Eureka navigation and application workspace.
- Overview, applications, development, media, games, system, security, and assistant surfaces.
- Dock navigation and responsive mobile layout.
- Explicit simulation labels wherever native capabilities are not connected.

The prototype is a browser UI. It does not call Darwin APIs, inspect host hardware, launch native processes, manage services, or communicate with 5-Senses/StackAlign.

## Platform facts and assumptions

The supplied project brief identifies PureDarwin 2026.12 and Darwin 25.5 as the intended target. Treat these as target-version inputs, not independently verified compatibility evidence in this repository.

Before choosing a native shell stack, verify the exact PureDarwin release's:
1. Supported CPU architectures and boot paths.
2. Display server/compositor and session manager.
3. Input, audio, GPU, and window-management interfaces.
4. Framework and package availability.
5. Runtime constraints and application compatibility.
6. Licensing and redistribution obligations for every upstream component.

Do not assume a Linux Wayland stack or Linux driver binary can run natively on Darwin. Validate each component's ABI, framework dependencies, kernel interface, license, and architecture. A Linux compatibility runtime is a separate execution boundary, not native Darwin compatibility.

## Native integration sequence

### Gate 0 — Upstream and platform inventory
Pin the PureDarwin release/tag and commit; archive the exact source references, build instructions, licenses, and supported-hardware matrix. No third-party source is copied until licensing and provenance are reviewed.

### Gate 1 — Desktop substrate
Prove boot-to-session on one supported target. Establish compositor, display manager/session startup, input, window management, clipboard, notifications, audio, and power handling. Record exact build logs and hardware.

### Gate 2 — Shell adapter contract
Define narrow interfaces for:
- `SystemInfoProvider`
- `ApplicationCatalog`
- `WindowSession`
- `NotificationProvider`
- `FileAssociationProvider`
- `PowerSessionProvider`

Keep the shell independent of Darwin-specific APIs. Implement a Darwin adapter only after APIs and ownership boundaries are confirmed. The current web prototype is not this adapter.

### Gate 3 — Security and updates
Integrate StackAlign only through a least-privilege service boundary. Use explicit user approval for privileged actions, signed artifacts, pinned trust roots, rollback, and auditable logs. The desktop must never receive unrestricted root access.

### Gate 4 — Cognitive services
Connect 5-Senses through an explicit local IPC/service contract. Default to offline/local inference, no telemetry, no automatic command execution, and visible confirmation before any action that changes files or system state.

### Gate 5 — Applications and distribution
Add application manifests, launch permissions, icons, MIME/file associations, package provenance, uninstall/rollback behavior, and per-architecture build/release artifacts.

## Acceptance gates

- [ ] Clean PureDarwin build from a pinned upstream revision.
- [ ] Reproducible boot on each claimed target.
- [ ] Desktop session starts without manual shell intervention.
- [ ] Display, input, audio, networking, suspend/resume, and shutdown tested.
- [ ] Shell process isolation and crash recovery tested.
- [ ] Native application launch and file associations tested.
- [ ] StackAlign adapter permission and rollback tests pass.
- [ ] 5-Senses adapter works offline and cannot execute unapproved actions.
- [ ] License/provenance inventory complete.
- [ ] Build, integration, and hardware test evidence published.

## Current verification record

| Item | Status |
|---|---|
| Desktop concept UI source | Written |
| Native Darwin integration | Not implemented |
| PureDarwin build | Not run |
| Boot test | Not run |
| Hardware compatibility | Unverified |
| StackAlign connection | Not connected |
| 5-Senses connection | Not connected |
| Browser build/typecheck | Not run in this GitHub-only editing session |

## Naming and attribution

Use “PureDarwin” for the upstream operating-system project and “Crispy Eureka” for this proposed desktop/workspace layer. Do not imply endorsement, affiliation, or upstream authorship. Preserve PureDarwin and Apple open-source notices as required by the licenses of any components eventually used.
