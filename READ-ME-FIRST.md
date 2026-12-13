# READ ME FIRST · The Proof Foundry

*Dated 2026-12-13 · release v1.1.2 (handover pack) · owner: **Alex Bucur***

**What it is.** A static, offline-first, iPad-first interactive math course ("mathematical thinking, elegance and proof") for **Avram**, a teen. Plain HTML/CSS/vanilla JS, no bundler, no CDN. A vault of nine brass shelves (chapters), toys, Forge Jobs, a CODEX, and the IRIS ASKS checkride. Sister app: *Build the Suit* (physics, repo `albucur/physics-workshop`).
**Live:** https://albucur.github.io/the-proof-foundry/index.html (GitHub Pages from `main` root, `.nojekyll`) · **Repo:** `albucur/the-proof-foundry` (public)
**Status:** v1.1.2 live state = Chapter I (4 lessons, 40 art panels, 30-item checkride) + engine + v1.1 UI + Demo passcode. Next milestone is **not chosen yet** (Chapter 0 · Bench Check vs Chapter II): ask Alex. Details in `STATUS.md`.

> ## WORKFLOW RULES (non-negotiable): the full text is `docs/WORKFLOW-RULES.md`; read it before you touch anything
> 1. **Owner is Alex Bucur** everywhere (docs, footer, credits). No other name, ever.
> 2. **Milestone gate.** Nothing is built until Alex approves the plan. Conservative numbered milestones. Never publish a partial milestone.
> 3. **Build, test, screenshot and review ONLY on your own computer.** A cloud coding agent is used only to **publish** a finished, verified archive, one fresh focused run per publish (verify SHA-256, push `backup/main-<sha>`, replace main keeping structure, commit, push, STATUS follow-up commit, check live HTTP 200 and the `sw.js` cache version).
> 4. **Never push to `main` without Alex's explicit OK.** Never send, post or spend without his explicit approval.
> 5. **Keep the previous 1–2 backups** (archives + `backup/main-<sha>` branches); ask Alex before the first prune.
> 6. **Living docs always current:** STATUS, CHANGES, PATCH-LIST, README, READ-ME-FIRST, docs/HANDOVER, docs/OWNER-RULES-LEDGER. **Zero secrets** in the repo.
> 7. **Cost and stability:** look at each screenshot once, run long jobs in the background, save milestones so a crash can resume, ping Alex only at real milestones (at most every 10–20 min unless important), check usage before big batches.
> 8. **Copy guardrail:** never write the two banned "source-of-material" disclaimers (regex in `tools/test_v1.py`); use `BONUS:` alone. No `VECTOR` badges.
> 9. **Math integrity:** every vaulted theorem true, every proof valid; `verify_math` passes with zero wrong keys. KaTeX vendored, zero `.katex-error`, zero external requests.
> 10. **Security:** passcodes are stored as hashes only (`tpf|<role>|<trimmed>` SHA-256). Never write a plaintext passcode or token anywhere. Demo hash is real, Professor hash is a placeholder; `inject_hashes.py` rewrites BOTH. The plaintext comes from Alex, never from the repo.
> 11. **Art rules:** lab sheets get Avram refs + cast composite + style swatch; historical sheets get NO Avram refs and say "NO modern people, NO teenagers". No text/numbers/logos in panels. Only Avram has blue hair. Dual backup of all art. Max 4 reference images per generator call.
> 12. **UI rules:** each story panel + its text fits one iPad screen, no scroll (fit gate). Text size unchanged. Nav is ← dots → with n/N. Icons on all tabs. Navy dark theme (palette in `shared.css`).
> 13. **Tie-ins:** ice hockey primary; volleyball and drums secondary; video games core.
> 14. **Hosting:** GitHub Pages from `main` root. Vercel only as a fallback if Alex says so.

## Reading order
1. `STATUS.md` (where we are, open items) → 2. `docs/HANDOVER.md` (architecture, file map, how to add a chapter, art pipeline, QA, packaging, publish) → 3. `docs/OWNER-RULES-LEDGER.md` (every decision, dated) → 4. `docs/WORKFLOW-RULES.md` (full rules) → 5. `docs/README.md` (index of the plans: cast bible, chapter plan, IRIS ASKS, Chapter 0, M0 proposal, Chapter I script) → 6. `docs/ART-PIPELINE.md` + `production/README.md` → 7. `CHANGES.md`, `PATCH-LIST.md`, `README.md`, `handover/OWNER-MUST-SUPPLY.md`.

## First-hour checklist for the new bot
- [ ] Clone `albucur/the-proof-foundry`. Read this file, then STATUS, HANDOVER, WORKFLOW-RULES (20 minutes).
- [ ] Install the skills: copy each `handover/skills/<name>/SKILL.md` into your skill folder (names: `proof-foundry-workflow`, `proof-foundry-art-pipeline`, `proof-foundry-publish`, `kids-character-kit`, `alex-mentor-voice`).
- [ ] Set up the box: `bash tools/setup_fresh_box.sh && . .venv/bin/activate` (commands in HANDOVER §3).
- [ ] Run the QA gate once to prove your box works (HANDOVER §4): expect **13,640** math checks, **166** TeX strings / 0 bad, **2,335** test_v1 checks (2,331 if you do not have the Demo passcode yet; the 4 Demo-hash checks are skipped), all passing.
- [ ] Introduce yourself to Alex, tell him you have read the rules, and ask: (a) Chapter 0 · Bench Check or Chapter II next? (b) for the private items in `handover/OWNER-MUST-SUPPLY.md` (Demo passcode for the optional check, anything else).
- [ ] Do **not** build, push or publish until Alex approves a numbered plan.
