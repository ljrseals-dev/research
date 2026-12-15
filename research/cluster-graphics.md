# Cluster graphics audit — ljrseals-dev

Read-only audit. No clone, no build, no test execution, no GitHub writes. Evidence is `gh api` repository metadata, recursive git trees on default-branch HEAD, and raw file contents cited by path. Dates are committer timestamps on that HEAD commit. Every default branch below is `main`.

This session did not run CMake, CTest, Python, or Blender. “Tests written” means test sources and/or CTest/unittest targets exist in the tree. “Not run here” means this audit did not execute them. Where a repo’s own ledger cites a GitHub Actions run id, that is the repo’s claim, not a result reproduced here.

## Name searches

`gh search repos --owner ljrseals-dev` and a full owner name list (335 public repos):

| Query | Repo **name** contains | Result |
|---|---|---|
| battlefield | no | **NOT FOUND** |
| holy | no | **NOT FOUND** |
| war | no | **NOT FOUND** |
| texture | no | **NOT FOUND** |
| neural compression sample | no repo with that name | **NOT FOUND** |

`gh search repos --owner ljrseals-dev texture` hits **descriptions**, not names: `MCP-native` (procedural texture workflows) and `TreeGen` (PBR textures). `gh search repos --owner ljrseals-dev battlefield`, `holy`, and `war` returned `[]`.

Related names that do exist, outside the priority list: `Neural-Compressor-Script`, `midi_note_neural`, `pinecone-neural`, `vme-tiny-neural`, `Compression-Progress-AI`, `LA2A-compressor`, `blackface-compressor`. None is named “neural compression sample”.

## Determinations

### Unrealistic Engine is a CPU software renderer plus procedural animation, not a docs set, and it is duplicated — not identical — across `game-engine-files` and `procedural-anim`

`Unrealistic-Engine` HEAD `f998eebfcfbbc1d58fc279d672e3f2507ca4f0c7` (2026-12-15T03:06:47Z) is a **header-only C++17 interface library** (`CMakeLists.txt`: `add_library(ue INTERFACE)`, C++17). It is a real renderer, not documentation:

- Software canvas and GIF loop: `include/eng/canvas.hpp`, `include/eng/engine.hpp` (`RenderGif` steps `World`, draws, encodes GIF), `include/eng/gif.hpp`.
- Scene graph: `World` / `Actor` / `Component` in `include/eng/core.hpp`, loaded from flat text by `include/eng/scene.hpp` (`scenes/viewport.scene`).
- Colour pipeline that actually processes float RGBA: `include/ue/render_pipeline.hpp` `RenderPipeline::Process` (bloom → EV exposure → ACES → grade → gamma 2.2). Umbrella: `include/ue/ue.hpp`.
- Procedural animation headers under `include/pa/` (IK, foot, springs, Verlet chain, boids, cartoon, noise).
- One HLSL file, `shaders/post_process.hlsl`, is a compute-shader **text mirror**. Nothing in `CMakeLists.txt` invokes a shader compiler. `game-engine-files` `README.md` says this HLSL “has **not been compiled or run**”.

It is **not** the C++20 Null-RHI workspace. That lineage is `unreachable-engine`, `game-engine-docs`, `modern-cinema`, and System-G.

Blob comparison on HEAD trees (git blob SHA, same path):

| Pair | Same path | Identical blob | Differ |
|---|---:|---:|---:|
| Unrealistic-Engine (43 blobs) vs game-engine-files (126) | 39 | 28 | 11 |
| Unrealistic-Engine vs procedural-anim (29) | 28 | 23 | 5 |
| game-engine-files vs procedural-anim | 27 | 20 | 7 |

Identical copies include the small `pa/` primitives and much of `eng/` (`canvas.hpp` 9673 bytes is the same blob in all three). Divergent paths include `include/eng/scene.hpp`, `include/ue/render_pipeline.hpp`, `include/ue/bloom.hpp`, `shaders/post_process.hlsl`, `CMakeLists.txt`.

- `procedural-anim` is the **upstream toolkit**. Its README says header-only procedural animation **and** ships the `eng/` sample runtime (canvas, GIF, World). It has **no** `include/ue/`, no `scene.hpp`, no HLSL. `include/eng/eng.hpp` is 61 bytes and does not include `scene.hpp`; Unrealistic’s `include/eng/eng.hpp` does.
- `game-engine-files` is a **superset snapshot** of the same C++17 engine (README still titled “Unrealistic Engine”, v0.4). Extra implemented modules, present as headers plus tests: `include/physics/physics_world.hpp` (2D circles/AABBs, no rotation — `docs/ARCHITECTURE.md`), `include/animation/`, `include/graphics/renderer.hpp` (software `Renderer::Create`; `CreateRenderDevice(Gpu)` returns unsupported), `include/runtime/engine.hpp`, `include/editor/editor.hpp`, `include/resources/resource_manager.hpp`. Audio is **not** header-only: `src/audio/midi.cpp`, `src/audio/synth.cpp`, `third_party/tinysoundfont/tsf.h`. `docs/ARCHITECTURE.md` says “there is no `src/` code”; that sentence is stale relative to `src/audio/`.
- Current Unrealistic `STATUS.md` marks native BVH, physics, and skeletal animation **PLANNED** and absent from the primary tree. That matches the 43-file tree (no `include/physics/`, no `include/animation/`).
- `docs/REPO_MAP.md` on Unrealistic HEAD still records its own snapshot as `2e681694fe02553ec51041183618211410603604`, which is **behind** HEAD `f998eebf…`.
- `System-G-…` vendors `legacy/Unrealistic-Engine/` (42 blobs) including `examples/character_sim.cpp`, which **current** Unrealistic HEAD does not have. That legacy tree is a snapshot, not a live mirror of primary `main`.
- `game-engine-file-links` is not source. It is README + JPEG + three zips. Its README claims `examples/arcade_simulation.cpp` lives in Unrealistic-Engine. That path is **absent** from the 43-blob Unrealistic tree.

### jubilant-guide does not export into the engine’s scene format, and the engine cannot import what it writes

It is a Blender 4.2 extension (`unrealistic_addon/`, `blender_manifest.toml`), not a C++ runtime. Export operator `UNREAL_OT_export` (`bl_idname = "unreal.export"`) in `unrealistic_addon/operators.py` calls `bpy.ops.export_scene.gltf(...)` and writes `{asset_name}.glb` plus a SHA-256 manifest. `unreal` here is a Blender operator prefix, not Unreal Engine and not Unrealistic’s `World`.

