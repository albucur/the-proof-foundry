# The Proof Foundry · Chapter I Art Review

Owner: Alex Bucur · Generated Sun Dec 13, 2026 (ET) · Folder: /workspace/proof-foundry-art-ch1/

## Generation count
- Model sheets: 2 (model-sheet-troublemakers-ch1.jpg, model-sheet-historical-ch1.jpg)
- Story sheets: 10 (9 LAB + 1 HISTORICAL-ONLY)
- Rerolls: 4 = 1 early lab-sheet-01 v1, rejected because I passed only 4 refs and had no Kit ref, so Kit came out as an Avram clone (raw-sheets/rejected/), plus 3 targeted reroll sheets A/B/C
- **Total successful GenerateImage calls: 16.** Another 3 calls failed with a 400 before generating (too many reference images, 7 per call), and nothing was produced.

## Reference policy actually used
- The generator rejects 7 refs per call, so LAB sheets used at most 4 refs: tpf-style-swatch-v2.jpg + avram-arena-drums.png + avram-bunk-stretch.png (both on every sheet with Avram) + model-sheets/lab-cast-composite-ch1.jpg. The composite is a PIL side-by-side of the approved Iris, Kit Lemma and Troublemakers model sheets, with no new generation.
- HISTORICAL-ONLY sheet: only model-sheet-historical-ch1.jpg, with "NO modern people, NO teenagers". No Avram refs and no lab cast refs.
- Every prompt carries the full NO-TEXT clause. Prompts are in prompts/.

## Model sheets
- Troublemakers: OK. Pattern-Jumper is a brass domino imp on spring legs, Zero-Divider is a brass ring gremlin with cracks, plus a group shot in the sunlit workshop. Kept flaw: on the sheet Ouro's tail ends in an arrow and he is not biting it. Story prompts still say "biting its own tail". Ouro appears only at ch1/f2/p7 and isn't redrawn until he's needed.
- Historical: OK. Euclid, the Pythagorean brotherhood, Hippasus drawing a square and its diagonal, and the ship. All adults, no text.
- Iris model sheet shows her hair in a messy high bun. Panels follow the approved sheet, not the script's "hair loose".

## Known systemic flaw
- In first-pass sheets the model often turned Kit into a second Avram. The rerolls fixed the worst story beats. A few panels still miss a secondary character (listed below). Avram's shirt sometimes switches to his canonical red long-sleeve, but his face, blue hair and apron stay consistent.

