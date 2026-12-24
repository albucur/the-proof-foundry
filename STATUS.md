# STATUS · The Proof Foundry

*Updated 2026-12-24.*

- **Owner:** Alex Bucur
- **Live URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Hosting:** GitHub Pages from `main` root (`.nojekyll`), repo `albucur/the-proof-foundry`
- **Build:** **v2.0.0-alpha**, the Chalk & Brass stage, built and verified on the bot's computer. **Not yet published** at the time of writing (last recorded publish: v1.1.2); update this line when it goes live.
- **Start here:** `READ-ME-FIRST.md` → `docs/HANDOVER.md` → `docs/WORKFLOW-RULES.md` → `docs/OWNER-RULES-LEDGER.md`.

## Done in v2.0.0-alpha
- M12a: **Shelf VII, Clock Codes** (VII.1–VII.4): story, CLOCK DIAL toys, explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, pins 46–50, 6 margin notes (coffee cup 7) and a 32-item Assay (`#/assay/7`). Coded SVG plates at first; painted art added in M12b. Tests: `tools/test_stage_m12a.py`.
- M12b: painted Shelf VII opening, closing and 4 lesson thumbnail plates (6 direct-size 4:3 plates, 1152x864 then Lanczos to 960x720, zero cropping, no sheets). Shelf VII on the Vault Hub shows the painted opening hero and 4 painted thumbnails; each lesson's first story panel, the shelf opening and the closing show the painted plates, while the other story beats and the math diagrams stay crisp coded SVG. Prompts and raw outputs under production/art/ch7/; second copies in the art backup. Contact sheet: tools/shots/m12b-ch7-art-contact.png. Scenes use only Avi, Iris and Kit; Archie, Gauss, Germain, Fermat, Euler and the 1970s office figure have no approved model sheets yet and are not shown. The closing plate was rerolled once (Roman numerals on the vault dial) and the VII.2 thumbnail once (a glowing question mark); both rerolls are clean. Not committed or published.
- M13a: **Shelf VIII, Networks & Chance** (VIII.1–VIII.5 plus VIII.6 BONUS:): story, BRIDGE WALKER / PICK BOARD / POLYHEDRON PRESS / PASCAL TREE / DOOR SIM / TRAFFIC NETWORK toys, explanation pop-ups, Bench Demos, Forge Jobs, 19 CODEX cards, pins 51–56, 7 margin notes (coffee cup 8), John Nash cameo at VIII.6, and a 32-item Assay (`#/assay/8`). Coded SVG plates only; painted art is M13b. Tests: `tools/test_stage_m13a.py`. Not published.
- M1–M2: fixed zero-scroll stage and non-scrolling Vault Hub.
- M3: Chapter I lesson stage (story, toys, Bench Demos, Forge Jobs, opening and closing).
- M4: **The Assay** (`#/assay/1`, four tiers, 30 items), cutover to `index.html`, rebuilt offline service worker, living docs.
- M5: art regeneration complete. All 40 Chapter I story panels (I.1–I.4) and the Shelf I opening and closing plates regenerated individually at 4:3 (1152×864) and Lanczos-downscaled to 960×720, zero cropping, no sheets. Prompts and raw outputs under `production/art/ch1/`; second copies in the art backup on the bot's computer.

