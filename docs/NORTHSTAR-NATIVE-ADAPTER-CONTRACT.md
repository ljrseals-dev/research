# NORTHSTAR Desktop — Native Adapter Contract (M2)

**Target:** PureDarwin 2026.12 / Darwin 25.5.0 / XNU 12377  
**Repository:** `ljrseals-dev/research`  
**Status:** DOCUMENTED NOT EXECUTED  
**Contract revision:** 0.1.0-draft  
**Implementation status:** No native adapter or privileged helper is implemented by this document.

## 1. Purpose and boundary

This document defines a proposed, platform-neutral boundary between the NORTHSTAR shell and native operating-system capabilities. It does **not** assert that PureDarwin already exposes these interfaces, and it does not select or invent native API names.

The contract separates four concerns:

1. Read-only session/system status.
2. Read-only application inventory and separately gated launch.
3. Window/session presentation state, with mutation disabled until the compositor exposes a supported interface.
4. Explicitly authorized power/session requests through a narrow native service.

The browser prototype must continue to report native providers as unavailable. A provider may be marked connected only after implementation and target-system verification on the exact pinned PureDarwin revision and architecture.

PureDarwin remains the OS foundation. NORTHSTAR is a user-space desktop/workspace layer. This contract does not replace Argon, the `neuswc` compositor, Finder, launchd, XPC, or any upstream service.

## 2. Evidence ledger and API limits

| Area | Evidence from PureDarwin 2026.12 documentation | Contract consequence |
|---|---|---|
| Platform | Darwin 25.5.0 / XNU 12377; x86_64 desktop image; arm64-virt release image is minimal and boots to a shell | Every provider declares its tested OS build and architecture; x86_64 desktop evidence does not prove arm64 desktop support |
| Desktop/session | Argon runs on the `neuswc` Wayland compositor; Finder starts with the session; interface theming includes window frames, Dock and menu bar | Integrate with the existing session first; do not assume a public compositor-control or decoration-placement API |
| launchd/XPC | Release notes describe per-user and GUI launchd domains, on-demand app XPC services, and checked services that can run as root | XPC/launchd are candidate mechanisms, not a guarantee that a NORTHSTAR service definition, protocol, entitlement, or authorization path already exists |
| Applications | `AppInstall` installs applications into `/Applications`; `open` is present | Installation is not an app-store/catalog API; installed-app discovery and launch semantics still require target validation |
| Security | Release notes describe Security, keychain item service, per-process authorization rights, and sandbox profiles | Do not bypass platform authorization or create a general-purpose privileged command runner |
| Power | The release notes describe shutdown/restart behavior at a high level, but do not establish a NORTHSTAR-callable power API | Power operations remain unavailable until an exact supported mechanism and confirmation path are verified |

Primary evidence:
- https://puredarwin.org/handbook/release-notes/2026.12.html
- https://puredarwin.org/handbook/status.html
- https://puredarwin.org/handbook/source-tree.html

These are release/handbook claims, not results of a local source checkout or execution. Exact native headers, service definitions, compositor protocol, launch behavior, authorization rights, and power API remain **INSUFFICIENT EVIDENCE**.

## 3. Contract-wide rules

- **Capability discovery precedes use.** A client must ask the provider for a capability descriptor. Absence, unsupported architecture, permission denial, timeout, and provider failure are distinct states.
- **Fail closed.** Unknown capability, stale state, malformed response, provider crash, and authorization failure never fall through to a shell command or alternate privileged path.
- **No arbitrary command execution.** The contract has no `exec(command)`, shell-string, script, or arbitrary path-plus-arguments operation.
- **Least privilege.** Status, app inventory, and window state are read-only by default. Power is a separate privileged operation with a narrowly scoped request.
- **User intent is explicit.** Destructive/session-ending actions require a fresh user confirmation and a short-lived, single-use authorization grant issued by the native authorization boundary.
- **No hidden background writes.** Discovery must not install, update, remove, mount, modify startup configuration, or change disk state.
- **No fake connectivity.** A simulated provider is labelled `simulated`; it must never satisfy a native capability check.
- **Bounded requests.** Every operation has a deadline, bounded payload, and structured error result.
- **Versioned contracts.** Provider and contract versions are negotiated; unknown major versions are rejected.
- **Architecture-specific evidence.** Provider support is reported separately for x86_64 and arm64. No cross-architecture inference.

## 4. Shared data types

The following TypeScript is a **proposed NORTHSTAR internal interface**, not a declaration of existing PureDarwin APIs.

