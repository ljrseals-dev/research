# Repository technical audits

This file is the index of source-level findings. It does not repeat every quote.

| Part | File | Scope | Limit |
|---|---|---|---|
| A | [cluster-systems.md](cluster-systems.md) | 28 systems, agent, and security-adjacent repos | No builds. Some modules unread (listed as outstanding questions in that file) |
| B | [cluster-graphics.md](cluster-graphics.md) | 50 graphics, engine, MCP, and media repos | No builds. TreeGen assets not downloaded |
| C | This file, below | AI and audio facts checked by opening files or trees during the same session | Not a line audit of every audio algorithm |
| D | [ORGANIZATION_MASTER_INVENTORY.md](ORGANIZATION_MASTER_INVENTORY.md) | All 335 repos, structural only | Heuristic class is not an audit |

Test status vocabulary used everywhere: **WRITTEN, NOT RUN** unless a GitHub Actions conclusion was retrieved, in which case the label is **CI CONCLUSION OBSERVED** plus the run URL. No label here is **VERIFIED** by executing the suite in this session.

## Part C — AI findings with file evidence

### 5-Senses

- URL: https://github.com/ljrseals-dev/5-Senses
- HEAD inspected via commits API: `e2310cffcdaa5bc9556fc694a02c1570f35d12c2` (2026-12-14) "Merge pull request #41 … project-cortex-acceptance-harness"
- README anatomy table: Brain, Memory, Archive, Expert, Language, Neural marked working; Eyes/Ears **Placeholder**; governance partial.
- Tree: `body_of_secrets/`, `Makefile`, workflows `python-ci.yml` and `tests.yml`, and a committed `5-Senses-main.zip` (~979 KB).
- CI CONCLUSION OBSERVED: Python CI success, run on 2026-12-14, head `34e63cbaaf05`, https://github.com/ljrseals-dev/5-Senses/actions/runs/49248873754 — not the same SHA as the commits-API tip above. The tip may have moved, or that run may not be the latest push. Not re-run.

### 5-Senses-LeWM