`docs/ASSET_SPEC.md` and `unrealistic_addon/core/spec.py` state the triangle/material budgets are starter defaults, “not engine-verified”. `STATUS.md` row “Native engine hand-off” is **PLANNED**: “No Unrealistic-Engine importer integration proven”. Unrealistic `STATUS.md` agrees: “GLB native importer | PLANNED | No importer in primary tree”. The Blender smoke test cited in jubilant `STATUS.md` (Actions runs `49439059987`, `49439905685`) is a Blender→GLB→Blender round trip, not an engine load.

### ParallaxForge does not share code with Unrealistic Engine

No common paths. Parallax lives in namespace `pf` (`include/parallaxforge/renderer.hpp`: `pf::Renderer::render`, `render_3d_demo`). Unrealistic lives in `eng::` / `ue::` / `pa::`.

`video-maker` does not vendor either tree. Optional adapters `#include` the external headers only when CMake is pointed at a checkout:

- `include/ue_integration/adapters/unrealistic_engine_renderer.hpp` includes `eng/eng.hpp` and calls `World::Step` / `World::Draw`, then normalizes 8-bit canvas RGB. Comment: “no source is vendored here”.
- `include/ue_integration/adapters/parallaxforge_renderer.hpp` includes `parallaxforge/renderer.hpp` and calls `pf::Renderer::render` / `render_3d_demo`.

`2D-Parallax` is a third, unrelated implementation: Godot `.gd`, Unity `.cs`, and `web/parallax.js`. No C++ and no `pf::`.

Parallax V1 and V2 share the `pf` namespace and CMake target name; `video-maker` `README.md` says both adapters cannot be enabled at once for that reason. V2 `src/renderer.cpp` is 21275 bytes and adds seven-plane 2D plus ray-marched 3D (`src/renderer3d.cpp`, `src/volumetric.cpp`) and a Godot `parallax_layer.gdshader` marked “not yet run in Godot”.

### video-maker is a real offline frame pipeline, not only a prompt wrapper

Header-only C++17 writers, not a GUI editor:

- `include/eng/timeline.hpp` — deterministic `Timeline` (start, duration, fps, PTS). Not wall-clock.
- `include/eng/video_writer.hpp`, `include/im/png_writer.hpp`, `exr_writer.hpp`, `jxl_writer.hpp`, `color_grade.hpp`, `cube_lut.hpp`.
- CLI `examples/video_maker.cpp` (9225 bytes). README quick start: `./build/ue_video_maker --res 720p --duration 2 --backend png`.
- Scene text `scenes/demo.scene` is 294 bytes.

Also present, and separate from the C++ writers: `orchestrator.py`, `ltx2_inference.py`, `motif_inference.py`, `brute_genius_client.py`, `vqa_scorer.py`, `requirements-t2v.txt`, `web/` browser frontend. Those are search/inference/UI wrappers around the pipeline. `docs/IMPLEMENTATION_STATUS.md` (2026-12-13) claims CI run `49075036117` tested the unified contract and the Unrealistic / ParallaxForge / procedural-anim adapters, and records the engine-cinema adapter job as **skipped** (private repo gate). Not a non-linear editor.

### MCP servers — tools actually registered in source

Three different things share the “MCP” name.

**1. Real stdio JSON-RPC servers** (newline-delimited, no HTTP). Core is `engine::mcp::Server` in `include/engine/mcp/server.hpp`. Methods implemented in `engine-mcp/src/server.cpp`: `initialize`, `tools/list`, `tools/call`, notifications such as `notifications/initialized` (no response). Resources, prompts, sampling are documented as not implemented (`engine-mcp/docs/MCP.md`). With `--tool-search`, `server.cpp` registers meta-tools `list_toolsets`, `describe_tools`, `call_tool`.

Copies have **diverged**. Tool names below were read from `add(` / `make_tool(` in the cited cpp, not from READMEs.

| Repo | Binary entry | Cinema tools in that tree’s `cinema_tools.cpp` | Extra |
|---|---|---|---|
| `engine-mcp` HEAD `0cccd074…` | `samples/mcp_server.cpp` calls only `register_cinema_tools` | 17: `cinema_get_scene`, `cinema_list_params`, `cinema_set_layer`, `cinema_remove_layer`, `cinema_set_light`, `cinema_remove_light`, `cinema_set_camera`, `cinema_set_resolution`, `cinema_set_param`, `cinema_undo`, `cinema_redo`, `cinema_reset`, `cinema_save_scene`, `cinema_load_scene`, `cinema_list_scenes`, `cinema_render`, `cinema_video_prompt` | `cinema_video_prompt` builds a text prompt locally. Comment in the handler: “Deterministic and offline: nothing is sent anywhere.” No stop-motion, no SVG, no Pollinations. |
| `MCP-native` HEAD `f0c0a2e0…` | `samples/mcp_server.cpp` calls `register_cinema_tools`, `register_stopmotion_tools`, `register_svg_tools` | Same cinema set **except** no `cinema_video_prompt`; **plus** `cinema_generate_texture` | Stop-motion and SVG below. `cinema_generate_texture` (`engine-mcp/src/cinema_tools.cpp` lines 919–982) builds `https://image.pollinations.ai/prompt/...` and returns JSON `asset_url`. The comment says “No network call is made here”; the handler only string-concatenates. |
| `unreachable-engine`, System-G `engine-mcp/`, Blackout minigame `engine/engine-mcp/` | size of `cinema_tools.cpp` is **32457** bytes | Older than `engine-mcp`’s **49749** byte file | `unreachable-engine/docs/MCP.md` lists 13 `cinema_*` tools and does **not** list save/load, `cinema_video_prompt`, or `cinema_generate_texture`. Not byte-identical to current `engine-mcp`. |

`MCP-native` stop-motion, from `engine-mcp/src/stopmotion_tools.cpp`: `stopmotion_space`, `stopmotion_prompt`, `stopmotion_search`, `stopmotion_frame_plan`. Header comment: offline, nothing fetched. `include_texture_urls` (README) reuses the URL builder; this audit did not re-quote that branch.