```ts
export type ProviderState =
  | "connected"
  | "unavailable"
  | "unsupported"
  | "permission-denied"
  | "failed"
  | "simulated";

export type CapabilityState =
  | "available"
  | "unavailable"
  | "unsupported"
  | "permission-required";

export interface PlatformIdentity {
  osFamily: "darwin";
  distribution: "puredarwin" | "unknown";
  distributionVersion: string | null;
  darwinVersion: string | null;
  kernelBuild: string | null;
  architecture: "x86_64" | "arm64" | "unknown";
  sourceRevision: string | null;
}

export interface CapabilityDescriptor {
  id: string;
  state: CapabilityState;
  readOnly: boolean;
  requiresUserConfirmation: boolean;
  requiresPrivilege: boolean;
  reasonCode?: string;
}

export interface ProviderDescriptor {
  contractMajor: number;
  contractMinor: number;
  providerId: string;
  providerVersion: string;
  state: ProviderState;
  platform: PlatformIdentity | null;
  capabilities: CapabilityDescriptor[];
}

export type AdapterErrorCode =
  | "UNAVAILABLE"
  | "UNSUPPORTED"
  | "PERMISSION_DENIED"
  | "AUTHORIZATION_REQUIRED"
  | "USER_CANCELLED"
  | "TIMED_OUT"
  | "STALE_STATE"
  | "INVALID_REQUEST"
  | "VERSION_MISMATCH"
  | "PROVIDER_FAILED";

export interface AdapterError {
  code: AdapterErrorCode;
  message: string;
  retryable: boolean;
  correlationId: string;
}

export type AdapterResult<T> =
  | { ok: true; value: T; observedAt: string; staleAfterMs: number }
  | { ok: false; error: AdapterError };
```

All timestamps are RFC 3339 UTC strings. Provider responses must include observation time and a freshness limit. A consumer must show stale data as stale, not as live status.

## 5. System and session status provider

### Read-only interface

```ts
export interface SystemStatusSnapshot {
  platform: PlatformIdentity;
  session: {
    state: "starting" | "active" | "locked" | "ending" | "unknown";
    userSessionAvailable: boolean | null;
  };
  power: {
    state: "ac" | "battery" | "unknown";
    percent: number | null;
  };
  resources: {
    cpuLoadPercent: number | null;
    memoryTotalBytes: number | null;
    memoryAvailableBytes: number | null;
  };
}

export interface SystemStatusProvider {
  describe(): Promise<ProviderDescriptor>;
  readSnapshot(): Promise<AdapterResult<SystemStatusSnapshot>>;
}
```

The provider may omit unavailable measurements by returning `null`; it must not substitute demo values. The UI must distinguish unknown from zero. This provider has no setters and no power operation.

**Native implementation gate:** identify exact supported source/header interfaces for each field, validate permissions and semantics, then test on a real PureDarwin session. Until then the provider is unavailable.

## 6. Application inventory and launch provider

Inventory and launch are separate capabilities. A visible catalog entry does not prove that an application is installed, launchable, licensed for redistribution, or supported on the current architecture.

```ts
export interface ApplicationRecord {
  id: string;
  displayName: string;
  bundleIdentifier: string | null;
  version: string | null;
  installState: "installed" | "not-installed" | "unknown";
  launchState: "launchable" | "not-launchable" | "unknown";
  source: "system" | "user" | "northstar-catalog" | "unknown";
  architectureSupport: ("x86_64" | "arm64")[];
  licenseId: string | null;
}

export interface ApplicationInventoryProvider {
  describe(): Promise<ProviderDescriptor>;
  listInstalled(): Promise<AdapterResult<ApplicationRecord[]>>;
  launch?(applicationId: string): Promise<AdapterResult<{ requestId: string }>>;
}
```

Rules:

- `listInstalled` is read-only and must not install, update, repair, or remove anything.
- Catalog-only entries must be represented separately from installed applications.
- Do not infer an app's license from its publisher or package source. Store a verified SPDX identifier or an explicit unknown value.
- Launch remains unavailable until the exact application identity, launch mechanism, error reporting, and user-session behavior have been tested on PureDarwin.
- AppInstall is not treated as a package repository or app-store API.

**Native implementation gate:** inspect the pinned PureDarwin source and installed image for the actual application representation and launch mechanism. Validate Finder and `open` behavior without assuming undocumented flags or bundle conventions.

## 7. Window and desktop presentation provider

The initial contract is read-only. It does not assume that `neuswc` exposes a public control protocol for enumerating, moving, minimizing, maximizing, or closing windows.

```ts
export interface WindowRecord {
  id: string;
  applicationId: string | null;
  title: string | null;
  state: "normal" | "minimized" | "maximized" | "fullscreen" | "unknown";
  focused: boolean | null;
}

export interface DesktopPresentationProvider {
  describe(): Promise<ProviderDescriptor>;
  listWindows(): Promise<AdapterResult<WindowRecord[]>>;
  focusWindow?(windowId: string): Promise<AdapterResult<void>>;
  setWindowState?(
    windowId: string,
    state: "normal" | "minimized" | "maximized"
  ): Promise<AdapterResult<void>>;
}
```

Optional mutating methods must not be implemented or advertised until a supported compositor protocol or upstream extension point is identified and verified. No global input injection, undocumented IPC, process signaling, or window-manager scraping is an acceptable substitute.

Window-control placement (left-side controls), centered dock layout, and theme changes are presentation requirements, not proof of compositor APIs. First evaluate what Argon's documented theming can express. A replacement compositor is not in scope for this adapter milestone.

