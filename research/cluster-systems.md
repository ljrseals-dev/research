# Cluster systems evidence report

Inspection date: 2026-12-14 (UTC). Method: `gh api` only, authenticated as `ljrseals-dev`. Owner is the user `ljrseals-dev` (id 342285068), not an org. Every repo below is public, `fork: false`, default branch `main`. Recursive trees were not truncated. No builds were run. No tests were run. Quoted text is from the default-branch blob unless a path says otherwise.

GitHub `size` is the API kilobyte field. HEAD is the tip commit of `main` (`repos/.../commits?per_page=3`). `pushed_at` can be later than that tip when non-default branches move.

Classification key used below: **OS/kernel** means code that boots or is a kernel. **Orchestration** means a user-space agent/admin supervisor. **Spec** means prose or schema without a runner. **Simulator** means a model of hardware that is not that hardware.

---

## Direct answers

### Is StackAlign an OS, a LEMP/admin toolkit, or both?

It is a **guarded Bash LEMP/admin toolkit plus a vendored read-only host auditor**. It is not an operating system and not a kernel.

`README.md` line 3: "A guarded Bash toolkit for Linux host inspection and carefully gated administration." Entry point is `bin/stackalign` (`Makefile` `SH_FILES` includes `bin/stackalign`). `lib/lemp.sh`, `lib/hosting.sh`, `lib/db.sh`, `lib/tls.sh`, and related modules implement plan/apply admin flows. The README capability table says EL9 LEMP bootstrap has a plan/apply path for packaged Nginx, MariaDB, and PHP-FPM, and that site lifecycle, independent-tenant isolation, DB grants, destructive drop, restore, and TLS issuance stay gated.

A second subsystem lives in `harness/`: "The isolated `harness/` directory contains the Python-canonical, read-only Layers 1–7 host auditor" and "The auditor does not run Layer 8 dynamic probes, make Layer 10 authority decisions, perform remediation..." (`README.md`). Optional `stackalign agent ask` is "a planning-only client, not an LLM hosting/runtime manager" (same file).

Sibling `StackAlign-Harness` is the extracted auditor (Python canonical, C++ not parity). `StackAlign-Baseline-Clean` is an earlier toolkit snapshot (2026-11-22) whose tree has no `harness/` directory and whose README does not contain the word "harness".

### What contracts exist? Is anything "frozen"?

No inspected StackAlign blob uses the phrase "frozen contract". A GitHub code search for `repo:ljrseals-dev/StackAlign frozen` returned 0 items (index may be incomplete; the downloaded files also did not contain that phrase). These are the contracts that the files themselves name:

| Contract | Where | What the file says |
|---|---|---|
| Layers 1–7 host-audit contract | `harness/docs/01-contract-sheet.md` | "Contract definition and illustrative baseline only. No live host state is asserted." Layers: edge firewall, nginx TLS/routing, Fail2Ban, vsftpd, filesystem separation, observability. "Verified means the config claims to enforce a control" is restated in `StackAlign-Harness` README as not runtime proof. |
| Arbiter / verdict | `StackAlign-Harness` README cites `docs/02-arbiter-rules.md` §11 | Exit 0 Aligned, 1 Conditionally Aligned, 2 Misaligned, 3 regression or bad baseline. Critical finding forces Misaligned. |
| Runtime config schema v1 | `docs/CONFIG-SCHEMA.md` | Parser accepts only `[meta] config_version=1` and `[security] password_mode` / `passphrase_wordlist`. "The server, PHP, Redis, and site examples below remain design proposals only. They are not accepted runtime keys." |
| Release-artifact trust | `docs/RELEASE-TRUST.md` | `sa_verify_artifact` must fail closed (gpg fingerprint pin, unexpired `# expires:` line, one checksum entry, SHA-256 match). Return codes 0, 4, 5, 6, 7, 64. Same file: `sa_verify_not_downgrade` "is not yet wired to a signed release manifest" and "No self-update or updater replacement in this change." That sentence is stale relative to HEAD: `lib/selfupdate.sh` exists and says "Contract (docs/RELEASE-TRUST.md)" and `sa_selfupdate_apply` requires tarball + `SHA256SUMS` + `SHA256SUMS.sig` + pinned fingerprint and calls `gpgv`. Tests `tests/test_selfupdate.sh` exist. HEAD merge message is "Merge pull request #104 from ljrseals-dev/test/selfupdate-release-trust". |
| Command execution allowlist | `lib/exec.sh` | `sa_exec` resolves a fixed absolute binary or returns 64 "command is not allowlisted". Tools include `systemctl`, `nginx`, `dnf`, `mysql`/`mariadb`, `curl`, `gpg`/`gpgv`, `nft`, `useradd`, `chpasswd`, others. Runs via `/usr/bin/timeout` and `/usr/bin/env -i`. Capture path redacts password/token/secret assignments and caps at 1 MiB. |
| HTTPS fetch | `lib/fetch.sh` | `sa_exec curl` with `--proto '=https' --proto-redir '=https'`. `sa_fetch_verify` checks SHA-256 only: "SHA-256 verifies bytes, not publisher identity." |
| Tenant isolation | `docs/ISOLATION.md` and early `docs/STATUS.md` | Written design. Early status row: "Tenant isolation contract | Written; implementation and live tests pending." README still says independent-tenant isolation remains gated. |
| MySQL credential file | `README.md` | `SA_MYSQL_DEFAULTS_FILE` must be absolute, regular, non-symlink, owner-matched, mode 400 or 600. |

`docs/STATUS.md` is a chronological log starting "2026-11-12 — post-M2a merge status reconciliation". Early rows say firewall management is not built and many features are NOT IMPLEMENTED. Later sections describe feature-branch work and also say some branches are "not merged to main". Those rows are not a current inventory. HEAD README and the presence of `lib/*.sh` override the November 12 rows. This review did not diff every status row against every library.

`00-READ-ME-FIRST.txt` is a delivery note, not a contract: "Contents: github.com/ljrseals-dev/StackAlign tree at recent main" plus a portability patch for `lib/repo.sh` and `lib/render.sh`.

Initial history: commit `12ec4d5156dc7ce5ac5954cb1f19ae14fb1074af` (2026-11-12, "Sync project files via Zip2Git", parent `9820508bf811c74270c5a221a6cd3be5e22bcb00`). The GitHub repo description repeats that Zip2Git observation. Pagination with `per_page=1` reports on the order of 679 commits on the default branch.

### Is apple-cider an implemented orchestrator or a spec?

**Implemented Python orchestration package (v0.1.0), not a spec-only repo, and not an OS.** Specialist work is outside the package and defaults to dry-run.

`README.md`: "This repository implements orchestration, evidence, state, review gates, and memory." `pyproject.toml`: setuptools, Python `>=3.11`, dependencies `pydantic`, `httpx`, `pyyaml`; optional `pinecone`; script `apple-cider = entrypoints.cli:main`. Tests under `tests/` (pytest). CI `.github/workflows/python-ci.yml` runs `pip install -e ".[dev]"`, `compileall`, `pytest -q` on a Python matrix (file read; not executed here).

