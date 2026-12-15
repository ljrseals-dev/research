# Cluster AI research — `ljrseals-dev` (default branch only)

Investigation date: 2026-12-14 (session clock). Method: GitHub REST via `gh api` only. No clones, no weight downloads, no test runs, no training, no execution of repository code. Source was fetched with `Accept: application/vnd.github.raw` for text files under ~200 KB, skipping `vendor/`, checkpoints, corpora, images, and binaries. Conclusions below are from those files plus tree listings. Anything not in the fetched tree is marked **NOT FOUND**.

GitHub license API `spdx_id` is reported separately from the `LICENSE` file text when they disagree. Dependency lines are **minimum bounds (`>=`)**, not exact pins, unless noted. **Every test file below is WRITTEN NOT RUN.**

Code search caveat: `GET /search/code` on this date returned `total_count: 0` for `LeWM user:ljrseals-dev`, for `cortex_lattice OR Cortex.lattice user:ljrseals-dev`, and for `five_senses_ext OR five-senses-ext user:ljrseals-dev`. `DualBrain user:ljrseals-dev` returned 7 hits, all in `offline-model` and `genius-brain`, and **none** in `DualBrain` or `5-Senses-DualBrain`. That index is incomplete for recently pushed repos. Cross-repo claims below are from the fetched default-branch sources, not from code search.

---

## Project Cortex

**Project Cortex is a contract inside `5-Senses`, not a single runtime.** The name also collides with `Cortex.lattice`, which is a different product (GGUF → `.lattice` bundle). There is no repository named `Project-Cortex`.

### What the contract says