## 8. Power and session action provider

Power operations are intentionally separate from the read-only status provider.

```ts
export type SessionAction = "lock" | "log-out" | "restart" | "shut-down";

export interface UserConfirmation {
  confirmed: true;
  action: SessionAction;
  issuedAt: string;
  expiresAt: string;
  nonce: string;
}

export interface SessionActionRequest {
  action: SessionAction;
  confirmation: UserConfirmation;
  requestId: string;
}

export interface SessionActionProvider {
  describe(): Promise<ProviderDescriptor>;
  requestAction(
    request: SessionActionRequest
  ): Promise<AdapterResult<{ accepted: boolean; requestId: string }>>;
}
```

Rules:

1. The UI explains the exact action and consequences before confirmation.
2. Confirmation is action-bound, short-lived, single-use, and invalidated on user/session change.
3. The native service validates the request independently; a browser boolean is not authorization.
4. The provider returns only whether the request was accepted, not a fabricated claim that shutdown/restart completed.
5. No arbitrary command, caller-supplied executable, shell argument, or target path is accepted.
6. No automatic retry after timeout: the request may already have been accepted.
7. The UI remains disabled if the provider, authorization mechanism, or platform API is unverified.

**Native implementation gate:** establish the exact PureDarwin-supported shutdown/session mechanism, its authorization model, GUI-session semantics, and failure behavior from source and tests. No implementation is authorized by this contract alone.

## 9. Transport and process boundary

The contract is transport-neutral. XPC is a candidate only because PureDarwin documents launchd/XPC support. Before selecting it, verify the exact 2026.12 implementation, message types, service registration, audit/identity behavior, sandbox requirements, and checked-service authorization path.

A future implementation must:

- keep the unprivileged NORTHSTAR UI separate from privileged service code;
- expose only the typed operations in this contract;
- reject unknown message fields and unsupported contract versions;
- validate caller identity and session ownership;
- apply per-operation deadlines and payload limits;
- log security-relevant outcomes without logging secrets or authorization tokens;
- avoid storing long-lived authorization grants;
- fail closed if the service crashes or becomes unreachable.

A privileged service must not be introduced merely to make a UI control work. Read-only functionality should remain unprivileged wherever possible.

## 10. Deterministic test-provider requirements

Before a native provider is written, the NORTHSTAR UI must be testable with a deterministic mock provider. Mock data is test-only and must be labelled `simulated`.

Minimum contract test cases:

| Case | Expected result |
|---|---|
| Provider absent | UI shows unavailable; no retry loop |
| Unsupported architecture | Capability is unsupported; no fallback |
| Permission denied | UI explains permission state; no privilege escalation |
| Provider timeout | Structured timeout; stale data visibly marked |
| Malformed response | Rejected; no partial state mutation |
| Contract major mismatch | Connection rejected |
| Session changes during request | Request invalidated or returns stale-state error |
| Power confirmation missing/expired/replayed | Request rejected by provider |
| Provider crash during power request | Outcome reported unknown; no automatic retry |
| Mock provider active | UI visibly says simulated; native actions remain disabled |

No tests have been added or run in this milestone; this table is an acceptance specification.

## 11. Implementation sequence and acceptance gates

| Step | Work | Acceptance evidence |
|---|---|---|
| M2.1 | Add contract types and deterministic mock fixtures in a separate code change | Typecheck and contract tests pass; mock state visibly simulated |
| M2.2 | Inspect pinned PureDarwin source for status, application, compositor, launchd/XPC and power mechanisms | File paths, symbols, source revision, license, and API notes recorded |
| M2.3 | Implement unprivileged read-only status and application inventory adapters | x86_64 QEMU logs; permissions and error cases tested |
| M2.4 | Verify application launch and window integration | Real app launch and supported compositor protocol demonstrated |
| M2.5 | Design any privileged session helper | Threat model, authorization review, failure tests, explicit approval |
| M2.6 | Implement power actions only after M2.5 approval | Confirmation/replay tests and controlled QEMU power-cycle evidence |

Each code change is isolated and leaves the existing browser prototype intact. Do not advance a gate based on documentation alone.

## 12. Rollback

This document is additive. Reverting its single commit removes the proposed contract without changing runtime behavior. Any later provider implementation must be isolated behind capability negotiation and must be independently revertible. Never enable power controls by deleting UI guards or by falling back to shell commands.

## 13. Verification record

| Item | Status |
|---|---|
| PureDarwin release documentation reviewed | VERIFIED (documentation only) |
| Exact native API/header symbols inspected | INSUFFICIENT EVIDENCE |
| NORTHSTAR contract written | WRITTEN NOT RUN |
| Native provider implementation | NOT IMPLEMENTED |
| XPC transport selected or tested | NOT RUN |
| Compositor protocol verified | INSUFFICIENT EVIDENCE |
| Power authorization path verified | INSUFFICIENT EVIDENCE |
| Typecheck / lint / tests | NOT RUN |
| PureDarwin x86_64 QEMU test | NOT RUN |
| PureDarwin arm64-virt test | NOT RUN |