GitHub `license.spdx_id` is `NOASSERTION`. The `LICENSE` file is the Apache License 2.0 text, "Copyright 2026 ljrseals-dev". `pyproject.toml` says `license = { text = "Apache-2.0" }`.

**Work orders.** `orchestration/work_order.py` defines `WOState`: created, dispatched, in_progress, delivered, accepted, rejected, rework_required, verified, falsified, with `ALLOWED_TRANSITIONS`. `REVIEW_ROLES = frozenset({"review_falsifier", "review_attack_validator"})`. `transition()` raises `PermissionError` if a non-review role targets VERIFIED or FALSIFIED, and `ValueError` on VERIFIED unless `falsification["review_falsifier"]=="PASS"` and `falsification["review_attack_validator"]=="PASS"`.

`orchestration/conductor.py` `plan()` issues a fixed pipeline: `deployment_engineer` → `extractor` → `code_restorer` → `api_extractor` → static class (including names `vuln_code_exec`, `vuln_route_bypass`, `vuln_deserialization`, `vuln_file_access`) → `dynamic_prober`. `registry.py` says "All entries are capability declarations only — no detection or exploit logic." No vulnerability-check implementation was found in the modules read. `dispatch()` calls `scope.assert_specialist_allowed`.

`orchestration/kernel.py` `AppleCiderKernel.run()` loops plan/dispatch/adapter/accept-or-rework. **It never calls `ReviewFalsifier` or `ReviewAttackValidator` and never transitions to VERIFIED.** Default `dry_run=True`.

**Verification.** `review/falsifier.py` holds both gates. `ReviewFalsifier.review` PASSes only if delivery evidence ids exist in the manifest, each has a sha256, and `reproducer` is truthy. `ReviewAttackValidator.validate` PASSes only if the reproducer dict has `target`, `inputs`, and `expected_observation`, and if a scope string is set it equals `reproducer["target"]`. Docstring: "Neither path contains vulnerability techniques; both are structural / evidence gates." This is not a clean-room replay of an exploit.

**Evidence.** `evidence/store.py`: SQLite table, `INSERT OR IGNORE`, id `ev-{sha256[:16]}`, payload stored only as `payload_ref`. `docs/PROJECT_CORTEX_EVIDENCE.md`: `ingest_cortex_event` appends a `cortex.sensory-event/v1` envelope; "It never opens, fetches, hashes, or decodes `payload_ref`." `orchestration/cortex.py` `stage_cortex_work_order` registers a CREATED work order only if every evidence id exists and has that artifact type. "Dispatch remains a separate, explicit call."

**Permissions.** `orchestration/scope.py` `Scope`: optional `lab_hosts`, `read_roots`, `allowed_specialists`, default deployment modes `container` and `emulation`. Empty allow-lists do not restrict (`if self.allowed_specialists and ...`). Read-root check is `path.startswith(root)` (string prefix, not a resolved-path check). `core/security.py` `WatchtowerGuard` scores tool calls and queues findings at risk `>= 0.7` to `~/.apple-cider/watchtower_queue.jsonl`. It does not block the call. `executor/codex_adapter.py` rejects `protocol != "responses"`. Non-dry-run runs `subprocess.run([codex_binary, "exec", "--workspace", workspace, "--json", ...], timeout=600)` with a copied environment plus `APPLE_CIDER_TRANSPORT=app-server`. API key is an env var name (`APPLE_CIDER_MODEL_API_KEY`), not a hardcoded secret.

`core/memory.py` uses Pinecone only if `PINECONE_API_KEY` is set and import works; otherwise an in-memory dict.

README layout lists `entrypoints/ # CLI + FastAPI`. Tree has only `entrypoints/cli.py` and `entrypoints/__init__.py` (`# entry points package`). No FastAPI module is in the tree. `.pytest_cache/` is committed (nodeids list 11 tests).

### Which Bricks / Gibbs / CPU / chip repos are bare-metal or OS code?

| Repo | Verdict |
|---|---|
| Bricks-64 | **Userspace simulators, not a kernel.** `src/c64dos.c` header: "BRICK-64 / C64-DOS Simulator". In-memory `FileEntry` table. `Makefile` builds `c64dos` with host `cc -std=c99`. A prebuilt `c64dos` binary is in the tree. `microvm/brickvm.c` header: "NOT hardware isolation. This is a software sandbox" with 64 KiB guest RAM and a toy opcode set (`OP_HALT` … `OP_SYS`). `os/brick-os-v0.1.0_001.zip` was not opened. |
| BRICKS-64-MicroVM | **Linux microVM control plane, not a from-scratch kernel.** C++20 VMM (`src/vmm-control/main.cpp`): "unprivileged supervisor + raw KVM VMM", opens `/dev/kvm`, loads caller-supplied kernel and initrd. `rootfs/init/init.c` is a small PID 1 (mounts, `execve("/sbin/b64-guest-agent")`, `reboot(RB_POWER_OFF)`). Kernel sources are not in the tree; `kernel/config/*.fragment`, `kernel/manifests/*.lock`, and `scripts/build-kernel.sh` / `verify-kernel.sh` are. README milestone M8 "LLM workload | not started". M6 "in-guest tests pending". |
| Bricks-64-OS-Rehersal | **Not an OS.** Python `wflow` + `exhume_skills` prompts + DOS/C Base64 (`b64/B64.C`). README title `brick-os-rehearsal`. |
| Bricks-Rehearsal-Operating-System | **Not an OS kernel.** Same rehearsal code plus `exhume_clean` codecs, a `./brick` CLI, and docs. README: Rekor and London Fog "were only tested against fakes." |
| Bricks-64-Monster-Baseline | **Delivery archive, not a source tree of a kernel.** `README.md` plus `brick-os-v0.2.0-complete.zip`, `third-party/Exhume/*.zip` and SKILL.md files, `third-party/zstd/*` plus `zstd-source-dev.zip`. Zips were not unpacked. README: "No pre-built binaries are included." |
| Gibbs-bare-metal | **Not bare metal and not an OS.** README: "Self-contained classical Bayesian image models implemented from scratch in pure NumPy." Files: `ddpm.py`, `vae.py`, `gibbs_mrf.py`, `rbm.py`, `bayes_attr_net.py`, `pixel_ar.py`, `run_all.py`, `tests/test_gibbs_strict.py`. "Toy 8×8 data only." |
| CPU | **Not a CPU and not an OS.** README: "early AArch64 functional-simulation and MEMT1 fixed-point research prototype" and "does not implement complete AArch64". `src/silica/cpu.hpp`: fixed 16 MiB `Memory`, class `Cpu` with `execute_one()`. No ELF loader, MMU, or OS model (README explicit limitations). Differential target named in CI: `ljrseals-dev/Silica-Allah`. |
| chip-4004 | **Not silicon.** One file `src/mcs4.py`: "Bit-Accurate MCS-4 System Simulation" of 4004/4001/4002/4003 in Python. README quick start still says `github.com/yourname/mcs4-bitaccurate.git` (placeholder). No tests directory. |