`5-Senses/docs/PROJECT_CORTEX_INTEGRATION.md` (on `main`, merged in HEAD `e2310cffcdaa5bc9556fc694a02c1570f35d12c2`, subject “Merge pull request #41 … integration/project-cortex-acceptance-harness”) assigns roles:

| Named repo | Claimed Cortex role | What `main` actually shares |
| --- | --- | --- |
| `5-Senses` | Brain, expert rules, archive, canonical sensory event | Owns `body_of_secrets/sensory/events.py` schema `cortex.sensory-event/v1` |
| `5-Senses-LeWM` | Eyes / visual world model | Emits a **JSON dict** with the same schema string. Does **not** import `5-Senses` |
| Ears | Audio / MusicNN | Event translator on `main`. Model loader lives on a **branch**, not `main` |
| `DualBrain` | Policy / generation | No import either way. Two different DualBrain trees exist |
| `hierarchical-memory-agent` | Persistent hierarchical memory | No import on either `main`. Hook exists only on a branch |
| `apple-cider` | Conductor / evidence (not in the priority list) | Mentioned in docs only. Branch `integration/cortex-evidence-bridge` exists; not audited here |
| `5-Senses--defensive-harness` | Defensive validation | Docs call it an experimental draft. Harness does not import Cortex types |

The doc’s own status line: “first integration slice; sensory event schema v1 is implemented… This document describes intended boundaries, not completed hardware or model integrations.”

Build sequence in that file: M1 event contract “implemented here”; M2–M8 are a sequence of intended connections (Eyes, Ears, brain ingestion, memory, Apple Cider, fusion, release). Several of those slices have since landed as **pure adapters** (see below). Hardware capture, camera, microphone, and multi-repo CI are still explicitly out of scope.

### Implemented on `5-Senses` `main` (code, not just docs)

- **Event envelope.** `body_of_secrets/sensory/events.py`: `SCHEMA_VERSION = "cortex.sensory-event/v1"`, modalities `{vision, audio, text, touch, proprioception, vestibular}`, truth statuses `OFFICIAL | CONSENSUS | PLAUSIBLE | SPECULATIVE | UNKNOWN`. Module docstring: it “does not open devices, read payload references, call providers, or assert that an observation is true.”
- **Temporal alignment.** `body_of_secrets/sensory/temporal_alignment.py` and `docs/PROJECT_CORTEX_TEMPORAL_ALIGNMENT.md`. Time buckets only. Doc: “not a general probabilistic sensor-fusion engine.”
- **Conflict reporting.** `body_of_secrets/sensory/conflict_reporting.py`. Compares only caller-listed feature keys. Status stays `UNRESOLVED` / `UNKNOWN`.
- **Brain evidence bridge (M4).** `body_of_secrets/brain/sensory_evidence.py`. Translates an event into `SensoryEvidence`. Does not open payloads, write the archive, or call a model (`docs/PROJECT_CORTEX_BRAIN_INGESTION.md`).
- **Ears event adapter, duck-typed.** `body_of_secrets/sensory/musicnn_events.py` `musicnn_analysis_to_event()`. Docstring: does not read audio, load checkpoints, or record microphones. Predictions stay `UNKNOWN`.
- **Acceptance harness.** `body_of_secrets/cortex/acceptance.py` `run_cortex_acceptance()`. `docs/PROJECT_CORTEX_ACCEPTANCE_HARNESS.md`: “intentionally has no import-time dependency” on hierarchical memory or Apple Cider. Callbacks are injected. “It does not dynamically import, install, or launch external repositories.” Tests use fakes (`tests/test_project_cortex_acceptance.py`).

Classical local brain (separate from Cortex, but it is the “Brain” the contract names):

- `body_of_secrets/expert/rules.py` forward-chaining rules
- `body_of_secrets/neural/hopfield.py` discrete Hopfield (pure Python)
- `body_of_secrets/neural/mlp.py` small MLP + XOR demo
- `body_of_secrets/language/ngram.py` n-gram LM
- `body_of_secrets/memory/store.py` SQLite key/value memory
- `body_of_secrets/archive/store.py` local BM25 archive
- `body_of_secrets/brain/engine.py` + `modes.py`. `CLASSICAL` / `ARCHIVE` / `AUTO` do not allow the LLM provider (`allows_provider` is true for `RESEARCH` and `HYBRID` only; `ARCHIVE` excerpt confirms document grounding)

`README.md` anatomical table still says **Eyes / Ears = Placeholder**. That table is stale relative to the sensory-contract code. There is still **no camera, no microphone, no pixel model, and no audio model** inside `5-Senses` `main`.

### Eyes (`5-Senses-LeWM`) — implemented educational model, not official LeWM

`senses/world_model/jepa.py` is an explicit “Simplified educational LeWorldModel-style JEPA” (CNN encoder, prediction + SIGReg, `detach_target=False`). `README.md` says the official ~15M model is the “production path” and “That glue is not written or tested here.”

`senses/world_model/cortex.py` `world_model_output_to_event()` builds the same schema string, modality `"vision"`, producer `"5-senses-lewm/0.1"`, truth status forced to `UNKNOWN`. File docstring: “deliberately independent of the 5-Senses package.” The caller is told to pass the dict to `body_of_secrets.sensory.events.SensoryEvent.from_dict` **in the other repository**. There is no `import body_of_secrets.sensory` in LeWM.

Also implemented in-repo (educational, torch): surprise z-score, CEM planner, `PhysicsGrounder` on a numpy `BallWorld` (`senses/world_model/toy_env.py`, `physics.py`). Checkpoint I/O: `torch.save` of `state_dict` and `torch.load(..., weights_only=True)` in `senses/world_model/adapter.py`. README: official `stable_worldmodel` checkpoints are **not** loaded here.

LeWM also vendors its **own** smaller `body_of_secrets/` (Hopfield, rules, CLI). That package is not the `5-Senses` tree (no `sensory/`, no `cortex/acceptance.py`).

Camera capture: **NOT FOUND**. `docs/PROJECT_CORTEX_EYES.md`: “does not capture or decode images” and “does not claim real-world scene understanding or camera support.”

### Ears — split across repos and branches

On `5-Senses` `main`: only the duck-typed event translator above.

**NOT FOUND on `main`:** `body_of_secrets/sensory/musicnn_adapters.py`. `docs/PROJECT_CORTEX_EARS.md` still shows:

```python
from body_of_secrets.sensory.musicnn_adapters import predict_msd_tags
```

That import does not resolve on `main`. The file **does** exist on branch `feat/ears-msd-adapters` (tree also contains `musicnn_frontend.py`, `musicnn_msd.py`, and `tests/test_musicnn_*.py`). Those branches were not reviewed as the implementation of `main`.

`five-senses-ext` (`five_senses_ext/ears/audio.py`, `eyes/vision.py`) is a **stdlib** WAV/FFT/pitch and Netpbm/Sobel/Hopfield package. `five_senses_ext/__init__.py`: “Never imports or modifies `body_of_secrets`.” It does not emit `cortex.sensory-event/v1`. Integration is files and CLI (`README.md`).

`5-Senses-Video-Analyst` is a separate Ollama/Whisper/ElevenLabs scaffold. It does not import `SensoryEvent`. `README.md` mentions `5-Senses-LeWM` only as related work.

### Memory

- `5-Senses` SQLite `Memory` and BM25 `Archive` are implemented and local.
- `hierarchical-memory-agent` `main` (`src/senses_memory/agent.py`) implements `MemoryAgent` with `on_memory_write`, `memory_search`, `memory_expand`, `memory_pin`, `memory_forget`, `memory_reason`. **`on_sensory_event` is NOT FOUND on `main`.**
- Branch `integration/cortex-sensory-memory` **does** define `def on_sensory_event(self, event: dict) -> Atom:` (confirmed by raw fetch of that ref; not a `main` fact). `docs/PROJECT_CORTEX_ACCEPTANCE_HARNESS.md` says the memory callback “can be bound” to that method “from the hierarchical-memory-agent Cortex adapter branch.” The example imports `senses_memory.agent` and `apple-cider` modules. Those imports are documentation, not dependencies of `5-Senses` `pyproject.toml`.

### Local inference vs Cortex

Local inference is optional and **not** inside the sensory envelope:

- `body_of_secrets/brain/providers.py`: `OpenAICompatibleProvider`, `AnthropicProvider`, `HarfBuzzWasmProvider` (subprocess, `shell=False`, stripped env).
- `body_of_secrets/brain/offline_cpp_provider.py`: ctypes load of a caller-supplied `offline-llm-cpp` shared library. Docstring: “No download, subprocess, remote fallback, or implicit model selection.”
- `default_provider()` will construct OpenAI or Anthropic if `OPENAI_API_KEY` / `ANTHROPIC_API_KEY` is set and no explicit local provider is selected. Engine modes that set `allows_provider=False` are not supposed to call it (`tests/test_engine.py` name: `test_offline_modes_never_resolve_default_provider` — **WRITTEN NOT RUN**).

`Cortex.lattice` README says it is “built to the local-first, truth-status, and anatomical-architecture standards of 5-Senses.” Its code (`cortex_lattice.*`) does not import `body_of_secrets` or `SensoryEvent`. It is a weight-bundle tool, not the Eyes/Ears/Brain bus.

### Shared APIs: evidence of absence

On the fetched default-branch Python sources:

- **NOT FOUND:** `import` / `from` of `senses.world_model` inside `5-Senses`.
- **NOT FOUND:** `import` of `body_of_secrets.sensory` inside `5-Senses-LeWM`.
- **NOT FOUND:** `import dualbrain` inside `5-Senses` or `5-Senses-DualBrain`.
- **NOT FOUND:** `import senses_memory` inside `5-Senses` `main` (only a doc example and a fake class in `tests/test_project_cortex_acceptance.py`).
- **NOT FOUND:** `import five_senses_ext` inside `5-Senses`.
- The only shared contract that exists in both trees as code is the **string** `cortex.sensory-event/v1` plus a similarly shaped dict (`5-Senses-LeWM/senses/world_model/cortex.py` vs `5-Senses/body_of_secrets/sensory/events.py`). They are not a shared installed package.

`DualBrain/dualbrain/engine.py` keeps a string map `REPOS` naming `5-Senses`, `Five-Nines`, `secure-llm`, `hierarchical-memory-agent`, and others. That is a comment-level ownership diagram, not an import.

---

## Priority repositories

### 5-Senses

- **URL:** https://github.com/ljrseals-dev/5-Senses
- **HEAD:** `e2310cffcdaa5bc9556fc694a02c1570f35d12c2` — 2026-12-14T07:13:33Z — “Merge pull request #41 from ljrseals-dev/integration/project-cortex-acceptance-harness”
- **License:** MIT (`LICENSE`; GitHub SPDX `MIT`).
- **Purpose from code:** package name `body-of-secrets`. Local classical engine: rules, Hopfield, MLP, n-grams, SQLite memory, BM25 archive, truth-status prompts, optional LLM providers, Boy Scout acquisition/cleaning, sensory event contract. Entry console scripts in `pyproject.toml`: `body-of-secrets = body_of_secrets.interface.cli:main`, `body-of-secrets-music = body_of_secrets.music.cli:main`.
- **Implemented:** modules listed in the Cortex section plus `body_of_secrets/interface/cli.py` (`ask`, `import`, `clean`, `search`, `memory`, `ngram`, `neural`, `status`, `music`), `scouting/corpora.py`, `scouting/models.py`, `scouting/cleaning.py`, `scouting/integrity.py`, `compression/quantize.py` (integer CDF frequencies for byte coding, **not** weight quantization), `music/` symbolic MIDI/ABC n-gram teacher.
- **Stub / docs / not on this commit:** README Eyes/Ears “Placeholder”; `musicnn_adapters` (branch only); pickle/safetensors/GGUF loaders **NOT FOUND** in package code. `docs/INTEGRATION-OFFLINE-CPP.md` says the offline model format is upstream OLLM v1, “do not assume GGUF, safetensors, or other formats are supported.” `docs/INGEST_SCAN_PREFLIGHT.md`: “On inspected main, there is no MCP adapter.”
- **Formats:** none loaded. Optional external OLLM via ctypes; optional OpenAI-compatible HTTP client. Boy Scout `acquire_model` calls `huggingface_hub.snapshot_download` and writes a SHA-256 manifest; it does not `torch.load` the snapshot (`scouting/models.py`).
- **Quantization:** `quantize_cdf` only. Weight quant **NOT FOUND**.
- **Training:** in-process MLP `train()` and n-gram / music n-gram counting. No GPU trainer.
- **RAG:** BM25 over a local SQLite archive (`archive/store.py`), plus memory search. Embedding RAG **NOT FOUND**.
- **MCP:** **NOT FOUND** on `main`. Branch name `integrate-offline-doc-mcp` exists; not reviewed.
- **Offline vs network:** README: “Fully offline operation by default” and “zero telemetry.” Code that **does** open the network when called: `scouting/models.py` `https://huggingface.co/api/models` and `snapshot_download(..., local_files_only=False)`; `scouting/corpora.py` Hugging Face datasets API and `https://archive.org/advancedsearch.php`; `providers.py` OpenAI and Anthropic clients. `config.py` calls `load_dotenv()` and reads `OPENAI_API_KEY` / `ANTHROPIC_API_KEY`. Default model string is `gpt-4o` (`BOS_MODEL`).
- **Dependencies (`pyproject.toml`):** required `python-dotenv>=1.0.0`. Optional `openai>=1.0.0`, `anthropic>=0.25.0`, dev `numpy>=1.24`, `pytest>=7.0`, `ruff>=0.4`, `mypy>=1.8`. `huggingface_hub` is imported but **not** listed in `pyproject.toml`.
- **Tests:** 29 files under `tests/` including `test_project_cortex_acceptance.py`, `test_sensory_events.py`, `test_musicnn_events.py`, `test_engine.py`, `test_offline_cpp_provider.py`. **WRITTEN NOT RUN.**
- **Security:** no `pickle.load` / `torch.load` in package code. `subprocess.run` in `HarfBuzzWasmProvider` is argv-list, `shell=False`, env reduced to `PATH/HOME/LANG/LC_ALL/TMPDIR`. `acquire_model` downloads remote weights when invoked (revision must match `^[0-9a-f]{40}$`). Keys come from the environment, not hardcoded. Tree also contains `5-Senses-main.zip` (979123 bytes) and a large Britannica text under `data/sample_corpus/` — not executed.

### 5-Senses-LeWM

- **URL:** https://github.com/ljrseals-dev/5-Senses-LeWM
- **HEAD:** `ac9c3653a0dc81a92605c98e0114db2e76a46a8b` — 2026-12-14T06:21:00Z — “Merge pull request #3 from ljrseals-dev/integration/cortex-eyes-event-adapter”
- **License:** `LICENSE` text is MIT. GitHub API SPDX was `NOASSERTION`.
- **Purpose from code:** educational pixel JEPA (`LeWMStyle` in `senses/world_model/jepa.py`) plus a numpy classical core (`body_of_secrets/brain.py`, `expert.py`, `memory.py`, `truth.py`) and a Cortex vision-event serializer.
- **Implemented:** toy env, trainer (`senses/world_model/trainer.py`, `scripts/train_toy.py`), planner, physics grounding, `WorldModelEye.save_checkpoint` / `from_checkpoint`. README says torch tests “have not been run by the author of this revision.”
- **Not implemented:** official `lucas-maes/le-wm` backend (`pyproject` extra `official = []`). No camera. No import of host `5-Senses`.
- **Formats:** PyTorch `state_dict` via `torch.save` / `torch.load(..., weights_only=True)`. `np.load(..., allow_pickle=False)` in `body_of_secrets/memory.py` and `toy_env.py`. GGUF/safetensors/ONNX **NOT FOUND**.
- **Quantization:** **NOT FOUND**.
- **Training:** yes, toy JEPA (`make train` documented).
- **RAG:** **NOT FOUND** (Hopfield recall of binarized latents, not a vector DB).
- **MCP:** **NOT FOUND**.
- **Offline vs network:** no `urllib` / `requests` in the fetched Python. Training and inference are local if torch is installed. Citing the paper does not download it.
- **Dependencies:** `torch>=2.1`, `numpy` (unbounded), `pyyaml` (unbounded). Optional dev `pytest`, `ruff`; `images = pillow`.
- **Entry points:** `body-of-secrets = body_of_secrets.cli:main`; also `python scripts/train_toy.py`, `scripts/chatbot.py`, `scripts/demo_integration.py`.
- **Tests:** `tests/test_classical.py`, `test_physics.py`, `test_toy_env.py`, `test_torch.py`, `test_cortex_event_adapter.py`. **WRITTEN NOT RUN.**
- **Security:** `weights_only=True` on the educational checkpoint path. A method named `eval` in an earlier scan was `adapter.py` `def eval(self)` style naming; the current `from_checkpoint` neighbor is `eval_mode()` calling `self.model.eval()` — not Python `eval()`. No shell.

### 5-Senses-DualBrain

- **URL:** https://github.com/ljrseals-dev/5-Senses-DualBrain
- **HEAD:** `178d06f9f1ccd2be60f3e1331939b6ba27d7dce7` — 2026-12-11T17:24:50Z — “Merge pull request #2 from ljrseals-dev/owner-supremacy/implementation”
- **License:** MIT.
- **Purpose from code:** boundary package under `src/body_of_secrets/integrations/` (artifact harness, StackAlign client, control-plane directives) and `src/body_of_secrets/governance/owner_authority.py`. README: “IMPLEMENTATION SCAFFOLD — BOUNDARY READY.” Does not install StackAlign or mutate live `5-Senses`.
- **Implemented:** harness state machine (`integrations/harness/pipeline.py`), draft generator with `allow_dispatch=False` by default, signed remote directive parser (`integrations/control_plane/directives.py`). StackAlign base URL default `http://127.0.0.1:0` “disabled by default” (`integrations/stackalign/config.py`).
- **Not this repo:** the `dualbrain` package. Zips checked in, not audited internally: `canvi-main.zip`, `stackalign-email-v1.1.0.zip`, `five-senses-ext.zip`, `five_senses_ext_cpp.zip`, `5-Senses-DualBrain ArchitectureCOMPLETE.zip`.
- **Formats / quant / training / RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** dispatch and remote base URL exist but default off. No Hugging Face client in the fetched Python.
- **Dependencies:** no `pyproject.toml` or `requirements.txt`. **NOT FOUND.**
- **Entry points:** `python -m body_of_secrets.integrations.harness.cli_demo` with `PYTHONPATH=src` (README). Tests are scripts (`tests/test_harness.py`, `test_control_plane.py`, `test_owner_authority.py`).
- **Tests:** 3 files. **WRITTEN NOT RUN.**
- **Security:** no pickle. Directive loader is a custom parser (not reviewed line-by-line for crypto correctness). Vendored zips are opaque blobs.

### 5-Senses--defensive-harness

- **URL:** https://github.com/ljrseals-dev/5-Senses--defensive-harness
- **HEAD:** `e61d18207350423983d480c4b93b81a47d7b8679` — 2026-12-04T21:46:58Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** `harness/detector_v2.py` windowed detector; `families.py` technique families; `run_harness.sh` entry. README: “Everything here is an experimental, untested draft. No rule has been validated on real telemetry.”
- **Implemented:** detector + synthetic tests; semgrep rules that flag `pickle.load`, `numpy.load(..., allow_pickle=True)`, `eval`, `exec`, `os.system`, `shell=True` (`ci/semgrep/5senses.yml`); `targets/5-senses/src/artifact_audit.py` rejects `.pkl/.pt/.pth/.bin/.ckpt/.npz/.npy`; `targets/secure-llm/code/` copies of secure-llm recipes (including a torch `DeltaNetFWP` and a GGUF metadata scanner that uses `pickletools`, not `pickle.load`).
- **Not implemented:** production certification. README says rules are not validated on real telemetry. `apply-5senses` patches a checkout; it is not applied inside this snapshot.
- **Formats:** audit/reject pickle, torch zip, safetensors, GGUF headers in the vendored recipe `recipe_3_1_artifact_auditor.py`. The harness itself does not load models for inference.
- **Quant / training / RAG:** **NOT FOUND** in the harness. Recipe 1 is a torch linear-attention equivalence test, not a trained LLM.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** README says detector tests are local. Vendored vLLM YAML contains `urllib` health checks against `127.0.0.1:8000` and example attestation URLs. Those are deployment manifests, not the detector’s runtime.
- **Dependencies:** `requirements-dev.txt`: `pytest>=7`, `pyyaml>=6`, `cryptography>=42`, `numpy>=1.24`.
- **Entry points:** `./run_harness.sh` (`v2`, `families`, `secure-llm`, `apply-5senses`, `lab-offline`).
- **Tests:** `tests/test_detector_v2.py`, `test_loader_chain.py`, plus target tests. **WRITTEN NOT RUN.**
- **Security:** defensive patterns. `run_harness.sh` copies files into a caller-supplied 5-Senses tree when `apply-5senses` is used. Vendored secure-llm code includes `subprocess` (diagnostic agent) and socket servers (telemetry). Treat as lab code, matching the README.

### 5-Senses-Video-Analyst

- **URL:** https://github.com/ljrseals-dev/5-Senses-Video-Analyst
- **HEAD:** `93aff1d82456ccf1a2627c69c17346ece3e00bb4` — 2026-11-26T05:29:27Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** MIT.
- **Purpose from code:** inference-time video protocol. `src/fivesenses/ollama.py` POSTs to `OLLAMA_HOST` default `http://localhost:11434/api/chat`. `whisper_backend.py` loads `faster_whisper.WhisperModel`. `elevenlabs_tts.py` calls `https://api.elevenlabs.io`. `acquire.py` shells out to `yt-dlp`. `memory.py` is SQLite FTS5 over transcript chunks. `training/train_lora.py` calls `FastLanguageModel.from_pretrained(base, max_seq_length=2048, load_in_4bit=True)`. C++ side is a prompt string (`cpp/5_senses_prompt.hpp`), not a model.
- **Implemented vs stub:** README: “This is an inference-time scaffold. It makes a model better at reading a video; it does not change any weights.” Tool wiring is described; a full frame pipeline is not a self-contained vision model in this tree.
- **Formats:** whatever Ollama serves (typically GGUF, not parsed here). Whisper via faster-whisper. LoRA path is 4-bit `from_pretrained` (Unsloth-style API name). No local safetensors parser.
- **Quantization:** `load_in_4bit=True` on the LoRA script only.
- **Training:** `training/train_lora.py` present. Dataset builder `src/fivesenses/dataset.py`.
- **RAG:** SQLite FTS5, not embeddings.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** README says offline Ollama. Code also calls ElevenLabs (needs `ELEVENLABS_API_KEY`) and yt-dlp against a URL. Whisper docstring: “Fully offline once the model is cached” — first load can fetch weights via faster-whisper; that download path is inside the library, not reimplemented here.
- **Dependencies:** `pyproject.toml` required deps **empty**. Optional `faster-whisper>=1.0`, `yt-dlp`, dev `pytest`. LoRA extra (unsloth/torch) **NOT FOUND** in `pyproject.toml`.
- **Entry points:** `fivesenses = fivesenses.cli:main`. CMake target `example_usage`.
- **Tests:** `tests/test_pipeline.py`. **WRITTEN NOT RUN.**
- **Security:** API key from env. `subprocess.check_output` on yt-dlp with a URL argument. No pickle in fetched sources.

### five-senses-ext

- **URL:** https://github.com/ljrseals-dev/five-senses-ext
- **HEAD:** `870544741192b16593925c223f2093888c11825d` — 2026-12-11T12:45:47Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** stdlib-only sidecar. Arithmetic coder (`compression/codec.py`), PPM/Netpbm eyes (`eyes/vision.py`, `eyes/hopfield.py`), WAV ears (`ears/audio.py`), provenance log (`core/provenance.py`), repo guard. Explicit non-import of `body_of_secrets` (`tests/test_all.py` asserts the name is absent from `sys.modules` — **WRITTEN NOT RUN**).
- **Implemented:** measurement and coding, not recognition. README: “Eyes does measurement, not object recognition.”
- **Formats:** PPM, WAV, MIDI SMF0, ABC, custom `.5sbc`. Neural checkpoints **NOT FOUND**.
- **Quant / training / RAG / MCP:** **NOT FOUND** (integer logistic mixer is a codec, not a trained net).
- **Offline vs network:** no network imports in package code.
- **Dependencies:** `dependencies = []`.
- **Entry points:** `five-senses-ext = five_senses_ext.cli:main`, also `python -m five_senses_ext`.
- **Tests:** `tests/test_all.py`. **WRITTEN NOT RUN.**
- **Security:** no pickle, eval, or shell in the package modules reviewed via AST. `baseline --run-tests` is documented to execute the host repo’s tests.

### DualBrain

- **URL:** https://github.com/ljrseals-dev/DualBrain
- **HEAD:** `3527b68b92fae29bc81bb370918edd17e1206c9e` — 2026-12-11T21:40:45Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** reference loop Brain-C / Brain-L → sandbox → gates → signed bundle. `dualbrain/engine.py` docstring names 5-Senses, StackAlign, Five-Nines, secure-llm. `memory.py` is “5-Senses style” SQLite-ish provenance memory implemented **here**, not imported. `brains.demo_backend` returns Python source. First attempt string contains `return eval(...)`. `sandbox.run` executes that source with `subprocess.run([sys.executable, "-I", *argv], env={})` plus `RLIMIT_CPU` / `RLIMIT_AS`.
- **Implemented:** demo backend, policy store, marketing arm, `WeightVault` AES-GCM (`securellm.py`, `cryptography`). README says swap `demo_backend` for a real LLM — that swap is **NOT FOUND** as a real model loader.
- **Formats:** opaque bytes sealed by AES-GCM. No GGUF/torch/safetensors parser.
- **Quant / training / RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** no HTTP client in fetched modules. Sandbox is local subprocess.
- **Dependencies:** no requirements file. Imports `cryptography` (undeclared).
- **Entry points:** `python -m dualbrain`, `dualbrain/__main__.py`.
- **Tests:** `tests/test_integration.py` (unittest). **WRITTEN NOT RUN.**
- **Security:** demo path is designed to emit and then execute `eval` inside the sandbox (`brains.py`). `WeightVault` does not unpickle. Empty subprocess env is intentional isolation, not a VM (docstring says replace with KVM/Firecracker).

### LLM-models

- **URL:** https://github.com/ljrseals-dev/LLM-models
- **HEAD:** `ab5a7bb1b0598f7407c0d6a3b671e819ba52be5d` — 2026-11-19T01:37:34Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** **NOT FOUND** (no `LICENSE` file; GitHub license API returned null).
- **Purpose from code:** bash registry CLI `cli/llm-models` (version string `0.2.0-m2`). `register`, `verify` (SHA-256), `pull`. `prepare`, `deploy`, `rollback` print placeholder text (“Intended behaviour: create derived (quantized/converted) artifacts”).
- **Implemented:** manifest schema `schemas/model-manifest.schema.json`, example `examples/phi-3.5-mini.example.manifest.json`. No model runner.
- **Formats:** whatever URL the operator pulls. No parser for GGUF/safetensors/onnx in the CLI.
- **Quantization:** CLI flag only; implementation **NOT FOUND**.
- **Training / RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** `pull` uses `curl` or `wget`. If `--sha256` is omitted, the CLI warns “artifact stored as unverified” and still stores it (`cli/llm-models` around the pull command).
- **Dependencies:** shell + `jq` used in verify. No Python requirements.
- **Entry points:** `cli/llm-models`. Also `contrib/termux-llm-install.sh`, `contrib/scholar-ai-install.sh`.
- **Tests:** `scripts/smoke-test.sh` only. No unit-test tree. **WRITTEN NOT RUN.**
- **Security:** unverified download path is explicit. Install scripts were not fully audited; they are shell.

### Neural-Compressor-Script

- **URL:** https://github.com/ljrseals-dev/Neural-Compressor-Script
- **HEAD:** `65ff426a10086a385f742a96f34ce2f4787e2650` — 2026-11-26T02:41:39Z — “Merge pull request #2 … checkpoint-resume-best-state”
- **License:** MIT.
- **Purpose from code:** distill a classical single-band compressor into a dilated CNN. `README.md` and `AUDIT.md`: modules adapted from `expert-lamp`, not a byte copy. `training/train.py` teacher contract `expert-lamp-teacher-v1-aligned-frame256`. `model/blocks.py`, `model/losses.py`.
- **Implemented:** training loop, checkpoint save of state dicts + optimizer. `safe_torch_load` **only** `weights_only=True`; on `TypeError` it raises “unrestricted pickle loading is disabled.”
- **Formats:** torch checkpoints. Audio tensors, not LLMs.
- **Quantization:** **NOT FOUND**.
- **Training:** yes (`python -m training.train` style module).
- **RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** no download client in fetched training code.
- **Dependencies:** no `requirements.txt` / `pyproject.toml` in the tree. Imports torch and numpy undeclared. **Pinned deps NOT FOUND.**
- **Entry points:** `training/train.py`.
- **Tests:** `tests/` one module (tree count 1). **WRITTEN NOT RUN.** `AUDIT.md` claims CI on a draft PR; that claim was not re-checked against Actions logs.
- **Security:** pickle fallback removed relative to `expert-lamp` (see that repo).

### expert-lamp

- **URL:** https://github.com/ljrseals-dev/expert-lamp
- **HEAD:** `abf4c5d9285b11d6a3c844d9fbc91b496736f998` — 2026-10-25T17:30:33Z — “Update README.md”
- **License:** file `LICENSE` is 12 bytes, the words `MIT License` only (incomplete MIT text). GitHub SPDX `NOASSERTION`. `pyproject.toml` name is `neural-compressor` version `0.2.0`.
- **Purpose from code:** same compressor-distillation idea. README: “not evidence that a neural compressor is better than a classical one.” Defaults are a smoke test.
- **Implemented:** `model/blocks.py`, `model/losses.py`, `training/dataset.py`, `training/train.py`.
- **Formats:** `torch.save` / `torch.load`.
- **Quant / RAG / MCP:** **NOT FOUND**.
- **Training:** yes. Script entry `neural-compressor-train = training.train:main`.
- **Offline vs network:** no HTTP client in training modules.
- **Dependencies:** `torch>=2.1`, `numpy>=1.24`. Dev `pytest>=7.4`, `pytest-timeout>=2.1`.
- **Tests:** 5 files under `tests/` including `test_dataset.py`. **WRITTEN NOT RUN.**
- **Security:** `safe_torch_load` tries `weights_only=True`, and on **any** `Exception` retries `torch.load(..., weights_only=False)`. That is a pickle code-execution fallback (`training/train.py`).

### pinecone

- **URL:** https://github.com/ljrseals-dev/pinecone
- **HEAD:** `3b9ba3091b95ecbd8f7d57efbb844aa9227e2e8d` — 2026-11-16T20:51:20Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** MIT.
- **Purpose from code:** FastAPI agent with Pinecone namespaces and OpenAI embeddings/chat. `app/memory.py` `PineconeMemory`, `app/harness.py` `execute_restricted` / `AgentHarness`, `app/main.py`.
- **Implemented:** remote RAG (embed → Pinecone upsert/query) and a tool loop. Not a local model.
- **Formats:** hosted OpenAI + Pinecone. No local weight file.
- **Quant / training:** **NOT FOUND**.
- **RAG:** yes, Pinecone + `text-embedding-3-small` (dim 1536). Default chat model `gpt-4o-mini` (`app/config.py`).
- **MCP:** **NOT FOUND**.
- **Offline vs network:** requires `OPENAI_API_KEY` and `pinecone_api_key`. Creates a serverless index (`aws` / `us-east-1`) if missing. Offline claim **NOT FOUND**; this is a cloud app. `Dockerfile`, `run.sh`.
- **Dependencies (`requirements.txt`):** `fastapi>=0.115.0`, `uvicorn[standard]>=0.32.0`, `openai>=1.54.0`, `pinecone>=5.0.0`, `tiktoken>=0.8.0`, `python-dotenv>=1.0.1`, `pydantic>=2.9.0`, `pydantic-settings>=2.6.0`, `httpx>=0.27.0`, `python-multipart>=0.0.12`.
- **Entry points:** `app/main.py` (FastAPI), `run.sh`.
- **Tests:** 1 file. **WRITTEN NOT RUN.**
- **Security:** secrets from env (`.env.example`). Tool execution is “restricted” by the harness; not re-proven here. Cloud index creation is a side effect of startup.

### pinecone-neural

- **URL:** https://github.com/ljrseals-dev/pinecone-neural
- **HEAD:** `30a2b5bf5b002b2454dc28f8f33ae633e5d9aa1c` — 2026-11-20T02:40:01Z — “Merge pull request #5 from ljrseals-dev/fix/provider-client-lifecycle”
- **License:** MIT.
- **Purpose from code:** pinecone harness plus `app/neural/` (SQLite synaptic layer, numpy GNN-style rerank, utility model JSON). Still calls Pinecone and OpenAI.
- **Implemented:** extra local numpy/SQLite ranking beside the cloud index. `app/sessions/redis_store.py` optional Redis. Auth via `API_KEYS` (`app/auth/keys.py`).
- **Formats:** `utility_model_path` default `data/utility_model.json`. Torch is in requirements but a torch training entry **NOT FOUND** in the module list (numpy utilities only in the outlined files).
- **Quant:** **NOT FOUND**.
- **Training:** **NOT FOUND** as a fit loop. `hand_tuned_utility()` exists in `app/neural/utility.py`.
- **RAG:** Pinecone + embeddings, then local rerank.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** cloud by default. README says “GPT-6 Luna Chat Completions by default.” Code default is the string `llm_model: str = "gpt-6-luna"` (`app/config.py`). That string is not evidence a model of that name exists.
- **Dependencies:** same floor as pinecone, plus `numpy>=1.26.0`, `torch>=2.0.0; python_version >= '3.10'`, `redis[asyncio]>=5.0.0`. Test file `requirements-test.txt` similar without uvicorn/httpx/torch.
- **Entry points:** `app/main.py`, `run.sh`.
- **Tests:** 12 files. **WRITTEN NOT RUN.**
- **Security:** API keys in env. Redis and Pinecone are network. No pickle in the outlined app modules.

### Five-Nines

- **URL:** https://github.com/ljrseals-dev/Five-Nines
- **HEAD:** `4c0a3064436e1058954c35b4394154296f670f18` — 2026-12-11T15:27:19Z — “Merge pull request #1 from ljrseals-dev/integration/clang-toolchain”
- **License:** MIT.
- **Purpose from code:** user-mode NT-style microkernel library (`include/ntk/*`, `src/ke.cpp`, `ob.cpp`, `se.cpp`, …). README: “not a bare-metal kernel.” **Not an ML repo.** DualBrain’s diagram points Five-Nines at “build/verify”; this tree does not import DualBrain.
- **Formats / quant / training / RAG / MCP / weight loading:** **NOT FOUND**.
- **Offline vs network:** no network in the C++ sources surveyed (headers/sources are OS abstractions and tests).
- **Dependencies:** C++23 toolchain. No Python requirements.
- **Entry points:** `make test` (README), `src/demo_main.cpp`.
- **Tests:** `tests/test_ntk.cpp` (31285 bytes) and arm shims. **WRITTEN NOT RUN.**
- **Security:** no pickle. Kernel-like APIs are hosted simulations.

### Cortex.lattice

- **URL:** https://github.com/ljrseals-dev/Cortex.lattice
- **HEAD:** `d486c342dbdcbaf3c1e441198a447b90d8b4476d` — 2026-12-07T09:15:53Z — “Update header format in README.md”
- **License:** `LICENSE` file is MIT. `pyproject.toml` says `License :: Other/Proprietary License` and “Noncommercial No-Fee”. `NOTICE` says derived from unofficial PHOTON Rebuilt, not affiliated with Fujitsu. README status table says MIT. **These statements conflict.**
- **Purpose from code:** GGUF → `.lattice` packer and a thin runtime. `format/writer.py`, `reader.py`, `validate.py`, `convert/gguf_reader.py`, `format/legacy_photon.py` (README: opaque importer, structured parse **UNKNOWN**). `backends/llama_cpp.py` is a backend class. `native/placeholder.cpp` — README: “Native lattice-core: not shipped in 0.1.0-alpha.” CLI chat is “Working / stub.”
- **Implemented:** bundle format, hashing, safe paths, CLI `lattice` (`verify`, `inspect`, `pack`, `import-photon`). Conversion quality marked UNKNOWN in README.
- **Formats:** GGUF reader and custom `.lattice`. `util/download.py` exists (fetch not fully quoted here). safetensors/onnx/pickle **NOT FOUND** as loaders.
- **Quantization:** no quantizer of its own; it stores “weights byte-for-byte unchanged” (README).
- **Training / RAG:** **NOT FOUND**.
- **MCP:** **NOT FOUND** (name “Cortex” is not Model Context Protocol).
- **Offline vs network:** README: “zero telemetry, no background network.” Download helper exists for explicit fetches. Not the sensory Cortex bus.
- **Dependencies:** `numpy>=1.26`, `jinja2>=3.1`. Optional dev pytest/ruff/mypy/hypothesis. Optional `torch>=2.2`. `cuda = []`.
- **Entry points:** `lattice = cortex_lattice.cli:main`.
- **Tests:** `tests/unit/test_format.py`, `test_cli.py`, `test_legacy.py`, `test_safepaths.py`, `test_hashing.py`. **WRITTEN NOT RUN.**
- **Security:** fail-closed header checks are the stated design (`format/validate.py`). Native engine is a placeholder, so “inference” is not a shipped C++ runtime on this tag.

### ergo-mini

- **URL:** https://github.com/ljrseals-dev/ergo-mini
- **HEAD:** `95567cdfe29dd8257eec50713cf237c1eb95bd65` — 2026-12-08T23:02:55Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** `model.py` byte-level transformer with top-k MoE (4 experts, k=2). README: 2.46M parameters, CPU demo, “not Amazon Ergo,” “cannot answer questions or follow instructions.”
- **Implemented:** `train.py`, `sample.py`. `sample.py` uses `torch.load(..., weights_only=True)`. `train.py` `torch.save({"model": model.state_dict(), "cfg": model.cfg}, ...)`.
- **Formats:** torch state dict. Checked-in `checkpoints/ergo_mini.pt` (4948043 bytes) was **not** downloaded or loaded.
- **Quant / RAG / MCP:** **NOT FOUND**.
- **Training:** yes (`train.py`).
- **Offline vs network:** no HTTP in the three Python files.
- **Dependencies:** `requirements.txt` is `torch>=2.2` only.
- **Entry points:** `train.py`, `sample.py`.
- **Tests:** **NOT FOUND**.
- **Security:** checkpoint is a pickle-format torch file even when saved as a state dict. Loader sets `weights_only=True`. Shipping a binary `.pt` means the bytes were not reviewed in this pass.

### llama32-1b-arch

- **URL:** https://github.com/ljrseals-dev/llama32-1b-arch
- **HEAD:** `1eac7b184ee7116d22cbc36907226913ffdc1b68` — 2026-12-08T07:00:08Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** pure PyTorch Llama-3.2-1B-shaped decoder (`llama32_1b/model.py`: RMSNorm, RoPE, GQA, SwiGLU). `config.py` also exposes `llama32_1b`, `mistral_7b`, `tiny`. `secure.py` decrypts AES-GCM chunks whose plaintext is a safetensors layout (`MAGIC = b"L32S"`). Docstring: “no pickle.”
- **Implemented:** architecture + encrypted container parser. **NOT FOUND:** `train.py`, tokenizer files, or a weight checkpoint in the tree (15 files, all small).
- **Formats:** in-memory torch parameters; on-disk reader expects encrypted safetensors bytes. GGUF **NOT FOUND**. Does not `from_pretrained`.
- **Quantization:** **NOT FOUND**.
- **Training:** **NOT FOUND**.
- **RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** no HTTP in `model.py` / `secure.py`.
- **Dependencies:** `torch>=2.1`, `cryptography>=42`. Dev `pytest` unbounded.
- **Entry points:** import `llama32_1b`. No console script.
- **Tests:** `tests/test_secure.py` and one other. **WRITTEN NOT RUN.**
- **Security:** design refuses pickle. Keys “must never live in the repo” (docstring). Scrypt/AES-GCM implementation was not executed.

### offline-llm-cpp

- **URL:** https://github.com/ljrseals-dev/offline-llm-cpp
- **HEAD:** `d1520274f93d92f2b4a1768694c35d8346fd50f1` — 2026-12-07T16:14:06Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** C++ decoder-only engine, C ABI `include/ollm/ollm.h`, CLI `ollm`. Format “OLLM v1”: 64-byte LE header, BPE merges, aligned tensors. q8 and f32 fixtures (`fixtures/model_f32.ollm`, `fixtures/model_q8.ollm`) are described as **random tiny weights**, perplexity meaningless (`README.md`).
- **Implemented:** README claims linux-x86_64 GCC/Clang matrix was run by the author. This investigation **did not run it**. README also says Windows, macOS, and ARM NEON paths are “written but never compiled or run.”
- **Formats:** custom OLLM. GGUF/safetensors **NOT FOUND** as loaders. `5-Senses` `OfflineCppProvider` is the Python FFI consumer, in the other repo.
- **Quantization:** q8 scalar dots (README). No GPU.
- **Training:** **NOT FOUND**.
- **RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** `KERNEL.md` mission is “no network access.” A grader checks that a connection probe fails (`net_1`). mmap SIGBUS note for truncated files.
- **Dependencies:** CMake (`CMakeLists.txt`). No Python package deps for the engine. `tools/run_suite.py` is a Python harness.
- **Entry points:** `ollm` binary, `ollm_tests`.
- **Tests:** `tests/test_main.cpp`, `tools/run_suite.py`, fixtures. **WRITTEN NOT RUN** (author claims in README are not re-executed here).
- **Security:** custom parser with overflow-checked size. Fixtures are in-repo binaries (not loaded here). No pickle.

### offline-model

- **URL:** https://github.com/ljrseals-dev/offline-model
- **HEAD:** `9731f84e30315f267a28370ad2876fdb61b12b39` — 2026-12-14T01:32:41Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** `LICENSE`: text/diagrams CC BY 4.0; `code/` MIT. GitHub SPDX `NOASSERTION`.
- **Purpose from code:** a book (`chapters/*.md`) plus small reference modules: `code/expert_memory.py` (sqlite), `code/hopfield_memory.py` (numpy), `code/llamacpp_provider.py`, `code/router.py`, `code/stackalign_gate.py`, `code/weights_provenance.py` (`hash_file`, `verify_weights`). Chapters name DualBrain and genius-brain. This is documentation plus sketches, not a full inference engine.
- **Formats:** `weights_provenance.py` hashes files; it does not parse GGUF. `LlamaCppProvider` is a small provider class (32 lines) — a hook, not llama.cpp itself.
- **Quant / training / RAG / MCP:** **NOT FOUND** as real systems (orchestration chapter discusses them).
- **Offline vs network:** book topic is offline. Provider module was not fully line-audited for HTTP; file is 32 lines and named as a local llama.cpp hook.
- **Dependencies:** **NOT FOUND** (`pyproject`/`requirements` absent).
- **Entry points:** chapter prose; `code/*.py` importable sketches.
- **Tests:** 2 files. **WRITTEN NOT RUN.**
- **Security:** `stackalign_gate.py` uses `shlex`. No pickle in the outlined modules.

### secure-llm

- **URL:** https://github.com/ljrseals-dev/secure-llm
- **HEAD:** `e8016c3f1b7e2ddf1d230a3bd36e16dfd9b91822` — 2026-12-04T01:21:02Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** numbered “recipes,” not a serving stack that loads a production model by itself. `code/recipe_3_1_artifact_auditor.py` sniffs pickle / torch zip / safetensors / GGUF and rejects pickle (“never unpickles”). `recipe_7_1_safetensors_encryption.py` AES-GCM. `recipe_1_1_deltanet_fwp.py` torch DeltaNet vs linear attention. `recipe_10_1_integrity_checked_deltanet.py` numpy MAC chain. `recipe_8_1_vllm_cc_deployment.yaml` is a **manifest** that would launch `vllm.entrypoints.openai.api_server` if applied. `recipe_5_1_secure_diagnostic_agent.py` uses `subprocess` (`nvidia-smi`) and sockets.
- **Implemented:** auditors, telemetry schema, numpy integrity demo, torch equivalence tests inside the recipe file. A running vLLM service is **not** in-tree.
- **Formats:** parsers for safetensors and GGUF metadata; pickle is rejected via `pickletools` / header sniff, not loaded.
- **Quantization:** **NOT FOUND** as a quantizer (MoE scaling law recipe is a curve fit, `recipe_2_1_moe_scaling_law.py`).
- **Training:** **NOT FOUND** (no trainer that updates a foundation model).
- **RAG:** **NOT FOUND** (diagram mentions embeddings).
- **MCP:** **NOT FOUND** here (see construction protocol for a different acronym).
- **Offline vs network:** YAML health checks hit `127.0.0.1`. Attestation URL is an example host. Recipes are local Python.
- **Dependencies:** **NOT FOUND** as a requirements file. Imports used in code: `torch`, `einops`, `numpy`, `cryptography`, `scipy`, `yaml` — undeclared. Self-test script skips recipe 1 if torch/einops missing.
- **Entry points:** `python code/recipe_*.py` and `assets/run_selftests.sh`.
- **Tests:** no `tests/` directory. Self-tests are functions inside recipes. **WRITTEN NOT RUN.**
- **Security:** defensive parsers. `subprocess` in the diagnostic recipe. Do not treat YAML as a deployed hardened cluster; it is a document.

### Secure-LLM-Construction-Protocol

- **URL:** https://github.com/ljrseals-dev/Secure-LLM-Construction-Protocol
- **HEAD:** `a2e9f3036d961d8a770a88939f205a19356c85ad` — 2026-12-04T22:30:38Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** C++ validator and state machine for a JSON spec. `schemas/mcp-1.schema.json` title: “MCP-1 Secure LLM Construction Specification”. Description: “Machine-readable master construction prompt.” **This MCP is not the Model Context Protocol.** `cpp/src/main.cpp` builds an example spec and runs validation / eleven-stage pipeline / elevation modes.
- **Implemented:** schema + C++ reference (`mcp1_validate.cpp`, `mcp1_pipeline.cpp`, `mcp1_elevation.cpp`). No weight loader.
- **Formats / quant / training / RAG:** **NOT FOUND**.
- **Offline vs network:** no HTTP client in `main.cpp` includes. Schema `$id` is `https://example.com/schemas/mcp-1.schema.json` (identifier only).
- **Dependencies:** CMake. No Python requirements.
- **Entry points:** C++ `main`.
- **Tests:** **NOT FOUND** as a separate test target in the file tree (18 files, mostly docs and `cpp/`).
- **Security:** validation of a document, not attestation of a real TEE. No pickle.

### secure-llm-file-server

- **URL:** https://github.com/ljrseals-dev/secure-llm-file-server
- **HEAD:** `61645b2ae4537ed57aebb7779913e17a1a9b7476` — 2026-12-05T07:51:27Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** `LICENSE` text is MIT. GitHub SPDX `NOASSERTION`.
- **Purpose from code:** shortened recipe set. `code/recipe_07_safetensors_encryption.py` HKDF + AES-GCM file encrypt (cryptography optional; `HAS_CRYPTO` flag). `recipe_03_artifact_auditor.py` rejects `.pkl/.pt/.pth/.bin` by extension and comments on safetensors. Other recipes are short numpy/self-test sketches (`recipe_01` linear attention, `recipe_10` MAC). README tree calls the folder `secure-llm-full-stack`. Despite the repo name, a file-serving HTTP daemon **NOT FOUND** in the module list (no `http.server` in the outlined functions).
- **Formats:** extension checks; encrypts arbitrary files. Does not parse safetensors structure in the short recipe (unlike `secure-llm` recipe 3.1).
- **Quant / training / RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** local files. No download client in recipe 07.
- **Dependencies:** **NOT FOUND** (optional `cryptography` import).
- **Entry points:** `python3 code/recipe_*.py`, `assets/run_selftests.sh`.
- **Tests:** self-test functions only. **WRITTEN NOT RUN.**
- **Security:** extension denylist is not a parser. Encryption demo docstring says use a KMS in production.

### realm-quant

- **URL:** https://github.com/ljrseals-dev/realm-quant
- **HEAD:** `05b0db3f28c948e729b9b9586f417cac6537220b` — 2026-11-16T00:58:04Z — “Merge pull request #2 from ljrseals-dev/weights-reference-fp16-mainline”
- **License:** MIT.
- **Purpose from code:** ONNX weight quantization and an audio codec workbench. `src/realm_quant/quantization.py`: `onnx.load`, ternary 2-bit pack, optional `onnxruntime.quantization.quantize_dynamic`. Docstring: dequantized float ONNX is what ORT executes; “does not claim integer/ternary arithmetic in the execution backend.” `runtime.py` `onnxruntime` sessions, `np.load(..., allow_pickle=False)`. C++ bridge `bridge/onnx_cmajor_bridge.cpp` links ONNX Runtime.
- **Implemented:** quant CLI and runtime helpers. `Paper.md` is a paper (59797 bytes), not the implementation.
- **Formats:** ONNX. GGUF/pickle/torch **NOT FOUND**.
- **Quantization:** ternary 2-bit and ORT dynamic INT8.
- **Training:** **NOT FOUND**.
- **RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** CI workflow downloads ONNX Runtime **releases** from GitHub (`bridge-ci.yml` URL `https://github.com/microsoft/onnxruntime/releases/download/v1.22.0/...`). Library code loads local ONNX files.
- **Dependencies:** `numpy>=1.24`, `onnx>=1.15`, `onnxruntime>=1.17`, `soundfile>=0.12`. Optional `onnxconverter-common>=1.14`, `scipy>=1.10`, dev `pytest>=8`, `ruff>=0.5`.
- **Entry points:** `realm-quant = realm_quant.cli:main`.
- **Tests:** `tests/test_onnx_integration.py` and two others. **WRITTEN NOT RUN.**
- **Security:** `allow_pickle=False` on npz sidecars. ONNX models can still contain custom ops; the loader does not sandbox them.

### fast-weights

- **URL:** https://github.com/ljrseals-dev/fast-weights
- **HEAD:** `e2e7a5c121924e932aa12e26003f8fd92ba21bbe` — 2026-12-03T05:41:33Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT. Package name `push-pull-fwp` 0.6.0.
- **Purpose from code:** numpy Fast Weight Programmer / linear attention (`src/push_pull_fwp/fast_weights.py`), search/compiler/bench. Checked-in `weights/write_erase_dpfp2.npz` (315138 bytes) **not loaded in this investigation**.
- **Implemented:** algorithmic kernels and examples (`examples/demo_fast_weights.py`, `exhaustive_search.py`). Not an LLM runtime.
- **Formats:** numpy `.npz`. Torch/GGUF/safetensors **NOT FOUND**.
- **Quantization:** feature maps (`dpfp2`, ELU+1, …), not int8/int4 LLM quant.
- **Training:** bench/search, not a transformer trainer. **Full LM training NOT FOUND.**
- **RAG / MCP:** **NOT FOUND**.
- **Offline vs network:** no HTTP in the outlined sources. `pyproject` URLs point at GitHub and arXiv.
- **Dependencies:** `numpy>=1.21`. Dev `pytest>=7.0`.
- **Entry points:** examples under `examples/`. No console script.
- **Tests:** 5 files. **WRITTEN NOT RUN.**
- **Security:** no pickle API in `fast_weights.py`. The `.npz` file was not opened.

### hierarchical-memory-agent

- **URL:** https://github.com/ljrseals-dev/hierarchical-memory-agent
- **HEAD:** `c5dfa1e798625064bdea9669424058e28a472bbb` — 2026-11-23T02:28:20Z — “Merge pull request #1 from ljrseals-dev/audit/boy-scouts-hardening”
- **License:** MIT. Package `senses-memory` 0.1.0.
- **Purpose from code:** offline hierarchical memory (α extract, C coarsen, τ traverse) in SQLite (`src/senses_memory/store.py`). README says it is designed for 5-Senses. **No import of 5-Senses.**
- **Implemented on main:** `MemoryAgent` methods listed earlier. Demo `python -m senses_memory.demo`.
- **Not on main:** `on_sensory_event` (present on branch `integration/cortex-sensory-memory` only).
- **Formats:** SQLite atoms. No neural weights.
- **Quant / training:** **NOT FOUND**.
- **RAG:** token-budget traversal over stored atoms, not embeddings.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** no HTTP client in `agent.py`. `pyyaml` for config.
- **Dependencies:** `pyyaml>=6.0`. Dev `pytest>=7.0`.
- **Entry points:** `python -m senses_memory.demo`.
- **Tests:** `tests/test_pipeline.py`. **WRITTEN NOT RUN.**
- **Security:** no pickle. DB path defaults to `senses_memory.db` in the cwd.

### posttrain-agent-kit

- **URL:** https://github.com/ljrseals-dev/posttrain-agent-kit
- **HEAD:** `d7ba1090751ff464bfe41f3062f8eabf71faa4bb` — 2026-12-09T02:52:29Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Purpose from code:** two products in one tree. (1) `posttrain_agent.py` cost/fault scheduler for post-training jobs. (2) numpy DPO/IPO/KTO (`dpo_numpy.py`, `kto.py`, `transformer_dpo.py`) on tiny models. (3) aerospace simulation (`aerospace_kit.py`, `flight_sim.py`, `aerospace_full.py`) — not an LLM. `trl_adapter.py` optional Hugging Face `AutoTokenizer.from_pretrained` / trainer factory. `examples/run_trl_dpo.py` imports `datasets`.
- **Implemented:** numpy DPO is written as a real loss+gradient on a bigram LM (file docstring). TRL path is optional and network/GPU oriented. Analogy priors are marked heuristic (`analogy_priors.py`).
- **Formats:** numpy weights in-process. HF `from_pretrained` when the TRL extra is used (can be GGUF **NOT FOUND**; typical HF pytorch/safetensors).
- **Quantization:** `requirements-trl.txt` includes `bitsandbytes>=0.44` “QLoRA only.” Not in the default extra list inside `pyproject.toml` `trl` extra (that extra omits bitsandbytes). The txt file and pyproject **disagree**.
- **Training:** numpy DPO/KTO/tiny transformer yes. Real LLM training only via optional TRL.
- **RAG:** **NOT FOUND**.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** default numpy path is local. TRL/`from_pretrained` contacts Hugging Face unless the caller already has files and passes a local path (not forced in the adapter snippet).
- **Dependencies:** `numpy>=1.24`. Optional plots `matplotlib>=3.7`. TRL extra: `torch>=2.3`, `transformers>=4.46`, `trl>=0.19`, `peft>=0.13`, `datasets>=3.0`, `accelerate>=1.0`. `requirements-trl.txt` also `bitsandbytes>=0.44`.
- **Entry points:** `run_example.py`, `python dpo_numpy.py` (docstring), `examples/run_trl_dpo.py`.
- **Tests:** 12 files. **WRITTEN NOT RUN.**
- **Security:** `from_pretrained` can download weights. No pickle in the numpy DPO file. Tree contains `docs/paper/posttrain_agent_kit_paper.pdf` (6899821 bytes), not executed. Vendored copies of this repo sit inside `aetherion-studio` and `MingForge-Design-Lab` (`vendor/posttrain-agent-kit/`).

### Compression-Progress-AI

- **URL:** https://github.com/ljrseals-dev/Compression-Progress-AI
- **HEAD:** `07a3044ee28a056d8d5051d99600ad7d3cc4a231` — 2026-11-25T15:30:34Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** `LICENSE` text is MIT. GitHub SPDX `NOASSERTION`.
- **Purpose from code:** four C++20 simulators of Schmidhuber compression-progress ideas: `src/sensory_compression_tutor.cpp`, `emergency_multimodal_grounder.cpp`, `cross_sense_pattern_hunter.cpp`, `anti_overthinking_filter.cpp`. README: “simulators, not full LLMs.” Prebuilt `bin/grounder`, `bin/hunter`, `bin/filter`, `bin/tutor` are in the tree (not disassembled).
- **Formats / quant / training / RAG / MCP:** **NOT FOUND** (string compression proxies).
- **Offline vs network:** no network in the README build instructions.
- **Dependencies:** C++20. No Python.
- **Entry points:** `make` / the four sources. Binaries under `bin/`.
- **Tests:** **NOT FOUND**.
- **Security:** committed ELF-like binaries were not executed and not verified against the sources.

### aetherion-studio

- **URL:** https://github.com/ljrseals-dev/aetherion-studio
- **HEAD:** `e64223022ac7a2dcc134001ca41230c5cf6ea53f` — 2026-12-14T10:07:41Z — “Merge pull request #23 from ljrseals-dev/feature/ideogram46-selectable-backend”
- **License:** MIT.
- **Layout (111 blobs, not truncated):** top-level counts approximately `vendor` 46, `mingforge` 24 py modules, `tests` 14, `docs` 13, plus `benchmarks/`, `models/`, `prompts/`, `tools/physics_video/`. Largest blobs are `vendor/posttrain-agent-kit/docs/paper/*.pdf` and `*.docx` (same sizes as upstream posttrain). Package name in `pyproject.toml` is still `mingforge-design-lab`; scripts `mingforge` and `aetherion` both point at `mingforge.cli:main`.
- **Purpose from code:** workbench around image workflows. Default demo is **not** neural inference.
- **What is real inference code:**
  - `mingforge/offline_llm.py` `SimulatedOfflineLLM` — tests require it to be an “explicit simulation.” README: the checked-in sample “is not generated by Ming-Image, a trained Llama model, or Nano Banana.”
  - `mingforge/renderer.py` — procedural Pillow/numpy image.
  - `mingforge/ming_adapter.py` `MingCLI` — **subprocess** to an external Ming-Image repo (`generate`, `decompose`). Missing repo fails explicitly (test name `test_missing_ming_repository_fails_explicitly`). No in-process diffusion forward pass in this package.
  - `mingforge/ideogram_adapter.py` — subprocess CLI, license gate.
  - `mingforge/comfyui_adapter.py` — HTTP (`urllib`) to a ComfyUI server.
  - `mingforge/llama_wrapper.py` — HTTP to a local OpenAI-compatible server; tests mention loopback default and remote block.
  - `mingforge/model_catalog.py` `fetch_model` — `huggingface_hub.snapshot_download` after `HfApi().model_info`, optional `HF_TOKEN`. Unknown ids rejected before download.
  - `mingforge/distillation.py` `train_lora` — optional `AutoModelForCausalLM.from_pretrained(..., local_files_only=True, trust_remote_code=False)` plus PEFT. Not the demo path.
  - `tools/physics_video/aetherion_physics_fire_steel.py` — procedural fire/steel physics, not a video diffusion model.
- **Formats:** Hugging Face repos via hub (often safetensors, not parsed here). No torch.load of Ming weights inside `mingforge/`. GGUF is discussed as a separate runtime in `capabilities.py` tests (`test_catalog_includes_ming_gguf_as_separate_runtime`, `test_ming_gguf_rejects_stock_llama_cpp_assumption`) — catalog policy, not a GGUF loader.
- **Quantization:** **NOT FOUND** in the default path. Distill extra does not list bitsandbytes.
- **Training:** optional LoRA only.
- **RAG:** **NOT FOUND**.
- **MCP:** **NOT FOUND**.
- **Offline vs network:** README quick start “does not download Ming model weights.” `fetch_model` and ComfyUI and (if not loopback) Llama HTTP do use the network. `download_jobs.py` spawns a worker process.
- **Dependencies:** `numpy>=1.24`, `Pillow>=10.0`. Optional test `pytest>=7.0`, models `huggingface_hub>=0.27`, distill `torch>=2.2`, `transformers>=4.45`, `peft>=0.13`, `accelerate>=0.34`.
- **Entry points:** `aetherion` / `mingforge` CLI. `examples/offline_demo.py` calls `mingforge.cli:main`. `scripts/run_demo.sh`.
- **Tests:** 15 files including catalog, ComfyUI, distillation, Ming CLI, studio. **WRITTEN NOT RUN.**
- **Security:** subprocess to external CLIs; HF download; `weights_ui.py` is a loopback HTTP server (tests say it refuses non-loopback and checks origin). No pickle in the outlined mingforge modules. Vendor PDF is unreviewed content.

### MingForge-Design-Lab

- **URL:** https://github.com/ljrseals-dev/MingForge-Design-Lab
- **HEAD:** `ce45087db24105f7150e4fdf08299a8c9091997d` — 2026-12-09T18:25:43Z — “@Copyright 2026 Lewis James Seals Jr”
- **License:** MIT.
- **Layout:** 70 blobs. `mingforge/` is the short set: `cli.py`, `offline_llm.py`, `renderer.py`, `optimizer.py`, `schemas.py`, `metrics.py`, `ming_adapter.py` (a `Protocol` `ImageGenerator`, not `MingCLI`). Same `vendor/posttrain-agent-kit` paper bulk as aetherion. `.pytest_cache/` is committed.
- **Purpose from code:** README: research prototype, simulated offline LLM, “not a claim that it currently beats” Nano Banana. The procedural renderer is the demo.
- **Real inference:** **NOT FOUND** in this smaller tree. `ming_adapter.py` is an interface. No `huggingface_hub`, no ComfyUI, no LoRA, no Llama HTTP client (those exist only in the later `aetherion-studio` tree).
- **Formats / quant / training / RAG / MCP:** **NOT FOUND** in `mingforge/`.
- **Offline vs network:** demo path is local Pillow. README does not claim a weight download.
- **Dependencies:** `numpy>=1.24`, `Pillow>=10.0`, and `pytest>=7.0` in `requirements.txt` (pytest is a runtime file dep, not only optional). `pyproject.toml` optional test extra matches pytest. No `huggingface_hub` extra (unlike aetherion).
- **Entry points:** `mingforge = mingforge.cli:main`. `examples/offline_demo.py`.
- **Tests:** `tests/test_pipeline.py` (simulation, renderer, search, weight validation). **WRITTEN NOT RUN.**
- **Security:** no pickle/download in the short package. Committed `.pytest_cache/` is junk, not a model.

### Offline-first

- **URL:** https://github.com/ljrseals-dev/Offline-first
- **HEAD:** `8d1a73aec52e9d16dfbd8d34c4d03ecd5ea5eef4` — 2026-11-27T22:41:51Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** MIT.
- **Purpose from code:** `agent.py` talks to local Ollama (`http://127.0.0.1:11434`, model default `llama3.2`) and a local oxe cache (`http://127.0.0.1:4479`). `run_code` uses `exec_sandbox.Scheduler` (imported, not vendored). README: oxe is a DuckDuckGo proxy; offline works only for queries ingested earlier. `setup.sh` / `ingest.sh` are the online step. `run_offline.sh` is the disconnected step.
- **Implemented:** tool loop (search + sandboxed code). Not a model implementation.
- **Formats:** whatever Ollama has loaded. **NOT FOUND** in this repo.
- **Quant / training / RAG:** search cache, not a vector index. Training **NOT FOUND**.
- **MCP:** **NOT FOUND** (no fastmcp here).
- **Offline vs network:** honest split. Ingest is online. Runtime URLs are loopback. Sandbox is documented as no-network. The agent process itself is trusted (`README.md`).
- **Dependencies:** **NOT FOUND** in-repo (`exec_sandbox` import). No requirements file.
- **Entry points:** `agent.py`, `setup.sh`, `ingest.sh`, `run_offline.sh`, `test_isolation.py`.
- **Tests:** `test_isolation.py`. **WRITTEN NOT RUN.**
- **Security:** generated code runs in the sandbox by design. Ollama host is configurable via env.

### Offline-first-agent-pipeline

- **URL:** https://github.com/ljrseals-dev/Offline-first-agent-pipeline
- **HEAD:** `b16410c8afa8bf9646dc16bebdce4477f736b417` — 2026-11-27T23:12:50Z — “@@copyrighted Lewis Seals Publishing L3C”
- **License:** `LICENSE` text is MIT. GitHub SPDX `NOASSERTION`.
- **Purpose from code:** larger `agent.py` (24760 bytes) plus vendored Brute Genius MCP server `brute_genius/server.py` (`from fastmcp import FastMCP`, tools and resources). `client.py` supports in-process FastMCP or HTTP. `server.py` ends with `mcp.run()` and a commented `host="0.0.0.0"`. `mock_provider.py` exists. README: five-stage pipeline, Ollama, oxe, exec-sandbox, exhaustive search.
- **Implemented:** MCP server for combinatorial search; mock provider; agent orchestration. A real trainer inside the five stages was not line-proven; `requirements.txt` comments `# torch>=2.3.0` as optional and commented out.
- **Formats:** none local. Ollama external.
- **Quant:** **NOT FOUND**.
- **Training:** described as a pipeline stage. A torch training loop **NOT FOUND** in the file list (`brute_genius/` is search/MCP, not backprop).
- **RAG:** oxe cache, same pattern as Offline-first.
- **MCP:** **yes** — FastMCP / Model Context Protocol style tools in `brute_genius/server.py`. This is the one priority repo that implements MCP.
- **Offline vs network:** README says in-process MCP by default (“zero network”). HTTP transport is present and the `0.0.0.0` line is commented. Ollama and oxe are loopback. Ingest scripts under `scripts/` match the online-once pattern.
- **Dependencies:** `httpx>=0.27.0`, `fastmcp>=2.3.0`, `pydantic>=2.7.0`, `exec-sandbox>=0.13.0`.
- **Entry points:** `agent.py`, `brute_genius/server.py`, `scripts/setup.sh`, `ingest.sh`, `run_offline.sh`.
- **Tests:** **NOT FOUND**.
- **Security:** MCP tools can enumerate and launch searches; default bind is FastMCP’s own `mcp.run()` (not hard-coded to all interfaces in the active line). Sandbox dependency is external. No pickle in the outlined client/server headers.

### MasterBot

- **URL:** https://github.com/ljrseals-dev/MasterBot
- **HEAD:** `3bb4ceeb6c839237032a39ddf6c2ae76f46ea3b3` — 2026-12-07T04:29:11Z — “Change license from Apache-2.0 to MIT License”
- **License:** MIT (commit subject says the license changed from Apache-2.0).
- **Purpose from code:** Verilog “policy-enforced LLM decision routing” (`rtl/masterbot_core.v`, `mem_crypto.v` AES-GCM claimed in README) plus `python/model_emitter.py` which maps logprobs to hardware request bits. README honesty block: “No formal proof, no synthesis, and no co-simulation has been executed in this repository snapshot.”
- **Implemented:** RTL, testbenches, formal `.sby`, Python reference. Not an LLM.
- **Formats:** `model_emitter.py` **`import pickle`**, `pickle.load` and `pickle.dump` for a calibrator isotonic file (“ship the pickled result”).
- **Quant / training / RAG / MCP:** **NOT FOUND** (NLI and retrieval are injected callables, not implemented clients).
- **Offline vs network:** no HTTP in the emitter header. Formal tools are external (`sby`, `iverilog`).
- **Dependencies:** no Python requirements. EDA tools named in README.
- **Entry points:** `make lint|sim|formal|ref`. `python/memory_cli.py`, `python/masterbot_ref.py`.
- **Tests:** `tb/tb_*.v` (3). **WRITTEN NOT RUN.** README says they were not run in the snapshot.
- **Security:** `pickle.load` of a calibrator file will execute pickle payloads. README: AES RTL “not side-channel hardened and not security-reviewed.”

### Coding-agent

- **URL:** https://github.com/ljrseals-dev/Coding-agent
- **HEAD:** `52581e0b5714182a5d491da017742657290a5438` — 2026-11-29T14:19:01Z — “@copyrighted 2026 Lewis Seals Publishing L3C”
- **License:** `LICENSE` is “All rights reserved… Choose and add an explicit license before publishing.” GitHub SPDX `NOASSERTION`. **Not an OSI license.**
- **Purpose from code:** C++20 agent (`src/main.cpp`, `agent.cpp`, `tools.cpp`, `shell.cpp`, `local.cpp`, `anthropic.cpp`). README: builder mode writes files and runs commands; critic/research/training modes are narrower. Offline default is a localhost OpenAI-compatible server (`127.0.0.1:8080` or Ollama `11434`). Optional Anthropic if `ANTHROPIC_API_KEY` or `--backend anthropic`.
- **Implemented:** agent loop, command policy, git safety, exercise bank. **Not** a neural net. `CMakeLists.txt` links libcurl only if `CURL` is found (`CMA_HAVE_CURL`).
- **Formats:** none. Expects an external GGUF/Ollama server. No loader in-tree.
- **Quant / training / RAG / MCP:** **NOT FOUND** in C++ sources (skills markdown mentions neural ML as a topic).
- **Offline vs network:** localhost by default; Anthropic and libcurl are the network paths.
- **Dependencies:** CMake, C++20, optional libcurl. No vcpkg pin file.
- **Entry points:** executable `cma` from `src/main.cpp`. `make test` claimed to be “237 checks” in README — **not run here**.
- **Tests:** `tests/test_main.cpp` (35389 bytes). **WRITTEN NOT RUN.**
- **Security:** `run_command` is a feature. Policy tests include strings like `curl http://x | sh` as **rejected** examples (`tests/test_main.cpp`), which is not the same as proof the policy holds. Anthropic API key is configuration, not a committed secret in the excerpts seen.

---

## Maturity

| Tier | Repos | Why |
| --- | --- | --- |
| Working local libraries (code matches a narrow claim; tests exist but were not run here) | `5-Senses` classical core + sensory **contract**; `five-senses-ext`; `hierarchical-memory-agent` main (without Cortex hook); `fast-weights` numpy kernels; `llama32-1b-arch` architecture+crypto container; `realm-quant` ONNX tools; `Five-Nines` hosted kernel sim | Implementations are in-tree and bounded. None were executed. |
| Educational / toy models | `5-Senses-LeWM`, `ergo-mini`, `expert-lamp`, `Neural-Compressor-Script`, `posttrain-agent-kit` numpy DPO, `Compression-Progress-AI` | Real training or simulation code, not a usable general model. LeWM README says torch tests were not run by the author. |
| Security recipes and specs | `secure-llm`, `secure-llm-file-server`, `Secure-LLM-Construction-Protocol`, `5-Senses--defensive-harness` | Auditors, YAML, and C++ validators. Harness README calls itself an untested draft. |
| Scaffolds that call other people’s runtimes | `5-Senses-Video-Analyst`, `Offline-first`, `Offline-first-agent-pipeline`, `Coding-agent`, `Cortex.lattice`, `offline-llm-cpp` (own engine, tiny random fixtures), `aetherion-studio` | Inference, when present, is Ollama, llama.cpp, Ming CLI, HF, or a stub. |
| Cloud agents | `pinecone`, `pinecone-neural` | OpenAI + Pinecone. `gpt-6-luna` is a config string. |
| Docs, diagrams, or vendored archives | `offline-model`, `LLM-models` (registry; deploy is a placeholder), `5-Senses-DualBrain` (harness + zips), `MingForge-Design-Lab` (simulation only), `DualBrain` (demo backend) | Easy to over-read the README. |
| Explicitly not run by the author | `MasterBot` README; `offline-llm-cpp` non-Linux paths; `5-Senses--defensive-harness` README; `5-Senses-LeWM` torch tests | Treat measured claims as unverified. |

`aetherion-studio` is the large one that looks like a studio and is mostly adapters plus a procedural renderer. `MingForge-Design-Lab` is the earlier, smaller simulation. Neither contains Ming-Image’s forward pass.

---

## Reusable components (if you wire them yourself)

Nothing on `main` imports its siblings. Reuse is copy, subprocess, or a hand-written adapter.

- **Sensory envelope:** `5-Senses/body_of_secrets/sensory/events.py` (`SensoryEvent`, schema `cortex.sensory-event/v1`). Producer side that already matches it: `5-Senses-LeWM/senses/world_model/cortex.py` `world_model_output_to_event`.
- **Truth-status vocabulary** repeated in several repos (`OFFICIAL|CONSENSUS|PLAUSIBLE|SPECULATIVE|UNKNOWN`) but not a shared module.
- **Local OLLM FFI:** `offline-llm-cpp` C ABI plus `5-Senses/body_of_secrets/brain/offline_cpp_provider.py`. Still two repos; the provider does not vendor the C++.
- **Stdlib eyes/ears:** `five-senses-ext` CLI (`see`, `hear`, `compress`) writing JSON observations. Not Cortex events.
- **Hierarchical memory:** `senses_memory.MemoryAgent` on `main`. Cortex ingest only if you check out `integration/cortex-sensory-memory`.
- **Weight hygiene ideas:** `secure-llm/code/recipe_3_1_artifact_auditor.py` (do not unpickle); `llama32_1b/secure.py` (AES-GCM around safetensors bytes); `realm-quant` ONNX quant with `allow_pickle=False`.
- **Numpy fast weights:** `push_pull_fwp` — research kernels, not a drop-in attention backend for Llama.
- **MCP search service:** `Offline-first-agent-pipeline/brute_genius/server.py` (FastMCP). Unrelated to sensory Cortex and unrelated to MCP-1 in the construction protocol.
- **Do not treat as reusable inference:** `SimulatedOfflineLLM`, DualBrain `demo_backend`, LLM-models `deploy`, Cortex.lattice `native/placeholder.cpp`, MingForge `ImageGenerator` protocol.

---

## Explicit NOT FOUND

- A unified Project Cortex process that loads LeWM, ears, hierarchical memory, and a local LLM in one repository.
- Python imports between `5-Senses`, `5-Senses-LeWM`, `five-senses-ext`, `DualBrain`, `hierarchical-memory-agent`, and `Cortex.lattice` on default branches.
- `body_of_secrets.sensory.musicnn_adapters` on `5-Senses` `main` (branch `feat/ears-msd-adapters` only).
- `MemoryAgent.on_sensory_event` on `hierarchical-memory-agent` `main` (branch `integration/cortex-sensory-memory` only).
- Camera, microphone, or screen capture in `5-Senses` or `5-Senses-LeWM`.
- Official LeWorldModel (`stable_worldmodel`) wrapper. README says the glue is not written.
- In-process Ming-Image / diffusion forward pass in `aetherion-studio` or `MingForge-Design-Lab`.
- GGUF loader inside `5-Senses` (docs say OLLM only for the C++ provider).
- safetensors inference loader inside `5-Senses` or LeWM.
- Model Context Protocol inside `5-Senses`, LeWM, DualBrain, or `secure-llm`. The string “MCP-1” in `Secure-LLM-Construction-Protocol` is a construction-spec acronym.
- Weight quantization in `5-Senses` (`quantize_cdf` is an arithmetic-coder frequency quantizer).
- A `train.py` or checkpoint in `llama32-1b-arch`.
- A LICENSE file in `LLM-models`.
- An OSI license in `Coding-agent`.
- Tests in `ergo-mini`, `LLM-models` (beyond a smoke shell script), `Compression-Progress-AI`, `Offline-first-agent-pipeline`, `Secure-LLM-Construction-Protocol` (no separate test tree), `secure-llm` / `secure-llm-file-server` (self-tests only, still not run).
- GitHub code-search hits for `LeWM` under `user:ljrseals-dev` at query time, despite `5-Senses-LeWM/README.md` containing the term. Do not use that empty result as evidence the code is absent.

---

## Security shortlist (default branch)

1. `expert-lamp/training/train.py` `safe_torch_load`: any failure of `weights_only=True` falls back to `weights_only=False` (pickle execution).
2. `MasterBot/python/model_emitter.py`: `pickle.load` / `pickle.dump` of a calibrator.
3. `DualBrain/dualbrain/brains.py`: demo generator emits `eval(...)`; `sandbox.py` runs the file with `python -I`.
4. `LLM-models/cli/llm-models`: `curl`/`wget` pull; missing `--sha256` stores an unverified artifact on purpose.
5. `5-Senses/body_of_secrets/scouting/models.py`: `snapshot_download` from Hugging Face when `acquire_model` is called. Catalog search is also live HTTP.
6. `5-Senses/body_of_secrets/brain/providers.py`: if API keys are in the environment, `default_provider()` selects OpenAI or Anthropic. Classical modes are supposed to avoid that path.
7. `aetherion-studio/mingforge/model_catalog.py`: `snapshot_download` of registered HF repos. `train_lora` uses `from_pretrained` with `local_files_only=True` (safer) but only after optional torch/peft install.
8. `pinecone` / `pinecone-neural`: production path is cloud OpenAI + Pinecone, not offline.
9. `5-Senses-Video-Analyst`: ElevenLabs HTTPS and yt-dlp subprocess; Ollama is localhost.
10. `Compression-Progress-AI/bin/*` and `ergo-mini/checkpoints/ergo_mini.pt`: binary artifacts not inspected.
11. `5-Senses-LeWM` and `Neural-Compressor-Script` torch loads that were seen use `weights_only=True`. `5-Senses` package code does not call `pickle.load` or `torch.load`.
