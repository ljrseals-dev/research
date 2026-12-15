# NORTHSTAR OS Compatibility Matrix

**Status:** Initial research matrix — NOT a compatibility certification.  
**Rule:** "Research" means the platform has not been tested by NORTHSTAR.

| Capability | PureDarwin 2026.12 | FreeBSD | OpenBSD | NetBSD | DragonFly BSD |
|---|---|---|---|---|---|
| Kernel integration | Darwin/XNU upstream; NORTHSTAR adapter not implemented | Separate kernel/ABI; no port | Separate kernel/ABI; no port | Separate kernel/ABI; no port | Separate kernel/ABI; no port |
| Desktop/session | Argon/Wayland release image documented; NORTHSTAR integration untested | Desktop ecosystem exists; NORTHSTAR untested | Desktop options require per-component review | Desktop options require per-component review | Desktop options require per-component review |
| Graphics | Release notes describe AMD/Intel/nouveau paths for specified targets; per-device validation required | Per-device driver validation required | Per-device driver validation required | Per-device driver validation required | Per-device driver validation required |
| Audio | Upstream audio components documented; NORTHSTAR untested | Research | Research | Research | Research |
| Networking | Upstream networking and selected drivers documented; hardware matrix required | Mature native stack; NORTHSTAR untested | Native stack; NORTHSTAR untested | Native stack; NORTHSTAR untested | Native stack; NORTHSTAR untested |
| Packaging | PureDarwin image/build mechanisms documented; NORTHSTAR packaging absent | pkg/Ports reference; no NORTHSTAR packages | pkg_add/ports reference; no NORTHSTAR packages | pkgsrc reference; no NORTHSTAR packages | dports reference; no NORTHSTAR packages |
| Security | Darwin security frameworks/sandbox components described upstream; NORTHSTAR integration absent | Jails reference; no adapter | pledge/unveil reference; no adapter | Platform security mechanisms require review | Platform security mechanisms require review |
| Local AI integration | No NORTHSTAR service connection | Not tested | Not tested | Not tested | Not tested |
| NORTHSTAR native shell | Not implemented | Not implemented | Not implemented | Not implemented | Not implemented |
| Boot-to-desktop acceptance | Not tested by NORTHSTAR | Not tested | Not tested | Not tested | Not tested |

## Evidence notes

- PureDarwin 2026.12 platform details: https://puredarwin.org/handbook/release-notes/2026.12.html
- PureDarwin current status: https://puredarwin.org/handbook/status.html
- FreeBSD jails: https://docs.freebsd.org/en/books/handbook/jails/
- OpenBSD pledge: https://man.openbsd.org/pledge
- OpenBSD unveil: https://man.openbsd.org/unveil
- NetBSD portability: https://www.netbsd.org/about/portability.html
- NetBSD cross-compilation: https://www.netbsd.org/docs/guide/en/chap-build.html
- DragonFly overview: https://docs.dragonflybsd.org/user-guide/intro/
- DragonFly HAMMER2: https://www.dragonflybsd.com/hammer/

## Promotion criteria

A cell may be promoted from research to verified only when the repository records:
1. Exact OS release and architecture.
2. Exact NORTHSTAR commit and build configuration.
3. Hardware or VM identity.
4. Build logs and test output.
5. Relevant upstream component versions and licenses.
6. Known limitations and reproducible steps.

No platform compatibility is claimed by this initial matrix.
