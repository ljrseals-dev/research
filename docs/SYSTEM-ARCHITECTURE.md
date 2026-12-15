# NORTHSTAR Desktop System Architecture

**Status:** Proposed architecture; implementation not yet delivered.  
**Primary OS:** PureDarwin 2026.12 baseline.  
**Future platform:** FreeBSD candidate, subject to a separately approved port.

## Product boundary

PureDarwin supplies the operating-system foundation. NORTHSTAR supplies the desktop/workspace layer and optional applications/services. NORTHSTAR does not replace XNU, rebrand PureDarwin, or assume macOS proprietary frameworks are present.

## Logical layers

1. **Platform OS** — kernel, drivers, system libraries, init/service manager, filesystem, network stack, security primitives.
2. **Session substrate** — login/session startup, compositor/window system, input, display, clipboard, audio session, notifications.
3. **NORTHSTAR platform adapter** — narrow typed interfaces mapping OS facilities into capability-oriented contracts.
4. **NORTHSTAR core** — settings model, app catalog, workspace state, policy evaluation, update metadata, event routing.
5. **Desktop shell** — launcher, dock/panel, windows/workspaces, file associations, system settings and notifications.
6. **Applications and integrations** — first-party tools and optional StackAlign, 5-Senses, audio/DSP, engine, and developer tools.

## Initial integration decision

The existing repository contains a browser desktop prototype. It is not a native desktop session. The first native milestone should investigate whether NORTHSTAR can operate as a shell/panel/workspace layer on the existing Argon/Wayland PureDarwin image. Do not replace the compositor or login/session manager until an upstream capability gap is demonstrated.

The browser prototype may remain a design and interaction reference. Native UI technology selection is blocked on a verified PureDarwin graphics/session API inventory.

## Adapter contracts

All adapters must expose explicit capability state and structured errors. A missing platform feature must not be represented as a successful no-op.

Recommended result states:
- supported
- unsupported
- unavailable
- permission_denied
- failed

Every operation must include a documented privilege requirement, cancellation behavior, and audit/privacy impact.

## Process and trust boundaries

- Desktop shell runs as the logged-in user.
- Privileged operations are delegated to narrow, separately authenticated helpers.
- Local AI is an untrusted suggestion source, never an authority source.
- App launch requires an explicit application catalog/manifest and user action.
- Updates require signed metadata/artifacts and rollback planning.
- No ambient root shell or arbitrary command endpoint is exposed to the UI.

## Data flow

UI intent -> core policy validation -> platform adapter -> native OS service -> structured result -> UI state.

For privileged actions:
UI intent -> user confirmation -> authorization helper -> narrowly scoped operation -> auditable result.

For local AI:
User input -> local inference service -> proposed action/result -> policy review and user confirmation -> optional adapter call. Inference must not directly invoke privileged adapters.

## Build boundaries

The existing TypeScript/TanStack application remains the browser prototype stack. A native adapter or daemon should be a separately selected and justified technology, with its own build target and test matrix. Do not force native code into the browser application merely to imply OS integration.

## Open architecture decisions

- Is NORTHSTAR a Wayland shell/panel extension, a separate Wayland client suite, or a new session?
- What APIs does Argon expose for shell integration?
- Which native UI toolkit is actually available on PureDarwin 2026.12?
- What IPC mechanism is supported and appropriate?
- What is the packaging/install mechanism for user applications?
- How are per-user settings stored and migrated?
- What is the minimal privilege broker interface?

These decisions require source inspection and a running PureDarwin test target.
