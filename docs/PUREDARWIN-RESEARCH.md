# PureDarwin Platform Research

**Product:** NORTHSTAR Desktop  
**Research status:** DOCUMENTED NOT EXECUTED  
**Primary target:** PureDarwin 2026.12  
**Evidence reviewed:** Official PureDarwin release notes, status, releases, and project homepage, 2026-12-15.

## Verified upstream baseline

PureDarwin describes itself as a bootable operating system assembled from Apple's open-source Darwin releases plus community work for components needed to boot and use a complete system. Its 2026.12 release is based on Darwin 25.5.0 / XNU 12377 and reports macOS version 26.5 to programs querying the compatibility version. The release notes identify commit `24f00589e84cc911d6961633c03e34043744c4e5` and a release date of December 13, 2026.

Official sources:
- https://puredarwin.org/
- https://puredarwin.org/handbook/release-notes/2026.12.html
- https://puredarwin.org/handbook/status.html
- https://puredarwin.org/handbook/releases.html
- https://puredarwin.org/handbook/roadmap.html

## Release targets and status

The 2026.12 notes list x86_64 PC/laptop images, x86_64 QEMU images, arm64 QEMU minimal, and a Lenovo ThinkPad X13s arm64 image. The status page reports x86_64 as the most tested release target. The X13s is a supported real-hardware target; arm64 QEMU boots to a shell. Other arm64 hardware has varying levels of experimental support.

The release offers distinct image flavours, including Wayland desktop, NVIDIA 580 desktop, full, minimal, and arm64 variants. NORTHSTAR must select and pin one exact image/commit for each reproducible test; "PureDarwin supported" is not a sufficiently precise test target.

## Desktop substrate findings

PureDarwin 2026.12's release notes identify an Argon desktop on Wayland for the desktop image, with AMD, Intel, and nouveau graphics paths described for particular hardware. The release notes also describe WebKitGTK, audio components, launchd GUI/user domains, XPC, and ongoing Metal work. These are upstream capabilities and do not establish that NORTHSTAR has integrated them.

The existence of a Wayland-based PureDarwin image is significant: NORTHSTAR should first investigate integration with the actual PureDarwin desktop/session rather than assume it must supply a new compositor. Confirm whether the desired product is a shell/panel/workspace layer over Argon, or a replacement session, before selecting a compositor architecture.

## Security and release provenance

PureDarwin documents signed `SHA256SUMS` release manifests and a release-signing key, with verification instructions. It also documents that unstable Hydra builds are unsigned and not intended for machines users depend on. NORTHSTAR's acquisition workflow should verify the release signature and checksums before booting or testing an image.

The release notes state that the image includes Apple-origin components and third-party components; each component's licensing and source availability must be reviewed individually. Do not infer that all PureDarwin contents share one license.

## Build baseline

The release notes show a Nix build target for the Wayland image: `nix build .#hydraJobs.release.wayland`. This is an upstream build instruction, not a command executed by this repository session. Reproduce the build only in a suitable isolated environment and capture the exact revision, toolchain, logs, and output hashes.

## NORTHSTAR decisions

1. PureDarwin remains the primary OS target.
2. Treat 2026.12 as the initial research baseline, not a permanent pin; update only through a reviewed platform-upgrade record.
3. Prefer an initial NORTHSTAR shell integration over replacing the compositor/session.
4. Model graphics, input, audio, networking, power, notifications, launch, and package capabilities as independently discoverable services.
5. Never infer API availability from macOS compatibility version alone.
6. Keep platform capability discovery explicit; unsupported operations return structured unsupported/unavailable results.
7. Do not ship, flash, or install images as part of the desktop UI.

## Outstanding verification

- [ ] Pin and inspect the PureDarwin source tree and exact release manifest.
- [ ] Verify release signing key through the official out-of-band trust instructions.
- [ ] Build or obtain the signed 2026.12 image and verify checksum.
- [ ] Boot x86_64 QEMU and record console/session behavior.
- [ ] Verify Argon/Wayland integration and available shell extension points.
- [ ] Test graphics, input, audio, network, suspend/resume, shutdown, and application launch.
- [ ] Verify arm64 target separately; do not extrapolate from x86_64.
- [ ] Complete component-level license and source inventory.

## Status

All findings above are DOCUMENTED from upstream documentation. No PureDarwin image was downloaded, built, booted, or tested in this repository session. NORTHSTAR native integration remains NOT IMPLEMENTED.
