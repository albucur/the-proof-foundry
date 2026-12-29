# READ ME FIRST · The Proof Foundry

*Updated 2026-12-29 · build v2.7.0-full-course · owner: **Alex Bucur** · written as the front door for a brand-new bot on another account, with zero prior context and an empty computer.*

## Where things stand (2026-12-29)
- **Live:** **v2.7.0-full-course** is published on GitHub Pages: https://albucur.github.io/the-proof-foundry/index.html (served from `main` root, `.nojekyll`).
- **Scope:** the complete Chalk & Brass course, Shelf 0 through Shelf IX plus The Finale (The Dependency Map, The Master Stamp, Open Problems Shelf); **113 painted plates** (direct-size 960x720, zero cropping); **257 offline precache entries** in `sw.js` (cache `tpf-v2.7.0-full-course`).
- **QA at publish:** 0 failures (97,866 math checks, 11,967 KaTeX strings, `tools/test_stage_m15a.py` 12,786 checks across 4 viewports, regressions m1, m2, m4).
- **Backups:** the remote backups are the latest **two** `backup/main-*` branches on GitHub. The previous bot's local archives (`/workspace/tpf-backups/`) live only on its own computer and will **not** exist on yours; create your own local archives in `/workspace/tpf-backups/` from your next release.
- **Repo:** `albucur/the-proof-foundry` (public for now; Alex plans to make it private soon). Everything needed is in the repo: code, all art, the canonical character refs (`refs/`), art sources (`production/art/`) and the skills (`handover/skills/`).
- **Owner review:** Alex has not yet reviewed the published course on the iPad. Treat every open item in `PATCH-LIST.md` and `STATUS.md` as unreviewed.
- **2026-12-29:** docs and handover refreshed for a zero-start bot. The live site runtime is unchanged.

**What it is.** A static, offline-first, iPad-first interactive math course ("mathematical thinking, elegance and proof") with a player-named hero (default "Avi"). Plain HTML/CSS/vanilla JS, no bundler, no CDN. One zero-scroll Chalk & Brass stage: the Vault Hub, Shelf 0, Shelves I to IX, The Finale and The Assay. Sister app: *Build the Suit* (physics, repo `albucur/physics-workshop`).

## 5-minute boot sequence on a fresh computer
1. **Clone:** `git clone https://github.com/albucur/the-proof-foundry.git && cd the-proof-foundry`
2. **Set up:** `bash tools/setup_fresh_box.sh && . .venv/bin/activate` (Python venv, pinned packages, headless Chromium for the stage tests).
3. **Install the skills:** copy each folder in `handover/skills/` (`proof-foundry-workflow`, `proof-foundry-art-pipeline`, `proof-foundry-publish`, `kids-character-kit`, `alex-mentor-voice`) into your skills.
4. **Read, in this order:** `STATUS.md`, `PATCH-LIST.md`, `docs/WORKFLOW-RULES.md`, `docs/OWNER-RULES-LEDGER.md`, `docs/HANDOVER.md` (then `CHANGES.md`, `README.md`, `docs/ART-PIPELINE.md`).
5. **Run the QA gate** (`docs/HANDOVER.md` §4) once to confirm your setup reproduces a green baseline.
6. **Check what Alex supplies on the new account:** `handover/OWNER-MUST-SUPPLY.md`. In short: the Vault secret `PROOF_FOUNDRY_GITHUB_TOKEN` (needed only when he says "publish"), and the real Demo/Professor passcodes only if you are rotating or testing them. Never ask for a token to be pasted into chat or files.
7. **Wait.** Introduce yourself to Alex, confirm you have read the rules, and **do not build anything** until he has reviewed the course and approved a numbered plan.

## Top non-negotiables (full text: `docs/WORKFLOW-RULES.md`)
- **Build, test, screenshot, review, package and publish directly on your own computer.** Do **not** call Grok Build or any cloud coding agent.
- **Milestone gate:** nothing is built without Alex's approved numbered plan. Parcel work into reasonable numbered milestones; never publish a partial milestone.
- **Publish on command only:** never push to `main` without Alex's explicit "publish" for that specific release. Publish directly with `PROOF_FOUNDRY_GITHUB_TOKEN` through an ephemeral `GIT_ASKPASS` script that is deleted right after use.
- **Keep the latest 2 backups** (remote `backup/main-*` branches and your local archives). Ask Alex before your first prune of remote branches.
- **Clean reports omit SHAs and hashes** unless something failed.
- **Zero secrets** in the repo, docs, commits or logs: passcodes exist only as hashes.
- **≥ 16 px font floor**, 44 px touch targets, zero-scroll iPad-first stage.
- **Art:** generate directly at the slot size (2× Retina), **never crop**, no multi-panel sheets, no text in art.
- **Owner is Alex Bucur** everywhere.

## Reading order (full)
1. `STATUS.md` → 2. `PATCH-LIST.md` → 3. `docs/WORKFLOW-RULES.md` → 4. `docs/OWNER-RULES-LEDGER.md` (section E is the 2026-12-24 decisions; section F is the 2026-12-29 handover refresh) → 5. `docs/HANDOVER.md` (architecture, file map, QA, packaging, publish) → 6. `docs/README.md` (index of the plans) → 7. `docs/ART-PIPELINE.md` + `production/README.md` → 8. `CHANGES.md`, `README.md`, `handover/README.md`, `handover/OWNER-MUST-SUPPLY.md`.