`MCP-native` SVG, from `engine-mcp/src/svg_tools.cpp`: `cinema_create_svg`, `cinema_get_svg_source`, `cinema_set_svg_source`, `cinema_validate_svg`, `cinema_edit_svg`, `cinema_svg_undo`, `cinema_svg_redo`. README’s proposed `cinema_generate_svg` and `cinema_rasterize_svg` are **not** in that registration list. `MCP-native` README: “SVG rasterization and preview are not yet implemented.”

**2. `MCP-1` is not an MCP server.** README title: “Secure LLM Construction Protocol (C++ Reference)” of a book chapter. Types in `include/mcp1_types.hpp`, pipeline `src/mcp1_pipeline.cpp`, elevation `src/mcp1_elevation.cpp`. No `tools/list`.

**3. `svgpp2` is not an MCP server.** Header-only SVG DOM and software rasterizer (`include/svgpp2/`).

## Ecosystem relationship (evidence)

Two engines, plus satellites. They are not one codebase.

```
procedural-anim (C++17 pa/ + eng/ sample runtime)
        │  23 identical blobs shared with
        ▼
Unrealistic-Engine (PRIMARY C++17: eng scene graph + software canvas + ue colour)
        │  28 identical blobs; GEF adds physics/anim/editor/audio src
        ▼
game-engine-files (expanded C++17 “Unrealistic Engine” v0.4)
        │
        │  vendored snapshot, not HEAD-identical
        ▼
System-G …/legacy/Unrealistic-Engine/     and engine-postprocess/legacy/include/ue/*

Separate C++20 line (Null RHI, no visible triangle — stated in each README):
  game-engine-docs  — core, ECS, RHI, renderer, physics+snow/environment solvers, assets, editor, sprites
  unreachable-engine — that foundation + engine-cinema + engine-mcp + integrations/unreal (Blackout)
  modern-cinema — same shape as unreachable (cinema + mcp), README still says “game-engine-docs”
  System-G — superset: cinema, mcp, animation, postprocess, audio, world, variables, sprites, legacy UE
  Fight-Game — smaller cut (core/ecs/rhi/renderer/physics/assets/editor); README phases 3–5 “Pending”
  BlackoutStreet-Hammer-Minigame/engine — vendored unreachable-sized tree (cinema_tools.cpp 32457 bytes)

Authoring / adapters (no shared compile of the runtime):
  jubilant-guide  — Blender → GLB + manifest. Engine import PLANNED.
  video-maker     — optional #include adapters; default build has no external engine.
  ParallaxForge / V2 / 2D-Parallax — independent renderers.
  Game-Asset-Pipeline — pythonocc BRep → STEP/STL/OBJ/PLY/GLTF/GLB. Not the C++ engine.
  TreeGen — UE5 FBX/PNG asset pack + Python import script. Not engine source.
```

`game-engine-prompt-links` is markdown prompts only (`prompts/00-shared-preamble.md` … `05-game-maths-M.md`). Its README says “Docs only. No code”. It names external MCP servers (`ChiR24/Unreal_mcp`, `ljrseals-dev/Mcp-server`, `camera-prompts`, `redesigned-fiesta`) as a registry, and says those one-line purposes are not a verification claim.

`game-engine-file-links` README is internally inconsistent: the file table lists `Unrealistic-Engine-v0.4.1-Arcade (1).zip` (4251837 bytes), `Zero-tiltrotor-gunship.zip`, `game-engine-files-racing.zip`, and four JPEGs, then a later section says “No games. No binaries” and “contains no source code”. The tree has the binaries. Zip contents were not unpacked.

Colour/post overlap across lineages: System-G `engine-postprocess/legacy/include/ue/{bloom,coefficients,color_grading,render_pipeline,tonemap,ue}.hpp` and `engine-postprocess/post_process.hlsl` are the C++17 colour pipeline parked beside the C++20 Null RHI. System-G README: “HLSL is not executed by Null RHI”.

## Per-repo status

Columns: what the source implements against the asked list (renderer, shaders, scene graph, physics, animation, asset pipeline, Blender addon, MCP server, video timeline). “App” means a compiled executable or script entry, not an interface-only library.

### Engine core

**Unrealistic-Engine** — https://github.com/ljrseals-dev/Unrealistic-Engine  
HEAD `f998eebfcfbbc1d58fc279d672e3f2507ca4f0c7` 2026-12-15T03:06:47Z. License MIT. Header-only interface + example/test executables. Build: `CMakeLists.txt`, `.github/workflows/ci.yml`. Tests written: `tests/test_main.cpp`, `test_edge.cpp`, `test_engine.cpp` (registered with `add_test`). `STATUS.md` marks primary build, CTest, and that workflow **NOT RUN** in the ledger session.  
Renderer: CPU canvas + HDR `RenderPipeline`. Shaders: `shaders/post_process.hlsl` text only. Scene graph: `eng::World/Actor/Component` + `scene.hpp`. Physics: tick-group name only; no solver (`STATUS.md` PLANNED). Animation: procedural `pa/` components, not a skeletal clip system. Asset pipeline: scene text loader only; GLB importer PLANNED. Blender addon: no (lives in jubilant-guide). MCP: no. Timeline: GIF frame loop in `engine.hpp`, not a video timeline. Network: none in the headers read. Stubs: GPU path does not exist; HLSL is not wired.

**game-engine-files** — https://github.com/ljrseals-dev/game-engine-files  
HEAD `18858d28ba515d54698c95c0ce079a1b48d6478b` 2026-12-13T23:17:27Z. MIT. Mostly header-only; audio `.cpp` + TinySoundFont. Build: `CMakeLists.txt` (no workflow in the tree). Tests written, not run here: `tests/test_{animation,audio_engine,audio_synth,core,edge,editor,engine,graphics,input,main,physics,pipeline,resources,runtime,scene,world}.cpp`. README claims “45 tests” and GCC/Clang; `docs/ARCHITECTURE.md` marks many rows IMPLEMENTED, TESTED and GPU `NOT IMPLEMENTED`.  
Renderer: `include/graphics/renderer.hpp` software device; GPU create returns error. Shaders: `shaders/post_process.hlsl` unverified on GPU (README). Scene graph: `eng::World` plus `include/scene/scene.hpp`. Physics: `include/physics/*` translation-only 2D. Animation: `include/animation/*` keyframes, state machine, IK. Asset pipeline: `include/resources/resource_manager.hpp` (PPM/PNG subset, scene, material). Blender: no. MCP: no. Timeline: GIF/editor play, not video. Network: none claimed; audio is local. Stubs: `IGpuRenderDevice` interface only; `IPlatformHost` has no native window (`docs/ARCHITECTURE.md`). Architecture doc’s “no src/” is false.

