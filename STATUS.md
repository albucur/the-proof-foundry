# STATUS · The Proof Foundry

- **Owner:** Alex Bucur
- **Live URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Hosting:** GitHub Pages from `main` root (`.nojekyll`), repo `albucur/the-proof-foundry`
- **Current build:** `v1.1` — UI layout patch on M1a (service worker cache `tpf-v1.1`; header and hub footer read "build v1.1"). Not yet published; the live site is still v1.

## Done in v1.1
- Story panel + dialogue fit one iPad screen; Oil-and-Water style nav (arrow, dots, arrow, n / N) with panel ID chip; inline SVG icons on every tab and nav button; dark navy theme (AA contrast audited). See CHANGES.md.

## Done in v1
- Core engine: store, save codes (TPF1), service worker, modes (student / professor / demo), admin console (hash-only passcodes).
- Chapter I · The Liar's Workshop: 4 lessons, 4 toys, 4 Forge Jobs, 19 CODEX cards, 6 Scrap Heap pins.
- IRIS ASKS checkride: 30 items, 4 tiers (the Book tier is cloaked until unlocked).
- Real Chapter I art: 40 story panels and 8 cast portraits (see `docs/ch1-ART-REVIEW.md` for the known minor flaws).
- QA gate green: math verifier, KaTeX, 4-viewport Playwright online and offline, copy and secret greps.

## Upcoming
- **Chapter 0 · Bench Check** (nine calibration instruments): the hub tile and hook are wired but disabled.
- **Chapters II–IX** and the **Finale**: shelves are drawn as locked ("coming").
- Optional art rerolls: ch1/f2/p9, ch1/f4/p8–p9, ch1/f4/p2.

## Known caveats
- The passcodes live only with Alex. The shipped `assets/js/admin-hashes.js` must hold the real hashes (inject from env via `tools/inject_hashes.py` before publishing). Anything else locks admin and demo out.
- Cast and panel art is AI-generated; a few panels miss a secondary character.
