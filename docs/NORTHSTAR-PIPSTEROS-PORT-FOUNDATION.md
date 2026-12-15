# NORTHSTAR Desktop — pipsterOS Userland Port Foundation

**Target repository:** `ljrseals-dev/research`  
**Implementation branch:** `northstar/pipsteros-port-foundation`  
**Base commit:** `79a5fa5ed6ad9a2cd5d4d86121409c40416a22f2`  
**Status:** DOCUMENTED NOT EXECUTED  
**Scope:** User-facing desktop concepts only; no Darwin kernel, driver, rc, or FreeBSD ports/pkg code.

## 1. Repository boundary

This repository is the NORTHSTAR Desktop research and browser-prototype workspace. It is not the PureDarwin source tree or a Nix image builder. Work here may implement and demonstrate the NORTHSTAR shell, maintain platform integration contracts, and record reproducible validation procedures. It must not claim to produce a bootable PureDarwin image.

PureDarwin remains the operating-system foundation. NORTHSTAR is a separate desktop/workspace layer. pipsterOS is a feature reference; its source code, exact repository, license notices, and attribution have not yet been supplied or independently inspected. Therefore this milestone does not copy pipsterOS code or claim BSD-2-Clause reuse.

## 2. Verified platform baseline

The official PureDarwin 2026.12 release documentation identifies Darwin 25.5.0 / XNU 12377 and an Argon desktop on Wayland for the x86_64 Wayland image. The release provides x86_64 QEMU images and an arm64-virt QEMU minimal image. The documented arm64-virt release image boots to a shell; an arm64 desktop must be built and tested separately before it can be claimed.

Official references:
- https://puredarwin.org/handbook/release-notes/2026.12.html
- https://puredarwin.org/handbook/status.html
- https://puredarwin.org/

Do not assume Linux ABI compatibility for compositor components, applications, or drivers. Validate every component against PureDarwin's actual userland, framework, ABI, architecture, and licensing constraints.

## 3. Feature mapping

| pipsterOS user-facing concept | NORTHSTAR implementation boundary | Current evidence / gate |
|---|---|---|
| Pip's Menu: status, pause, power | Neutral NORTHSTAR Control Center; status is read-only until a verified provider exists; power actions require an explicit native adapter and confirmation | Browser prototype only; native provider not implemented |
| Left-side window controls and centered dock | Theme/window-decoration configuration plus NORTHSTAR dock; do not assume compositor supports requested placement | Existing web dock is a prototype; native decoration support unverified |
| Quiet boot, sign-in, shutdown | Coordinate with upstream boot/login/session behavior; provide branded shell transitions only where supported | Upstream shutdown display issue is documented; full lifecycle not verified |
| Browser, mail, calendar, music, app store | App catalog with per-app package, license, architecture, launch, uninstall, and update evidence | Browser exists upstream; remaining app availability must be checked individually |
| Live USB and clean installer | Separate installer project/milestone; default live session must not mount internal disks writable or modify them | No installer image verified; current release images are installed disk images |
| Gamer and creator tools | Catalog/compatibility layer; per-app graphics, audio, runtime, and architecture validation | Wine/FEX and graphics substrate are not proof of a complete suite |
| SHA-256 verified distribution | Verify signed checksum manifest and each downloaded artifact; distinguish disk-image artifacts from ISO files | Release checksum/signature workflow exists; do not call disk images ISOs |

## 4. Non-negotiable safety invariants

1. No writes to internal disks in live mode. The installer must be a separate, explicit user-launched action and must identify the target disk before any destructive operation.
2. No automatic privilege escalation. Every privileged operation must cross a narrow, auditable helper boundary and require user confirmation.
3. No kernel, driver, FreeBSD rc, or FreeBSD ports/pkg porting under this feature scope.
4. No Pip mascot, Pip name, or pipsterOS branding in NORTHSTAR without permission from the rights holder.
5. No Apple proprietary files. Continue using the PureDarwin project's generated open-source SDK process.
6. Keep x86_64 and arm64 QEMU test targets separate. A passing x86_64 desktop test does not establish arm64 desktop support.
7. Preserve upstream licenses and notices for every redistributed component.
8. Never represent a simulation, mock, or planned adapter as native system functionality.

## 5. Implementation sequence

### M0 — Shell identity and contract

- Establish NORTHSTAR as the product name in this repository's shell-facing UI and docs without rewriting historical commit messages or upstream project identity.
- Keep PureDarwin clearly identified as the OS foundation.
- Add explicit adapter states: connected, unavailable, unsupported, and simulated.
- Acceptance: browser prototype builds and its existing interactions remain intact; no native capability is claimed.