---

## Per repository

### 1. StackAlign

- URL: https://github.com/ljrseals-dev/StackAlign
- HEAD: `31e8f5c4b63576dec3c5c0454bfa9fb71f8a8ddf` 2026-12-05 "Merge pull request #104 from ljrseals-dev/test/selfupdate-release-trust"
- `pushed_at`: 2026-12-11T21:34:08Z (later than this tip; many non-default branches exist, including `audit/clean-room-provenance`)
- License: MIT (`license.spdx_id` MIT). Size 2083. Primary language Shell. Language bytes: Shell 459396, Python 147036, C++ 29021, C 4920, Makefile 2487, Go Template 1702, CMake 613.
- Kind: orchestration / admin toolkit, not an OS.
- Layout (339 entries, 270 blobs): `bin/` (`stackalign`, `stackalign-oracle`), `lib/` (33 shell modules including `exec.sh`, `fetch.sh`, `lemp.sh`, `selfupdate.sh`, `watchtower.sh`, `secret.sh`), `tests/` (many `test_*.sh` plus `test_tune_math.py`), `docs/`, `harness/` (Python auditor + C++ port + its own CI), `extras/`, `scripts/`, `templates/`, `vendor/`, `m2b/`, `install.sh`, `Makefile`, `.github/workflows/ci.yml`, `.gitea/workflows/ci.yml`.
- Entry points: `bin/stackalign`; `install.sh`; `python3 harness/scripts/stackalign_audit.py`; harness `src/main.cpp` (experimental).
- Implemented vs documented: shell CLI and libraries are real code with large fixture tests. README still marks many mutating paths gated or unvalidated on real hosts. C++ harness is not the authority (`harness/PORT_STATUS.md`: nginx/firewall/filesystem/observability checks are stubs; vsftpd and fail2ban partial; "The C++ shell helper currently ignores its timeout argument and uses `popen`").
- Build: `Makefile` targets `test`, `lint`, `security`, `headers`. Harness `harness/CMakeLists.txt` for the C++ target. **DOCUMENTED NOT EXECUTED.**
- Tests: `tests/test_*.sh`, `tests/test_tune_math.py`, harness `python3 -m unittest` and `tests/parity/run_parity.py`. About 127 paths with "test" in the name. **WRITTEN NOT RUN.**
- CI: `.github/workflows/ci.yml` jobs `ubuntu`, `almalinux9` (container), `centos_stream9` (container), `audit-harness-python`, `audit-harness-goldens`, `audit-harness-cpp-build` (`continue-on-error: true`). Also `.gitea/workflows/ci.yml` and `harness/.github/workflows/ci.yml`. Checkout action `actions/checkout@v6`. CI installs `shellcheck`, `gnupg`, OpenSSH, `openssl` with `sudo apt-get`.
- Security-relevant: allowlisted `sa_exec`; HTTPS-only curl; gpg-pinned self-update; credential file mode checks; `lib/security.sh` and `scripts/security-lint.sh`; `sudo` only in docs/CI install lines, not as a hidden bootstrap. `lib/secret.sh` exists (password/token CLI surface per `bin/stackalign` help text "password and token generation: gen|list"); body not fully read. No pickle observed in files read.
- Status: **PARTIALLY INSPECTED** (entrypoint, contracts, exec/fetch/selfupdate, CI, tree; not every `lib/*.sh`).

### 2. StackAlign-Harness

- URL: https://github.com/ljrseals-dev/StackAlign-Harness
- HEAD: `b1528a3705a107c1c4b3c4af9eb135338bc1f742` 2026-11-30 "Merge pull request #8 from ljrseals-dev/feat/cli-security-alerts"
- License MIT. Size 193. Languages: Python 103528, C++ 25448, CMake 710.
- Kind: read-only config auditor, not an OS.
- Layout (109 entries): `scripts/` (auditor; README names `scripts/stackalign_audit.py`), `harness.py`, `src/main.cpp` and `src/checks_*.cpp`, `tests/` (46 test-ish paths), `docs/01-contract-sheet.md` through `05-finding-register.md`, `CMakeLists.txt`, `.github/workflows/ci.yml`.
- `PORT_STATUS.md`: "Status: foundation only — not auditor parity." Python is canonical. C++ `popen` helper "is not a safe general command runner."
- CI: unittest discover plus a C++ configure/build job (no `continue-on-error` in the standalone workflow, unlike the copy inside StackAlign). **DOCUMENTED NOT EXECUTED.** Tests **WRITTEN NOT RUN.**
- Relationship: same auditor family as `StackAlign/harness/`. This review did not hash-compare the two trees.
- Status: **PARTIALLY INSPECTED**.

### 3. StackAlign-Auto-Update

- URL: https://github.com/ljrseals-dev/StackAlign-Auto-Update
- HEAD: `6c71972847ec2766ee270a8a9a5f3dcd3b286d04` 2026-12-05 "@Copyright 2026 Lewis James Seals Jr" (only two commits; parent is "Initial commit")
- License MIT. Size 10. Language Shell.
- Layout: `lib/selfupdate.sh`, `0002-selfupdate-and-update-check.patch`, `example.sh`, `install-example.sh`, `README.txt`, `LICENSE`.
- `README.txt`: "StackAlign self-update (PR-ready package)"; `install-example.sh` copies the module into a StackAlign checkout; "NOT RUN ON A REAL HOST."
- Patch body was not diffed against StackAlign `main`, which already contains `lib/selfupdate.sh` at the same calendar day as this HEAD.
- No CI. No test files.
- Status: **PARTIALLY INSPECTED**.

### 4. StackAlign-Baseline-Clean

- URL: https://github.com/ljrseals-dev/StackAlign-Baseline-Clean
- HEAD: `37e71d8257c05e3e832bc36b6edd92435772f38c` 2026-11-22 "@copyrighted Lewis Seals Publishing L3C"
- License MIT. Size 589. Languages: Shell 437433, Makefile 2411, Go Template 1702. No Python in the language API.
- Layout: `bin/`, `lib/`, `server-side/` (own `install.sh`, `SECURITY.md`), `docs/`, `audit/`, `install.sh`, `Makefile`, `StackAlign-server-side-audit.zip`, no `harness/`, no `.github/`.
- README opening matches StackAlign ("guarded Bash toolkit") and does not mention the harness. Zip not opened.
- Build: `Makefile` present. **DOCUMENTED NOT EXECUTED.** Tests: shell tests implied by layout similar to StackAlign; not enumerated line-by-line. **WRITTEN NOT RUN** only for files whose names were not fully listed here beyond the tree summary (`tests` not in the top-level blob leaders the same way; tree top is `server-side:37, docs:34, lib:33`). No `tests/` top-level count was printed in the interesting-path filter. Outstanding: confirm whether this snapshot has a `tests/` directory. Tree summary did not list `tests` as a top key, so a tests directory is not at repo root in the blob-count top list. I will not claim a test suite exists here.
- Status: **PARTIALLY INSPECTED**.