**procedural-anim** — https://github.com/ljrseals-dev/procedural-anim  
HEAD `c505f020be7bbcd29d443888901a748419f34be2` 2026-12-12T05:52:52Z. MIT. Header-only. Build: `CMakeLists.txt`, `.github/workflows/ci.yml`. Tests written, not run here: `tests/test_main.cpp`, `test_edge.cpp`, `test_engine.cpp`.  
Renderer: same canvas/GIF sample runtime. Shaders: none. Scene graph: `eng::World` without `scene.hpp`. Physics: none (tick groups only). Animation: the `pa/` library (IK, foot, spring, chain, boids, cartoon). Asset pipeline / Blender / MCP / video timeline: no. Network: none in README. Stubs: README says swap `Vec3`/`Quat` for a host engine; the `eng/` layer is the sample host.

**unreachable-engine** — https://github.com/ljrseals-dev/unreachable-engine  
HEAD `587f4132197500799a697a711d72520151144189` 2026-12-12T00:43:12Z. MIT. Compiled C++20 app (many `CMakeLists.txt`, presets). CI: `.github/workflows/engine-build.yml`, `readme-validation.yml`, `unreal-integration-parity.yml`. Tests written: `tests/test_{allocator,cinema,ecs,math,mcp,modules,sprites}.cpp`. `docs/IMPLEMENTATION_STATUS.md` cites an older CI run `47223149910` on commit `e7b81faa…` (4/4 CTest) and says that does not cover later files; cinema/MCP were verified by the author outside CMake and “Not run: CMake targets, CI” for those additions. This audit did not run them.  
Renderer: render-graph submission to **Null** RHI only. README: no OS window, no GPU, no visible triangle, no shader pipeline. Shaders: none in tree. Scene graph: ECS (`engine-ecs`), not `eng::World`; cinema has its own layer document. Physics: AABB/ray/BVH + basic integration, “not a full collision solver”. Animation: sprite atlas metadata, not skeletal. Asset pipeline: custom binary mesh, no glTF. Blender: no. MCP: `engine-mcp/` stdio server (older `cinema_tools.cpp`, 32457 bytes) plus `docs/MCP.md`. Timeline: cinema is a still pipeline (`cinema_render`), not an editor timeline. Network: README says stdio only, no HTTP. Stubs: Vulkan/D3D12/Metal/WebGPU explicitly unsupported. UE5 integration under `integrations/unreal/` is “optional, not part of the CMake build, never compiled here”.

**game-engine-docs** — https://github.com/ljrseals-dev/game-engine-docs  
HEAD `9e4d977da4736e9a0091427f60205bfacd1d9abc` 2026-12-14T05:06:35Z. MIT. Compiled C++20. Build: CMake + presets + `engine-build.yml`. Tests written; `docs/IMPLEMENTATION_STATUS.md` (2026-12-13) says snow feature configure/build/`engine_test_snow` are **NOT RUN**.  
Same Null-RHI boundary as unreachable, **without** `engine-cinema` / `engine-mcp`. Extra physics: `engine-physics` snow and environment solvers (README). Renderer does not display graphics. No shaders, no Blender, no MCP, no video timeline. Network: documented offline. Stubs: GPU backends absent.

**game-engine-file-links** — https://github.com/ljrseals-dev/game-engine-file-links  
HEAD `90ef85570f8cc4f5125f2224203472e49e2d98e5` 2026-12-15T01:31:29Z. MIT. Not an engine. 9 blobs: README, LICENSE, 3 zips, 4 JPEGs. No CMake, no tests, no renderer source. `docs/REPO_MAP.md` in Unrealistic still cites older SHA `477f6538887cf8067311eff0d07da9a90dbfa63b`.

**game-engine-prompt-links** — https://github.com/ljrseals-dev/game-engine-prompt-links  
HEAD `d851c84595b7c78751ac16f4a3740d31f3595efb` 2026-12-11T02:12:08Z. MIT. Prompt markdown only. No build, no tests, no code. README: no telemetry, no network calls.

**System-G-World-Building-Procedural-Generation-Implemented-in-this-increment---Determinist** — https://github.com/ljrseals-dev/System-G-World-Building-Procedural-Generation-Implemented-in-this-increment---Determinist  
HEAD `9354c8e0cb51e47739e769421138d9123a35cf91` 2026-12-12T22:39:17Z. MIT. 175 blobs. Compiled C++20 workspace. Modules on disk: `engine-core`, `ecs`, `rhi`, `renderer`, `physics`, `assets`, `editor`, `sprites`, `cinema`, `mcp`, `animation`, `postprocess`, `audio`, `world`, `variables`, plus `legacy/Unrealistic-Engine/` (42 files) and `samples/`, `tests/` (11). README: twelve compiled modules, Null backend only, HLSL not executed. World gen: `engine-world/src/world.cpp` (10960 bytes) and `examples/world_demo.cpp`. MCP cinema tools file size matches the older 32457-byte copy. Tests written, not run here. No Blender addon in this tree.

### Parallax

**Parallaxforge** — https://github.com/ljrseals-dev/Parallaxforge  
HEAD `184e358bdf9febeb722b85b00f06a585eb5cd2ee` 2026-12-07T17:59:10Z. GitHub license API `NOASSERTION`; `LICENSE` text is MIT (copyright 2026 ParallaxForge contributors). SPDX mismatch is a detector failure, not a different license in the file. C++23 **app** (`src/main.cpp`, `pf-chat`). Build: `CMakeLists.txt`, `scripts/build.sh`, CI workflow. Tests: `tests/test_main.cpp`, not run here.  
Renderer: CPU 2D/2.5D compositor and perspective raster (`src/renderer.cpp` 9302 bytes) writing PPM. Shaders: none. Scene: `include/parallaxforge/scene.hpp`, `.pfscene` text. Physics/animation/Blender/MCP: no (chatbot is keyword rules in `src/chatbot.cpp`, not an LLM). Timeline: `time_seconds` argument to `render`. Network: README “no network calls”. Three committed PPMs are ~1.5 MB each. Stubs: none claimed; neural inference “not required”.