### M1 — Desktop interaction layer

- Implement neutral Control Center affordance and status presentation.
- Refine dock/window-chrome behavior only within what the current UI can actually demonstrate.
- Keep power controls disabled or clearly marked unavailable until a verified native session provider exists.
- Acceptance: browser-level interaction tests; no host power action is invoked.

### M2 — Native adapter contract

- Specify provider interfaces for system status, application catalog, window/session state, notifications, file associations, and power/session actions.
- Define least-privilege behavior and error states before implementing Darwin calls.
- Acceptance: contract tests with deterministic test providers; real provider remains unverified until run on PureDarwin.

### M3 — App catalog and package provenance

- Add metadata schema and compatibility labels; do not claim app-store behavior until install/update/uninstall/rollback are implemented and tested.
- Audit each application's license and architecture support.
- Acceptance: catalog validation tests and at least one verified native app lifecycle on each claimed architecture.

### M4 — Live environment and installer research

- Design live boot separately from the installed image.
- Prove non-writing behavior with internal disks attached to QEMU as disposable test devices and verify no partition/filesystem mutations occur before installer launch.
- Begin with dedicated-target-disk installation only; partitioning an existing system is out of initial scope.
- Acceptance: write-protection evidence, explicit target selection, failure-safe abort, and rollback/recovery procedure.

### M5 — Release integrity and architecture matrix

- Verify signed upstream checksum metadata and artifact hashes.
- Keep ISO and disk-image formats accurately distinguished.
- Run x86_64 QEMU desktop and arm64-virt QEMU shell tests; add arm64 desktop only after a local image target exists and is tested.
- Acceptance: attached logs, exact image hashes, source revision, QEMU configuration, and result labels.

## 6. Reproducible upstream test procedure

Run these only in a PureDarwin source checkout at the exact pinned release revision. These are upstream commands, not commands for this web application repository.

x86_64 QEMU desktop image build:

```sh
nix build .#hydraJobs.release.wayland
```

Boot a disposable copy of the produced image (never the only preserved build artifact):

```sh
PUREDARWIN_IMAGE=/tmp/puredarwin-northstar-test.img nix run .#kvm
```

arm64-virt QEMU minimal image:

```sh
PUREDARWIN_IMAGE=/tmp/puredarwin-arm64-test.img nix run .#arm64-virt
```

The exact artifact path and image-copy procedure must be taken from the pinned PureDarwin release instructions. Do not assume the example temporary paths exist. The arm64-virt release target is shell-only unless a separately built desktop image is produced.

## 7. NORTHSTAR shell milestone — Control Center preview

Implemented in the browser prototype on `northstar/pipsteros-port-foundation`:

- Visible shell identity is now NORTHSTAR Desktop; PureDarwin remains identified as the OS foundation.
- The top-left brand control opens a NORTHSTAR Control Center with a target-status panel.
- Pause/resume changes only local preview state and is not represented as an OS or service pause.
- Shutdown and restart are visible but disabled until a verified native session adapter exists.
- No host telemetry, privileged call, disk operation, or power operation is invoked.

This is a browser interaction milestone only. It does not implement Argon compositor configuration, native window decorations, native session control, or a bootable PureDarwin image.

## 8. Verification record

| Check | Status |
|---|---|
| Existing browser desktop prototype source | VERIFIED PRESENT at base commit |
| NORTHSTAR browser Control Center preview | WRITTEN NOT RUN |\n| NORTHSTAR native Darwin adapter | NOT IMPLEMENTED |
| pipsterOS source and exact license | INSUFFICIENT EVIDENCE |
| PureDarwin image build from this repository | NOT APPLICABLE |
| PureDarwin x86_64 QEMU boot | NOT RUN in this work |
| PureDarwin arm64-virt QEMU boot | NOT RUN in this work |
| Live USB non-writing guarantee | NOT IMPLEMENTED / NOT TESTED |
| Installer | NOT IMPLEMENTED |
| App catalog/package lifecycle | NOT IMPLEMENTED |
| Browser build, lint, and tests | NOT RUN in this work |

## 9. Required inputs before feature reuse

- Exact pipsterOS source repository URL and pinned commit.
- Permission/ownership confirmation for any non-upstream branding or mascot.
- Pinned PureDarwin source revision and build instructions for the intended local checkout.
- Confirmation of which native session/compositor APIs are exposed by that revision.

## 10. Rollback

This milestone is isolated on `northstar/pipsteros-port-foundation`. Revert its single documentation commit or close its pull request; do not rewrite history, force-push, delete branches, or alter `main`. No PureDarwin image, disk, bootloader, or host system is modified by this documentation milestone.
