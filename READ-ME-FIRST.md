# READ ME FIRST · The Proof Foundry

*Updated 2026-12-24 · build v2.7.0-full-course · owner: **Alex Bucur***

**What it is.** A static, offline-first, iPad-first interactive math course ("mathematical thinking, elegance and proof") with a player-named hero (default "Avi"). Plain HTML/CSS/vanilla JS, no bundler, no CDN. One zero-scroll Chalk & Brass stage: the Vault Hub, Shelf 0, Shelves I to IX, The Finale and The Assay. Sister app: *Build the Suit* (physics, repo `albucur/physics-workshop`).
**Live:** https://albucur.github.io/the-proof-foundry/index.html (GitHub Pages from `main` root, `.nojekyll`) · **Repo:** `albucur/the-proof-foundry` (public)
**Status:** v2.7.0-full-course (Shelves 0 to IX plus The Finale, 113 painted plates) is built and verified; see `STATUS.md` for publish state.

> ## WORKFLOW RULES (non-negotiable): the full text is `docs/WORKFLOW-RULES.md`; read it before you touch anything
> 1. **Owner is Alex Bucur** everywhere (docs, footer, credits). No other name, ever.
> 2. **Milestone gate.** Nothing is built until Alex approves the plan. Conservative numbered milestones. Never publish a partial milestone.
> 3. **Build, test, screenshot and review ONLY on your own computer.** Publish directly from it with the vault GitHub token (backup branch, replace main keeping structure, STATUS follow-up, live HTTP 200 and `sw.js` cache check).
> 4. **Never push to `main` without Alex's explicit OK.** Never send, post or spend without his explicit approval.
> 5. **Keep two backup branches.**
> 6. **Living docs always current:** STATUS, CHANGES, PATCH-LIST, README, READ-ME-FIRST, docs/HANDOVER, docs/OWNER-RULES-LEDGER. **Zero secrets** in the repo.
> 7. **Cost and stability:** look at each screenshot once, run long jobs in the background, save milestones so a crash can resume, ping Alex only at real milestones (at most every 10–20 min unless important), check usage before big batches.
> 8. **Copy guardrail:** never write the two banned "source-of-material" disclaimers (regex in `tools/test_v1.py` and `tools/test_stage_m1.py`); use `BONUS:` alone. No `VECTOR` badges. The assessment is **The Assay**.
> 9. **Math integrity:** every vaulted theorem true, every proof valid; `verify_math` passes with zero wrong keys. KaTeX vendored, zero `.katex-error`, zero external requests.
> 10. **Security:** passcodes are stored as hashes only (`tpf|<role>|<trimmed>` SHA-256). Never write a plaintext passcode or token anywhere. Demo hash is real, Professor hash is a placeholder; `inject_hashes.py` rewrites BOTH. The plaintext comes from Alex, never from the repo.
> 11. **Art rules:** generate directly at slot size, never crop; no text in art; strict character kit; math visuals are coded and precise, never cartoonish (`docs/ART-PIPELINE.md`).
> 12. **UI rules:** zero-scroll stage, at least 16 px text and 44 px targets on screen, navy Chalk & Brass theme, clear next action.
> 13. **Tie-ins:** ice hockey primary; volleyball and drums secondary; video games core.
> 14. **Hosting:** GitHub Pages from `main` root. Vercel only as a fallback if Alex says so.

## Reading order
1. `STATUS.md` (where we are, open items) → 2. `docs/HANDOVER.md` (architecture, file map, how to add a chapter, art pipeline, QA, packaging, publish) → 3. `docs/OWNER-RULES-LEDGER.md` (every decision, dated) → 4. `docs/WORKFLOW-RULES.md` (full rules) → 5. `docs/README.md` (index of the plans: cast bible, chapter plan, The Assay plan history, Chapter 0, M0 proposal, Chapter I script) → 6. `docs/ART-PIPELINE.md` + `production/README.md` → 7. `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `handover/OWNER-MUST-SUPPLY.md`.

## First-hour checklist
- [ ] Read this file, then STATUS, HANDOVER, WORKFLOW-RULES and the ledger (section E is the latest).
- [ ] Install the skills from `handover/skills/`.
- [ ] Set up the box: `bash tools/setup_fresh_box.sh && . .venv/bin/activate`.
- [ ] Run the QA gate (HANDOVER §4); everything must pass.
- [ ] Do **not** build, push or publish without Alex's approval.
