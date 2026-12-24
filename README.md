# The Proof Foundry

*Patterns lie. Only proof survives.* An offline-capable, iPad-first proof-and-reasoning workshop, built by **Alex Bucur**.

> **Taking over this project? Read [READ-ME-FIRST.md](READ-ME-FIRST.md) first** (workflow rules are non-negotiable).

- **Live site:** https://albucur.github.io/the-proof-foundry/index.html
- **Current build:** `v2.0.0-alpha` (Chalk & Brass stage). See [STATUS.md](STATUS.md) for publish state and next steps.
- **Owner:** Alex Bucur

## What is in it
- **Vault Hub:** nine shelves (Shelf I open), CODEX, Scrap Heap, Margin Notes, toys, The Assay, save and demo.
- **Chapter I · The Liar's Workshop:** four lessons with story, toy, Bench Demo and Forge Job.
- **The Assay:** four tiers, 30 randomised items, instant explanations, shelf stamp.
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
for n in 1 2 3 4; do python3 tools/test_stage_m$n.py; done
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