- HEAD `ac9c3653a0dc81a92605c98e0114db2e76a46a8b` matches the successful Actions run `tests-and-artifacts` (https://github.com/ljrseals-dev/5-Senses-LeWM/actions/runs/49226290783).
- `senses/world_model/adapter.py` loads checkpoints with `torch.load(path, map_location="cpu", weights_only=True)` and the comment says weights-only, no pickle code run.
- `toy_env.py` and `body_of_secrets/memory.py` use `np.load(..., allow_pickle=False)`.
- What the world model predicts, and whether eyes are more than an event adapter, was not fully read. **PARTIALLY INSPECTED.**

### pinecone versus pinecone-neural

- `pinecone/app/harness.py` function `execute_restricted` compiles a string and calls `eval`, then `exec` on `SyntaxError`. The environment includes a reduced `__builtins__` and the live `memory` object. `AgentHarness.run` constructs `Pinecone(...)` and `OpenAI(...)` from settings. This is an implemented code-execution tool.
- `pinecone-neural/tests/test_tools.py` defines `test_calculator_uses_bounded_ast_not_eval`. A search of the downloaded pinecone-neural Python found no `eval(` or `exec(`. **Do not treat the two repositories as the same code.**
- pinecone-neural Actions "tests" succeeded 2026-12-14 at head `309435081859` (https://github.com/ljrseals-dev/pinecone-neural/actions/runs/49250756115). Whether that SHA is `main` was not re-checked against the earlier tip `30a2b5bf5b00`.

### DualBrain

- `dualbrain/brains.py` `demo_backend` returns source text containing `eval` only when `feedback` is empty, and a normal `a + b` afterwards. The docstring says the first try is deliberately flawed. Execution of that string was not found in the portion read.

### Checkpoints and pickle

| Path | Fact |
|---|---|
| `MasterBot/python/model_emitter.py` | `pickle.load` and `pickle.dump` of `self.iso` |
| `ergo-mini/sample.py` | `torch.load(..., weights_only=True)` |
| `ergo-mini/checkpoints/ergo_mini.pt` | ~4.9 MB blob in the tree. Not loaded |
| `midi_note_neural/checkpoints/default_150m.pt` | ~3.3 MB. Not loaded. PyTorch `.pt` is commonly a pickle zip |
| `Trapeze/checkpoints/trapeze-nano.safetensors` | ~3.4 MB. Safetensors is not pickle. Not loaded |
| `MSD_musicnn_optimized` `*_fp16.pt` | ~1.6 MB. Not loaded |
| `secure-llm/code/recipe_3_1_artifact_auditor.py` | Disassembles pickle with `pickletools` and states it never unpickles to execute |

### Agentic and model repos not line-closed

`LLM-models`, `expert-lamp`, `Cortex.lattice`, `offline-llm-cpp`, `offline-model`, `secure-llm-file-server`, `Secure-LLM-Construction-Protocol`, `aetherion-studio`, `MingForge-Design-Lab`, `posttrain-agent-kit`, `hierarchical-memory-agent`, `fast-weights`, `realm-quant`, `llama32-1b-arch` have trees and, in several cases, downloaded samples under `/tmp` during research. They are **not** marked technically complete. `llama32-1b-arch/llama32_1b/secure.py` docstring says encrypted-at-rest loading with no pickle; the implementation was not reviewed. `Agentic-OS` README states no model weights are bundled.

`Five-Nines` description claims a clean-room NT-like layering. CI "ci" succeeded 2026-12-11 on `4c0a3064436e`, which matches the recorded HEAD. Source was not read. **INSUFFICIENT EVIDENCE** to call it a kernel.

## Part C — audio findings with file evidence

Algorithms (LUFS, true-peak compliance, MDCT, aliasing) were **not** verified by reading the DSP bodies, except where a path name is cited. Presence of a file is not presence of a correct algorithm.

| Repo | HEAD (commits API) | What is actually in the tree | Tests |
|---|---|---|---|
| hush-daw | `de07446288fb` 2026-11-01 "Sync project files via Zip2Git" | CMake project, `engines/`, `cosmic-studio/`, `integration/`. README documents session CLI and options including `HUSH_USE_STUBS` default ON. Committed build debris (`.o`, CMake ABI `.bin`). Nightly Actions success observed on this SHA | WRITTEN, NOT RUN here |
| hush-processor | `31896f9acd` 2026-11-17 | `src/audio.cpp`, PortAudio backend, prebuilt ELF `hush` and `hush_gui`, many historical zips | NOT RUN. Binaries not executed |
| hush-core | `31bc9a5f9d` 2026-10-25 | Seven zips and two READMEs | NOT APPLICABLE until unpacked |
| hush-modules | `3c316f3891` 2026-10-25 | `hush-midterm-deliverable.zip`, `Hush-SHA256.txt` | NOT APPLICABLE until unpacked |
| HarmoniaCodec | `e677284ea6` 2026-12-11 phase-coherence merge | `harmonia.py`, `harmonia_neural.py` (~56 KB), `harmonia_phase.py`, streaming tests | CI CONCLUSION OBSERVED success, run 48720064482. Not re-run |
| Crystal-Codec-Newton | `ae872450c0` 2026-10-25 | Three versioned zips, NOTES, README, a JPEG. No `.cpp` or `.py` | Source **not in the expanded tree** |
| Perception-Audio-Codec | `10b256de2c` 2026-10-25 | `perception_codec_5_6.py` only | NOT RUN |
| Mobius-Canceller | `e1afb5582a` 2026-11-26 | `Source/PluginProcessor.cpp`, editor, `tests/MobiusDspTests.cpp`, CMake | CI success observed on that SHA |
| vocal-unison | `97544bdb69` 2026-11-06 | Markdown only | NOT APPLICABLE |
| N-DX | tree | CMake, `src/`, JUCE helpers, 19 `.vstpreset` files, Windows `.bat` build scripts | NOT RUN |
| blackface-compressor | `57ffe53c20` Zip2Git 2026-11-06 | `source/` C++ headers and cpp, panel PNGs | NOT RUN |
| LA2A-compressor | tree | `source/la2a_processor.cpp`, `CLAIMS.md`, `LIMITATIONS.md`, `build_vst3.bat` | NOT RUN |
| Aura-V | tree | `aura_v/modules/true_peak_limiter.py`, `compressor.py` | NOT RUN |
| pitch-ruler | tree | `src/dsp.js`, HTML, YIN described in README | NOT RUN |

`HUSH_USE_STUBS` defaulting ON in the hush-daw README means a default build is documented to include stubs. That is an implemented-versus-stub fact from the README, not from a compile.

Cross-imports: Aura-G-Adapter contains files named `harmonia_guitar.py` and `la2a_py.py` inside that repo. That is vendored or rewritten source in one tree, not a package dependency that was proven to track HarmoniaCodec or LA2A-compressor commits.

## Part C — graphics pointer

Do not summarize over [cluster-graphics.md](cluster-graphics.md). The determinations that must not be lost:

- Blob SHA overlap is real and partial between `procedural-anim`, `Unrealistic-Engine`, and `game-engine-files`.
- jubilant-guide's exporter writes GLB. Native import is planned on both sides.
- ParallaxForge shares no paths with Unrealistic.
- `video-maker` adapters include external headers only when CMake is configured with a path.
- `cinema_generate_texture` returns a Pollinations URL string and the handler comment says no network call is made in that function.
- `MCP-1` is not an MCP server.

## Missing functionality called out by the code itself

- StackAlign: tenant isolation, DB grants, restore, TLS issuance.
- apple-cider: `kernel.run` does not verify; FastAPI absent; dry-run default.
- Agentic-OS: owner unassigned; no real model; integrations unverified.
- Unrealistic `STATUS.md`: native BVH, physics, skeletal animation, GLB import planned.
- jubilant-guide `STATUS.md`: native engine hand-off planned.
- BRICKS-64-MicroVM README: LLM workload not started; KVM proof job is commented out of CI.
- hush-daw README: live ALSA soak not run; ONNX neural not run; stubs default on.
- 5-Senses README: eyes and ears placeholder.

## Repositories requested by name and not present

Battlefield - Holy War: not found. TextureSetNeuralCompressionSample: not found. `expert-lamp` exists and was not line-reviewed.
