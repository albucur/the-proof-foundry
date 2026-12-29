# The Proof Foundry

*Patterns lie. Only proof survives.* An offline-capable, iPad-first proof-and-reasoning workshop, built by **Alex Bucur**.

> **Taking over this project? Read [READ-ME-FIRST.md](READ-ME-FIRST.md) first** (workflow rules are non-negotiable).

- **Live site:** https://albucur.github.io/the-proof-foundry/index.html
- **Current build:** `v2.7.0-full-course` (Chalk & Brass stage, the complete course: Shelves 0 to IX plus The Finale), **published** on GitHub Pages on 2026-12-24. See [STATUS.md](STATUS.md) for next steps.
- **New bot on another account?** Start at [READ-ME-FIRST.md](READ-ME-FIRST.md); the handover kit is in [handover/](handover/README.md). Docs refreshed for a zero-start handover on 2026-12-29.
- **Owner:** Alex Bucur

## What is in it
- **Vault Hub:** Shelf 0, nine shelves (I to IX) and The Finale, CODEX, Scrap Heap, Margin Notes, toys, The Assay, save and demo.
- **Shelves:** Shelf 0 The Foundry Bench, I The Liar's Workshop, II Algebra You Can See, III Line Meets Circle, IV One Clever Line, V The Spinning Circle, VI The Undo Machine, VII Clock Codes, VIII Networks & Chance, IX Taming Infinity. Each lesson has story, an interactive toy with explanation pop-ups, a Bench Demo and a Forge Job.
- **The Finale:** F.1 The Dependency Map, F.2 The Master Stamp (cross-shelf 4-tier Assay), F.3 Open Problems Shelf.
- **The Assay:** four tiers of randomised items per shelf, instant explanations, shelf stamp.
- **Art:** 113 painted plates; fully offline after first load (257 precached files).
- One zero-scroll stage; fully offline after first load; no external requests.

## Run it locally
```
python3 -m http.server 8000      # then open http://localhost:8000/index.html
```
No build step.

## Test (fresh Linux box)
```
bash tools/setup_fresh_box.sh && . .venv/bin/activate
node tools/export_items.js
python3 tests/verify_math.py
node tools/check_tex.js tools/out-tex.json
node tools/check_tex.js tools/tex-assay.json
python3 tools/test_stage_m15a.py
for n in 1 2 4; do python3 tools/test_stage_m$n.py; done
python3 tools/gen_sw.py          # after any file or version change
```

## Where things are
| | |
|---|---|
| `index.html`, `assets/js/stage-*.js`, `assets/css/stage*.css` | The stage |
| `chapters/ch1/ride-data.js` | The Assay item bank and tier table |
| `docs/` | Handover, workflow rules, owner-rules ledger, plans, art pipeline |
| `tools/`, `tests/` | Generators, QA, packaging, setup |
| `production/`, `handover/` | Art sources and onboarding |
