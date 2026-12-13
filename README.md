# The Proof Foundry

*Patterns lie. Only proof survives.* An offline-capable, iPad-first proof-and-reasoning workshop for Avram, built by **Alex Bucur**.

> **Taking over this project? Read [READ-ME-FIRST.md](READ-ME-FIRST.md) first** (workflow rules are non-negotiable).

- **Live site:** https://albucur.github.io/the-proof-foundry/index.html
- **Current release:** `v1.1.2` (zero-start handover pack on top of v1.1.1; live is v1.1.1 until published)
- **Owner:** Alex Bucur · **Status and next steps:** [STATUS.md](STATUS.md)

## What is in it
- **The Vault** (hub): nine brass shelves, Shelf I live; the Scrap Heap of pinned broken conjectures.
- **Chapter I · The Liar's Workshop** (Contradiction & Invariants): 4 illustrated lessons (story panels, toys, Forge Jobs, CODEX cards, Proof Log), 40 art panels, a cast gallery.
- **IRIS ASKS** checkride (Sketch, Workbench, Theorem, The Book) with a 30-item randomised bank.
- Toys page, checkrides page, deck, archive, admin console (passcode-gated; SHA-256 hashes only).
- Fully offline after the first load (service worker + vendored KaTeX, zero external requests).

## Run it locally
```
python3 -m http.server 8000      # then open http://localhost:8000/index.html
```
No build step: plain HTML/CSS/JS.

## Set up and test (fresh Linux box)
```
bash tools/setup_fresh_box.sh && . .venv/bin/activate
node tools/export_items.js
python3 tests/verify_math.py                  # 13,640 checks, 0 failed
node tools/check_tex.js tools/out-tex.json    # 166 strings, 0 bad
python3 tools/test_v1.py                      # 2,335 browser checks (2,331 without TPF_DEMO_CHECK)
```

## Where things are
| | |
|---|---|
| `READ-ME-FIRST.md`, `STATUS.md`, `CHANGES.md`, `PATCH-LIST.md` | Entry point and living docs |
| `docs/` | Handover, workflow rules, owner-rules ledger, plans (cast bible, chapter plan, IRIS ASKS, Chapter 0), art pipeline (index: `docs/README.md`) |
| `production/` | Art pipeline sources (prompts, model sheets, raw sheets, tools) and plan-document generators |
| `handover/` | New-bot onboarding, what the owner must supply, publish prompt, installable skills |
| `tools/`, `tests/` | Generators, QA gate, packaging, setup script |
| `chapters/`, `assets/`, `data/`, `admin/`, `deck/`, `archive/`, `*.html`, `sw.js` | The site itself |