### 5. StackAlign-Email

- URL: https://github.com/ljrseals-dev/StackAlign-Email
- HEAD: `49b636e30bc72ba40f688fdf549871503d65ca1a` 2026-12-04 "@Copyright 2026 Lewis James Seals Jr"
- License MIT. Size 429. Language TypeScript (453366 bytes) plus CSS/HTML/JS.
- Description: "Experimental - One product: a local-first webmail client with an integrated Marketing Studio rail."
- Layout: pnpm workspace (`pnpm-workspace.yaml`, `pnpm-lock.yaml`), `apps/` (web, marketing, workspace), `packages/` (imap-adapter, crypto, mail-submission, campaign-engine, contacts, others), `tests/`, Playwright `playwright.config.ts`, `.env.example`, `SECURITY.md`.
- `package.json` name `stackalign-email`, private, scripts include `dev`, `build`, `typecheck`, `test`, `test:e2e`, `lint`, `sbom`.
- CI `.github/workflows/ci.yml`: `pnpm install --frozen-lockfile`, typecheck, lint, test, Playwright chromium, build, budget, e2e. `release.yml` also present (body not read).
- README shows operator env `API_TOKEN`, `UNSUBSCRIBE_SECRET`, `ADMIN_PASSWORD_HASH` (`scrypt$...`). Example only; no live secret observed in the README snippet.
- App source not read. **DOCUMENTED NOT EXECUTED.** Tests **WRITTEN NOT RUN.**
- Status: **PARTIALLY INSPECTED**.

### 6. StackAlign-FCIM

- URL: https://github.com/ljrseals-dev/StackAlign-FCIM
- HEAD: `929f924ceeece5366f7c5640360c0049146dbe53` 2026-12-02 "@Copyright 2026 Lewis James Seals Jr"
- License MIT. Size 6. C 5656, Shell 1085.
- Files: `ngx_http_fcim_log_module.c`, `conf/stackalign-h2-hardening.conf`, `scripts/build.sh`, `scripts/check_deployed.sh`, `config`, `README.md`.
- README: "Observation-only nginx dynamic module". "Never blocks, modifies, or terminates anything." "Not compiled or tested by its author."
- No CI, no unit tests in tree. Build script **DOCUMENTED NOT EXECUTED.** C body not reviewed line by line.
- StackAlign tree contains `extras/fcim/`; contents not byte-compared.
- Status: **PARTIALLY INSPECTED**.

### 7. StackAlign-Music-Research

- URL: https://github.com/ljrseals-dev/StackAlign-Music-Research
- HEAD: `069b29616ad665461bb1c29ab0d726a5adcf2954` 2026-11-22
- License MIT. Size 173. Language HTML (148453).
- Files: `book/` (HTML manuscript), `images/*.png`, `README.md`. "STATIC REVIEW ONLY · RUNTIME CLEARANCE PENDING." It describes StackAlign primitives (`sa_exec`, atomic writes) as a manual for audio/LLM servers. Not code that runs those primitives.
- No CI, no tests.
- Status: **PARTIALLY INSPECTED** (HTML book not read).

### 8. apple-cider

- URL: https://github.com/ljrseals-dev/apple-cider
- HEAD: `c1bf10b5f07320f89e23934d739bff2f25636974` 2026-12-14 "Merge pull request #1 from ljrseals-dev/integration/cortex-evidence-bridge"
- `pushed_at` 2026-12-15T03:13:00Z. Other branches include `feat/m1-agent-verification` and `feat/stack-orchestration-contract-v1` (not read).
- License: Apache-2.0 file; GitHub SPDX `NOASSERTION`. Size 63. Python 57565. About 10 commits.
- Kind: implemented orchestrator. See direct answers.
- Build: `pyproject.toml` setuptools. **DOCUMENTED NOT EXECUTED.**
- Tests: `tests/test_work_order.py`, `test_falsifier.py`, `test_evidence.py`, `test_kernel_smoke.py`, `test_cortex_evidence.py`, `test_cortex_work_orders.py`. Committed pytest cache lists 11 nodeids and does not list the cortex tests (cache may predate that merge). **WRITTEN NOT RUN.**
- Security: subprocess to `codex exec` when not dry-run; env API key; watchtower does not enforce; scope prefix check is weak if used; specialist names look like an audit pipeline but contain no check logic in the files read.
- Status: **TECHNICAL REVIEW COMPLETE** for the orchestration question. `core/skills.py` and `trace/expert_trace.py` were not read line by line.

### 9. Agentic-OS

- URL: https://github.com/ljrseals-dev/Agentic-OS
- HEAD: `e4d70e10391f0e191b80a0d500a128a5a001e6ad` 2026-12-07 "Merge pull request #1 from ljrseals-dev/docs/local-model-baseline"
- License MIT. Size 108. Python 107300. About 13 commits.
- Kind: **Python agent kernel (stdlib), not a host OS.** README: "agentic-os kernel v1.1 (DRAFT: owner unassigned)". "A complete, stdlib-only kernel: zero third-party dependencies."
- Entry: `python3 -m aos.runner`, `python3 -m aos.approve`. Modules present: `aos/session.py`, `gate.py`, `memory.py`, `web.py`, `harness.py`, `validate.py`, `units.py`, `model_grader.py`, `agents/llm.py`, `approve.py`.
- `aos/gate.py`: "GATE: approvals, action classes, authenticated log... Merged from Agentic-OS-Gate". HMAC log, `secrets.token_bytes(32)` key file, action classes READ / WRITE / MEMORY_WRITE / MEMORY_FLAG / IRREVERSIBLE. "Deployment requirement (cannot be enforced in code): whoever writes approvals runs in another process/user than the agent."
- README honest list: owner unassigned; no real model run; `LiveFetcher` not used against the public internet in the author's sandbox; fixtures are synthetic. "A real local-model run and end-to-end 5-Senses / StackAlign integration remain unverified."
- Tests: `tests/test_kernel.py`, `tests/selftest.py` (unittest). **WRITTEN NOT RUN.** No pytest dependency claimed.
- CI: `.github/workflows/secret-scan.yml` only (pinned `gitleaks/gitleaks-action@e0c47f4f8be36e29cdc102c57e68cb5cbf0e8d1e`), cron `23 4 * * *`, `permissions: contents: read`, `GITHUB_TOKEN` for the action. No build/test workflow found.
- `fixtures/repo/secrets/key.txt` exists. Contents not opened. README says gitignore does not erase history and to rotate real credentials. Not verified whether that file is a fixture dummy.
- Status: **PARTIALLY INSPECTED**.

### 10. Agentic-OS-Gate