## Panel status (40)
| Panel | Type | Source sheet | Status |
|---|---|---|---|
| ch1/f1/p1 | LAB | lab-sheet-01 | OK |
| ch1/f1/p2 | LAB | lab-sheet-01 | KEPT minor flaw: Avram not visible (Kit + Pattern-Jumper + machine only). |
| ch1/f1/p3 | LAB | lab-sheet-01 | OK |
| ch1/f1/p4 | LAB | lab-sheet-01 | OK |
| ch1/f1/p5 | LAB | lab-sheet-02 | OK |
| ch1/f1/p6 | LAB | reroll-sheet-A | REROLLED (sheet A): original showed Avram, not Kit, clutching his head. Fixed. |
| ch1/f1/p7 | LAB | lab-sheet-02 | OK |
| ch1/f1/p8 | LAB | reroll-sheet-A | REROLLED (sheet A): original had a duplicate blue-haired figure on the beam. Fixed: Pattern-Jumper on ledge, tiny coffee cup on high ledge beside him (visible but small; not fully behind a tag). Avram wears his canonical red long-sleeve, not the work shirt. Kit present. |
| ch1/f1/p9 | LAB | reroll-sheet-A | REROLLED (sheet A): original had no Pattern-Jumper and no chord disc. Fixed. |
| ch1/f1/p10 | LAB | reroll-sheet-A | REROLLED (sheet A): original showed Iris holding the cracked plate. Fixed: Avram counts the glowing disc regions with Iris + Kit. Avram in his red long-sleeve. |
| ch1/f2/p1 | LAB | lab-sheet-03 | OK |
| ch1/f2/p2 | LAB | reroll-sheet-B | REROLLED (sheet B): original showed Avram under the scroll. Fixed: Kit under the scroll, Pattern-Jumper, Avram spinning a puck. |
| ch1/f2/p3 | HISTORICAL-ONLY | hist-sheet-01 | OK |
| ch1/f2/p4 | LAB | lab-sheet-04 | OK |
| ch1/f2/p5 | LAB | lab-sheet-04 | OK |
| ch1/f2/p6 | LAB | lab-sheet-04 | OK |
| ch1/f2/p7 | LAB | lab-sheet-04 | KEPT minor flaw: Avram wears an indigo hoodie (Iris's colours) instead of his apron look. |
| ch1/f2/p8 | LAB | lab-sheet-05 | KEPT minor flaw: Kit holds the glowing orbs; Pattern-Jumper not visible juggling. |
| ch1/f2/p9 | LAB | reroll-sheet-B | REROLLED (sheet B): original had Pattern-Jumper and no Avram. New: Kit pins the brass tag, Iris arms folded. Kept flaw: Avram still not in panel. |
| ch1/f2/p10 | LAB | lab-sheet-05 | KEPT minor flaw: Avram not visible (Iris + Kit at the shelf with the plate and mallet). |
| ch1/f3/p1 | HISTORICAL-ONLY | hist-sheet-01 | KEPT minor flaw: shown in daylight, not at night (HISTORICAL-ONLY). |
| ch1/f3/p2 | HISTORICAL-ONLY | hist-sheet-01 | OK |
| ch1/f3/p3 | LAB | lab-sheet-05 | OK |
| ch1/f3/p4 | LAB | lab-sheet-06 | OK |
| ch1/f3/p5 | LAB | lab-sheet-06 | OK |
| ch1/f3/p6 | LAB | lab-sheet-06 | OK |
| ch1/f3/p7 | LAB | lab-sheet-06 | OK |
| ch1/f3/p8 | LAB | lab-sheet-07 | OK |
| ch1/f3/p9 | HISTORICAL-ONLY | hist-sheet-01 | OK. Ship with lone figure at the rail; no drowning, no one in the water (LEGEND overlay is UI). |
| ch1/f3/p10 | LAB | lab-sheet-07 | OK |
| ch1/f4/p1 | LAB | reroll-sheet-B | REROLLED (sheet B): original showed Avram carrying the slab. Fixed: Kit carries the notched checkered slab + domino crate, Iris on bench. |
| ch1/f4/p2 | LAB | reroll-sheet-B | REROLLED (sheet B): original showed Avram, not Kit. Fixed: Kit among dominoes. Kept flaw: a small background figure looks like a second Kit where the Pattern-Jumper should cheer; dominoes are plain wood-ivory. |
| ch1/f4/p3 | LAB | lab-sheet-08 | OK |
| ch1/f4/p4 | LAB | lab-sheet-08 | OK |
| ch1/f4/p5 | LAB | lab-sheet-08 | OK |
| ch1/f4/p6 | LAB | lab-sheet-08 | KEPT minor flaw: Kit waves beside the domino contraption; Avram not visible. |
| ch1/f4/p7 | LAB | reroll-sheet-C | REROLLED (sheet C): original had no Zero-Divider. Fixed: Zero-Divider with cracks, Kit pushing the chalkboard. |
| ch1/f4/p8 | LAB | reroll-sheet-C | REROLLED (sheet C): original showed a duplicate Avram. New: Avram points the stylus at the board, Iris holds the mallet on her shoulder. Kept flaw: Zero-Divider not in panel. |
| ch1/f4/p9 | LAB | lab-sheet-09 | KEPT ORIGINAL (sheet 09). The reroll put an unknown dark-haired teen in place of Kit, so it wasn't used. Kept flaws: Kit not in panel, and the scroll shows faint doodles (no legible text). |
| ch1/f4/p10 | LAB | reroll-sheet-C | REROLLED (sheet C): original had no Kit. Fixed: Iris shows a subtle half-smile with the mallet lowered, Avram and Kit beside her, and four gold plates. |

## Output
- cropped/ch1/f1..f4/p1..p10.jpg: 576×432, JPEG q80, about 42–60 KB
- cropped/cast/: iris-default, iris-examiner, kit-lemma, avram, pattern-jumper, zero-divider, ouro, troublemakers-ch1-group (480 px wide)
- contact-sheets/ch1-lesson-I1..I4-contact.jpg (labels in margins only)
- Unused reroll panel and rejected sheet: raw-sheets/rejected/
- Crop tool: crop_sheet.py (auto-detects white gutters, then centre 4:3 crop)

## Reroll reserve left
None. I stopped at the 3-reroll cap. If Alex wants more fixes, the next candidates are ch1/f2/p9 and ch1/f4/p8–p9 (missing Avram, Zero-Divider or Kit), then ch1/f4/p2 (stray mini-Kit).