- M6a: **Shelf II, Algebra You Can See** (II.1–II.5): story, toys, explanation pop-ups, Bench Demos, Forge Jobs, CODEX cards, pins and a 32-item Assay (`#/assay/2`). Visual slots use coded SVG plates; painted art is M6b. Tests: `tools/test_stage_m6a.py`.
- M6b: painted Shelf II opening, closing and lesson thumbnails.
- M7a: **Shelf 0, Bench Check** (optional warm-up, never a gate): nine lessons 0.1–0.9 with toys, explanation pop-ups, Bench Demos, Forge Jobs, 18 CODEX cards, 9 pins, 9 margin notes and a 32-item Assay (`#/assay/0`). Coded SVG plates only at M7a; painted art added in M7b. Tests: `tools/test_stage_m7a.py`.
- M7b: painted Shelf 0 opening, closing and 9 lesson thumbnail plates (11 direct-size 4:3 plates, 1152x864 then Lanczos to 960x720, zero cropping, no sheets). Shelf 0 on the Vault Hub shows the painted opening hero and 9 painted thumbnails; each lesson's first story panel, the shelf opening and the closing show the painted plates, while the other story beats and the math diagrams stay crisp coded SVG. Prompts and raw outputs under `production/art/ch0/`; second copies in the art backup. Contact sheet: `tools/shots/m7b-ch0-art-contact.png`.
- M8a: **Shelf III, Line Meets Circle**: four lessons with toys, explanation pop-ups, Bench Demos, Forge Jobs, 14 CODEX cards, 6 pins, 5 margin notes and a 32-item Assay (`#/assay/3`). Coded SVG plates only; painted art is M8b. Tests: `tools/test_stage_m8a.py`.
- M8b: painted Shelf III opening, closing and 4 lesson thumbnail plates.
- M9a: **Shelf IV, One Clever Line** (IV.1–IV.5): story, toys (drag and construction canvases), explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 6 pins, 5 margin notes and a 32-item Assay (`#/assay/4`). Coded SVG plates only; painted art is M9b. Tests: `tools/test_stage_m9a.py`.
- M9b: Shelf IV painted art (opening, closing, 5 lesson thumbnails).
- M10a: Shelf V, The Spinning Circle (#/shelf/5/1 to 5, #/assay/5), coded plates at first; painted art added in M10b. Not published.
- M10b: painted Shelf V opening, closing and 5 lesson thumbnail plates (7 direct-size 4:3 plates, 1152x864 then Lanczos to 960x720, zero cropping, no sheets). Shelf V on the Vault Hub shows the painted opening hero and 5 painted thumbnails; each lesson's first story panel, the shelf opening and the closing show the painted plates, while the other story beats and the math diagrams stay crisp coded SVG. Prompts and raw outputs under production/art/ch5/; second copies in the art backup. Contact sheet: tools/shots/m10b-ch5-art-contact.png. Scenes use only Avi, Iris and Kit; Archie, the goalie and Shelf V's historical figures have no approved model sheets yet and are not shown. Not published.
- M11a: **Shelf VI, The Undo Machine** (VI.1 to VI.5, #/shelf/6/1 to 5, #/assay/6): story, toys (including the y = x mirror), explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 6 pins, 5 margin notes and a 32-item Assay. Coded SVG plates at first; painted art added in M11b. Tests: tools/test_stage_m11a.py. Not published.
- M11b: painted Shelf VI opening, closing and 5 lesson thumbnail plates (7 direct-size 4:3 plates, 1152x864 then Lanczos to 960x720, zero cropping, no sheets). Shelf VI on the Vault Hub shows the painted opening hero and 5 painted thumbnails; each lesson's first story panel, the shelf opening and the closing show the painted plates, while the other story beats and the math diagrams stay crisp coded SVG. Prompts and raw outputs under production/art/ch6/; second copies in the art backup. Contact sheet: tools/shots/m11b-ch6-art-contact.png. Scenes use only Avi, Iris and Kit; Archie, the chess inventor and king, Maurolico, Pascal, Napier, Briggs and Burgi have no approved model sheets yet and are not shown. The closing and VI.4 plates needed rerolls: the mirror in both is a tall leaning brass-framed glass pane, and the closing shows the two curves separated by a horizontal glowing line rather than the diagonal y = x line. Not published.

## Next
1. M5 done (Chapter I story panels and Shelf I plates). Still open from the art standards: chapter landing thumbnails and the later chapters' opening/closing art.
2. Not yet moved to the stage: the **Proof Log**; the admin console and archive pages still use the old styling.
3. Professor mode still needs a real passcode (placeholder hash).
4. Shelf V painted art (M10b). Chapters VI–IX, the Finale and The Master Stamp: planned, not built.
5. Shelf 0 owner review: `docs/CHAPTER-PLAN.md` says it has no Assay, score or plate; M7a adds a 4-tier Assay and Forge Job stars, and omits the first-launch CALIBRATE / SKIP offer, the Professor CONSOLE lights and `tpf.bench.v1` logging.

## Known caveats
- The old v1 lesson, toy, deck and checkride pages now redirect to the stage. Their old script files remain in the repo, unused and not precached.
- Proof Log entries already saved stay in the save file but have no screen until the log moves to the stage.
- `tools/test_v1.py` tests the old v1 pages and is retired; the stage suites replace it.