- URL: https://github.com/ljrseals-dev/Agentic-OS-Gate
- HEAD: `4f1163c238611e5030069323f48efcc30ef1bb0e` 2026-12-06 "@Copyright 2026 Lewis James Seals Jr"
- License MIT. Size 15. Python 23108.
- Files: `gate.py`, `test_gate.py`, `prompts/` (README is the agent behavior text), `LICENSE`, `README.md`.
- `gate.py` is the smaller predecessor: `ActionClass` only `READ` and `MEMORY_WRITE`; tools `read_file` and `write_memory`. HMAC imports present. Agentic-OS `gate.py` documents itself as the extension of this repo.
- README is policy text ("You do not hold a grant") claiming checks live in code.
- Tests: `test_gate.py` uses `tmp_path` (pytest-style) and `secrets.token_bytes`. **WRITTEN NOT RUN.** No CI workflow in the tree.
- Status: **PARTIALLY INSPECTED**.

### 11. agentic-os-fork--worker

- URL: https://github.com/ljrseals-dev/agentic-os-fork--worker
- HEAD: `6db8e85ec843e094be39f7ee508ffe799db17f8f` 2026-12-09 "@Copyright 2026 Lewis James Seals Jr"
- License MIT. Size 74. Python 107300. `fork: false` in the API (it is not a GitHub fork object).
- Description claims a merge of Agentic-OS and Agentic-OS-Gate plus missing modules.
- Recursive blob SHA map is **identical** to `Agentic-OS` `main` (0 path differences, 0 content SHA differences). Same README text, including the unassigned-owner draft warning. This repo does not contain a distinct worker implementation at `main`.
- Status: **TECHNICAL REVIEW COMPLETE** for the identity question. Behavior not re-read separately.

### 12. Building-an-Agentic-Operating-System

- URL: https://github.com/ljrseals-dev/Building-an-Agentic-Operating-System
- HEAD: `13dd84857a758f97c485718afb291f88a00a1eb7` 2026-12-06 "@Copyright 2026 Lewis James Seals Jr"
- License: GitHub SPDX `NOASSERTION`. A `LICENSE` file is in the tree; its body was not opened. Size 5699.
- Languages: Python 27400, Shell 2160, TeX 1456, CSS 518. Tree is mostly manuscript: `manuscript/` (24 blobs), `figures/`, `kdp/`, `cover/`, `build/`, `scripts/`, `.zenodo.json`, `CITATION.cff`. Extensions include pdf, epub, docx, png.
- README: "A specification-first guide... not a trained model" is the companion claim from the repo description: "specification-first guide to building AI agents you can trust." Rebuild: `scripts/build_all.sh` (pandoc, XeLaTeX, etc.). **DOCUMENTED NOT EXECUTED.**
- Pins: Agentic-OS "v1.1 tag or commit to be set (earlier text was written against `c8b3913`)", Agentic-OS-Gate commit `4f1163c`, `hierarchical-memory-agent` commit `c5dfa1e`.
- This is a book repo, not the kernel.
- Status: **PARTIALLY INSPECTED**.

### 13. Bricks-64

- URL: https://github.com/ljrseals-dev/Bricks-64
- HEAD: `bab5771a444c6285d8ae2e9bdf30f7844ed02e72` 2026-11-30 "Copyright © 2026 Lewis James Seals Jr..."
- License MIT. Size 295. C 58175, Python 10526, Makefile 511. About 6 commits.
- Kind: simulator. See table above. Also `src/c64dos.py`, `docs/brick-build.md` (LEGO), `examples/hello.bas`, `microvm/BRICK-64 MicroVM Security Draft Spec.md`, duplicate `microvm/brickvm (1).c`.
- Build: `Makefile` `cc -std=c99`. **DOCUMENTED NOT EXECUTED.** No automated tests and no CI in the tree. Python demo target exists.
- Prebuilt binary `c64dos` and zip `os/brick-os-v0.1.0_001.zip` were not executed or unpacked.
- Status: **PARTIALLY INSPECTED**.

### 14. BRICKS-64-MicroVM

- URL: https://github.com/ljrseals-dev/BRICKS-64-MicroVM
- HEAD: `904df4ac44fe8d106b5dbd9ceaf02acd034a7a07` 2026-12-09 "Merge pull request #2 from ljrseals-dev/microvm/phase1-control-boundaries"
- License MIT. Size 158. C++ 80633, Shell 10130, CMake 5413, C 1421.
- Kind: KVM/Firecracker-oriented VMM. README: child of Bricks-64, "the C64-DOS simulator is not modified."
- Entry: `src/vmm-control/main.cpp` (`brick64-vmm`). Refuses root (`refuse_if_root`), parses config, opens `/dev/kvm`, scrubs env, rlimits, cgroup, namespaces + `pivot_root`, seccomp, then runs. `include/brick64/vmm/kvm_backend.hpp` declares `RawKvmBackend` with COM1/COM2 and marker port `0x0b64`. Body of `kvm_backend.cpp` was not read, so ioctl-level completeness is not claimed.
- `docs/ABI-CONTRACT.md`: supported guest ABI is a listed Linux subset (ELF, futex, mmap, AF_UNIX, squashfs). "Not supported: AF_INET/AF_INET6, io_uring, BPF, userfaultfd, kernel modules, kexec..."
- Build: root `CMakeLists.txt` C++20, `-Werror`, options `B64_SANITIZE`, `B64_FUZZ`, `B64_BUILD_GUEST`, `B64_BUILD_FIRECRACKER`. `FATAL_ERROR` if not Linux. **DOCUMENTED NOT EXECUTED.**
- Tests: `tests/integration/*.cpp`, `tests/isolation/test_seccomp.cpp`, fuzz harnesses, `tests/abi/run-abi.sh`, `tests/determinism/run-determinism.sh`. **WRITTEN NOT RUN.**
- CI `.github/workflows/microvm-proof.yml`: asan-ubsan preset, ctest, firecracker transport build, `scripts/verify-kernel.sh --audit-fragments-only`, libFuzzer 60s. Comment says full KVM proof is a self-hosted runner and is not an active job (the `kvm-gate` block is a comment).
- Status: **PARTIALLY INSPECTED**.

### 15. Bricks-64-OS-Rehersal

- URL: https://github.com/ljrseals-dev/Bricks-64-OS-Rehersal (spelling Rehersal)
- HEAD: `9e379963c946b2d015e2d93bb2a0d6296344a67f` 2026-12-01
- License MIT. Size 92. Python 184320, C 6855, Batchfile 201.
- Not an OS. `b64/`, `wflow/`, `exhume_skills/` (16 skill modules), `tests/test_wflow_smoke.py`. Host makefile for Base64. No CI.
- Status: **PARTIALLY INSPECTED**.

### 16. Bricks-Rehearsal-Operating-System