**ParallaxForge-V2** — https://github.com/ljrseals-dev/ParallaxForge-V2  
HEAD `a34e2498fd0c87ff759a538f658ca08d7a757160` 2026-12-13T14:51:30Z. Same MIT-file / API `NOASSERTION` situation. C++23 app. `src/renderer.cpp` 21275, `renderer3d.cpp`, `volumetric.cpp`, `src/paint.hpp`. Godot `godot/parallax_layer.gdshader` + `parallax_world.gd` — README: not yet run in Godot. Tests: `tests/test_main.cpp`, `test_volumetric.cpp`. PNG writer is uncompressed. Keyword chatbot, no network (README).

**2D-Parallax** — https://github.com/ljrseals-dev/2D-Parallax  
HEAD `85f8b9b2c1a400cabaadec151ee7d47e4e89253d` 2026-12-13T18:56:55Z. MIT. No build file, no tests. Implementations: `godot/parallax_background.gd`, `unity/ParallaxBackground.cs`, `web/parallax.js`. Scroll-factor backgrounds only. Not ParallaxForge.

### Authoring, MCP, SVG, narrative, video

**jubilant-guide** — https://github.com/ljrseals-dev/jubilant-guide  
HEAD `caa0baaedfcf98ab1df3ab1c9ee39a2cb0436a2a` 2026-12-15T01:40:14Z. MIT. Python Blender addon, not header-only. Workflows: `ci.yml`, `python-tests.yml`. Tests written: `tests/test_manifest.py`, `test_processing.py`, `test_validator.py`. `STATUS.md` claims Python and Blender 4.2.23 CI passed (run ids in that file) and native-engine import **NOT RUN**.  
Exports GLB, not engine scenes. `tools/headless_export.py` calls `bpy.ops.unreal.export()`. glTF-Transform hook validates only; optimization PLANNED (`core/processing.py`). Network: README says none. Collision/LOD operators PLANNED.

**MCP-native** — https://github.com/ljrseals-dev/MCP-native  
HEAD `f0c0a2e0641331b1872b6e3c8db9233b38f00eda` 2026-12-12T02:00:34Z. MIT. C++ app. Build: `engine-mcp/CMakeLists.txt`. Tests: `tests/test_mcp.cpp`, `test_stopmotion.cpp`, not run here. Tools: cinema set including `cinema_generate_texture` (URL only), four `stopmotion_*`, seven `cinema_*svg*` listed above. No rasterizer. Stdio. Texture tool does not fetch.

**MCP-1** — https://github.com/ljrseals-dev/MCP-1  
HEAD `93011674262d6d46bb2f083ec3f2da8f041e84b5` 2026-12-04T17:59:39Z. MIT. C++17 app, `CMakeLists.txt`, **no tests directory**. Book-chapter protocol simulator (`src/main.cpp`). Not Model Context Protocol. No renderer.

**engine-mcp** — https://github.com/ljrseals-dev/engine-mcp  
HEAD `0cccd0747b7195eeedb942cc48b9a34a3e15d7b6` 2026-12-10T20:22:32Z. MIT. C++ app extracted from the cinema engine (`#include "engine/cinema/cinema.hpp"` in `include/engine/mcp/cinema_tools.hpp` — cinema sources are **not** in this 16-file tree). Build: `CMakeLists.txt`, workflows `engine-build.yml`, `readme-validation.yml`. Test: `tests/test_mcp.cpp` (19320 bytes), not run here. 17 cinema tools including `cinema_video_prompt`. No HTTP (`server.hpp` / README). Depends on a cinema library that this repo does not vendor.

**svgpp2** — https://github.com/ljrseals-dev/svgpp2  
HEAD `48660e7f092be58f7b8e9f699f35a92a43ac6e32` 2026-12-12T04:21:36Z. BSL-1.0 (`LICENSE` text). Header-only C++17 plus amalgamated `dist/svgpp2.h` (66704 bytes). Build: `CMakeLists.txt`. Tests: `tests/{animate,geom,png,roundtrip,selector}_test.cpp`, not run here. Software rasterizer `include/svgpp2/render/software.hpp`, PNG `render/png.hpp`, animation timeline `include/svgpp2/animate/timeline.hpp`. Not an MCP server. No network in the README feature list.

**Game-Chatbot** — https://github.com/ljrseals-dev/Game-Chatbot  
HEAD `30adef5ab7f433eba29a1bf4c4f394f539deba01` 2026-12-04T03:32:14Z. MIT. C++20 CLI “narrative-engine”, `CMakeLists.txt`. Test: `tests/test_checks.cpp`. Hard-coded skeleton, no LLM (`README.md`). Not a renderer. `prompts/narrative-content-engine.zip` is 24784 bytes. “Still not written: file-based card loaders…”.

**Script-Writer** — https://github.com/ljrseals-dev/Script-Writer  
HEAD `3df1cd822c0786f37183e22cd0f2cfdabb27761d` 2026-11-15T02:47:45Z. MIT. Python research workspace (factorial premise search + Muse narrative stages). CI workflow present. Not a renderer or editor. No engine code in the README scope.

**the-versifier** — https://github.com/ljrseals-dev/the-versifier  
HEAD `984906d6bd5bf9b38774b4b7e03c83d89ddfd7af` 2026-11-17T00:18:06Z. MIT. Python app, `pyproject.toml`, CI, `tests/test_engine.py`. Offline combinatorial poet; `--llm` uses the `anthropic` package and `ANTHROPIC_API_KEY` (README). Network only in that mode.

**video-maker** — https://github.com/ljrseals-dev/video-maker  
HEAD `f733a2199b8fb9d756093692fd1e3b911a4f0ae2` 2026-12-13T15:21:15Z. MIT. Header-only C++17 plus examples. Build: root `CMakeLists.txt`, `data-video/`, `emscripten/`, `verification/volumetric-lighting/`, `web/package.json`. Workflows: `data-video.yml`, `t2v-search.yml`, `volumetric-lighting-verification.yml`. Tests written (15 files under `tests/`), not run here; status ledger claims run `49075036117` for several jobs and UNVERIFIED for engine-cinema. Timeline: `include/eng/timeline.hpp`. Optional FFmpeg behind guards (README). Python T2V scripts are additional, not the core editor.

