---
name: proof-foundry-workflow
description: >-
  Use at the start of ANY work on The Proof Foundry (albucur/the-proof-foundry),
  Alex Bucur's offline iPad math-proof course: the non-negotiable workflow rules,
  milestone gate, QA gate, packaging and publish handoff. Read before building,
  editing, packaging or publishing anything for it.
---
# The Proof Foundry: workflow (read first, every session)

Repo: `albucur/the-proof-foundry` (public) · Live: https://albucur.github.io/the-proof-foundry/index.html · Owner: **Alex Bucur**.
Entry points in the repo: `READ-ME-FIRST.md` → `STATUS.md` → `docs/HANDOVER.md` → `docs/WORKFLOW-RULES.md` → `docs/OWNER-RULES-LEDGER.md`. The repo docs are authoritative; this skill is a reminder, not a replacement.

## Non-negotiables (full text: docs/WORKFLOW-RULES.md)
1. Owner is Alex Bucur everywhere.
2. **Milestone gate:** nothing is built until Alex approves a numbered plan; never publish a partial milestone.
3. **Build, test, screenshot, review only on your own computer.** A cloud coding agent only publishes a finished, verified archive, one fresh run per publish (see skill `proof-foundry-publish`).
4. **Never push to main without Alex's explicit OK.**
5. Keep the previous 1–2 backups; ask Alex before the first prune.
6. Living docs always current (STATUS, CHANGES, PATCH-LIST, README, READ-ME-FIRST, HANDOVER, OWNER-RULES-LEDGER). Zero secrets.
7. Look at screenshots once; long jobs in the background; save milestones; ping Alex only at real milestones; check usage before big batches.
8. Copy guardrail: never the two banned "source-of-material" phrases (regex in tools/test_v1.py); use `BONUS:` alone; no `VECTOR` badges.
9. Math integrity: verify_math zero wrong keys; KaTeX vendored; zero `.katex-error`; zero external requests.
10. Passcodes: hashes only (`tpf|<role>|<trimmed>` SHA-256). Never plaintext. inject_hashes.py rewrites BOTH hashes; the plaintext comes from Alex.
11. Art rules (see skill `proof-foundry-art-pipeline`).
12. UI: each story panel + text fits one iPad screen, text size unchanged, ← dots → nav with n/N, icons on all tabs, navy dark theme.
13. Tie-ins: ice hockey primary, volleyball and drums secondary, video games core.
14. Hosting: GitHub Pages from main root. Vercel only if Alex says so.

## Session routine
`bash tools/setup_fresh_box.sh` → `. .venv/bin/activate` → QA gate (`node tools/export_items.js; python3 tests/verify_math.py; node tools/check_tex.js tools/out-tex.json; python3 tools/test_v1.py`; expect 13,640 / 166 (0 bad) / 2,335, or 2,331 without the Demo passcode) → work → gate again → `python3 tools/package_release.py <ver> --out <dir>` → show Alex → his "publish" → cloud publish run.