- URL: https://github.com/ljrseals-dev/Bricks-Rehearsal-Operating-System
- HEAD: `b6894a3e8cad7e655c2ebe4fdfc618231063a1ea` 2026-12-01
- License MIT. Size 1090. Python 335637, C 6855, Batchfile 201.
- Superset of the rehearsal package: `exhume_clean/`, `brickos/`, `brick`, `tools/`, `docs/`, `assets/`. README says unittest was not how the author ran tests, Rekor client is fake-tested, `fsync` paths not exercised. Tests present under `tests/`. **WRITTEN NOT RUN.** No CI in the interesting-path list.
- Status: **PARTIALLY INSPECTED**.

### 17. Bricks-64-Monster-Baseline

- URL: https://github.com/ljrseals-dev/Bricks-64-Monster-Baseline
- HEAD: `9651c8d631901473aa6d727fb84aaee39fc3c85d` 2026-11-30 "Rename README-MONSTER.md to README.md"
- License MIT. Size 5155. Language API null (zip-heavy). 48 tree entries, 28 blobs.
- Layout only: `README.md`, `LICENSE`, `brick-os-v0.2.0-complete.zip`, `third-party/Exhume/` (16 `SKILL.md` files, `LICENSE`, `README.md`, `Exhume-source-master.zip`), `third-party/zstd/` (`CMakeLists.txt`, `Makefile`, `COPYING`, `LICENSE`, `README.md`, `zstd-source-dev.zip`).
- README: zip is "full BRICK-OS / Silica LLM-OS tree" and "No pre-built binaries are included." Interior of the zips was not listed. No CI.
- Status: **PARTIALLY INSPECTED** (tree and README only).

### 18. Gibbs-bare-metal

- URL: https://github.com/ljrseals-dev/Gibbs-bare-metal
- HEAD: `85f0d79e022be1d541b749d3225494f4d0cdae42` 2026-11-27
- License MIT. Size 19. Python 40910.
- NumPy image models, not hardware. Entry `run_all.py`. `requirements.txt`. One test file `tests/test_gibbs_strict.py`. No CI. **DOCUMENTED NOT EXECUTED.** Tests **WRITTEN NOT RUN.**
- Status: **PARTIALLY INSPECTED** (README and file list; algorithm bodies not audited).

### 19. CPU

- URL: https://github.com/ljrseals-dev/CPU
- HEAD: `959ed703eda71a2f030182f5fb5e3a0496d4d091` 2026-11-25 "Merge pull request #27: encoder helper and shift fixes"
- License MIT. Size 166. C++ 36292, JavaScript 11042, Makefile 3258, Shell 2110. About 102 commits.
- Kind: instruction-subset simulator plus JS fixed-point fallback. Not an OS.
- Entry/build: `Makefile` targets `test` and `san`. Sources `src/silica/cpu.cpp`, `cpu.hpp`, `enc.hpp`, `decode_cache.hpp`, `src/silica_wasm.cpp`, `host/memt1_fallback.js` and `.mjs`.
- Tests: `tests/native_core_test.cpp`, `tests/encoder_test.cpp`, `tests/memt1_fallback.test.js`, `tests/critic_harness.test.mjs`, `tests/differential/probe.cpp`, `tests/mutation/*.sh`. **WRITTEN NOT RUN.**
- CI `.github/workflows/ci.yml` (body confirms apt install of clang/lld and checkout of `ljrseals-dev/Silica-Allah`). **DOCUMENTED NOT EXECUTED.**
- Docs explicitly deny a WebGPU backend and full AArch64.
- Status: **PARTIALLY INSPECTED** (`cpu.cpp` decoder body not read).

### 20. chip-4004

- URL: https://github.com/ljrseals-dev/chip-4004
- HEAD: `550d0a22a3e169202df7f40d363a15eb2aac0ea1` 2026-11-16
- License MIT. Size 10. Single Python file `src/mcs4.py` (13976 bytes) plus `README.md`, `requirements.txt`, `LICENSE`.
- Cycle-oriented simulator classes `Intel4001`, `Intel4002` (RAM model comment says "simplified but timing-faithful"; "real chip is 20 chars" vs model of 16). README admits `examples/` and `docs/` are future and are not in the tree. No tests. No CI.
- Status: **PARTIALLY INSPECTED** (header and class structure; not a full opcode audit).

### 21. pentest_agent

- URL: https://github.com/ljrseals-dev/pentest_agent
- HEAD: `30cd88f3e9c70cbd05c04bf1a9ac7673b3c73703` 2026-11-24 "Merge pull request #23 from ljrseals-dev/fix/sqlmap-negative-result-20261124"
- License MIT. Size 178. Python 192255. About 106 commits.
- Kind: offline-first security orchestration prototype (repo description). Not an OS. Not independently validated (description says so).
- Entry: `python -m pentest_agent.main`. Modules: `scope.py`, `artifact_harness.py`, `artifacts/` (`nmap_recon.py`, `nuclei_scan.py`, `burp_scan.py`, `sqlmap_exploit.py`, `metasploit_exploit.py`), `llm.py`, `brute_genius.py`, `scope.yaml`.
- `scope.yaml`: "Scope is FAIL-CLOSED". `authorized: true`, allowlist `10.10.10.0/24`, `127.0.0.1/32`, `lab.local`. `tools.sqlmap: false`, `tools.metasploit: false`. Comment: "Any tool set to false is refused before subprocess execution." `nmap`, `nuclei`, `burp` are true in this sample file.
- `artifacts/sqlmap_exploit.py`: runs only if tool enabled, target allowed, and `ctx.extra['authorized_sqlmap'] is True`, else `PermissionError`. URL control-character check present. `nmap_recon.py` `run()` calls `ctx.scope.assert_target_allowed` (line 20). Subprocess call sites inside nmap were not in the first matching lines; the scope file is what states the pre-subprocess refusal. This review did not extract tool command lines.
- `scope.py` rejects URLs that embed credentials (`ScopeViolation`). YAML loader is `SafeLoader` and rejects duplicate keys.
- Tests: `tests/test_scope.py`, `test_artifact_harness.py`, `test_evaluation_contract.py`, `test_promote.py`, others (10 test modules). **WRITTEN NOT RUN.**
- CI: `.github/workflows/offline-tests.yml`, `static-security.yml`, `build-hardening.yml`. Bodies not read. **DOCUMENTED NOT EXECUTED.**
- Docs: `docs/EVALUATION_CONTRACT.md`, `docs/SCOPE_CONFIGURATION_WARNING.md`, technical manual draft.
- Status: **PARTIALLY INSPECTED**.

### 22. boy-scouts-agent-audit

- URL: https://github.com/ljrseals-dev/boy-scouts-agent-audit
- HEAD of `main`: `2306d851d541845980abd431f0896f7668b36bfd` 2026-11-05 "Rename Technical paper. Md to Technical paper.md"
- `pushed_at` 2026-12-10. Branch `feat/executable-boy-scout-audit` at `88a17d0ff6d5` was not inspected.
- License MIT. Size 154. Language API empty.
- `main` is specification markdown plus `schemas/audit_event.v2.json` (draft 2020-12, required fields include `event_id`, `event_hash`, `stratum_id`). README: "Boy Scouts Loop Audit System — Specification v2.0". No Python or other program on `main`.
- No CI on `main`.
- Status: **TECHNICAL REVIEW COMPLETE** for `main` (docs/schema only). Executable branch outstanding.

