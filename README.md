# The Proof Foundry

*Patterns lie. Only proof survives.* A browser-based proof-and-reasoning workshop for Avram, built by Alex Bucur.

- **Live site:** https://albucur.github.io/the-proof-foundry/index.html
- **Current build:** `v1.1` (M1a + UI layout patch: panel-fit story screens, Oil-and-Water nav, icons, dark navy theme)
- **Owner:** Alex Bucur

## What is in v1
- **The Vault** (hub): nine brass shelves, Shelf I live; the Scrap Heap of pinned broken conjectures.
- **Chapter I · The Liar's Workshop** (Contradiction & Invariants): 4 illustrated lessons (story panels, toys, Forge Jobs, CODEX cards, Proof Log), 40 real art panels, a cast gallery.
- **IRIS ASKS** checkride (Sketch, Workbench, Theorem, The Book) with a 30-item randomised bank.
- Toys page, checkrides page, deck, archive, admin console (passcode-gated; SHA-256 hashes only).
- Fully offline after first load (service worker + vendored KaTeX, zero external requests).

## Coming next
Chapter 0 · Bench Check, Chapters II–IX and the Finale. See `STATUS.md`.

## Run it locally
```
python3 -m http.server 8000      # then open http://localhost:8000/index.html
```
No build step. Plain HTML/CSS/JS.

## Tests
```
python3 tests/verify_math.py     # sympy + networkx check of every answer key
node tools/check_tex.js tools/out-tex.json   # every TeX string renders in KaTeX with no errors
python3 tools/test_v1.py         # Playwright QA: 4 viewports, online + offline, walkthroughs, greps
```

## Docs
`STATUS.md` · `CHANGES.md` · `PATCH-LIST.md` · `docs/HANDOVER.md` · `docs/OWNER-RULES-LEDGER.md` · `docs/ch1-ART-REVIEW.md`