**video-prompt** — https://github.com/ljrseals-dev/video-prompt  
HEAD `500caf0d2b27bf26e9632428efc56f9cf94c942f` 2026-12-10T20:23:42Z. MIT. Python app (`pxl2000/`, `pyproject.toml`, `deploy/Dockerfile`). 26 test modules under `tests/`, workflow `tests.yml`, not run here. Virtual 3CCD camera, planner, timeline `pxl2000/timeline.py` (1596 bytes), generation backends `pxl2000/generation/{diffusers_backend,file_backend,procedural}.py`. Network-capable modules exist: `pxl2000/arcgis/client.py`, `oauth.py`, `google_consent.py`, `requirements-google.txt`, `requirements-llm.txt`. Not a C++ engine.

**CutSceneForge** — https://github.com/ljrseals-dev/CutSceneForge  
HEAD `b96d9ea55906823b414a693959c74b244d200f14` 2026-12-06T01:34:56Z. MIT. Single translation unit `CutsceneForge.cpp` (37196 bytes) plus a committed extensionless `CutsceneForge` blob (61832 bytes). No CMake, no tests. Interactive prompt/script generator (Markov beats, JSON export). Not a timeline editor and not a renderer.

**cartoon-episode-maker** — https://github.com/ljrseals-dev/cartoon-episode-maker  
HEAD `16f9a16ae2a67e091ac519bacb4e131f68a9d87d` 2026-12-06T16:03:04Z. MIT. One C++98 file `src/cartoon_gen.cpp`, `Makefile`, shell tests `tests/run_tests.sh` (not run here). Template episode + per-scene video prompts. README: no network, no model. Not a renderer.

**modern-cinema** — https://github.com/ljrseals-dev/modern-cinema  
HEAD `d80f92f63c1abc24197a63a2d37ea30534ebd3d6` 2026-12-10T07:42:52Z. MIT. 78 blobs. C++20 workspace: core, ecs, rhi, renderer, physics, assets, editor, sprites, cinema, mcp. README first line still says `game-engine-docs`. Same Null-RHI limits. Cinema is the nine-stage CPU look (`README.md` “What is Modern Cinema?”). MCP module present. Tests under `tests/` (8 files), not run here. No GPU shaders.

### Offline image / world / sprites

**Offline-World-Builder** — https://github.com/ljrseals-dev/Offline-World-Builder  
HEAD `34ea7ff3c18b6f2e5ebfafc3ba5aca48cfe27924` 2026-12-05T05:34:51Z. MIT. Python package `pyproject.toml`. Level generator CLI `src/cli/main.py`. Docs: `docs/PHYSICS.md`, `EXPORT_FORMAT.md`. Sample `data/samples/level_42.json`. A `.pytest_cache/` is committed (lastfailed, nodeids) — tests were run somewhere before commit; this audit did not re-run them. README: no network. Not a renderer. `game-maths` README names this repo as a grid/voxel interface.

**Offline-Imagegen** — https://github.com/ljrseals-dev/Offline-Imagegen  
HEAD `ef840783aedb830ec2dd0db0023e4436c001821a` 2026-12-09T14:27:50Z. MIT. Python. Deterministic IR→PNG/SVG/PSD. Optional HTTP POST to `LLM_URL` (loopback unless `LLM_ALLOW_REMOTE=1`). `--demo` path has no LLM. Not a diffusion model.

**Text-to-Image** — https://github.com/ljrseals-dev/Text-to-Image  
HEAD `6f658bad54ee36e822d13e8a2150fa71962d14d7` 2026-12-12T20:31:43Z. MIT. Manuscript + `build/build.sh` (pandoc). Not an image generator implementation. No model weights, no tests in the README layout.

**sprite-bot** — https://github.com/ljrseals-dev/sprite-bot  
HEAD `aa396d51c5e9ff9147e8c2c009f20f81bf5e1479` 2026-12-05T04:47:22Z. MIT. C++20 CLI (`src/main.cpp` 50638 bytes) + `src/master_prompt.hpp`. `CMakeLists.txt` **fetches** nlohmann/json and stb (README). `scripts/fetch_weights.sh`, `scripts/build_llama.sh`. `plan` emits a script that clones third-party rig tools. Concept path mentions `TRIPO_API_KEY`. README: “Foot-slide checking is not implemented.” Atlas/slice/GLB inspect are local. No renderer for turntables (“use the web app or Blender”). Tests: CI workflow file only, no `tests/` directory in the 10-file tree.

**angel-knight-rig** — https://github.com/ljrseals-dev/angel-knight-rig  
HEAD `b942e5364fe707a53f944ebba28191ca0f187422` 2026-12-14T03:02:16Z. MIT. Blender Python: `blender/build_angel_knight_rig.py`, `build_angel_knight_moves.py`, `export_angel_knight.py` (GLB + moves JSON). README: “syntax-checked but not yet run in Blender.” Mesh step depends on Tripo (external, networked). No tests. Not an engine runtime. `push_with_delay.sh` is a git-push helper.

**TreeGen** — https://github.com/ljrseals-dev/TreeGen  
HEAD `b356ba7f255ac564c0e3be16622f977015d7be8a` 2026-12-14T08:19:02Z. MIT. **Asset repo, not an engine.** 202 blobs, about 107 MB: 42 `.fbx`, 127 `.png`, 21 `.json`, 6 `.py`. FBX/PNG were not downloaded. README: 36 trees, LOD0 game / LOD1 mobile, 512² PBR (`T_<Tree>_<Bark|Leaf>_<BC|N|ORM>.png`), trunk `UCX_` collision, Unreal import script `Scripts/TreeGen_ImportToUnreal.py` (16357 bytes). Generator scripts: `Scripts/make_trees.py`, `fbxwriter.py`, `preview.py`, `ptt.py`, `ptt2unreal.py`, plus `generator/` (3 files). No C++ renderer, no tests. Preview image `Preview/contact_sheet.png` is described as a software render, not an Unreal screenshot.

### Web toys, audio (misnamed), sims

**homebrew** — https://github.com/ljrseals-dev/homebrew  
HEAD `a974d3f084537c0c3c954929c2644b3fccc1cdf0` 2026-12-15T02:10:14Z. MIT. Single `index.html` (22479 bytes). Console home UI, not a game engine. Network: Google Fonts stylesheet only (README); falls back to system fonts. No tests.

