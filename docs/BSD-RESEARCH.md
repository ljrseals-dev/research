# BSD Architecture Research

**Product:** NORTHSTAR Desktop  
**Status:** DOCUMENTED NOT EXECUTED  
**Purpose:** Extract portable engineering principles and identify future platform-port boundaries. BSD-derived ancestry is not proof of binary, source, ABI, driver, or kernel compatibility.

## FreeBSD

Primary references:
- Handbook: https://docs.freebsd.org/en/books/handbook/book/
- Jails: https://docs.freebsd.org/en/books/handbook/jails/

FreeBSD provides a mature reference for system services, ports/packages, networking, storage, and process isolation. Its jail model extends filesystem confinement with controls over users, processes, and networking; VNET jails can receive isolated network stacks. These mechanisms are FreeBSD-specific interfaces and cannot be assumed available on Darwin.

NORTHSTAR use: study service lifecycle and isolation boundaries; consider a separate FreeBSD platform adapter only after a real port is approved and tested.

## OpenBSD

Primary references:
- pledge(2): https://man.openbsd.org/pledge
- unveil(2): https://man.openbsd.org/unveil

OpenBSD's `pledge(2)` constrains a process to a declared set of system-call promises. `unveil(2)` restricts filesystem visibility and permissions. These are concrete examples of reducing ambient authority and narrowing process capabilities. They are OpenBSD-specific system calls, not portable POSIX APIs.

NORTHSTAR use: adopt the design principle of declaring required capabilities and restricting filesystem/network access. Use Darwin-native sandbox facilities on PureDarwin only after their actual availability and semantics are verified; do not copy OpenBSD calls into a Darwin adapter.

## NetBSD

Primary references:
- Portability: https://www.netbsd.org/about/portability.html
- Ports: https://www.netbsd.org/ports/
- Cross-compilation guide: https://www.netbsd.org/docs/guide/en/chap-build.html

NetBSD documents a machine-dependent / machine-independent split in its architecture and driver organization. Its `build.sh` framework supports cross-building kernels and userland for target architectures. This is a useful design reference for separating hardware-specific code from portable logic.

NORTHSTAR use: keep platform-neutral contracts separate from OS-specific implementations, and make architecture/toolchain combinations explicit in build metadata.

## DragonFly BSD

Primary references:
- Project introduction: https://docs.dragonflybsd.org/user-guide/intro/
- HAMMER2: https://www.dragonflybsd.com/hammer/

DragonFly describes its distinct development direction from other BSD systems and highlights kernel synchronization/concurrency work and HAMMER2, a copy-on-write filesystem with snapshots and other features. These are research references, not proposed dependencies for the first NORTHSTAR release.

NORTHSTAR use: study concurrency, filesystem snapshots, and recovery concepts; do not adopt HAMMER2 or DragonFly kernel code without a separate feasibility and licensing review.

## Cross-BSD engineering rules

- POSIX is a portability baseline, not a guarantee that every extension behaves identically.
- Identify the exact origin and license of every reused file or component.
- Treat kernel interfaces, system calls, driver frameworks, service managers, package systems, and filesystem features as platform-specific until proven otherwise.
- Avoid compile-time platform guessing. Use explicit build targets and runtime capability reporting.
- Keep portable core logic free of direct platform calls.
- Use a capability interface that reports supported, unsupported, unavailable, and failed states distinctly.
- A FreeBSD driver that is adapted by PureDarwin's own compatibility layer is still not proof that arbitrary FreeBSD drivers can run on Darwin.

## Research conclusion

BSD should influence NORTHSTAR's modularity, privilege separation, portability discipline, service boundaries, and testing strategy. The first shipping platform remains PureDarwin. FreeBSD is the most plausible future full port candidate; OpenBSD, NetBSD, and DragonFly BSD are initially research/reference targets only.
