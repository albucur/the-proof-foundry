---
name: proof-foundry-workflow
description: >-
  Use at the start of ANY work on The Proof Foundry (albucur/the-proof-foundry),
  Alex Bucur's offline iPad math-proof course: the non-negotiable workflow rules,
  milestone gate, QA gate, packaging and direct publish flow. Read before
  building, editing, packaging or publishing anything for it.
---
# The Proof Foundry: workflow (read first, every session)

Repo: `albucur/the-proof-foundry` (public for now; will be made private soon) · Live: https://albucur.github.io/the-proof-foundry/index.html · Owner: **Alex Bucur**.
Current release: **v2.7.0-full-course** (Shelf 0 to IX plus The Finale, 113 painted plates, 257 precache entries).
Entry points in the repo: `READ-ME-FIRST.md` → `STATUS.md` → `PATCH-LIST.md` → `docs/WORKFLOW-RULES.md` → `docs/OWNER-RULES-LEDGER.md` → `docs/HANDOVER.md`. The repo docs are authoritative; this skill is a reminder, not a replacement.

## Non-negotiables (full text: docs/WORKFLOW-RULES.md)
1. Owner is Alex Bucur everywhere.
2. **Milestone gate:** parcel work into reasonable numbered milestones, not too big so work isn't lost in crashes, not too small so tokens aren't wasted on checking overlap. For overnight batches, milestones can stretch in the testing/checking phase while coding and staging stay in reasonable milestones. Nothing is built until Alex approves a numbered plan; never publish a partial milestone.
3. **Build, test, screenshot, review, package and publish on your own computer.** Do not call Grok Build or cloud coding agents. Publish directly using the vault GitHub token `PROOF_FOUNDRY_GITHUB_TOKEN` through an ephemeral `GIT_ASKPASS` script (see skill `proof-foundry-publish`).
4. **Never push to main without Alex's explicit "publish"** for that specific release (publish on command only).
5. Keep only the latest 2 backups (remote `backup/main-*` branches and local archives); ask Alex before the first prune. A previous bot's local archives are not on a new computer; the remote branches are the durable backups.
6. Living docs always current (STATUS, CHANGES, PATCH-LIST, README, READ-ME-FIRST, HANDOVER, OWNER-RULES-LEDGER). Zero secrets.
7. Look at screenshots once (contact sheets/montages); long jobs in the background; save milestones; send quick inline status reports while long background tasks run (unless Alex overrides for an overnight batch with an all-in morning report); check usage before big batches.
8. Copy guardrail: never the two banned "source-of-material" phrases (regex in tools/test_v1.py and tools/test_stage_m1.py); use `BONUS:` alone; no `VECTOR` badges.
9. Math integrity: verify_math zero wrong keys; KaTeX vendored; zero `.katex-error`; zero external requests. Show, don't tell: interactive visuals, precise coded diagrams.
10. Passcodes: hashes only (`tpf|<role>|<trimmed>` SHA-256). Never plaintext. inject_hashes.py rewrites BOTH hashes; the plaintext comes from Alex.
11. Art rules (see skill `proof-foundry-art-pipeline`): NEVER crop art; generate directly at the exact slot size, crisp at 2× Retina; no multi-panel sheets.
12. UI: **never use fonts below 16 px**; 44 px targets; zero-scroll iPad-first stage; ← dots → / clear next-action navigation; icons on all tabs; navy Chalk & Brass theme.
13. Tie-ins: ice hockey primary, volleyball and drums secondary, video games core.
14. Hosting: GitHub Pages from main root. Vercel only if Alex says so.

## Session routine
`bash tools/setup_fresh_box.sh` → `. .venv/bin/activate` → QA gate (`node tools/export_items.js; python3 tests/verify_math.py; node tools/check_tex.js tools/out-tex.json; node tools/check_tex.js tools/tex-assay.json; python3 tools/test_stage_m15a.py;` plus regressions `test_stage_m1.py`, `m2`, `m4`; expect 97,866 math / 11,967 TeX with 0 bad / 12,786 stage checks, all 0 failed) → work only after Alex's approved numbered plan → gate again → `python3 tools/package_release.py <ver> --out /workspace/tpf-backups` → show Alex → his explicit "publish" → direct publish from your own computer with the vault GitHub token.
