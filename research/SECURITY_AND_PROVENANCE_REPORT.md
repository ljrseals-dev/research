# Security and provenance report

Defensive, read-only. No exploits were run. No binaries were executed. No secrets are reproduced. A pattern is not a finding that the account was compromised.

## Provenance

- Owner: GitHub user `ljrseals-dev`, id 342285068, display name Lewis James Seals Jr. Account created 2026-10-14T02:24:49Z.
- All 335 listed repositories are public, `fork: false`, `archived: false`.
- Sampled HEAD commits use author name "Lewis James Seals Jr." Messages often assert copyright in that name or in "Lewis Seals Publishing L3C". This report does not interpret the legal effect of those messages.
- Many histories start with "Sync project files via Zip2Git" (StackAlign's first import commit `12ec4d5156dc7ce5ac5954cb1f19ae14fb1074af` on 2026-11-12 is one). Zip import is a provenance fact: the git history is not the authoring history of every line.
- `agentic-os-fork--worker` is not a GitHub fork object. Its tree is identical to `Agentic-OS` `main`.
- License files and the API SPDX disagree in at least one case: apple-cider `LICENSE` is Apache-2.0; the API says `NOASSERTION`. 28 repositories are `NOASSERTION`. 7 have no license field. MIT is the modal license (296).
- Third-party code that was seen, not fully licensed-audited: zstd and Exhume zips inside `Bricks-64-Monster-Baseline`; tinysoundfont under `game-engine-files`; JUCE-shaped plugin trees; Encyclopaedia Britannica text claimed as Project Gutenberg in the 5-Senses README. Obligations were not traced.

## Confirmed risk patterns

These are properties of the code that was opened. They are not "the repo is malware."

| ID | Where | What | Severity basis |
|---|---|---|---|
| S1 | `pinecone/app/harness.py` `execute_restricted` | Model-supplied source is `compile`d and run with `eval`/`exec`. Builtins are reduced, but the live memory object is in the environment. Reduced builtins are not a sandbox. | Confirmed in source. High if this process is ever adjacent to host credentials or StackAlign's shell. |
| S2 | StackAlign `docs/STATUS.md` 2026-11-17 | The project itself recorded that pinecone-neural `main` at that date executed model Python, and said not to deploy it as a privileged sidecar. The file opened in this session showing `eval` is `pinecone`, not `pinecone-neural`. The status note and the current pinecone-neural tree may differ. | Historical warning. Re-check before any sidecar deploy. |
| S3 | `MasterBot/python/model_emitter.py` | `pickle.load` / `pickle.dump`. | Confirmed. Pickle executes on load. |
| S4 | `midi_note_neural/checkpoints/default_150m.pt`, `ergo-mini/checkpoints/ergo_mini.pt`, `MSD_musicnn_optimized` fp16 `.pt`, `solid-disco` `.pt` | PyTorch checkpoint blobs in git. Not loaded. `.pt` is often a pickle zip. `ergo-mini/sample.py` does use `weights_only=True` on whatever path the user passes. | Potential. Not a demonstrated payload. |
| S5 | `hush-processor/prebuilt-linux-x86_64/hush` and `hush_gui` | Prebuilt executables in git (~528 KB and ~363 KB). Not executed, not hashed beyond the short blob id in the tree summary. | Supply chain: unaudited native code. |
| S6 | `Bricks-64` prebuilt `c64dos` | Binary in tree. Not executed. | Same class as S5, smaller scope. |
| S7 | Nested zips of the projects themselves | Examples: `5-Senses/5-Senses-main.zip`, `hush-processor` release zips, `hush-core` seven zips, `Crystal-Codec-Newton` three zips, `5-Senses-DualBrain/stackalign-email-v1.1.0.zip`, `game-engine-file-links` engine zip, `symmetrical-pancake` HUSH zip. Not unpacked. | Stale or divergent copies. A zip can disagree with the surrounding source. |
| S8 | `hush-daw` committed `cosmic-studio/build/` objects | `.o`, CMake compiler ABI `.bin`. | Build not reproducible from a clean tree without first deleting debris. Not a backdoor finding. |
| S9 | apple-cider `executor/codex_adapter.py` | Non-dry-run `subprocess.run` of `codex exec` with a copied environment. API key via env var name, not a hardcoded token in the portion described. | By design, and dangerous if dry-run is turned off without a scope review. |
| S10 | apple-cider `orchestration/scope.py` | Empty allow-lists do not restrict. Path check is `startswith`. | Confirmed weakness if scope is relied on. |
| S11 | `pentest_agent` `main.py` | Search dimensions include `nmap`, `nuclei`, `burp`, `sqlmap`, `metasploit` and phases through `post_exploitation`. Scope types exist. Argv construction was **not** extracted. | Offensive-tool orchestration. Do not run it. Not evidence of a compromise. |
| S12 | `nightwatch.py` | `subprocess.run(["systemctl", ...])` and optional remediation argv, off unless enabled. | Local admin tool. Confirm the command list before enabling. |
| S13 | StackAlign `lib/selfupdate.sh` | Applies a tarball after checksum and `gpgv`. `sa_fetch_verify` elsewhere is SHA-256 only. | Trust depends on the pinned key remaining the operator's. CI on this commit failed; the updater should not be treated as proven. |
| S14 | MCP-native `cinema_generate_texture` | Builds `https://image.pollinations.ai/prompt/...` and returns it. The handler that was read does not fetch. A client that later GETs that URL leaves the machine. | Potential egress, not a hidden download in the function itself. |
| S15 | DualBrain `demo_backend` | Emits source containing `eval` as a negative example. | Not by itself an execution sink. Unverified whether a runner later executes `solution.py`. |

## Suspicious patterns that are not confirmed vulnerabilities

- GitHub-suggested repository names with large binary attachments (`legendary-octo-broccoli` and `automatic-octo-carnival` both carry an ~5 MB `AURA-G-Sample-Pack` zip). Duplicate blobs of sample packs. Not reviewed.
- `Agentic-OS` path `fixtures/repo/secrets/key.txt` exists. It was **not opened**. It may be a dummy fixture. Do not assume it is a live credential, and do not paste it if it is.
- StackAlign-Email README examples mention `API_TOKEN` and a `scrypt$` password hash. Examples are not live secrets. The repo was not scanned for committed credentials.
- Agentic-OS runs a pinned Gitleaks workflow. This session did not read its findings.
- `private` is a repository named `Private` with a workflow `mining.yml`. The name is not evidence of cryptomining. The workflow was not read. **Unverified.**

## False-positive guards

- `fw-rule-compiler` is not a firewall.
- `Gibbs-bare-metal` is not bare metal.
- `Sentinel` is a webhook HMAC checker, not an IDS.
- `CPU` is not a processor implementation you can fabricate from the repo.
- HUSH README claims of zero telemetry were not proven by a binary audit.
- A failed CI job is not a vulnerability.

## CI integrity observations

| Repo | Observed Actions conclusion | Note |
|---|---|---|
| StackAlign `main` `31e8f5c4b635` | **failure** on ubuntu, almalinux9, centos_stream9. Harness jobs success. Run 47474658019 | Current tip is red. Reason not extracted |
| apple-cider | Python CI success, run 49453179963, head `ab67f42afc3f` | Later than the tip recorded earlier the same day |
| 5-Senses | Python CI success, run 49248873754 | Head SHA differs from commits-API tip |
| 5-Senses-LeWM | tests success on the recorded HEAD | |
| hush-daw | Nightly success on recorded HEAD | Does not execute the prebuilt in hush-processor |
| Unrealistic-Engine | C++17 CI success, run 49452569712, head `55bcf174c9a4` | Differs from commits-API tip `f998eebf` taken earlier |
| ParallaxForge-V2, jubilant-guide, HarmoniaCodec, Mobius-Canceller, video-maker, pentest_agent, BRICKS-64-MicroVM, pinecone-neural, Neural-Compressor-Script, Agentic-OS secret scan | success on the cited runs in the portfolio report | Not re-executed |

Actions success means GitHub recorded a green check for that workflow file's commands. It does not mean real-host StackAlign acceptance, KVM boot, or model safety.

## Model and binary provenance gaps

No SHA-256 was computed against upstream release pages. Git blob SHAs from tree listings are content ids, not a published release attestation. Weights in Trapeze (safetensors) and the `.pt` files have no model card review in this session. `Crystal-Codec-Newton` distributes zips without expanded source, so its codec cannot be reviewed. `hush-modules/Hush-SHA256.txt` was not compared to the zip.

## Unresolved security questions

1. Why StackAlign `main` CI is red.
2. Contents of `fixtures/repo/secrets/key.txt` (do not publish them; say only whether the file is a marker).
3. Whether `pentest_agent` builds live argv for metasploit/sqlmap or only scores combinations. The opened `main.py` scores static features and mentions an artifact harness.
4. Whether DualBrain or any other agent executes the generated `eval` solution.
5. Whether pinecone-neural on current `main` still matches the AST-only test, given StackAlign's November warning.
6. What is inside the prebuilt `hush` ELF (not executed; a `file`/`sha256` identification would be the next read-only step).
7. `Private` workflow `mining.yml`, unread.
8. Full-history secret scan was not run by this investigation.
