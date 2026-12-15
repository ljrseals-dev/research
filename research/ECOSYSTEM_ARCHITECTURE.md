# Ecosystem architecture

The account is not one system with plugins. It is five clusters that mention each other. An edge is drawn only where a file, blob identity, or commit message was seen.

```mermaid
flowchart TB
  subgraph admin [Host administration]
    SA[StackAlign Bash toolkit]
    SAH[StackAlign-Harness]
    SAE[StackAlign-Email]
    SAF[StackAlign-FCIM]
    SA --> SAH
  end
  subgraph agents [Agent supervisors]
    AC[apple-cider]
    AOS[Agentic-OS]
    GATE[Agentic-OS-Gate]
    BOOK[Building-an-Agentic-OS book]
    AOS --> GATE
    BOOK -. pins commits .-> AOS
    BOOK -. pins commits .-> GATE
  end
  subgraph cortex [Project Cortex - partial]
    FS[5-Senses]
    LEWM[5-Senses-LeWM]
    FS -. event name .-> AC
    LEWM -. eyes adapter merge .-> FS
  end
  subgraph mem [Memory tools]
    PN[pinecone eval/exec harness]
    PNN[pinecone-neural AST tools]
  end
  AC -. optional Pinecone client .-> PN
  SA -. agent ask client, planning only .-> PNN
  subgraph gfx [Two graphics lines]
    PA[procedural-anim]
    UE[Unrealistic-Engine]
    GEF[game-engine-files]
    NRHI[unreachable-engine / game-engine-docs / modern-cinema / System-G]
    PF[ParallaxForge-V2]
    VM[video-maker]
    JG[jubilant-guide GLB]
    PA --- UE
    UE --- GEF
    VM -. optional include .-> UE
    VM -. optional include .-> PF
    JG -. planned, not built .-> UE
  end
  subgraph audio [Audio - no shared library found]
    HD[hush-daw]
    HP[hush-processor]
    HC[HUSH Cosmic]
    HARM[HarmoniaCodec]
  end
```

## Subsystems

### StackAlign boundary

Process boundary is the shell allowlist `sa_exec` (`lib/exec.sh`): fixed absolute binaries, `timeout`, empty environment, output cap. Network fetch is HTTPS-only and SHA-256 checks bytes, not publisher identity, except the self-update path which also requires `gpgv` and a pinned fingerprint. The Python auditor is read-only and is not allowed to remediate. StackAlign-Email is a separate Node workspace. FCIM is a separate nginx module that does not ship inside the Bash tree as a loaded `.so` (a copy may exist under `extras/fcim`; bytes were not compared).

### Apple Cider boundary

Conductor issues work orders. Specialists are names in a registry. Evidence is SHA-256 identities in SQLite, payload by reference. Review roles are the only states that may enter `verified`, and only after both structural gates pass. `kernel.run` does not reach that state. Watchtower queues and does not block. Scope uses string prefix matches. Dry-run is the default; the live executor is `codex exec` with the caller's environment plus `APPLE_CIDER_TRANSPORT`.

### Agentic-OS boundary

Different process model: a `Session` is supposed to be the only object an agent holds, and approvals are supposed to be written by another user. The README says this cannot be enforced if the agent is given the `Kernel` object in-process. `agentic-os-fork--worker` is not an additional tier; its `main` tree matches Agentic-OS blob-for-blob.

### Project Cortex boundary

The only implemented contract found is the event type `cortex.sensory-event/v1`.

- Producer side: 5-Senses-LeWM merge "cortex eyes event adapter" (commit subject, not a full read of the adapter).
- Consumer side: `apple-cider` `evidence/cortex.py` appends the envelope, refuses to fetch `payload_ref`, and does not create a dispatch. `orchestration/cortex.py` can stage a work order in `CREATED` if evidence ids already exist. Dispatch is a separate call that `kernel.run` does not perform for this path.

There is no shared package named Cortex that both import. `Cortex.lattice` is a separate repository and was not shown to be that package.

### Graphics boundary

Two incompatible lines:

1. C++17 `pa` / `eng` / `ue`, header-only, CPU canvas and GIF. Shared blobs prove `procedural-anim`, `Unrealistic-Engine`, and `game-engine-files` are versions of one family, not three inventions. They are not the same commit.
2. C++20 Null-RHI repositories (`unreachable-engine`, `game-engine-docs`, `modern-cinema`, System-G). Not blob-identical to line 1.

`video-maker` sits beside both Unrealistic and Parallax and compiles against them only if the developer passes a path. `jubilant-guide` stops at glTF. `svgpp2` is a header-only SVG library, not the MCP server. MCP tools mutate an in-process cinema scene graph over stdio JSON-RPC. They are not a network service in the code that was read.

### Audio boundary

HUSH trees overlap by zip and by name, not by a proven shared static library. Harmonia is Python. JUCE-shaped plugins (Mobius, N-DX, LA2A, blackface, matchbox-eq) each have their own `Source/` or `source/`. Aura-G-Adapter copies guitar/talkbox/LA2A-named modules into one Python repo. No CMake `find_package` or Python dependency pin between these repositories was verified.

### What is shared infrastructure today

Almost nothing is a versioned internal dependency. The reusable pieces are copy-pasted:

- The C++17 `eng`/`pa` headers (blob-identical across three repos).
- Agentic-OS-Gate's ideas, rewritten into Agentic-OS `aos/gate.py`.
- StackAlign's harness, present both inside StackAlign and as StackAlign-Harness (not hash-compared).
- Watchtower behavior, reimplemented in apple-cider rather than imported.
- HUSH bits, repeated as zips and prebuilts.

There is no organization-wide logging schema, error type, or package registry.

## Dependency direction that would match the code

If these were forced into one picture, the only directions the current interfaces support are:

1. Sensory code emits `cortex.sensory-event/v1` JSON. Apple Cider stores it. It does not yet steer a specialist.
2. StackAlign can ask a sidecar and will display the answer. It must not execute it. The pinecone `eval` path violates that rule; the pinecone-neural AST path might not.
3. video-maker can render through Unrealistic or Parallax if those checkouts exist on disk.
4. A Blender export from jubilant-guide cannot enter Unrealistic until an importer exists.
5. BRICKS-64-MicroVM can boot a Linux kernel the operator supplies. It does not boot Bricks-64's simulator.

Anything else (HUSH inside 5-Senses ears, StackAlign as the Apple Cider executor, one neural codec for every plugin) is a proposal, not an architecture.