**shoot-the-star** — https://github.com/ljrseals-dev/shoot-the-star  
HEAD `ea18f1e310ada0a8c66fb35f48a440555a4a4ecb` 2026-12-15T02:00:01Z. MIT. `index.html` Three.js shooting gallery, `tests/game.spec.js` (Playwright, not run here), `docs/UNREALISTIC_ENGINE.md`. No physics library (README). CDN use was **not** re-read; only `orb-runner/index.html` was.

**crate-smash** — https://github.com/ljrseals-dev/crate-smash  
HEAD `a573483be1cdc3b58cd7e519a048490c221ea2c6` 2026-12-15T01:51:05Z. MIT. `index.html` Three.js + Rapier, Playwright test written, `docs/UNREALISTIC_ENGINE.md`. Not the C++ engine.

**orb-runner** — https://github.com/ljrseals-dev/orb-runner  
HEAD `aead56a4370f0cd798b516afc9060de5834af914` 2026-12-15T01:39:43Z. MIT. Same pattern. `index.html` loads `https://cdn.jsdelivr.net/npm/three@0.149.0/build/three.min.js` and `@dimforge/rapier3d-compat@0.12.0`. Playwright test written, not run here. README points at `docs/UNREALISTIC_ENGINE.md` for a connection write-up; the game itself is browser JS.

**Fight-Game** — https://github.com/ljrseals-dev/Fight-Game  
HEAD `362ebdaa7c225db0dbf7920406e3c17bb15f05fb` 2026-12-07T22:54:09Z. MIT. C++20 CMake workspace (core, ecs, rhi, renderer, physics, assets, editor, samples). Tests written: `tests/test_allocator.cpp`, `test_ecs.cpp`, `test_math.cpp` only. README phase table: phases 3–5 (window, first triangle, render graph/PBR, asset pipeline, editor) **Pending**, while those module directories already exist as the Null-style foundation. No shaders, no fighting-game rules, no Blender. Description text says “Demo to Game Maths”.

**video-game-demo** — https://github.com/ljrseals-dev/video-game-demo  
HEAD `c49ca4d4dea19f7282d2082401ccefc340e380b0` 2026-12-06T06:04:37Z. MIT. Python “ARBITER” agent research (`arbiter/`, MCTS, toy duel). `Makefile`, `arbiter/pyproject.toml`. Tests: `arbiter/tests/test_{baseline,equilibrium,mcts,tiers}.py`, not run here. Not a playable video-game demo and not a renderer. PPTX under `docs/`.

**Knockout** — https://github.com/ljrseals-dev/Knockout  
HEAD `7a310cc1922d5423acb1eac546997a244ad1ecd6` 2026-12-06T02:34:28Z. MIT. **No README** (contents API 404). C++ audio plugin: `Source/KnockoutProcessor.cpp`, `KnockoutEditor.cpp`, `CorrectionEngine.cpp`, `LuaCorrectionEngine.cpp`, `MixingErrorDatabase.cpp`, `CMakeLists.txt`. Not a game. No test directory in the 95-file tree.

**Knockout-project** — https://github.com/ljrseals-dev/Knockout-project  
HEAD `f9f67d2ca570f6c9cfb6993aa33a6221522b33e0` 2026-12-06T02:38:26Z. **MPL-2.0** (`LICENSE` begins “Mozilla Public License Version 2.0”). No README. Smaller DSP source set plus `Tools/KnockoutDSP_project_updated (4).zip` (176901 bytes). Not a game.

**Frontline** — https://github.com/ljrseals-dev/Frontline  
HEAD `d485cbe4dfda821557ce9ed195115b2f07e6bc18` 2026-12-14T23:38:37Z. GitHub SPDX MIT and `LICENSE` is MIT copyright 2026 Lewis James Seals Jr. README still says “No licence has been chosen” — stale relative to `LICENSE`. C++ vocal VST (`Source/dsp/Chain.h`, `Source/Plugin.cpp`). `CMakeLists.txt` downloads JUCE 8.0.10 on first plugin build (README). Test: `tests/test_chain.cpp`. Workflow `build.yml`. Not a game. README: unit-tested on Linux by the author; not tried in a DAW. This audit did not run it.

**BlackoutStreet-Hammer** — https://github.com/ljrseals-dev/BlackoutStreet-Hammer  
HEAD `e1c460e4eeb03060779f64501575f3834c9f4d6e` 2026-12-11T04:57:56Z. MIT. Two halves: `Hammer/` headless C++20 spec (weapons, movement, AI perception, director) with `Hammer/tests/test_hammer_slice.cpp` and `Hammer/CMakeLists.txt`; `UE5/BlackoutStreet/` Unreal 5.5 C++ sources (`BlackoutCharacter.cpp`, GAS, `BlackoutContractTests.cpp`). README: Hammer “tests pass” on g++/clang++; **UE5 never compiled in this package**; no map content ships. CI workflow runs Hammer, not UE5. Not a playable build here. Network: README says verify.sh needs none.

**BlackoutStreet-Hammer-Minigame** — https://github.com/ljrseals-dev/BlackoutStreet-Hammer-Minigame  
HEAD `7b8117cd1c9a0c6e79371b7e3e96cd9d1a689b43` 2026-12-12T00:14:18Z. MIT. README is the Hammer/UE5 text, but the tree has **no `UE5/` directory**. Actual code: `Hammer/`, vendored `engine/` (unreachable-sized, including `engine/engine-mcp/src/cinema_tools.cpp` at 32457 bytes and `engine/tests/test_*.cpp`), and `game/src/{ai,bot,level,render,world}.cpp` plus `game/samples/blackout_street.cpp`. Root `CMakeLists.txt`. `WIP_STATUS.md` exists. README’s “open the UE5 project” instructions do not match this tree. Tests written under `Hammer/tests` and `engine/tests`, not run here.

**Pxl-2000** — https://github.com/ljrseals-dev/Pxl-2000  
HEAD `ab486e4e291d076c3c53e7e783a4ed70ccbb2a8e` 2026-12-10T04:41:16Z. MIT. Small Python camera model: `src/sensor/ccd.py`, `src/optics/lens_prism.py`, `src/pipeline/camera.py`, `src/storage/media.py`, `examples/full_broadcast_demo.py`. `requirements.txt` is 72 bytes. No tests directory. Ancestor of the much larger `video-prompt` tree, not the same code.

