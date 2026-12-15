# Executive summary

Research date: 2026-12-15 UTC. Subject: the GitHub **user** [ljrseals-dev](https://github.com/ljrseals-dev) (Lewis James Seals Jr.). This is not a GitHub organization. `GET /user/repos` with full pagination returned **335 public repositories**, **0 private**, **0 forks**, **0 archived**. The account was created 2026-10-14. Every repository in the listing was created between 2026-10-14 and 2026-12-15.

This investigation did **not** modify any repository, did **not** run builds, and did **not** run tests. "CI success" below means a GitHub Actions conclusion observed through the API, not a test this session executed.

## What was actually inspected

| Depth | Count | Meaning |
|---|---:|---|
| Enumerated | 335 | Name, visibility, language, license field, dates, size |
| Recursive tree | 334 | Default-branch file paths. `improved-tribble` is an empty repo (HTTP 409) |
| Source or targeted read | 39 | Entry points, contracts, or architecture files opened |
| Line-level systems review | 28 | StackAlign family, Apple Cider, Agentic-OS, Bricks, simulators, selected security tools. See [cluster-systems.md](cluster-systems.md) |
| Not line-reviewed | ~296 | Classified only by tree shape. Their purpose is not established |

A 335-row register is in [ORGANIZATION_MASTER_INVENTORY.md](ORGANIZATION_MASTER_INVENTORY.md). Heuristic class counts in that file are **not** a product census.

Search totals (not a manual reading of every thread): **635** pull requests, **142** open; **9** open issues and **1** closed issue. Sampled HEAD commits are authored by Lewis James Seals Jr. Commit messages often carry "Copyright 2026 Lewis James Seals Jr" or "Lewis Seals Publishing L3C". SPDX on the listing is mostly MIT (296). apple-cider's `LICENSE` file is Apache-2.0 while the API reports `NOASSERTION`.

## What the account has actually built

The substantial, source-backed systems are separate products that **refer to each other in prose**. They are not one linked build.

1. **StackAlign** is a guarded Bash toolkit for EL-family Linux inspection and gated administration (Nginx, MariaDB, PHP-FPM), plus a vendored read-only host auditor. It is not an operating system. Independent-tenant isolation, database grants, restore, and TLS issuance are still gated in the HEAD README. The push of current `main` (`31e8f5c4b63576dec3c5c0454bfa9fb71f8a8ddf`, 2026-12-05, PR #104 self-update) has a **failed** Actions run: jobs `ubuntu`, `almalinux9`, and `centos_stream9` failed; the harness jobs succeeded. The failure log was not extracted. No inspected file uses the phrase "frozen contract". Named contracts that do exist: Layers 1–7 audit sheet, config schema v1, release-trust verification, and the `sa_exec` allowlist.

2. **apple-cider** is an implemented Python 3.11 orchestrator (work orders, SQLite evidence store, two structural review gates, optional Pinecone memory, Watchtower queue). It is not a spec-only repo. `AppleCiderKernel.run()` does **not** call the review roles and does not transition work orders to `VERIFIED`. Default mode is dry-run. The README mentions FastAPI; the tree has only a CLI. A Cortex evidence bridge stores `cortex.sensory-event/v1` envelopes and does not dispatch specialists. Actions on 2026-12-15 concluded **success** for "Python CI" (that run's SHA was `ab67f42afc3f`, later than the `main` tip recorded earlier the same day).

3. **Agentic-OS** is a stdlib Python "kernel" for sessions, HMAC approval logs, and tool caps. The README still says the owner is unassigned, no real model was run, and 5-Senses / StackAlign integration is unverified. `agentic-os-fork--worker` `main` has the **same blob SHAs** as `Agentic-OS` `main`. It is not a separate worker.

4. **There is no from-scratch general-purpose kernel in the repos that were line-reviewed.** `BRICKS-64-MicroVM` is a Linux KVM VMM plus a small init; kernel sources are not in the tree. `Bricks-64` is a C64-DOS simulator and a software micro-interpreter that says "NOT hardware isolation". `CPU` is a partial AArch64 functional simulator (16 MiB guest RAM). `chip-4004` is a Python MCS-4 simulator. `Gibbs-bare-metal` is NumPy image models. `display-driver`'s description claims a tiny bare-metal x86-64 NASM kernel; that source was **not** line-reviewed. `Five-Nines` describes an NT-like layering and was **not** line-reviewed.

5. **5-Senses** (package "BODY OF SECRETS") is a local classical-AI lab: Hopfield net, small MLP, expert rules, n-grams, BM25. Its own README marks Eyes/Ears as placeholders. HEAD `e2310cffcdaa5bc9556fc694a02c1570f35d12c2` (2026-12-14) merged "project cortex acceptance harness". `5-Senses-LeWM` HEAD merged "cortex eyes event adapter". Those merges are real git facts. End-to-end wiring into apple-cider dispatch was **not** found; apple-cider's own doc says the bridge does not create or dispatch work orders.

6. **Audio is a family of overlapping trees, not one codec library.** `hush-daw` (239 files, CMake, engines/, cosmic-studio/) and `hush-processor` (C++ plus prebuilt `hush` / `hush_gui` and multiple zip archives) and `HUSH-Cosmic-Studio-...` (about 65 `.cpp` files) are source trees. `hush-core` and `hush-modules` are zip drops. `vocal-unison` is two markdown files. `Crystal-Codec-Newton` is three zip archives and no expanded source. HarmoniaCodec is Python (neural probe, streaming tests) and is not the same tree as HUSH. Aura-G and Aura-V are separate Python packages; Aura-V contains a `true_peak_limiter.py`. No shared imported audio library across these repos was verified.

7. **There are two engine lineages, and they are not one codebase.** The C++17 line is real software rendering: `procedural-anim` shares 23 identical git blobs with `Unrealistic-Engine`; `game-engine-files` shares 28 identical blobs with `Unrealistic-Engine` and adds physics, animation, editor, and audio sources. Unrealistic HEAD is a 43-blob header-only C++17 renderer (canvas, GIF, World/Actor/Component, ACES/bloom). It is not Unreal Engine. `jubilant-guide` is a Blender 4.2 extension that writes glTF; both repos mark a native engine importer as **planned**. `ParallaxForge-V2` uses namespace `pf` and shares no paths with Unrealistic. `video-maker` is an offline C++ frame pipeline (timeline, PNG/EXR writers) with optional `#include` adapters and separate Python inference scripts; it is not a GUI editor. A second C++20 "Null-RHI" line is `unreachable-engine`, `game-engine-docs`, `modern-cinema`, and System-G. `engine-mcp` registers 17 `cinema_*` tools. `MCP-native` adds stop-motion and SVG tools; `cinema_generate_texture` builds a Pollinations URL and does not fetch it. `MCP-1` is a book-chapter simulator, not a protocol server. No repository is named Battlefield, Holy War, or TextureSetNeuralCompressionSample. Detail: [cluster-graphics.md](cluster-graphics.md).

8. **Security tools exist and must stay scoped.** `pentest_agent` models a search space whose tool dimension includes nmap, nuclei, burp, sqlmap, and metasploit, with a scope object. This review did not extract exploit argv and did not run it. `pinecone/app/harness.py` `execute_restricted` compiles model-supplied code and runs it with `eval`/`exec`, passing a live memory object. That is a confirmed code-execution path, not evidence the repository was compromised. `pinecone-neural` tests that were opened claim a calculator uses a bounded AST; those files did not show `eval(`. StackAlign's own status note (2026-11-17) says not to deploy a pinecone sidecar that executes model Python.

## What is incomplete

- StackAlign on current `main` does not have a green Actions run. Real-host acceptance is explicitly disclaimed.
- Apple Cider never reaches `VERIFIED` inside `kernel.run()`.
- Agentic-OS has no selected local model and no verified integration.
- Project Cortex is an event envelope plus an evidence ingest, not a running multi-sense agent.
- HUSH, Harmonia, Newton, and Perception do not share one implementation. Newton has no visible source.
- Several large repos are asset or checkpoint dumps (`TreeGen` ~159 MB, `ergo-mini` `checkpoints/ergo_mini.pt` ~4.9 MB, `midi_note_neural` `checkpoints/default_150m.pt` ~3.3 MB, Trapeze safetensors). Weights were not loaded and not hashed beyond git blob ids in the tree listing.
- About 296 repositories have only a tree inventory. Many GitHub-suggested names still contain real files; they are not known to be empty. They are also not known to be finished products.

## How the projects connect

Connections that have file evidence: StackAlign embeds a harness and has sibling repos (Email, FCIM, Auto-Update, Baseline, Music-Research). Agentic-OS extends Agentic-OS-Gate. Apple Cider stores Cortex sensory events and optionally talks to Pinecone. Unrealistic Engine's README points at procedural-anim. BRICKS-64-MicroVM's README points at Bricks-64 and does not modify the simulator. 5-Senses and LeWM have Cortex-named merges. Agentic-OS's README says StackAlign and 5-Senses integration was **not** verified.

Connections that are only a shared name: "brute genius" appears in pentest_agent, Trapeze-Secure, CPU docs, and video-maker (`brute_genius_client.py`). No import between them was verified. Apple Cider's Watchtower does not import `watchtower-pattern`.

## Most important opportunities

1. Make one canonical StackAlign and turn the current `main` CI red into a known failure or a fix. Do not add host mutations while `ubuntu` / Alma / CentOS jobs fail.
2. Treat Apple Cider as the orchestration candidate only after `kernel.run()` actually calls both review gates. The Cortex bridge is an ingest, not an integration.
3. Pick one HUSH source tree. Stop shipping the same bits as prebuilt binaries plus nested zips in `hush-processor`, `hush-core`, `hush-modules`, and `symmetrical-pancake`.
4. Remove or hard-gate `eval`/`exec` in `pinecone` before any StackAlign agent uses it. Prefer the AST-only pattern already claimed in `pinecone-neural`.
5. Do not load `.pt` checkpoints until they are converted or proven `weights_only`. `5-Senses-LeWM` already calls `torch.load(..., weights_only=True)`. `MasterBot/python/model_emitter.py` uses `pickle.load`.
6. Do not describe this account as an operating-system vendor. The line-reviewed "OS" repos are simulators, a KVM front end, or agent supervisors.

## Recommended next step

Reconcile StackAlign `main` CI (run [47474658019](https://github.com/ljrseals-dev/StackAlign/actions/runs/47474658019)) before any integration work. In parallel, freeze a written map of which repository is canonical for HUSH, for the engine, and for the agent kernel, and delete or archive the byte-identical and zip-only duplicates. That is a planning action. It is not authorization to merge, deploy, or execute the trees.

## What this report is not

It is not a claim that all 335 repositories were audited. It is not a vulnerability assessment of third-party networks. It is not a clean-room or patent opinion. Builds, tests, sanitizers, and fuzzers were not run, even where a repository documents that they exist.
