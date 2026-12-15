# Organization master inventory

Account: [ljrseals-dev](https://github.com/ljrseals-dev) (GitHub **user**, not an organization). Display name: Lewis James Seals Jr. Account created 2026-10-14. Public repositories returned by `GET /user/repos?affiliation=owner` with full pagination: **335**. Private: **0**. Forks: **0**. Archived: **0**. Stars observed on the listing: see per-repo field (the listing used for this file stores `stars`).

Inspection date: 2026-12-15 UTC. Method: GitHub REST via `gh api`. Recursive git trees on the default branch. One repository, `improved-tribble`, is empty (HTTP 409). No repository files were modified. No builds or tests were executed by this investigation.

**Class** is confirmed only when the basis says `source or targeted read`. Every other class is a **tree heuristic** from the name, description, top-level paths, and extensions. Do not treat heuristic classes as audited purpose.

## Coverage counts

- Repositories discovered: 335
- Trees retrieved: 334
- Empty or tree error: 1
- Basis `source or targeted read`: 39
- Basis `tree heuristic`: 296
- Repos with at least one `.github/workflows` file: 99
- Repos with at least one path classified as a test file by name: 215
- Open pull requests (search `user:ljrseals-dev is:pr is:open`): 142
- All pull requests (search `is:pr`): 635
- Open issues (search `is:issue is:open`): 9
- Closed issues (search `is:issue is:closed`): 1

Issue search counts issues only (`is:issue`), not pull requests. Pull-request search is separate. These are GitHub search totals, not a manual count of every thread.

## License field (GitHub SPDX)

- MIT: 296
- NOASSERTION: 28
- none: 7
- Apache-2.0: 2
- MPL-2.0: 1
- BSL-1.0: 1

A GitHub SPDX of `NOASSERTION` means the API did not map a license. Some of those repos still contain a `LICENSE` file (apple-cider is Apache-2.0 text with SPDX `NOASSERTION`).

## Primary language (GitHub linguist)

- Python: 165
- C++: 74
- HTML: 36
- none: 24
- JavaScript: 9
- C: 8
- Shell: 8
- TypeScript: 3
- Assembly: 3
- C#: 1
- TeX: 1
- Dart: 1
- Rust: 1
- Verilog: 1

## Provisional class counts

These counts are **not** a product census. The heuristic matches substrings in the name, description, and top-level paths. `boot` and `kernel` inside a description are enough to land in "Operating system / virtualization" even when the repository was not line-reviewed (`display-driver`, `Five-Nines`, `fudd`, `embedded-suite`, `Silica-Host-2`, `Game-Asset-Pipeline`). The audio bucket is inflated the same way. Confirmed purpose is only in the rows whose basis is `source or targeted read`, and in the narrative reports.

- Audio software: 106
- AI/ML model or infrastructure: 37
- Graphics or game: 34
- Experimental project: 31
- Application or library (Python): 30
- Documentation: 15
- Application (JavaScript/TypeScript): 15
- Library or application (C/C++): 12
- Application (static HTML): 10
- Operating system / virtualization: 6
- Archive (zip or binary drop): 5
- Security software: 3
- AI/ML application: 2
- Archive (zip drop): 2
- Framework (Python agent kernel, not a host OS): 1
- Duplicate of Agentic-OS main: 1
- Library (approval gate): 1
- Application / agent orchestrator: 1
- Research prototype (software VM / DOS sim): 1
- Virtualization (Linux KVM VMM): 1
- Archive (zip delivery): 1
- Documentation (book): 1
- Research prototype (MCS-4 simulator): 1
- Research prototype (AArch64 functional sim): 1
- Archive (binary zip drop, source not expanded): 1
- Library (numeric DSL, not a firewall): 1
- AI/ML research (NumPy image models, not bare metal): 1
- Empty repository: 1
- Security software (service poller): 1
- Security software (scoped tool search harness): 1
- Audio software (single Python file): 1
- Developer tooling (webhook verifier): 1
- Security / admin toolkit (not an OS): 1
- Developer tooling (patch package): 1
- Security / admin toolkit snapshot: 1
- Application (local webmail): 1
- Security observation module: 1
- Security auditor: 1
- AI/ML + documentation: 1
- Graphics / rendering: 1
- Security software (detect-and-review): 1

## Full register

| Repository | Provisional class | Basis | Lang | KB | Blobs | Test paths | Workflows | License | Pushed | Default branch |
|---|---|---|---|---:|---:|---:|---:|---|---|---|
| [100-trees](https://github.com/ljrseals-dev/100-trees) | Graphics or game | tree heuristic | Python | 110 | 37 | 13 | 1 | MIT | 2026-12-07 | main |
| [2D-Parallax](https://github.com/ljrseals-dev/2D-Parallax) | Graphics or game | tree heuristic | JavaScript | 11 | 11 | 0 | 0 | MIT | 2026-12-13 | main |
| [5-Senses](https://github.com/ljrseals-dev/5-Senses) | AI/ML application | source or targeted read | Python | 2883 | 125 | 29 | 2 | MIT | 2026-12-14 | main |
| [5-Senses--defensive-harness](https://github.com/ljrseals-dev/5-Senses--defensive-harness) | Audio software | tree heuristic | Python | 203 | 74 | 9 | 1 | MIT | 2026-12-04 | main |
| [5-Senses-DualBrain](https://github.com/ljrseals-dev/5-Senses-DualBrain) | AI/ML model or infrastructure | tree heuristic | Python | 1243 | 25 | 3 | 0 | MIT | 2026-12-11 | main |
| [5-Senses-LeWM](https://github.com/ljrseals-dev/5-Senses-LeWM) | AI/ML model or infrastructure | tree heuristic | Python | 114 | 40 | 8 | 1 | NOASSERTION | 2026-12-14 | main |
| [5-Senses-Video-Analyst](https://github.com/ljrseals-dev/5-Senses-Video-Analyst) | AI/ML model or infrastructure | tree heuristic | Python | 29 | 25 | 1 | 0 | MIT | 2026-11-26 | main |
| [64-base-encoder](https://github.com/ljrseals-dev/64-base-encoder) | Application or library (Python) | tree heuristic | Python | 6 | 5 | 0 | 0 | MIT | 2026-12-01 | main |
| [64base-decoder](https://github.com/ljrseals-dev/64base-decoder) | Experimental project | tree heuristic | Python | 5 | 3 | 0 | 0 | MIT | 2026-12-01 | main |
| [accursed-specter](https://github.com/ljrseals-dev/accursed-specter) | Application (static HTML) | tree heuristic | HTML | 44 | 9 | 1 | 0 | MIT | 2026-10-31 | main |
| [aetherion-studio](https://github.com/ljrseals-dev/aetherion-studio) | Audio software | tree heuristic | Python | 7632 | 111 | 27 | 1 | MIT | 2026-12-14 | main |
| [Agentic-OS](https://github.com/ljrseals-dev/Agentic-OS) | Framework (Python agent kernel, not a host OS) | source or targeted read | Python | 108 | 53 | 2 | 1 | MIT | 2026-12-07 | main |
| [agentic-os-fork--worker](https://github.com/ljrseals-dev/agentic-os-fork--worker) | Duplicate of Agentic-OS main | source or targeted read | Python | 74 | 53 | 2 | 1 | MIT | 2026-12-09 | main |
| [Agentic-OS-Gate](https://github.com/ljrseals-dev/Agentic-OS-Gate) | Library (approval gate) | source or targeted read | Python | 15 | 5 | 1 | 0 | MIT | 2026-12-06 | main |
| [Agentic-Weather](https://github.com/ljrseals-dev/Agentic-Weather) | Audio software | tree heuristic | C++ | 9 | 4 | 0 | 1 | MIT | 2026-11-26 | main |
| [AI-YOGA](https://github.com/ljrseals-dev/AI-YOGA) | Audio software | tree heuristic | Python | 149 | 19 | 1 | 0 | MIT | 2026-11-27 | main |
| [alarming-spooky-mausoleum](https://github.com/ljrseals-dev/alarming-spooky-mausoleum) | Application (static HTML) | tree heuristic | HTML | 43 | 9 | 2 | 0 | - | 2026-10-31 | main |
| [analog-character-DSP](https://github.com/ljrseals-dev/analog-character-DSP) | Audio software | tree heuristic | C++ | 15 | 13 | 1 | 0 | MIT | 2026-11-16 | main |
| [angel-knight-rig](https://github.com/ljrseals-dev/angel-knight-rig) | Graphics or game | tree heuristic | Python | 23 | 7 | 0 | 0 | MIT | 2026-12-14 | main |
| [AOC-Magic-Studio-Standalone-Edition-5.1.0](https://github.com/ljrseals-dev/AOC-Magic-Studio-Standalone-Edition-5.1.0) | Archive (zip or binary drop) | tree heuristic | Python | 117 | 7 | 0 | 0 | MIT | 2026-10-25 | main |
| [apple-cider](https://github.com/ljrseals-dev/apple-cider) | Application / agent orchestrator | source or targeted read | Python | 63 | 41 | 6 | 1 | NOASSERTION | 2026-12-15 | main |
| [Attorney](https://github.com/ljrseals-dev/Attorney) | Experimental project | tree heuristic | Python | 8 | 4 | 1 | 0 | MIT | 2026-11-29 | main |
| [audio-jackhammer](https://github.com/ljrseals-dev/audio-jackhammer) | Audio software | tree heuristic | C# | 1186 | 94 | 1 | 0 | MIT | 2026-10-26 | main |
| [audio-jackhammer-preview](https://github.com/ljrseals-dev/audio-jackhammer-preview) | Audio software | tree heuristic | JavaScript | 22 | 18 | 1 | 0 | MIT | 2026-10-26 | main |
| [Aura-G-Adapter](https://github.com/ljrseals-dev/Aura-G-Adapter) | Audio software | tree heuristic | Python | 1401 | 29 | 1 | 0 | MIT | 2026-11-26 | main |
| [Aura-V](https://github.com/ljrseals-dev/Aura-V) | Audio software | tree heuristic | Python | 28 | 19 | 2 | 0 | NOASSERTION | 2026-11-26 | main |
| [automatic-octo-carnival](https://github.com/ljrseals-dev/automatic-octo-carnival) | Audio software | tree heuristic | Python | 5047 | 99 | 10 | 0 | MIT | 2026-10-25 | main |
| [basic-maths](https://github.com/ljrseals-dev/basic-maths) | Application or library (Python) | tree heuristic | TeX | 53 | 17 | 0 | 2 | MIT | 2026-11-23 | main |
| [BiggieFlow](https://github.com/ljrseals-dev/BiggieFlow) | AI/ML model or infrastructure | tree heuristic | Python | 17 | 13 | 3 | 0 | MIT | 2026-12-11 | main |
| [black-church](https://github.com/ljrseals-dev/black-church) | Audio software | tree heuristic | Python | 98 | 8 | 0 | 0 | MIT | 2026-11-09 | main |
| [black-man](https://github.com/ljrseals-dev/black-man) | Experimental project | tree heuristic | Python | 1329 | 13 | 0 | 0 | MIT | 2026-12-10 | main |
| [blackface-compressor](https://github.com/ljrseals-dev/blackface-compressor) | Audio software | tree heuristic | C++ | 2136 | 46 | 3 | 0 | MIT | 2026-11-06 | main |
| [BlackoutStreet-Hammer](https://github.com/ljrseals-dev/BlackoutStreet-Hammer) | Graphics or game | tree heuristic | C++ | 258 | 76 | 2 | 1 | MIT | 2026-12-11 | main |
| [BlackoutStreet-Hammer-Minigame](https://github.com/ljrseals-dev/BlackoutStreet-Hammer-Minigame) | Graphics or game | tree heuristic | C++ | 1157 | 133 | 9 | 1 | MIT | 2026-12-12 | main |
| [blowtorch](https://github.com/ljrseals-dev/blowtorch) | Audio software | tree heuristic | HTML | 114 | 11 | 3 | 0 | MIT | 2026-11-06 | main |
| [BOOKS](https://github.com/ljrseals-dev/BOOKS) | Graphics or game | tree heuristic | Python | 16 | 13 | 1 | 0 | MIT | 2026-11-24 | main |
| [boy-scouts-agent-audit](https://github.com/ljrseals-dev/boy-scouts-agent-audit) | Documentation | source or targeted read | - | 154 | 18 | 0 | 0 | MIT | 2026-12-10 | main |
| [Bricks-64](https://github.com/ljrseals-dev/Bricks-64) | Research prototype (software VM / DOS sim) | source or targeted read | C | 295 | 15 | 0 | 0 | MIT | 2026-12-01 | main |
| [BRICKS-64-MicroVM](https://github.com/ljrseals-dev/BRICKS-64-MicroVM) | Virtualization (Linux KVM VMM) | source or targeted read | C++ | 158 | 67 | 8 | 1 | MIT | 2026-12-11 | main |
| [Bricks-64-Monster-Baseline](https://github.com/ljrseals-dev/Bricks-64-Monster-Baseline) | Archive (zip delivery) | source or targeted read | - | 5155 | 28 | 0 | 0 | MIT | 2026-11-30 | main |
| [Bricks-64-OS-Rehersal](https://github.com/ljrseals-dev/Bricks-64-OS-Rehersal) | Experimental project | source or targeted read | Python | 92 | 28 | 2 | 0 | MIT | 2026-12-01 | main |
| [Bricks-64-OS-Rehersal-Additions](https://github.com/ljrseals-dev/Bricks-64-OS-Rehersal-Additions) | Application or library (Python) | tree heuristic | Python | 74 | 41 | 12 | 0 | MIT | 2026-12-01 | main |
| [Bricks-Rehearsal-Operating-System](https://github.com/ljrseals-dev/Bricks-Rehearsal-Operating-System) | Experimental project | source or targeted read | Python | 1090 | 70 | 13 | 0 | MIT | 2026-12-01 | main |
| [brute-genius-bench](https://github.com/ljrseals-dev/brute-genius-bench) | Application or library (Python) | tree heuristic | Python | 22 | 24 | 0 | 0 | MIT | 2026-11-17 | main |
| [bug-free-rotary-phone](https://github.com/ljrseals-dev/bug-free-rotary-phone) | Application or library (Python) | tree heuristic | Python | 181 | 38 | 0 | 0 | NOASSERTION | 2026-10-25 | main |
| [bug-tracer](https://github.com/ljrseals-dev/bug-tracer) | Graphics or game | tree heuristic | C++ | 95 | 40 | 14 | 0 | NOASSERTION | 2026-12-10 | main |
| [Building-an-Agentic-Operating-System](https://github.com/ljrseals-dev/Building-an-Agentic-Operating-System) | Documentation (book) | source or targeted read | Python | 5699 | 63 | 0 | 0 | NOASSERTION | 2026-12-06 | main |
| [business-plan](https://github.com/ljrseals-dev/business-plan) | Application or library (Python) | tree heuristic | Python | 54 | 46 | 1 | 1 | NOASSERTION | 2026-11-07 | main |
| [cartoon-episode-maker](https://github.com/ljrseals-dev/cartoon-episode-maker) | Experimental project | tree heuristic | C++ | 12 | 9 | 1 | 0 | MIT | 2026-12-06 | main |
| [cautious-fortnight](https://github.com/ljrseals-dev/cautious-fortnight) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 71 | 14 | 3 | 0 | MIT | 2026-11-02 | main |
| [cautious-octo-memory](https://github.com/ljrseals-dev/cautious-octo-memory) | Application or library (Python) | tree heuristic | Python | 37 | 14 | 1 | 0 | MIT | 2026-11-02 | main |
| [cautious-octo-train](https://github.com/ljrseals-dev/cautious-octo-train) | Experimental project | tree heuristic | Dart | 21 | 26 | 1 | 1 | MIT | 2026-11-02 | main |
| [cautious-tribble](https://github.com/ljrseals-dev/cautious-tribble) | Experimental project | tree heuristic | Python | 6762 | 6 | 0 | 0 | MIT | 2026-11-05 | main |
| [caverned-spooky-owl](https://github.com/ljrseals-dev/caverned-spooky-owl) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 50 | 11 | 2 | 0 | MIT | 2026-10-31 | main |
| [chip-4004](https://github.com/ljrseals-dev/chip-4004) | Research prototype (MCS-4 simulator) | source or targeted read | Python | 10 | 4 | 0 | 0 | MIT | 2026-11-16 | main |
| [church](https://github.com/ljrseals-dev/church) | Audio software | tree heuristic | Python | 146 | 7 | 0 | 0 | MIT | 2026-11-09 | main |
| [Cipherforge](https://github.com/ljrseals-dev/Cipherforge) | AI/ML model or infrastructure | tree heuristic | Python | 47 | 16 | 3 | 0 | MIT | 2026-11-28 | main |
| [Circuitforge](https://github.com/ljrseals-dev/Circuitforge) | Audio software | tree heuristic | Python | 53 | 33 | 4 | 0 | MIT | 2026-12-03 | main |
| [Coding-agent](https://github.com/ljrseals-dev/Coding-agent) | Graphics or game | tree heuristic | C++ | 124 | 67 | 3 | 1 | NOASSERTION | 2026-11-29 | main |
| [Compression-Progress-AI](https://github.com/ljrseals-dev/Compression-Progress-AI) | Documentation | tree heuristic | C++ | 1188 | 14 | 0 | 0 | NOASSERTION | 2026-11-25 | main |
| [Cortex.lattice](https://github.com/ljrseals-dev/Cortex.lattice) | AI/ML model or infrastructure | tree heuristic | Python | 140 | 49 | 5 | 1 | MIT | 2026-12-07 | main |
| [CPU](https://github.com/ljrseals-dev/CPU) | Research prototype (AArch64 functional sim) | source or targeted read | C++ | 166 | 27 | 7 | 1 | MIT | 2026-11-25 | main |
| [crate-smash](https://github.com/ljrseals-dev/crate-smash) | Application (static HTML) | tree heuristic | HTML | 6 | 8 | 1 | 0 | MIT | 2026-12-15 | main |
| [crispy-broccoli](https://github.com/ljrseals-dev/crispy-broccoli) | Audio software | tree heuristic | Python | 104 | 68 | 8 | 0 | MIT | 2026-10-25 | main |
| [Crystal-Codec-Newton](https://github.com/ljrseals-dev/Crystal-Codec-Newton) | Archive (binary zip drop, source not expanded) | source or targeted read | - | 330 | 7 | 0 | 0 | MIT | 2026-10-25 | main |
| [curly-system](https://github.com/ljrseals-dev/curly-system) | Audio software | tree heuristic | Python | 290 | 41 | 4 | 0 | MIT | 2026-11-08 | main |
| [CutSceneForge](https://github.com/ljrseals-dev/CutSceneForge) | Graphics or game | tree heuristic | C++ | 38 | 4 | 0 | 0 | MIT | 2026-12-06 | main |
| [DarkMind-Vocoder](https://github.com/ljrseals-dev/DarkMind-Vocoder) | Audio software | tree heuristic | Python | 25 | 4 | 0 | 0 | MIT | 2026-11-10 | main |
| [Dawchecker](https://github.com/ljrseals-dev/Dawchecker) | Audio software | tree heuristic | C++ | 674 | 66 | 3 | 2 | MIT | 2026-11-21 | main |
| [DawChecker_Security](https://github.com/ljrseals-dev/DawChecker_Security) | Audio software | tree heuristic | Python | 45 | 27 | 1 | 0 | Apache-2.0 | 2026-11-22 | main |
| [didactic-bassoon](https://github.com/ljrseals-dev/didactic-bassoon) | Application (JavaScript/TypeScript) | tree heuristic | TypeScript | 2573 | 102 | 1 | 0 | MIT | 2026-11-02 | main |
| [didactic-journey](https://github.com/ljrseals-dev/didactic-journey) | Experimental project | tree heuristic | - | 1 | 1 | 0 | 0 | MIT | 2026-12-09 | main |
| [didactic-waddle](https://github.com/ljrseals-dev/didactic-waddle) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 73 | 10 | 1 | 0 | - | 2026-11-02 | main |
| [display-driver](https://github.com/ljrseals-dev/display-driver) | Operating system / virtualization | tree heuristic | Assembly | 1031 | 18 | 0 | 1 | MIT | 2026-12-03 | main |
| [DNS](https://github.com/ljrseals-dev/DNS) | Audio software | tree heuristic | Python | 109 | 24 | 3 | 1 | MIT | 2026-11-29 | main |
| [DualBrain](https://github.com/ljrseals-dev/DualBrain) | AI/ML model or infrastructure | tree heuristic | Python | 13 | 16 | 2 | 0 | MIT | 2026-12-11 | main |
| [effective-chainsaw](https://github.com/ljrseals-dev/effective-chainsaw) | Audio software | tree heuristic | Python | 9 | 7 | 0 | 0 | MIT | 2026-11-04 | main |
| [effective-octo-system](https://github.com/ljrseals-dev/effective-octo-system) | Audio software | tree heuristic | Python | 42 | 4 | 1 | 0 | - | 2026-10-25 | main |
| [ElevenX](https://github.com/ljrseals-dev/ElevenX) | Audio software | tree heuristic | Python | 1477 | 40 | 11 | 2 | MIT | 2026-12-11 | main |
| [embedded-suite](https://github.com/ljrseals-dev/embedded-suite) | Operating system / virtualization | tree heuristic | C | 49 | 25 | 2 | 0 | MIT | 2026-12-11 | main |
| [engine-mcp](https://github.com/ljrseals-dev/engine-mcp) | Graphics or game | tree heuristic | C++ | 205 | 16 | 1 | 2 | MIT | 2026-12-10 | main |
| [equal-3](https://github.com/ljrseals-dev/equal-3) | Audio software | tree heuristic | Python | 19 | 14 | 3 | 0 | MIT | 2026-12-14 | main |
| [Equation-Solver-TI-84-Companion](https://github.com/ljrseals-dev/Equation-Solver-TI-84-Companion) | Audio software | tree heuristic | Python | 20 | 14 | 2 | 0 | MIT | 2026-12-10 | main |
| [Equation-Solver-v2](https://github.com/ljrseals-dev/Equation-Solver-v2) | Audio software | tree heuristic | Python | 134 | 24 | 5 | 2 | MIT | 2026-12-12 | main |
| [ergo-mini](https://github.com/ljrseals-dev/ergo-mini) | Audio software | tree heuristic | Python | 4670 | 11 | 0 | 0 | MIT | 2026-12-08 | main |
| [ETG](https://github.com/ljrseals-dev/ETG) | Documentation | tree heuristic | Python | 15 | 7 | 0 | 0 | MIT | 2026-11-23 | main |
| [expert-lamp](https://github.com/ljrseals-dev/expert-lamp) | Audio software | tree heuristic | Python | 18 | 19 | 5 | 0 | NOASSERTION | 2026-10-25 | main |
| [expert-octo-umbrella](https://github.com/ljrseals-dev/expert-octo-umbrella) | Experimental project | tree heuristic | - | 63 | 8 | 0 | 0 | MIT | 2026-11-02 | main |
| [Eyesore](https://github.com/ljrseals-dev/Eyesore) | Application or library (Python) | tree heuristic | C++ | 6716 | 44 | 6 | 1 | MIT | 2026-11-15 | main |
| [facade](https://github.com/ljrseals-dev/facade) | AI/ML model or infrastructure | tree heuristic | Python | 20 | 27 | 2 | 0 | MIT | 2026-12-13 | main |
| [fantastic-guacamole](https://github.com/ljrseals-dev/fantastic-guacamole) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 65 | 12 | 2 | 0 | MIT | 2026-11-01 | main |
| [fantastic-octo-spork](https://github.com/ljrseals-dev/fantastic-octo-spork) | Audio software | tree heuristic | Python | 7056 | 19 | 1 | 0 | MIT | 2026-10-25 | main |
| [fast-weights](https://github.com/ljrseals-dev/fast-weights) | AI/ML model or infrastructure | tree heuristic | Python | 661 | 30 | 5 | 0 | MIT | 2026-12-03 | main |
| [fictional-winner](https://github.com/ljrseals-dev/fictional-winner) | Security software | tree heuristic | Python | 109 | 49 | 17 | 1 | MIT | 2026-11-04 | main |
| [Fight-Game](https://github.com/ljrseals-dev/Fight-Game) | AI/ML model or infrastructure | tree heuristic | C++ | 30 | 40 | 4 | 0 | MIT | 2026-12-07 | main |
| [Five-Nines](https://github.com/ljrseals-dev/Five-Nines) | Operating system / virtualization | tree heuristic | C++ | 139 | 32 | 4 | 1 | MIT | 2026-12-11 | main |
| [five-senses-ext](https://github.com/ljrseals-dev/five-senses-ext) | AI/ML model or infrastructure | tree heuristic | Python | 22 | 20 | 1 | 0 | MIT | 2026-12-11 | main |
| [flow-school](https://github.com/ljrseals-dev/flow-school) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 210 | 16 | 3 | 0 | MIT | 2026-11-07 | main |
| [Foreground](https://github.com/ljrseals-dev/Foreground) | Audio software | tree heuristic | Python | 9287 | 39 | 1 | 1 | MIT | 2026-12-09 | main |
| [Frontline](https://github.com/ljrseals-dev/Frontline) | Audio software | tree heuristic | C++ | 13 | 9 | 1 | 1 | MIT | 2026-12-14 | main |
| [fudd](https://github.com/ljrseals-dev/fudd) | Operating system / virtualization | tree heuristic | Assembly | 44 | 23 | 3 | 0 | NOASSERTION | 2026-12-05 | main |
| [fuzzy-happiness](https://github.com/ljrseals-dev/fuzzy-happiness) | Audio software | tree heuristic | Python | 102 | 40 | 3 | 0 | MIT | 2026-10-25 | main |
| [fuzzy-octo-lamp](https://github.com/ljrseals-dev/fuzzy-octo-lamp) | Audio software | tree heuristic | Python | 21553 | 19 | 1 | 0 | MIT | 2026-10-28 | main |
| [fw-rule-compiler](https://github.com/ljrseals-dev/fw-rule-compiler) | Library (numeric DSL, not a firewall) | source or targeted read | Python | 10 | 8 | 1 | 0 | MIT | 2026-12-03 | main |
| [Game-Asset-Pipeline](https://github.com/ljrseals-dev/Game-Asset-Pipeline) | Operating system / virtualization | tree heuristic | Python | 17 | 13 | 1 | 0 | MIT | 2026-12-14 | main |
| [Game-Chatbot](https://github.com/ljrseals-dev/Game-Chatbot) | Graphics or game | tree heuristic | C++ | 137 | 18 | 1 | 0 | MIT | 2026-12-14 | main |
| [Game-chip](https://github.com/ljrseals-dev/Game-chip) | Graphics or game | tree heuristic | C++ | 36 | 16 | 1 | 0 | MIT | 2026-12-04 | main |
| [game-engine-docs](https://github.com/ljrseals-dev/game-engine-docs) | AI/ML model or infrastructure | tree heuristic | C++ | 339 | 69 | 8 | 2 | MIT | 2026-12-14 | main |
| [game-engine-file-links](https://github.com/ljrseals-dev/game-engine-file-links) | Graphics or game | tree heuristic | - | 5961 | 9 | 0 | 0 | MIT | 2026-12-15 | main |
| [game-engine-files](https://github.com/ljrseals-dev/game-engine-files) | Graphics or game | tree heuristic | C++ | 4085 | 126 | 18 | 0 | MIT | 2026-12-13 | main |
| [game-engine-prompt-links](https://github.com/ljrseals-dev/game-engine-prompt-links) | AI/ML model or infrastructure | tree heuristic | - | 37 | 11 | 0 | 0 | MIT | 2026-12-11 | main |
| [game-maths](https://github.com/ljrseals-dev/game-maths) | Graphics or game | tree heuristic | C++ | 21 | 10 | 0 | 0 | MIT | 2026-12-05 | main |
| [gan-singing-lab](https://github.com/ljrseals-dev/gan-singing-lab) | Audio software | tree heuristic | Python | 133 | 21 | 2 | 1 | MIT | 2026-11-30 | main |
| [generative-systems](https://github.com/ljrseals-dev/generative-systems) | Audio software | tree heuristic | Python | 2443 | 12 | 0 | 0 | MIT | 2026-11-09 | main |
| [genius-brain](https://github.com/ljrseals-dev/genius-brain) | Audio software | tree heuristic | Python | 47 | 36 | 7 | 0 | MIT | 2026-12-13 | main |
| [Gibbs-bare-metal](https://github.com/ljrseals-dev/Gibbs-bare-metal) | AI/ML research (NumPy image models, not bare metal) | source or targeted read | Python | 19 | 12 | 1 | 0 | MIT | 2026-11-27 | main |
| [Github-Zip-Download](https://github.com/ljrseals-dev/Github-Zip-Download) | Experimental project | tree heuristic | C++ | 15 | 6 | 0 | 0 | MIT | 2026-12-06 | main |
| [GNU](https://github.com/ljrseals-dev/GNU) | AI/ML model or infrastructure | tree heuristic | C | 23 | 37 | 21 | 1 | MIT | 2026-12-05 | main |
| [God-Hand](https://github.com/ljrseals-dev/God-Hand) | Application or library (Python) | tree heuristic | Python | 245 | 50 | 7 | 1 | MIT | 2026-12-01 | main |
| [grim-skull](https://github.com/ljrseals-dev/grim-skull) | Experimental project | tree heuristic | HTML | 40 | 5 | 0 | 0 | MIT | 2026-10-31 | main |
| [gsynth](https://github.com/ljrseals-dev/gsynth) | Audio software | tree heuristic | C++ | 42 | 15 | 1 | 0 | MIT | 2026-12-13 | main |
| [hallowed-cauldron](https://github.com/ljrseals-dev/hallowed-cauldron) | Experimental project | tree heuristic | HTML | 23 | 7 | 1 | 0 | MIT | 2026-10-31 | main |
| [HarmoniaCodec](https://github.com/ljrseals-dev/HarmoniaCodec) | Audio software | tree heuristic | Python | 663 | 14 | 3 | 1 | NOASSERTION | 2026-12-11 | main |
| [HarmoniaCodec-Music](https://github.com/ljrseals-dev/HarmoniaCodec-Music) | Audio software | tree heuristic | Python | 3032 | 36 | 6 | 1 | NOASSERTION | 2026-12-11 | main |
| [HarmoniaTalkbox](https://github.com/ljrseals-dev/HarmoniaTalkbox) | Audio software | tree heuristic | Python | 467 | 15 | 2 | 0 | MIT | 2026-11-12 | main |
| [heka-phoneme](https://github.com/ljrseals-dev/heka-phoneme) | Audio software | tree heuristic | HTML | 1320 | 13 | 0 | 0 | MIT | 2026-11-14 | main |
| [helix-bench](https://github.com/ljrseals-dev/helix-bench) | Archive (zip or binary drop) | tree heuristic | HTML | 1257 | 4 | 0 | 0 | MIT | 2026-11-07 | main |
| [hierarchical-memory-agent](https://github.com/ljrseals-dev/hierarchical-memory-agent) | Application or library (Python) | tree heuristic | Python | 67 | 16 | 1 | 0 | MIT | 2026-12-14 | main |
| [homebrew](https://github.com/ljrseals-dev/homebrew) | Documentation | tree heuristic | HTML | 12 | 4 | 0 | 0 | MIT | 2026-12-15 | main |
| [hush-core](https://github.com/ljrseals-dev/hush-core) | Archive (zip drop) | source or targeted read | - | 483 | 11 | 0 | 0 | MIT | 2026-10-25 | main |
| [HUSH-Cosmic-Studio-Sculptor-Observatory-and-Archive-Engine](https://github.com/ljrseals-dev/HUSH-Cosmic-Studio-Sculptor-Observatory-and-Archive-Engine) | Audio software | tree heuristic | C++ | 7900 | 159 | 33 | 2 | MIT | 2026-11-17 | main |
| [hush-daw](https://github.com/ljrseals-dev/hush-daw) | Audio software | source or targeted read | C++ | 9649 | 239 | 31 | 6 | - | 2026-11-01 | main |
| [hush-modules](https://github.com/ljrseals-dev/hush-modules) | Archive (zip drop) | source or targeted read | - | 215 | 5 | 0 | 0 | MIT | 2026-10-25 | main |
| [hush-processor](https://github.com/ljrseals-dev/hush-processor) | Audio software | source or targeted read | C++ | 7992 | 145 | 6 | 1 | NOASSERTION | 2026-11-17 | main |
| [ib-study-app](https://github.com/ljrseals-dev/ib-study-app) | Application (JavaScript/TypeScript) | tree heuristic | JavaScript | 63 | 29 | 5 | 1 | MIT | 2026-11-19 | main |
| [ideal-fishstick](https://github.com/ljrseals-dev/ideal-fishstick) | Audio software | tree heuristic | Python | 23 | 14 | 0 | 0 | MIT | 2026-10-28 | main |
| [iem-fenwal-dac-emulation](https://github.com/ljrseals-dev/iem-fenwal-dac-emulation) | AI/ML model or infrastructure | tree heuristic | C++ | 33246 | 35 | 1 | 0 | NOASSERTION | 2026-11-07 | main |
| [impossible-bottle](https://github.com/ljrseals-dev/impossible-bottle) | Audio software | tree heuristic | Python | 3740 | 344 | 0 | 0 | MIT | 2026-11-20 | main |
| [Impossible-Bottle-2](https://github.com/ljrseals-dev/Impossible-Bottle-2) | Audio software | tree heuristic | Python | 21 | 13 | 0 | 0 | MIT | 2026-11-27 | main |
| [improved-octo-couscous](https://github.com/ljrseals-dev/improved-octo-couscous) | Application or library (Python) | tree heuristic | Python | 79 | 49 | 4 | 0 | MIT | 2026-11-04 | main |
| [improved-tribble](https://github.com/ljrseals-dev/improved-tribble) | Empty repository | source or targeted read | - | 0 | - | 0 | 0 | - | 2026-11-10 | main |
| [infamous-casket](https://github.com/ljrseals-dev/infamous-casket) | Application (static HTML) | tree heuristic | JavaScript | 39 | 15 | 3 | 0 | MIT | 2026-10-31 | main |
| [jubilant-guide](https://github.com/ljrseals-dev/jubilant-guide) | Graphics or game | tree heuristic | Python | 133 | 28 | 5 | 2 | MIT | 2026-12-15 | main |
| [kjv](https://github.com/ljrseals-dev/kjv) | Application (static HTML) | tree heuristic | JavaScript | 1810 | 9 | 0 | 0 | NOASSERTION | 2026-11-21 | main |
| [Knockout](https://github.com/ljrseals-dev/Knockout) | Library or application (C/C++) | tree heuristic | C++ | 501 | 95 | 0 | 0 | MIT | 2026-12-06 | main |
| [Knockout-project](https://github.com/ljrseals-dev/Knockout-project) | Library or application (C/C++) | tree heuristic | C++ | 1585 | 39 | 0 | 0 | MPL-2.0 | 2026-12-06 | main |
| [LA2A-compressor](https://github.com/ljrseals-dev/LA2A-compressor) | Audio software | tree heuristic | Python | 334 | 23 | 1 | 1 | MIT | 2026-11-08 | main |
| [leapfrog-filter](https://github.com/ljrseals-dev/leapfrog-filter) | Experimental project | tree heuristic | C++ | 8 | 7 | 0 | 0 | MIT | 2026-11-25 | main |
| [legal-research](https://github.com/ljrseals-dev/legal-research) | Experimental project | tree heuristic | Rust | 24 | 24 | 1 | 0 | Apache-2.0 | 2026-11-08 | main |
| [legendary-octo-broccoli](https://github.com/ljrseals-dev/legendary-octo-broccoli) | Application or library (Python) | tree heuristic | JavaScript | 13625 | 253 | 0 | 1 | MIT | 2026-11-06 | main |
| [legendary-pancake](https://github.com/ljrseals-dev/legendary-pancake) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 63 | 14 | 2 | 0 | MIT | 2026-11-04 | main |
| [LHP](https://github.com/ljrseals-dev/LHP) | Audio software | tree heuristic | Python | 17 | 14 | 1 | 1 | MIT | 2026-12-08 | main |
| [lifetime-bridge](https://github.com/ljrseals-dev/lifetime-bridge) | AI/ML model or infrastructure | tree heuristic | C++ | 16 | 20 | 5 | 0 | MIT | 2026-12-05 | main |
| [literate-enigma](https://github.com/ljrseals-dev/literate-enigma) | Experimental project | tree heuristic | HTML | 45 | 10 | 2 | 0 | MIT | 2026-11-02 | main |
| [literate-octo-waddle](https://github.com/ljrseals-dev/literate-octo-waddle) | Audio software | tree heuristic | Python | 5760 | 12 | 1 | 0 | MIT | 2026-10-25 | main |
| [Little-sQrt](https://github.com/ljrseals-dev/Little-sQrt) | Audio software | tree heuristic | Python | 457 | 24 | 4 | 1 | MIT | 2026-10-25 | main |
| [llama32-1b-arch](https://github.com/ljrseals-dev/llama32-1b-arch) | AI/ML model or infrastructure | tree heuristic | Python | 23 | 15 | 2 | 0 | MIT | 2026-12-08 | main |
| [LLM-models](https://github.com/ljrseals-dev/LLM-models) | AI/ML model or infrastructure | tree heuristic | Shell | 375 | 14 | 0 | 0 | - | 2026-11-20 | main |
| [LLM-zip-pdf](https://github.com/ljrseals-dev/LLM-zip-pdf) | Audio software | tree heuristic | Python | 183 | 25 | 8 | 2 | MIT | 2026-11-19 | main |
| [lyrical-manager](https://github.com/ljrseals-dev/lyrical-manager) | Audio software | tree heuristic | C++ | 879 | 36 | 2 | 0 | MIT | 2026-12-07 | main |
| [magenta-realtime-nanolized](https://github.com/ljrseals-dev/magenta-realtime-nanolized) | Library or application (C/C++) | tree heuristic | C++ | 302 | 44 | 0 | 3 | MIT | 2026-12-10 | main |
| [Major-Guitar-for-Juncture](https://github.com/ljrseals-dev/Major-Guitar-for-Juncture) | Experimental project | tree heuristic | HTML | 126 | 12 | 0 | 0 | MIT | 2026-11-12 | main |
| [marble-physics](https://github.com/ljrseals-dev/marble-physics) | Audio software | tree heuristic | Python | 88 | 21 | 2 | 1 | MIT | 2026-12-10 | main |
| [marc-gui](https://github.com/ljrseals-dev/marc-gui) | Graphics or game | tree heuristic | - | 187 | 7 | 0 | 0 | MIT | 2026-11-16 | main |
| [Markov](https://github.com/ljrseals-dev/Markov) | Documentation | tree heuristic | - | 2539 | 4 | 0 | 0 | MIT | 2026-11-13 | main |
| [MasterBot](https://github.com/ljrseals-dev/MasterBot) | AI/ML model or infrastructure | tree heuristic | Verilog | 307 | 29 | 0 | 1 | MIT | 2026-12-07 | main |
| [MasterBot-External-Editor](https://github.com/ljrseals-dev/MasterBot-External-Editor) | Application or library (Python) | tree heuristic | Python | 12 | 20 | 1 | 0 | MIT | 2026-12-06 | main |
| [matchbox-eq](https://github.com/ljrseals-dev/matchbox-eq) | Audio software | tree heuristic | C++ | 11678 | 26 | 2 | 1 | MIT | 2026-11-17 | main |
| [mcore](https://github.com/ljrseals-dev/mcore) | Library or application (C/C++) | tree heuristic | C++ | 139 | 25 | 1 | 1 | NOASSERTION | 2026-11-29 | main |
| [MCP-1](https://github.com/ljrseals-dev/MCP-1) | Documentation | tree heuristic | C++ | 18 | 11 | 0 | 0 | MIT | 2026-12-04 | main |
| [MCP-native](https://github.com/ljrseals-dev/MCP-native) | Graphics or game | tree heuristic | C++ | 165 | 22 | 2 | 0 | MIT | 2026-12-13 | main |
| [meltdown-smooth](https://github.com/ljrseals-dev/meltdown-smooth) | Audio software | tree heuristic | Python | 650 | 19 | 0 | 0 | MIT | 2026-11-30 | main |
| [Memphis-Dock](https://github.com/ljrseals-dev/Memphis-Dock) | AI/ML model or infrastructure | tree heuristic | Python | 22 | 27 | 3 | 0 | MIT | 2026-11-27 | main |
| [METHODS](https://github.com/ljrseals-dev/METHODS) | AI/ML model or infrastructure | tree heuristic | Python | 18 | 9 | 0 | 0 | MIT | 2026-11-24 | main |
| [midi-markov](https://github.com/ljrseals-dev/midi-markov) | Audio software | tree heuristic | Python | 34 | 23 | 1 | 0 | MIT | 2026-11-14 | main |
| [midi-note](https://github.com/ljrseals-dev/midi-note) | Audio software | tree heuristic | HTML | 107 | 12 | 0 | 0 | MIT | 2026-11-10 | main |
| [midi_note_neural](https://github.com/ljrseals-dev/midi_note_neural) | Audio software | tree heuristic | Python | 3029 | 32 | 0 | 0 | MIT | 2026-11-10 | main |
| [MingForge-Design-Lab](https://github.com/ljrseals-dev/MingForge-Design-Lab) | Audio software | tree heuristic | Python | 7279 | 70 | 14 | 1 | MIT | 2026-12-09 | main |
| [miniature-disco](https://github.com/ljrseals-dev/miniature-disco) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 61 | 13 | 2 | 0 | MIT | 2026-11-05 | main |
| [miniature-doodle](https://github.com/ljrseals-dev/miniature-doodle) | Application or library (Python) | tree heuristic | Python | 14 | 19 | 1 | 0 | MIT | 2026-11-04 | main |
| [Mobius-Canceller](https://github.com/ljrseals-dev/Mobius-Canceller) | Library or application (C/C++) | tree heuristic | C++ | 46 | 11 | 1 | 1 | MIT | 2026-11-26 | main |
| [Mobius-Limiter](https://github.com/ljrseals-dev/Mobius-Limiter) | Audio software | tree heuristic | C++ | 19 | 11 | 1 | 0 | MIT | 2026-11-26 | main |
| [modern-cinema](https://github.com/ljrseals-dev/modern-cinema) | Audio software | tree heuristic | C++ | 738 | 78 | 8 | 0 | MIT | 2026-12-10 | main |
| [Motif-Autonomous-Mixing](https://github.com/ljrseals-dev/Motif-Autonomous-Mixing) | Audio software | tree heuristic | C++ | 204 | 75 | 8 | 0 | MIT | 2026-12-06 | main |
| [MSD_musicnn_optimized](https://github.com/ljrseals-dev/MSD_musicnn_optimized) | Audio software | tree heuristic | Python | 963 | 5 | 0 | 0 | MIT | 2026-11-10 | main |
| [Music-forge](https://github.com/ljrseals-dev/Music-forge) | Graphics or game | tree heuristic | Python | 42 | 20 | 0 | 0 | MIT | 2026-11-17 | main |
| [musical-invention](https://github.com/ljrseals-dev/musical-invention) | Experimental project | tree heuristic | HTML | 44 | 10 | 2 | 0 | MIT | 2026-11-04 | main |
| [Mymodular](https://github.com/ljrseals-dev/Mymodular) | Library or application (C/C++) | tree heuristic | C | 29 | 26 | 2 | 0 | MIT | 2026-12-05 | main |
| [N-DX](https://github.com/ljrseals-dev/N-DX) | Audio software | tree heuristic | C++ | 2028 | 61 | 2 | 0 | MIT | 2026-10-25 | main |
| [nano-tools](https://github.com/ljrseals-dev/nano-tools) | Experimental project | tree heuristic | C | 76 | 39 | 2 | 1 | MIT | 2026-12-11 | main |
| [Neural-Compressor-Script](https://github.com/ljrseals-dev/Neural-Compressor-Script) | Audio software | tree heuristic | Python | 555 | 15 | 1 | 1 | MIT | 2026-11-26 | main |
| [nightwatch](https://github.com/ljrseals-dev/nightwatch) | Security software (service poller) | source or targeted read | Python | 9 | 5 | 1 | 0 | MIT | 2026-12-11 | main |
| [noxious-vampire](https://github.com/ljrseals-dev/noxious-vampire) | Application or library (Python) | tree heuristic | Python | 17 | 13 | 3 | 0 | MIT | 2026-11-01 | main |
| [OCR](https://github.com/ljrseals-dev/OCR) | Audio software | tree heuristic | Python | 41 | 31 | 3 | 0 | NOASSERTION | 2026-12-03 | main |
| [Octivier](https://github.com/ljrseals-dev/Octivier) | Library or application (C/C++) | tree heuristic | C++ | 284 | 35 | 10 | 2 | MIT | 2026-11-18 | main |
| [Offline-first](https://github.com/ljrseals-dev/Offline-first) | Experimental project | tree heuristic | Python | 6 | 8 | 1 | 0 | MIT | 2026-11-27 | main |
| [Offline-first-agent-pipeline](https://github.com/ljrseals-dev/Offline-first-agent-pipeline) | Audio software | tree heuristic | Python | 30 | 16 | 0 | 0 | NOASSERTION | 2026-11-27 | main |
| [Offline-Imagegen](https://github.com/ljrseals-dev/Offline-Imagegen) | Audio software | tree heuristic | Python | 29 | 15 | 1 | 0 | MIT | 2026-12-09 | main |
| [offline-llm-cpp](https://github.com/ljrseals-dev/offline-llm-cpp) | AI/ML model or infrastructure | tree heuristic | C++ | 708 | 49 | 3 | 1 | MIT | 2026-12-07 | main |
| [offline-model](https://github.com/ljrseals-dev/offline-model) | Graphics or game | tree heuristic | Python | 290 | 37 | 2 | 0 | NOASSERTION | 2026-12-14 | main |
| [Offline-World-Builder](https://github.com/ljrseals-dev/Offline-World-Builder) | AI/ML model or infrastructure | tree heuristic | Python | 17 | 27 | 1 | 0 | MIT | 2026-12-05 | main |
| [Open-TTS-Eval](https://github.com/ljrseals-dev/Open-TTS-Eval) | Audio software | tree heuristic | Python | 61 | 23 | 5 | 1 | MIT | 2026-11-09 | main |
| [oracle](https://github.com/ljrseals-dev/oracle) | Application or library (Python) | tree heuristic | Python | 1575 | 43 | 0 | 0 | MIT | 2026-11-09 | main |
| [orb-runner](https://github.com/ljrseals-dev/orb-runner) | Application (static HTML) | tree heuristic | HTML | 7 | 8 | 1 | 0 | MIT | 2026-12-15 | main |
| [Parallaxforge](https://github.com/ljrseals-dev/Parallaxforge) | Graphics or game | tree heuristic | C++ | 3190 | 27 | 1 | 1 | NOASSERTION | 2026-12-07 | main |
| [ParallaxForge-V2](https://github.com/ljrseals-dev/ParallaxForge-V2) | Graphics or game | tree heuristic | C++ | 9301 | 40 | 2 | 1 | NOASSERTION | 2026-12-13 | main |
| [paranormal-broomstick](https://github.com/ljrseals-dev/paranormal-broomstick) | Application (static HTML) | tree heuristic | HTML | 37 | 9 | 1 | 0 | MIT | 2026-10-31 | main |
| [pentest_agent](https://github.com/ljrseals-dev/pentest_agent) | Security software (scoped tool search harness) | source or targeted read | Python | 178 | 41 | 10 | 3 | MIT | 2026-11-24 | main |
| [Perception-Audio-Codec](https://github.com/ljrseals-dev/Perception-Audio-Codec) | Audio software (single Python file) | source or targeted read | Python | 306 | 7 | 0 | 1 | MIT | 2026-10-25 | main |
| [Phase-Coherence-HarmoniaCodec](https://github.com/ljrseals-dev/Phase-Coherence-HarmoniaCodec) | Audio software | tree heuristic | Python | 388 | 13 | 3 | 0 | NOASSERTION | 2026-12-11 | main |
| [phoneme-roll](https://github.com/ljrseals-dev/phoneme-roll) | Audio software | tree heuristic | Python | 23 | 12 | 2 | 1 | MIT | 2026-12-08 | main |
| [pinecone](https://github.com/ljrseals-dev/pinecone) | AI/ML application | source or targeted read | Python | 13 | 13 | 1 | 0 | MIT | 2026-11-16 | main |
| [pinecone-neural](https://github.com/ljrseals-dev/pinecone-neural) | Audio software | tree heuristic | Python | 186 | 47 | 12 | 1 | MIT | 2026-12-14 | main |
| [pitch-ruler](https://github.com/ljrseals-dev/pitch-ruler) | Audio software | tree heuristic | HTML | 2494 | 12 | 3 | 0 | MIT | 2026-11-10 | main |
| [plasticine](https://github.com/ljrseals-dev/plasticine) | Graphics or game | tree heuristic | C++ | 3942 | 6 | 0 | 0 | MIT | 2026-12-06 | main |
| [police-enemy](https://github.com/ljrseals-dev/police-enemy) | Audio software | tree heuristic | C++ | 12 | 5 | 0 | 0 | MIT | 2026-12-12 | main |
| [portal2-maths-model](https://github.com/ljrseals-dev/portal2-maths-model) | Graphics or game | tree heuristic | C++ | 28 | 35 | 2 | 1 | MIT | 2026-12-06 | main |
| [posttrain-agent-kit](https://github.com/ljrseals-dev/posttrain-agent-kit) | Audio software | tree heuristic | Python | 7111 | 46 | 12 | 1 | MIT | 2026-12-09 | main |
| [president-speeches](https://github.com/ljrseals-dev/president-speeches) | Application or library (Python) | tree heuristic | Python | 38 | 33 | 3 | 0 | MIT | 2026-11-15 | main |
| [Private](https://github.com/ljrseals-dev/Private) | Library or application (C/C++) | tree heuristic | C++ | 72 | 15 | 1 | 1 | MIT | 2026-12-07 | main |
| [probable-bassoon](https://github.com/ljrseals-dev/probable-bassoon) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 64 | 10 | 1 | 0 | MIT | 2026-11-02 | main |
| [procedural-anim](https://github.com/ljrseals-dev/procedural-anim) | Graphics or game | tree heuristic | C++ | 2575 | 29 | 3 | 1 | MIT | 2026-12-12 | main |
| [Prompt-Playbook-Pro](https://github.com/ljrseals-dev/Prompt-Playbook-Pro) | Documentation | tree heuristic | HTML | 15 | 3 | 0 | 0 | NOASSERTION | 2026-10-27 | main |
| [psychic-succotash](https://github.com/ljrseals-dev/psychic-succotash) | Application or library (Python) | tree heuristic | Python | 20 | 20 | 0 | 0 | MIT | 2026-10-25 | main |
| [Pxl-2000](https://github.com/ljrseals-dev/Pxl-2000) | Audio software | tree heuristic | Python | 12 | 16 | 0 | 0 | MIT | 2026-12-10 | main |
| [R-B-Neo-Soul-Markov-Generator](https://github.com/ljrseals-dev/R-B-Neo-Soul-Markov-Generator) | Experimental project | tree heuristic | Python | 11 | 10 | 0 | 0 | MIT | 2026-11-29 | main |
| [realm-quant](https://github.com/ljrseals-dev/realm-quant) | Audio software | tree heuristic | HTML | 93 | 24 | 3 | 2 | MIT | 2026-11-16 | main |
| [redesigned-fiesta](https://github.com/ljrseals-dev/redesigned-fiesta) | Application or library (Python) | tree heuristic | Python | 127 | 11 | 1 | 0 | MIT | 2026-12-12 | main |
| [redesigned-octo-doodle](https://github.com/ljrseals-dev/redesigned-octo-doodle) | Library or application (C/C++) | tree heuristic | C++ | 12663 | 65 | 12 | 1 | MIT | 2026-11-02 | main |
| [refactored-spoon](https://github.com/ljrseals-dev/refactored-spoon) | AI/ML model or infrastructure | tree heuristic | Python | 205 | 34 | 6 | 1 | MIT | 2026-12-05 | main |
| [refactored-system](https://github.com/ljrseals-dev/refactored-system) | Archive (zip or binary drop) | tree heuristic | - | 851 | 5 | 0 | 0 | MIT | 2026-11-06 | main |
| [reimagined-fishstick](https://github.com/ljrseals-dev/reimagined-fishstick) | Audio software | tree heuristic | Python | 37 | 49 | 11 | 0 | MIT | 2026-11-04 | main |
| [reimagined-pancake](https://github.com/ljrseals-dev/reimagined-pancake) | Experimental project | tree heuristic | Shell | 19 | 6 | 0 | 0 | MIT | 2026-10-24 | main |
| [reimagined-spoon](https://github.com/ljrseals-dev/reimagined-spoon) | Security software | tree heuristic | Python | 109 | 49 | 17 | 1 | MIT | 2026-11-04 | main |
| [Renaissance-Protocol](https://github.com/ljrseals-dev/Renaissance-Protocol) | Documentation | tree heuristic | HTML | 233 | 50 | 4 | 1 | MIT | 2026-12-11 | main |
| [renegade](https://github.com/ljrseals-dev/renegade) | Application or library (Python) | tree heuristic | HTML | 126 | 48 | 4 | 0 | MIT | 2026-12-11 | main |
| [Renegade-Master-Upgrade-Prompt](https://github.com/ljrseals-dev/Renegade-Master-Upgrade-Prompt) | Documentation | tree heuristic | - | 24 | 7 | 0 | 0 | MIT | 2026-12-11 | main |
| [rq-pipeline](https://github.com/ljrseals-dev/rq-pipeline) | AI/ML model or infrastructure | tree heuristic | Python | 326 | 52 | 4 | 2 | MIT | 2026-11-30 | main |
| [savage-graveyard](https://github.com/ljrseals-dev/savage-graveyard) | Archive (zip or binary drop) | tree heuristic | - | 1961 | 4 | 0 | 0 | MIT | 2026-11-02 | main |
| [scaling-octo-winner](https://github.com/ljrseals-dev/scaling-octo-winner) | Documentation | tree heuristic | HTML | 8 | 4 | 0 | 0 | MIT | 2026-10-27 | main |
| [schema](https://github.com/ljrseals-dev/schema) | AI/ML model or infrastructure | tree heuristic | Python | 218 | 31 | 8 | 1 | MIT | 2026-11-16 | main |
| [schema-extract](https://github.com/ljrseals-dev/schema-extract) | Audio software | tree heuristic | Python | 194 | 19 | 1 | 1 | MIT | 2026-11-24 | main |
| [Script-Writer](https://github.com/ljrseals-dev/Script-Writer) | Application or library (Python) | tree heuristic | Python | 500 | 114 | 18 | 1 | MIT | 2026-12-14 | main |
| [sds-system](https://github.com/ljrseals-dev/sds-system) | Experimental project | tree heuristic | C | 15 | 9 | 1 | 1 | MIT | 2026-12-11 | main |
| [Seals-McInnis-Windsor-Phase-Wrap-Harmonic](https://github.com/ljrseals-dev/Seals-McInnis-Windsor-Phase-Wrap-Harmonic) | Experimental project | tree heuristic | - | 1644 | 18 | 0 | 1 | MIT | 2026-11-06 | main |
| [secret](https://github.com/ljrseals-dev/secret) | Documentation | tree heuristic | - | 533 | 3 | 0 | 0 | MIT | 2026-11-15 | main |
| [secure-llm](https://github.com/ljrseals-dev/secure-llm) | AI/ML model or infrastructure | tree heuristic | Python | 112 | 49 | 1 | 0 | MIT | 2026-12-04 | main |
| [Secure-LLM-Construction-Protocol](https://github.com/ljrseals-dev/Secure-LLM-Construction-Protocol) | AI/ML model or infrastructure | tree heuristic | C++ | 36 | 18 | 0 | 0 | MIT | 2026-12-04 | main |
| [secure-llm-file-server](https://github.com/ljrseals-dev/secure-llm-file-server) | AI/ML model or infrastructure | tree heuristic | Python | 28 | 34 | 1 | 0 | NOASSERTION | 2026-12-05 | main |
| [self-sealing-apocryphon](https://github.com/ljrseals-dev/self-sealing-apocryphon) | Experimental project | tree heuristic | Python | 12 | 3 | 0 | 0 | MIT | 2026-11-10 | main |
| [Sentinel](https://github.com/ljrseals-dev/Sentinel) | Developer tooling (webhook verifier) | source or targeted read | C++ | 7 | 6 | 0 | 1 | MIT | 2026-12-05 | main |
| [shadowy-spooky-poltergeist](https://github.com/ljrseals-dev/shadowy-spooky-poltergeist) | Experimental project | tree heuristic | - | 13 | 6 | 0 | 0 | MIT | 2026-11-01 | main |
| [Shift-Left](https://github.com/ljrseals-dev/Shift-Left) | Audio software | tree heuristic | Python | 130 | 41 | 7 | 1 | MIT | 2026-12-09 | main |
| [shiny-lamp](https://github.com/ljrseals-dev/shiny-lamp) | Application or library (Python) | tree heuristic | Python | 74 | 13 | 1 | 0 | MIT | 2026-11-19 | main |
| [shoot-the-star](https://github.com/ljrseals-dev/shoot-the-star) | Application (static HTML) | tree heuristic | HTML | 8 | 8 | 1 | 0 | MIT | 2026-12-15 | main |
| [Silica](https://github.com/ljrseals-dev/Silica) | AI/ML model or infrastructure | tree heuristic | C++ | 623 | 149 | 0 | 0 | MIT | 2026-11-26 | main |
| [Silica-Allah](https://github.com/ljrseals-dev/Silica-Allah) | Library or application (C/C++) | tree heuristic | C++ | 56 | 18 | 1 | 0 | NOASSERTION | 2026-11-23 | main |
| [Silica-Host-2](https://github.com/ljrseals-dev/Silica-Host-2) | Operating system / virtualization | tree heuristic | C++ | 191 | 79 | 10 | 1 | MIT | 2026-11-25 | main |
| [Silicahost](https://github.com/ljrseals-dev/Silicahost) | Application (static HTML) | tree heuristic | HTML | 14 | 8 | 0 | 0 | MIT | 2026-11-24 | main |
| [singerflow](https://github.com/ljrseals-dev/singerflow) | AI/ML model or infrastructure | tree heuristic | HTML | 58 | 11 | 2 | 0 | MIT | 2026-11-05 | main |
| [skill-Juncture](https://github.com/ljrseals-dev/skill-Juncture) | Application (JavaScript/TypeScript) | tree heuristic | JavaScript | 448 | 16 | 0 | 0 | MIT | 2026-11-11 | main |
| [Sogitech](https://github.com/ljrseals-dev/Sogitech) | AI/ML model or infrastructure | tree heuristic | Python | 337 | 56 | 9 | 3 | MIT | 2026-12-07 | main |
| [solid-disco](https://github.com/ljrseals-dev/solid-disco) | Audio software | tree heuristic | Python | 700 | 21 | 0 | 0 | MIT | 2026-11-09 | main |
| [solid-octo-telegram](https://github.com/ljrseals-dev/solid-octo-telegram) | Application or library (Python) | tree heuristic | Python | 54 | 51 | 2 | 1 | NOASSERTION | 2026-11-07 | main |
| [sort-audio](https://github.com/ljrseals-dev/sort-audio) | Audio software | tree heuristic | Python | 17 | 12 | 0 | 0 | MIT | 2026-11-08 | main |
| [special-eureka](https://github.com/ljrseals-dev/special-eureka) | Application (JavaScript/TypeScript) | tree heuristic | TypeScript | 455 | 110 | 0 | 0 | MIT | 2026-11-05 | main |
| [Spectrometry](https://github.com/ljrseals-dev/Spectrometry) | Audio software | tree heuristic | Python | 1635 | 26 | 2 | 0 | MIT | 2026-12-01 | main |
| [spindly-spooky-cobweb](https://github.com/ljrseals-dev/spindly-spooky-cobweb) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 60 | 11 | 2 | 0 | MIT | 2026-10-31 | main |
| [sprite-bot](https://github.com/ljrseals-dev/sprite-bot) | Graphics or game | tree heuristic | C++ | 64 | 10 | 0 | 1 | MIT | 2026-12-05 | main |
| [StackAlign](https://github.com/ljrseals-dev/StackAlign) | Security / admin toolkit (not an OS) | source or targeted read | Shell | 2083 | 270 | 125 | 1 | MIT | 2026-12-11 | main |
| [StackAlign-Auto-Update](https://github.com/ljrseals-dev/StackAlign-Auto-Update) | Developer tooling (patch package) | source or targeted read | Shell | 10 | 6 | 0 | 0 | MIT | 2026-12-05 | main |
| [StackAlign-Baseline-Clean](https://github.com/ljrseals-dev/StackAlign-Baseline-Clean) | Security / admin toolkit snapshot | source or targeted read | Shell | 589 | 119 | 0 | 0 | MIT | 2026-11-22 | main |
| [StackAlign-Email](https://github.com/ljrseals-dev/StackAlign-Email) | Application (local webmail) | source or targeted read | TypeScript | 429 | 238 | 29 | 2 | MIT | 2026-12-04 | main |
| [StackAlign-FCIM](https://github.com/ljrseals-dev/StackAlign-FCIM) | Security observation module | source or targeted read | C | 6 | 8 | 0 | 0 | MIT | 2026-12-02 | main |
| [StackAlign-Harness](https://github.com/ljrseals-dev/StackAlign-Harness) | Security auditor | source or targeted read | Python | 193 | 84 | 46 | 1 | MIT | 2026-11-30 | main |
| [StackAlign-Music-Research](https://github.com/ljrseals-dev/StackAlign-Music-Research) | Documentation | source or targeted read | HTML | 173 | 6 | 0 | 0 | MIT | 2026-11-22 | main |
| [Storage-Assisted-GPU-Memory-Extension](https://github.com/ljrseals-dev/Storage-Assisted-GPU-Memory-Extension) | Audio software | tree heuristic | Python | 11 | 5 | 0 | 0 | MIT | 2026-12-14 | main |
| [stunning-happiness](https://github.com/ljrseals-dev/stunning-happiness) | Graphics or game | tree heuristic | Python | 504 | 18 | 0 | 0 | MIT | 2026-10-27 | main |
| [stunning-octo-invention](https://github.com/ljrseals-dev/stunning-octo-invention) | Audio software | tree heuristic | C++ | 27 | 16 | 1 | 0 | NOASSERTION | 2026-11-03 | main |
| [sturdy-goggles](https://github.com/ljrseals-dev/sturdy-goggles) | Audio software | tree heuristic | Python | 964 | 98 | 13 | 1 | MIT | 2026-10-25 | main |
| [sturdy-octo-spork](https://github.com/ljrseals-dev/sturdy-octo-spork) | Audio software | tree heuristic | Python | 17 | 13 | 0 | 0 | MIT | 2026-11-02 | main |
| [super-duper-potato](https://github.com/ljrseals-dev/super-duper-potato) | Application or library (Python) | tree heuristic | Python | 22 | 24 | 0 | 0 | MIT | 2026-11-06 | main |
| [super-duper-spoon](https://github.com/ljrseals-dev/super-duper-spoon) | Experimental project | tree heuristic | - | 27 | 14 | 0 | 0 | MIT | 2026-10-29 | main |
| [super-winner](https://github.com/ljrseals-dev/super-winner) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 87 | 13 | 1 | 0 | MIT | 2026-11-02 | main |
| [supreme-goggles](https://github.com/ljrseals-dev/supreme-goggles) | Audio software | tree heuristic | Python | 22 | 31 | 4 | 0 | MIT | 2026-11-03 | main |
| [supreme-waffle](https://github.com/ljrseals-dev/supreme-waffle) | Application (JavaScript/TypeScript) | tree heuristic | HTML | 46 | 11 | 2 | 0 | MIT | 2026-11-04 | main |
| [svgpp2](https://github.com/ljrseals-dev/svgpp2) | Graphics or game | tree heuristic | C++ | 119 | 37 | 6 | 0 | BSL-1.0 | 2026-12-12 | main |
| [symmetrical-adventure](https://github.com/ljrseals-dev/symmetrical-adventure) | Application or library (Python) | tree heuristic | Python | 48 | 14 | 1 | 0 | MIT | 2026-10-26 | main |
| [symmetrical-guacamole](https://github.com/ljrseals-dev/symmetrical-guacamole) | Audio software | tree heuristic | Python | 65 | 12 | 0 | 0 | MIT | 2026-11-07 | main |
| [symmetrical-octo-barnacle](https://github.com/ljrseals-dev/symmetrical-octo-barnacle) | Application or library (Python) | tree heuristic | Python | 2236 | 23 | 0 | 0 | MIT | 2026-11-04 | main |
| [symmetrical-pancake](https://github.com/ljrseals-dev/symmetrical-pancake) | Archive (zip or binary drop) | tree heuristic | - | 4040 | 6 | 0 | 0 | MIT | 2026-10-25 | main |
| [System-G-World-Building-Procedural-Generation-Implemented-in-this-increment---Determinist](https://github.com/ljrseals-dev/System-G-World-Building-Procedural-Generation-Implemented-in-this-increment---Determinist) | AI/ML model or infrastructure | tree heuristic | C++ | 3640 | 175 | 14 | 2 | MIT | 2026-12-12 | main |
| [Talkie-PD](https://github.com/ljrseals-dev/Talkie-PD) | Documentation | tree heuristic | Python | 8 | 9 | 0 | 0 | MIT | 2026-11-28 | main |
| [tape](https://github.com/ljrseals-dev/tape) | Library or application (C/C++) | tree heuristic | C++ | 27 | 26 | 0 | 0 | MIT | 2026-11-18 | main |
| [terrible-cackle](https://github.com/ljrseals-dev/terrible-cackle) | Audio software | tree heuristic | C++ | 33 | 41 | 9 | 0 | MIT | 2026-10-30 | main |
| [Text-to-Image](https://github.com/ljrseals-dev/Text-to-Image) | AI/ML model or infrastructure | tree heuristic | Shell | 68 | 15 | 0 | 0 | MIT | 2026-12-12 | main |
| [The-City-of-the-Eye](https://github.com/ljrseals-dev/The-City-of-the-Eye) | Graphics or game | tree heuristic | C++ | 52 | 31 | 0 | 0 | MIT | 2026-12-10 | main |
| [The-Genre-Prompt-Guide](https://github.com/ljrseals-dev/The-Genre-Prompt-Guide) | Graphics or game | tree heuristic | - | 10148 | 43 | 0 | 0 | MIT | 2026-12-11 | main |
| [THE-ORDER-v2](https://github.com/ljrseals-dev/THE-ORDER-v2) | Audio software | tree heuristic | Python | 81 | 21 | 3 | 0 | MIT | 2026-11-09 | main |
| [the-versifier](https://github.com/ljrseals-dev/the-versifier) | Graphics or game | tree heuristic | Python | 436 | 31 | 1 | 1 | MIT | 2026-11-17 | main |
| [therealla-lite](https://github.com/ljrseals-dev/therealla-lite) | Application or library (Python) | tree heuristic | Python | 29 | 8 | 0 | 0 | MIT | 2026-11-10 | main |
| [tools](https://github.com/ljrseals-dev/tools) | Experimental project | tree heuristic | Shell | 85 | 26 | 2 | 1 | MIT | 2026-12-11 | main |
| [total-beats-2](https://github.com/ljrseals-dev/total-beats-2) | Documentation | tree heuristic | - | 11 | 3 | 0 | 0 | MIT | 2026-11-18 | main |
| [TOTAL-BEATS-Adapter](https://github.com/ljrseals-dev/TOTAL-BEATS-Adapter) | Audio software | tree heuristic | Python | 79 | 23 | 2 | 1 | MIT | 2026-11-20 | main |
| [Trapeze](https://github.com/ljrseals-dev/Trapeze) | AI/ML + documentation | source or targeted read | Python | 4613 | 64 | 1 | 0 | MIT | 2026-12-07 | main |
| [Trapeze-Secure](https://github.com/ljrseals-dev/Trapeze-Secure) | Security software | source or targeted read | Python | 32 | 13 | 1 | 0 | MIT | 2026-12-07 | main |
| [TreeGen](https://github.com/ljrseals-dev/TreeGen) | Graphics or game | tree heuristic | JavaScript | 158736 | 202 | 0 | 0 | MIT | 2026-12-14 | main |
| [Triad-Style-DI-Transformer](https://github.com/ljrseals-dev/Triad-Style-DI-Transformer) | AI/ML model or infrastructure | tree heuristic | Python | 9 | 7 | 0 | 0 | MIT | 2026-11-17 | main |
| [unreachable-engine](https://github.com/ljrseals-dev/unreachable-engine) | AI/ML model or infrastructure | tree heuristic | C++ | 165 | 113 | 9 | 3 | MIT | 2026-12-12 | main |
| [Unrealistic-Engine](https://github.com/ljrseals-dev/Unrealistic-Engine) | Graphics / rendering | source or targeted read | C++ | 2500 | 43 | 3 | 1 | MIT | 2026-12-15 | main |
| [upgraded-broccoli](https://github.com/ljrseals-dev/upgraded-broccoli) | Experimental project | tree heuristic | - | 15644 | 8 | 1 | 0 | MIT | 2026-10-25 | main |
| [upgraded-memory](https://github.com/ljrseals-dev/upgraded-memory) | Application or library (Python) | tree heuristic | Python | 41 | 24 | 0 | 0 | MIT | 2026-10-29 | main |
| [upgraded-umbrella](https://github.com/ljrseals-dev/upgraded-umbrella) | Experimental project | tree heuristic | C++ | 20 | 2 | 0 | 0 | - | 2026-11-10 | main |
| [upgraded-waffle](https://github.com/ljrseals-dev/upgraded-waffle) | Application or library (Python) | tree heuristic | Python | 22 | 17 | 1 | 0 | MIT | 2026-10-26 | main |
| [urban-octo-invention](https://github.com/ljrseals-dev/urban-octo-invention) | Graphics or game | tree heuristic | Shell | 12 | 13 | 0 | 1 | MIT | 2026-10-25 | main |
| [urban-potato](https://github.com/ljrseals-dev/urban-potato) | Audio software | tree heuristic | Python | 35 | 17 | 0 | 0 | MIT | 2026-11-04 | main |
| [urban-tribble](https://github.com/ljrseals-dev/urban-tribble) | Experimental project | tree heuristic | Python | 5 | 4 | 0 | 0 | MIT | 2026-11-10 | main |
| [verbose-chainsaw](https://github.com/ljrseals-dev/verbose-chainsaw) | Application (static HTML) | tree heuristic | JavaScript | 149 | 28 | 0 | 0 | MIT | 2026-11-05 | main |
| [video-game-demo](https://github.com/ljrseals-dev/video-game-demo) | Graphics or game | tree heuristic | Python | 92 | 59 | 4 | 0 | MIT | 2026-12-06 | main |
| [video-maker](https://github.com/ljrseals-dev/video-maker) | Audio software | tree heuristic | C++ | 705 | 85 | 15 | 3 | MIT | 2026-12-13 | main |
| [video-prompt](https://github.com/ljrseals-dev/video-prompt) | Audio software | tree heuristic | Python | 425 | 148 | 26 | 1 | MIT | 2026-12-10 | main |
| [vigilant-succotash](https://github.com/ljrseals-dev/vigilant-succotash) | Audio software | tree heuristic | Python | 350 | 12 | 1 | 0 | MIT | 2026-11-03 | main |
| [vigilant-waffle](https://github.com/ljrseals-dev/vigilant-waffle) | Audio software | tree heuristic | Python | 132 | 8 | 0 | 0 | MIT | 2026-10-27 | main |
| [vme-tiny-neural](https://github.com/ljrseals-dev/vme-tiny-neural) | Audio software | tree heuristic | Python | 1195 | 10 | 1 | 0 | MIT | 2026-11-09 | main |
| [Vocal-AI-Summation](https://github.com/ljrseals-dev/Vocal-AI-Summation) | Audio software | tree heuristic | C++ | 16 | 19 | 1 | 0 | MIT | 2026-11-07 | main |
| [Vocal-Calibration](https://github.com/ljrseals-dev/Vocal-Calibration) | Audio software | tree heuristic | Python | 81 | 15 | 1 | 0 | MIT | 2026-11-08 | main |
| [Vocal-Hi-Fi](https://github.com/ljrseals-dev/Vocal-Hi-Fi) | Audio software | tree heuristic | C++ | 35 | 18 | 1 | 0 | MIT | 2026-11-07 | main |
| [vocal-unison](https://github.com/ljrseals-dev/vocal-unison) | Documentation | source or targeted read | - | 22 | 3 | 0 | 0 | MIT | 2026-11-06 | main |
| [watchtower-pattern](https://github.com/ljrseals-dev/watchtower-pattern) | Security software (detect-and-review) | source or targeted read | Python | 232 | 24 | 3 | 1 | MIT | 2026-11-13 | main |
| [wdf-claim-bounded-reconstruction](https://github.com/ljrseals-dev/wdf-claim-bounded-reconstruction) | Audio software | tree heuristic | C++ | 72 | 21 | 1 | 0 | MIT | 2026-11-05 | main |
| [wireframe](https://github.com/ljrseals-dev/wireframe) | Library or application (C/C++) | tree heuristic | C++ | 13 | 9 | 0 | 0 | MIT | 2026-12-11 | main |
| [wireframe-pipeline](https://github.com/ljrseals-dev/wireframe-pipeline) | Audio software | tree heuristic | Python | 9 | 4 | 0 | 0 | MIT | 2026-12-11 | main |
| [yellow-propaganda](https://github.com/ljrseals-dev/yellow-propaganda) | Application or library (Python) | tree heuristic | Python | 102 | 26 | 1 | 0 | MIT | 2026-11-23 | main |
| [YMU765](https://github.com/ljrseals-dev/YMU765) | Audio software | tree heuristic | C | 8 | 9 | 1 | 1 | MIT | 2026-12-02 | main |
| [Zero](https://github.com/ljrseals-dev/Zero) | AI/ML model or infrastructure | tree heuristic | Assembly | 948 | 53 | 0 | 0 | MIT | 2026-12-03 | main |

## Named projects that were requested and not found

- No repository matching `battlefield` (repository search total 0).
- No repository matching `holy war` (repository search total 0).
- No repository named `TextureSetNeuralCompressionSample` in the 335-name inventory.
- `expert-lamp` exists (HEAD `abf4c5d9285b11d6a3c844d9fbc91b496736f998`, 2026-10-25, message `Update README.md`). It was not line-reviewed.

## Repositories excluded

None were excluded from the inventory. `improved-tribble` is listed and is empty. Private repositories were not returned. Inaccessible repositories: none beyond that empty repo.

Tree SHA, top-level paths, largest blobs, and workflow filenames are in `manifest.jsonl` beside this file. That file is evidence, not a conclusion.