**display-driver** — https://github.com/ljrseals-dev/display-driver  
HEAD `f237e6b4adfb5781e7d34429d7f5ba67ad03c945` 2026-12-03T04:14:37Z. MIT. Bare-metal x86-64 NASM kernel, `Makefile`, QEMU. Linear framebuffer, modes 640×480, 800×600, 1024×768. README: “Original 8×16 font is a stub”. No engine, no network. “Needs counsel review.”

**Game-chip** — https://github.com/ljrseals-dev/Game-chip  
HEAD `34b6abe45e869262a3bca7359fc4bc891685e4f2` 2026-12-04T04:39:04Z. MIT. Architecture-level console SoC spreadsheet/sim (`sim/soc_sim.py`, `cpp/tools/xaii_soc_tool.cpp`). README: “This is **not** silicon.” No RTL, no GPU driver, no tests listed in the quick start.

**Game-Asset-Pipeline** — https://github.com/ljrseals-dev/Game-Asset-Pipeline  
HEAD `d2eabe9bb37f55c070fdc9e1a71e948137320cd6` 2026-12-14T21:59:25Z. MIT (code); README notes pythonocc LGPL and OCCT LGPL-2.1-with-exception. Python CAD: `src/occt_builder.py`, `occt_mesh.py`, `occt_export.py`, `occt_game_mesh.py`, `cli.py`. `environment.yml`. Test: `tests/test_pipeline.py`, not run here. Exports STEP/STL/OBJ/PLY/GLTF/GLB with engine presets (`--engine godot|unreal` is a scale/export preset, not a link to Unrealistic-Engine). No Blender addon. Network: conda/pip to install pythonocc, not at runtime in the README.

**wireframe** — https://github.com/ljrseals-dev/wireframe  
HEAD `e20b19dccefa02ffc1d5084c8423413d6132b21a` 2026-12-11T15:05:48Z. MIT. C++23 CLI + optional Godot GDExtension (`src/fidelity_wireframe.cpp`, `src/gdextension_entry.cpp`, `demo/fidelity_wireframe.gdextension`). `CMakeLists.txt`. **No tests.** Consumes Bézier JSON from an external analyzer and emits OBJ + `.tscn`. Not a renderer of the game; a mesh extruder.

**wireframe-pipeline** — https://github.com/ljrseals-dev/wireframe-pipeline  
HEAD `0eec55a3061cdf2f63de1ed35109a1a3b9412d75` 2026-12-11T15:13:34Z. MIT. One Python file `fidelity_wireframe_pipeline.py` (14393 bytes) plus `requirements.txt`. No tests. Cartesian search (729 combos) over Canny/RDP/bevel parameters; scoring local. Calls out `redesigned-fiesta` as Brute Genius and says it does not call `brute_genius_launch` with a custom objective. Optional OpenCV IoU.

**plasticine** — https://github.com/ljrseals-dev/plasticine  
HEAD `52129c37344a9b9a71ca79c289eef7315b32442f` 2026-12-06T13:10:10Z. MIT. Single app file `plasticine_engine.cpp` (11172 bytes): XPBD clay, floor collision, armature targets, 24 fps JSON sampler. `g++` one-liner, no CMake, no tests. README: port of a Godot GDScript engine. Repo size ~3942 KB includes an `assets/` directory not opened (no FBX download requested; contents not inspected). Not header-only.

**marble-physics** — https://github.com/ljrseals-dev/marble-physics  
HEAD `53730e1269a05e63cabc9f9171c6324a7b8b6c58` 2026-12-10T02:33:55Z. MIT. Python training pipeline. Physics: `src/marbles_env.py` (NumPy Euler, optional pymunk). Model: `src/marbles_model.py`. Tests written: `tests/test_env.py`, `test_gates.py`. CI workflow. `requirements.txt` implies a pip install (network at setup). Not a renderer.

**game-maths** — https://github.com/ljrseals-dev/game-maths  
HEAD `a56ac2ef6a2fdd760a4ae30c9d1228d175bf5b8b` 2026-12-05T19:49:40Z. MIT. C++17 reference for a paper (`paper/pixel_transformers.md`). `src/reachability.cpp`, `src/brute_genius.cpp` (README calls it a “symbolic-search skeleton”), `src/camera_envelope.cpp`, `src/main.cpp` smoke driver. `CMakeLists.txt`. **No tests directory.** Interfaces toward Offline-World-Builder are notes in `docs/interface_notes.md`, not a link that compiles that repo.

## Stubs and gaps that matter

- Unrealistic primary: no GPU, no GLB import, no physics solver, HLSL uncompiled (`STATUS.md`, `CMakeLists.txt`).
- game-engine-files: `IGpuRenderDevice` and native window explicitly not implemented; HLSL unverified; `docs/ARCHITECTURE.md` “no src/” contradicted by `src/audio/`.
- C++20 line (`unreachable-engine`, `game-engine-docs`, `modern-cinema`, System-G, Fight-Game): `Backend::Null` only. READMEs forbid calling this a desktop renderer.
- `engine-mcp` does not contain `engine/cinema` sources; it only includes them.
- MCP cinema copies are three generations: 32457-byte tool file (unreachable / System-G / Blackout minigame), 49749-byte file with `cinema_video_prompt` (`engine-mcp`), and MCP-native’s file which adds `cinema_generate_texture` and drops `cinema_video_prompt`.
- `cinema_generate_texture` and `cinema_video_prompt` do not perform I/O to a model. The Pollinations string is a URL a **client** might later fetch.
- jubilant-guide GLB path is not loaded by any C++ engine tree inspected.
- `game-engine-file-links` README claims an arcade example and a links-only repo; the tree contradicts both.
- Blackout minigame README describes a UE5 tree that is not in that repository.
- Frontline README denies a license; `LICENSE` is MIT.
- display-driver font: README says the 8×16 font is a stub.
- sprite-bot: foot-slide check not implemented; CMake and weight scripts are network setup.
- angel-knight scripts not run in Blender (README).
- ParallaxForge-V2 Godot shader not run (README).
- wireframe repos: no tests; analyzer and Brute Genius live in other repositories.

## What this audit did not do

Did not configure, compile, or execute any target. Did not unpack TreeGen FBX, the file-links zips, plasticine assets, or Knockout’s project zip. Did not compare every System-G legacy header blob to Unrealistic HEAD (path presence and the `character_sim.cpp` mismatch are enough to show it is a snapshot). Did not re-verify GitHub Actions conclusions beyond the status files that quote run ids.