### 23. Trapeze

- URL: https://github.com/ljrseals-dev/Trapeze
- HEAD: `31c2b64744bc2dba3792868efc0936a522c644c8` 2026-12-07 "@Copyright 2026 Lewis James Seals Jr"
- License MIT. Size 4613. Python 34061, Shell 5126.
- README: "This repository is not a trained large language model." It is a system prompt and spec (`spec/TRAPEZE_SPECIFICATION.txt`, `prompts/trapeze_system.txt`, `prompts/multi_prompt_v2/`) plus serving configs (`configs/vllm.yaml`, `sglang.json`), `scripts/serve_vllm.sh`, `scripts/serve_sglang.sh`.
- Also present and not merely prose: `eval/run_eval.py`, `eval/test_scoring.py`, `rag/rag.py`, `nano/trapeze_nano.py`, `nano/anderson_loop.py`, `weights/checkpoint.py`, `quantization/quantize_fp8.py`, `training/train_lora.py`. README: training and FP8 quantization are "untested without GPU". Checkpoints include `checkpoints/trapeze-nano.safetensors` and `trapeze-nano-int8.safetensors` (toy, per README). Those binaries were not opened.
- No `.github` workflow in the tree.
- Security posture claimed in README is prompt guidance (no injection, no hardcoded secrets). Prompt files were not audited.
- Status: **PARTIALLY INSPECTED**.

### 24. Trapeze-Secure

- URL: https://github.com/ljrseals-dev/Trapeze-Secure
- HEAD: `33806462aa166e1c8c8946afad4467cba66a3cb8` 2026-12-07 "Update README title to 'Trapeze Vault'"
- License MIT. Size 32. Python 21535.
- Implemented `vault.py`: chunked AES-256-GCM via `cryptography` (`AESGCM`, HKDF, scrypt), Shamir over GF(256), magic `TZVAULT1`. Docstring: does not protect decrypted weights in RAM; "Python does not guarantee key zeroization." CLI: `keygen`, `encrypt`, `decrypt`, `inspect`.
- Tests: `tests/test_vault.py`. **WRITTEN NOT RUN.** No CI.
- Also `search.py`, `design_space.json`, `brute_genius_plan.md`, and `results_{airgapped,balanced,served}/` JSON plus REPORT.md. Search program not read.
- Status: **PARTIALLY INSPECTED**.

### 25. fw-rule-compiler

- URL: https://github.com/ljrseals-dev/fw-rule-compiler
- HEAD: `04d62125e9967077aca065da480014276493f05a` 2026-12-03
- License MIT. Size 10. Python.
- Not a firewall compiler. README: "standalone compiler for fast-weight update rules" (linear attention). "The source is never executed as Python (no `exec`/`eval`)." `pyproject.toml` name `fw-rule-compiler`, depends on numpy. Entry `python -m fw_rule_compiler`. Tests `tests/test_compiler.py`. No CI.
- Status: **PARTIALLY INSPECTED**. Included because the name looks security-related; the code is a numeric DSL.

### 26. Sentinel

- URL: https://github.com/ljrseals-dev/Sentinel
- HEAD: `e4ac526b187175e2bcec372a8e4e875ee95effe6` 2026-12-05
- License MIT. Size 7. C++ 9074, CMake 922, Dockerfile 493.
- GitHub webhook labeler, not an IDS. `src/main.cpp` comment: verifies `X-Hub-Signature-256` with HMAC-SHA256 and constant-time compare (OpenSSL `HMAC(EVP_sha256(), ...)`). Requires env `WEBHOOK_SECRET` and `GITHUB_TOKEN`. README run line exports a PAT. `CMakeLists.txt`, `Dockerfile`, `.github/workflows/ci.yml` (`g++-14`, cmake, libssl). **DOCUMENTED NOT EXECUTED.** No unit-test files in the tree.
- Status: **PARTIALLY INSPECTED**.

### 27. nightwatch

- URL: https://github.com/ljrseals-dev/nightwatch
- HEAD: `6ec72fecd7ae787ef408e51ab2b89a91306da297` 2026-12-11 "Create README.md with project overview"
- License MIT. Size 9. Python 15159.
- Single program `nightwatch.py` plus `test_nightwatch.py`, `config.example.json`. Stdlib. Docstring: poll, flap suppression, hash-chained duty log, "optional allow-listed remediation (OFF by default)".
- `subprocess.run(["systemctl", "is-active", unit], ...)` and remediation `subprocess.run(a["cmd"], ...)` with comment "list argv, no shell". `remediate` returns immediately unless `remediation_enabled` is true and the check name is in the remediation map. SMTP `login(user, password)` if configured. No CI.
- Tests **WRITTEN NOT RUN.**
- Status: **PARTIALLY INSPECTED** (security-relevant paths quoted; full control flow not traced).

### 28. watchtower-pattern

- URL: https://github.com/ljrseals-dev/watchtower-pattern
- HEAD: `057289c1d75f5ed2cfd94124aecc8fcb98eee8b5` 2026-11-11 "Merge pull request #1 from ljrseals-dev/v1.0.3-review"
- License MIT. Size 232. Python 72815.
- README: "detection-and-review system, not an enforcement system." `harness.py` is the core (35433 bytes downloaded). Constraints claimed: no telemetry, no automatic block. Scanners: `ai_music_mcp_scanner.py`, `clap_audio_scanner.py`. Data dir `~/.watchtower/`.
- Tests: `tests/test_smoke.py`, `test_ai_music_mcp.py`, `test_clap_audio.py`. **WRITTEN NOT RUN.**
- CI `.github/workflows/ci.yml`: those three tests plus `harness.py --help` on Python 3.10–3.12. No third-party install step for the core. **DOCUMENTED NOT EXECUTED.**
- apple-cider `core/security.py` reimplements "Watchtower: observe → score → explain → queue" and does not import this repo.
- Status: **PARTIALLY INSPECTED**.

---

## Relationship list (evidence)

