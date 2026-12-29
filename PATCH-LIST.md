# PATCH LIST (open items, v2.7.0-full-course)

*Updated 2026-12-29 · owner: Alex Bucur · none of the open items below has been reviewed by Alex yet*

## Done
- [x] M1–M3: stage, Vault Hub, Chapter I lesson stage.
- [x] M4: The Assay, cutover to `index.html`, offline cache, living docs.
- [x] M5 to M15b: Shelf 0, Shelves I to IX and The Finale built, with painted opening, closing and thumbnail plates (113 plates).
- [x] Full-course release v2.7.0-full-course prepared (2026-12-24).

## Decisions waiting on Alex
- [ ] Assay draw counts and pass marks (4/5, 4/5, 2/3, 3/5): keep or tune from play.
- [ ] Proof Log: bring it to the stage, or retire it.
- [ ] Delete the unused v1 script and style files.

## Art
- [x] Regenerate at slot size with no cropping; opening and closing plates and thumbnails added for every shelf and the Finale (M5 to M15b).
- [ ] Replace `assets/art/cast/iris-examiner.jpg` (a sheet crop with stray numerals; the stage does not use it).
- [ ] Known v1 panel flaws are listed in `docs/ch1-ART-REVIEW.md`.

## Passcodes
- [ ] Professor mode: configure the Professor hash later.

## Content and engineering
- [ ] Admin console and archive on the stage.
- [x] Shelf 0, Chapters II–IX, the Finale and The Master Stamp.
- [ ] Generalise `gen_data.py`, `verify_math.py` and the stage tests beyond Chapter I.
- [ ] `gen_data.py` still builds from the v1 script sources; running it would bring back the old hero name and finale pointer. Update the sources before the next regeneration.
