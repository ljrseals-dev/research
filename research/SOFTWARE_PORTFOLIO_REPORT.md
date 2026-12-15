# Software portfolio report

Account: [ljrseals-dev](https://github.com/ljrseals-dev), Lewis James Seals Jr. Not an organization. 335 public repositories, created 2026-10-14 through 2026-12-15. This report explains what the source-backed products are. The long tail is inventoried, not narrated as if it had been read line by line.

Builds and tests were not executed. Historical CI conclusions are labeled.

## Portfolio shape

The account is a solo research-and-prototype portfolio with five real clusters and a large penumbra of small repositories, zip drops, manuscripts, and duplicated trees.

| Cluster | Canonical source, if one exists | What it is | What it is not |
|---|---|---|---|
| Host administration | [StackAlign](https://github.com/ljrseals-dev/StackAlign) `main` `31e8f5c4b635` | Gated Bash LEMP/admin toolkit plus a read-only Layers 1–7 auditor | An operating system |
| Agent supervision | [apple-cider](https://github.com/ljrseals-dev/apple-cider) and [Agentic-OS](https://github.com/ljrseals-dev/Agentic-OS) | Two different Python supervisors | A shared kernel |
| Classical / local AI | [5-Senses](https://github.com/ljrseals-dev/5-Senses) | Local Hopfield/MLP/rules/n-gram/BM25 lab | A multimodal LLM product |
| Audio | No single canonical tree | Several C++ and Python DSP/DAW/codec repos | One shared codec library |
| Realtime-ish graphics | [Unrealistic-Engine](https://github.com/ljrseals-dev/Unrealistic-Engine) C++17 line, separate from the C++20 Null-RHI line | Software renderer, scene graph, colour pipeline | Unreal Engine |

Languages on the account (GitHub linguist, primary only): Python 165, C++ 74, HTML 36, unset 24, JavaScript 9, C 8, Shell 8, Assembly 3, TypeScript 3, and one each of C#, Dart, Rust, TeX, Verilog.

## Host administration

**StackAlign** is the most operationally mature toolkit that was line-reviewed, and it is also the one whose current `main` CI is red.

- Purpose: inspect an EL-family Linux host, plan changes, and apply only where a contract exists. README: experimental beta, disposable VMs only.
- Implemented surface that the README and the opened modules support: CLI, read-only doctor, LEMP plan/apply for packaged Nginx/MariaDB/PHP-FPM, hosting plans, guarded database create, backup creation with fake-tool tests, TLS status that does not issue certificates, `sa_exec` allowlist, HTTPS-only fetch, gpg-pinned self-update (`lib/selfupdate.sh`).
- Still gated, per the HEAD README: independent-tenant isolation, database grants and drop, backup restore, TLS issuance and renewal.
- `docs/STATUS.md` is a November log. Early rows say features are missing that later files implement. It is not the current inventory.
- Sibling products, not plugins that compile into StackAlign: `StackAlign-Email` (TypeScript pnpm webmail), `StackAlign-FCIM` (observation-only nginx module; README says the author did not compile it), `StackAlign-Auto-Update` (a patch package from the same day `selfupdate.sh` landed), `StackAlign-Baseline-Clean` (earlier snapshot, no harness), `StackAlign-Music-Research` (HTML manual), `StackAlign-Harness` (extracted auditor; Python canonical, C++ not parity, `popen` helper).

Actions run [47474658019](https://github.com/ljrseals-dev/StackAlign/actions/runs/47474658019) is the push of current `main`. Jobs `ubuntu`, `almalinux9`, and `centos_stream9` **failed**. Harness jobs succeeded. The log text was not read, so the failing assertion is unknown.

## Agent supervision

**apple-cider** (Apache-2.0 text, API SPDX `NOASSERTION`) implements a conductor, work-order state machine, SQLite content-addressed evidence, and two structural review gates. Specialist names such as `vuln_code_exec` are capability declarations. No detection logic was found in the modules read. `kernel.run()` does not invoke the gates and defaults to dry-run. Non-dry-run execution shells out to `codex exec`. FastAPI is documented and absent. Cortex integration stores event envelopes and does not dispatch.

**Agentic-OS** is a different design: stdlib-only session kernel, HMAC approval log, action classes, offline and live fetchers. README: owner unassigned; no real model run; StackAlign and 5-Senses integration unverified. CI observed on the secret-scan workflow only (success on 2026-12-14). `agentic-os-fork--worker` is tree-identical to Agentic-OS `main`. **Building-an-Agentic-Operating-System** is the book, not the kernel.

## Systems that are not operating systems

| Repository | Evidence-backed kind |
|---|---|
| BRICKS-64-MicroVM | Unprivileged C++20 VMM that opens `/dev/kvm` and loads a caller-supplied Linux kernel. Guest ABI contract forbids AF_INET. In-guest tests and the LLM milestone are not done. CI `microvm-proof` success was observed on SHA `e9e83c18485a` (2026-12-11), which is not the recorded `main` tip `904df4ac44fe`. |
| Bricks-64 | C64-DOS userspace simulator plus `brickvm.c`, which states it is not hardware isolation. A prebuilt `c64dos` is in the tree and was not executed. |
| Bricks rehearsal repos | Python workflow packages. Monster-Baseline is zips, not unpacked. |
| CPU | Partial AArch64 functional simulator, 16 MiB RAM, class `silica::Cpu`. Not a complete ISA. |
| chip-4004 | Single-file Python MCS-4 simulator. README still says `github.com/yourname/mcs4-bitaccurate.git`. |
| Gibbs-bare-metal | NumPy image models on toy 8×8 data. |
| display-driver, Five-Nines, Zero, Silica, Silica-Host-2 | Descriptions claim bare-metal, NT-like, or emulator-host work. **Not line-reviewed.** Do not promote them to operating systems on the description alone. |

## Classical AI and local models

**5-Senses** README (default branch, read this session) describes a local classical stack: multilayer perceptron, Hopfield memory, expert rules, n-gram language model, BM25 archive, truth-status labels. Eyes and Ears are marked placeholder. Spine/governance is partial. A zip of the repo (`5-Senses-main.zip`) is committed inside the repo. Actions "Python CI" concluded success on 2026-12-14 at `34e63cbaaf05` (not re-run here; also not identical to recorded HEAD `e2310cffcd`).

**5-Senses-LeWM** was not fully read. Opened code uses `torch.load(..., weights_only=True)` and `np.load(..., allow_pickle=False)`. HEAD merge message is `integration/cortex-eyes-event-adapter`. Actions `tests-and-artifacts` succeeded on that same SHA `ac9c3653a0dc`.

**pinecone** `app/harness.py` runs model-authored Python via `eval`/`exec` with a reduced builtin dict and a live `PineconeMemory` object. It also constructs OpenAI and Pinecone clients from API keys. **pinecone-neural** files that were opened do not contain that `eval`; a test is named `test_calculator_uses_bounded_ast_not_eval`. The two repos must not be conflated. StackAlign's November status note already warns against deploying a sidecar that executes model Python.

**DualBrain** `demo_backend` returns a first candidate that contains `eval` as a deliberately bad solution for a retry demo. Whether a later stage executes generated files was not traced.

**MasterBot** `python/model_emitter.py` `pickle.load`s and `pickle.dump`s. **ergo-mini** loads a checkpoint with `weights_only=True` in `sample.py`, and the repo also contains `checkpoints/ergo_mini.pt` (~4.9 MB). **midi_note_neural** ships `checkpoints/default_150m.pt` (~3.3 MB). **Trapeze** ships safetensors (~3.4 MB and an int8 file). None of these weights were loaded.

**LLM-models**, **Neural-Compressor-Script**, **expert-lamp**, **Cortex.lattice**, **offline-llm-cpp**, **aetherion-studio**, and **MingForge-Design-Lab** are in the tree inventory and, for several, in downloaded file sets, but they were not given the same contract-level read as StackAlign. Neural-Compressor-Script Actions `neural-compressor-integration` succeeded on 2026-11-26 at the recorded HEAD. Their internal completeness is **not** established here. `expert-lamp` HEAD is only "Update README.md" on 2026-10-25.

**secure-llm** contains a static auditor that disassembles pickle with `pickletools` and says it does not execute it. That is a defensive tool, not proof the rest of the account follows it.

## Audio

No common library was found.

| Tree | What the file listing shows | Source status |
|---|---|---|
| hush-daw | 239 files, CMake, `engines/`, `cosmic-studio/`, committed `.o` and CMake cache, a 2.5 MB integration zip | README read. DSP algorithms not line-audited. Actions "HUSH Nightly Build" success on recorded HEAD `de07446288fb` (2026-12-14) |
| hush-processor | C++ sources plus prebuilt `prebuilt-linux-x86_64/hush` and `hush_gui` and many zip archives | Not executed. Binaries are unaudited |
| HUSH Cosmic Studio repo | ~65 `.cpp`, ~33 `.hpp`, tests, and a 2.8 MB starter zip | Tree only |
| hush-core, hush-modules, symmetrical-pancake | Zip and hash sidecars | Source not expanded |
| HarmoniaCodec / HarmoniaCodec-Music | Python neural and streaming tests. Music tree includes `complex_rvq.py`, `train_codec_ae.py` | Not line-audited. HarmoniaCodec Actions "Phase coherence" success 2026-12-11 |
| Crystal-Codec-Newton | 3 zip archives, notes, no expanded source | Source not inspected |
| Perception-Audio-Codec | One Python file `perception_codec_5_6.py` plus notes | Not line-audited |
| Mobius-Canceller | JUCE-style `PluginProcessor.cpp` and `tests/MobiusDspTests.cpp` | DSP regression Actions success 2026-11-26 on recorded HEAD |
| blackface-compressor, LA2A-compressor, N-DX | C++ plugin-shaped trees (JUCE/CMake, presets) | Not line-audited |
| vocal-unison | `LICENSE`, `README.md`, `change-the-pipeline.md` | Documentation only |
| Aura-V | Python package with `true_peak_limiter.py` and `compressor.py` | Paths only |
| Aura-G-Adapter | Python plus demo WAVs; `la2a_py.py`, `harmonia_guitar.py` live in this repo | Paths only. Not proof of a shared package |
| iem-fenwal-dac-emulation | Research scaffold; multi-megabyte WAV stems dominate the size | Not a product codec |
| pitch-ruler | Browser YIN tuner (`src/dsp.js`) | README read |

`fuzzy-octo-lamp` is large (about 21 MB) and its description says a NumPy sports-theme synthesizer. It was not opened. Size is not evidence of a DAW.

## Graphics, games, and video

See [cluster-graphics.md](cluster-graphics.md) for SHAs and path citations. Short form:

- **Unrealistic Engine** renders on the CPU and writes GIFs. Physics and skeletal animation are marked planned on its `STATUS.md` and are absent from the 43-blob tree. `game-engine-files` is the larger v0.4 snapshot of the same line, including 2D physics headers and `src/audio/`.
- **unreachable-engine**, **game-engine-docs**, **modern-cinema**, and **System-G** are the other lineage (C++20 Null-RHI), not a rename of Unrealistic.
- **jubilant-guide** exports glTF from Blender. Both sides say the engine cannot import that GLB yet.
- **ParallaxForge-V2** is its own C++23 renderer (seven-plane 2D, ray-marched 3D). Actions "C++23 CI" succeeded on recorded HEAD.
- **video-maker** writes frames offline. Optional adapters include Unrealistic and Parallax only if CMake is pointed at a checkout. Python files beside it are inference and search wrappers.
- **TreeGen** is an Unreal-oriented asset pack (FBX, PBR). It is not Unrealistic Engine. The tree was not downloaded.
- Small HTML games from 2026-12-15 (`homebrew`, `shoot-the-star`, `crate-smash`) are in the inventory. They were not played.

## Security products

`pentest_agent` is a scoped search harness over named security tools. Scope code exists. Exploit command lines were not extracted and nothing was run. Latest observed Actions "Build and supply-chain gates" succeeded on 2026-11-24, not necessarily current `main` (`30cd88f3e9c7` was the recorded tip).

`watchtower-pattern` is detect-and-review, not an enforcer. apple-cider reimplements the idea and does not import it. `nightwatch` can call `systemctl` and an allow-listed remediation command that is off by default. `Sentinel` verifies GitHub webhook HMAC. `fw-rule-compiler` is a numeric DSL for fast-weight rules, not a firewall. `Trapeze` / `Trapeze-Secure` were only partly read; Trapeze ships safetensors.

## Documentation and manuscripts

`Building-an-Agentic-Operating-System`, `The-Genre-Prompt-Guide`, `Markov`, `Foreground`, `savage-graveyard` (IB sample chapter), and `StackAlign-Music-Research` are books or prompt manuals. They are part of the intellectual record. They are not runtimes.

## Long tail

215 repositories have at least one path whose name looks like a test. 99 have a workflow file. 22 have fewer than 5 blobs. One is empty. GitHub's adjective-noun names (`cautious-octo-memory`, `legendary-pancake`, and dozens more) are **not** evidence of emptiness and **not** evidence of a product. `fuzzy-octo-lamp` and `legendary-octo-broccoli` are large. Treating the long tail as either "all junk" or "all finished software" would be false.

## Maturity in one paragraph

The engineering that holds up to a file read is careful about gates: StackAlign fails closed on TLS issuance and restore; apple-cider will not mark `VERIFIED` without two structural passes; Agentic-OS writes down what it has not run. The same portfolio also commits prebuilt binaries, pickle checkpoints, nested zips of itself, and an `eval` tool. Current StackAlign `main` does not have a green CI run. Nothing in this session was rebuilt, so "it compiles" remains either a GitHub Actions observation or a repository claim.