| From | To | Evidence |
|---|---|---|
| StackAlign | its own harness copy | `README.md` documents `harness/scripts/stackalign_audit.py` and says the Python auditor is authoritative. |
| StackAlign-Harness | StackAlign | README title "StackAlign Harness — ljrseals-dev" and the same Layers 1–7 contract. Trees were not hash-compared. |
| StackAlign-Auto-Update | StackAlign | `README.txt` install path `/path/to/StackAlign` and patch `0002-selfupdate-and-update-check.patch`. StackAlign `main` already has `lib/selfupdate.sh`. |
| StackAlign-Baseline-Clean | StackAlign | README is the same toolkit introduction without the harness section. Dated earlier (2026-11-22 vs StackAlign tip 2026-12-05). |
| StackAlign-Music-Research | StackAlign | README: manual for "using the StackAlign baseline" and names `sa_exec`. |
| StackAlign `extras/fcim` | StackAlign-FCIM | Both names exist. Byte identity not checked. |
| BRICKS-64-MicroVM | Bricks-64 | README link `https://github.com/ljrseals-dev/Bricks-64`, "baseline BRICK-OS v0.1.8", "C64-DOS simulator is not modified." |
| Bricks-64-OS-Rehersal | Bricks-Rehearsal-Operating-System | Later README says it "merges the original rehearsal package". Shared paths `b64/`, `wflow/`, `exhume_skills/`. |
| Bricks-64-Monster-Baseline | Bricks / Exhume / zstd | README lists `brick-os-v0.2.0-complete.zip`, vendored Exhume skills, zstd zip. |
| Building-an-Agentic-Operating-System | Agentic-OS, Agentic-OS-Gate, hierarchical-memory-agent | README pins `c8b3913` (text, tag unset), Gate `4f1163c`, memory agent `c5dfa1e`. |
| Agentic-OS | Agentic-OS-Gate | `aos/gate.py` docstring "Merged from Agentic-OS-Gate and extended." Gate HEAD is `4f1163c...`, matching the book pin. |
| agentic-os-fork--worker | Agentic-OS | Identical blob SHA set on `main`. |
| Agentic-OS | StackAlign, 5-Senses | README: integration "remain unverified." `lifetime-talk` "could not be reached." |
| CPU | Silica-Allah | `docs/SILICA_ALLAH_UPSTREAM_COMPATIBILITY_AUDIT.md` indexed by code search; CI workflow names `repository: ljrseals-dev/Silica-Allah`. README `make differential SILICA_ALLAH_DIR=../Silica-Allah`. |
| apple-cider | Watchtower pattern (conceptual) | README and `core/security.py` describe Watchtower observe/score/queue. No URL to `watchtower-pattern` in the files read. |
| apple-cider | Cortex | Event type `cortex.sensory-event/v1` in `evidence/cortex.py` and docs. No `ljrseals-dev` Cortex repo URL in the files read. |
| Trapeze-Secure | Trapeze | README/vault docstring targets Trapeze weight files and "trapeze-nano". No import of the Trapeze package was verified. |
| Name-only "brute genius" | pentest_agent `brute_genius.py`, Trapeze-Secure `brute_genius_plan.md`, CPU `docs/BRUTE_GENIUS_CROSS_PROJECT.md` | Shared name. No import edge verified. |
| fw-rule-compiler | none of the above | README: "no connection to any model or benchmark." |

Code search across the user did return unrelated repos (`5-Senses--defensive-harness`, `portal2-maths-model`, `DNS`) linking to other `ljrseals-dev` projects. Those are outside this cluster and were not reviewed.

---

## Status

| Repo | Status |
|---|---|
| StackAlign | PARTIALLY INSPECTED |
| StackAlign-Harness | PARTIALLY INSPECTED |
| StackAlign-Auto-Update | PARTIALLY INSPECTED |
| StackAlign-Baseline-Clean | PARTIALLY INSPECTED |
| StackAlign-Email | PARTIALLY INSPECTED |
| StackAlign-FCIM | PARTIALLY INSPECTED |
| StackAlign-Music-Research | PARTIALLY INSPECTED |
| apple-cider | TECHNICAL REVIEW COMPLETE |
| Agentic-OS | PARTIALLY INSPECTED |
| Agentic-OS-Gate | PARTIALLY INSPECTED |
| agentic-os-fork--worker | TECHNICAL REVIEW COMPLETE |
| Building-an-Agentic-Operating-System | PARTIALLY INSPECTED |
| Bricks-64 | PARTIALLY INSPECTED |
| BRICKS-64-MicroVM | PARTIALLY INSPECTED |
| Bricks-64-OS-Rehersal | PARTIALLY INSPECTED |
| Bricks-Rehearsal-Operating-System | PARTIALLY INSPECTED |
| Bricks-64-Monster-Baseline | PARTIALLY INSPECTED |
| Gibbs-bare-metal | PARTIALLY INSPECTED |
| CPU | PARTIALLY INSPECTED |
| chip-4004 | PARTIALLY INSPECTED |
| pentest_agent | PARTIALLY INSPECTED |
| boy-scouts-agent-audit | TECHNICAL REVIEW COMPLETE (`main` only) |
| Trapeze | PARTIALLY INSPECTED |
| Trapeze-Secure | PARTIALLY INSPECTED |
| fw-rule-compiler | PARTIALLY INSPECTED |
| Sentinel | PARTIALLY INSPECTED |
| nightwatch | PARTIALLY INSPECTED |
| watchtower-pattern | PARTIALLY INSPECTED |

---

## Outstanding questions

1. StackAlign `docs/STATUS.md` disagrees with later README and with files present at HEAD. A row-by-row reconciliation was not done. `pushed_at` is six days after the `main` tip; which branch moved on 2026-12-11 was not identified.
2. Whether `StackAlign/harness/` is the same tree as `StackAlign-Harness` (no blob-SHA diff).
3. Whether `StackAlign-Auto-Update/0002-*.patch` still applies, or duplicates `lib/selfupdate.sh` already on `main`.
4. `StackAlign-Baseline-Clean`: confirm absence of a test directory (not in the top blob-count keys) and what is inside `StackAlign-server-side-audit.zip`.
5. apple-cider branches `feat/m1-agent-verification` and `feat/stack-orchestration-contract-v1` were not read. `kernel.run` does not invoke the review roles; whether tests expect that gap was not opened.
6. `Agentic-OS` fixture `fixtures/repo/secrets/key.txt` was not opened.
7. `agentic-os-fork--worker` is content-identical to `Agentic-OS` `main` but its commit SHA differs (`6db8e85e` vs `e4d70e10`). History was not compared, only trees.
8. Book `LICENSE` SPDX was not classified (`NOASSERTION` from the API).
9. Bricks zip payloads (`os/brick-os-v0.1.0_001.zip`, monster `brick-os-v0.2.0-complete.zip`, Exhume and zstd zips) were not unpacked, so "BRICK-OS" contents are unverified.
10. `kvm_backend.cpp` ioctls and guest-agent `agent.cpp` were not read. CI does not run the KVM proof gate.
11. `boy-scouts-agent-audit` branch `feat/executable-boy-scout-audit` may contain code; `main` does not.
12. pentest artifact command construction (exact argv for nmap/nuclei/sqlmap/metasploit) was not extracted. Scope gates were.
13. Trapeze safetensors and the full system prompt were not reviewed. Trapeze-Secure `search.py` was not read.
14. No repository in this set is a general-purpose OS kernel written from scratch. The closest hardware-facing code is BRICKS-64-MicroVM (Linux KVM VMM plus a small init) and the CPU/4004 simulators.
