# ART PIPELINE · The Proof Foundry

*Updated 2026-12-24 · owner: Alex Bucur · everything here was used to make the 40 Chapter I panels and 8 cast portraits. Source files live in `production/art/` (see `production/README.md`).*

## Current rules (2026-12-24; these win over anything below)
- **Generate directly at the slot's exact aspect ratio**, sharp at 2× the displayed size. **Never crop**, and never generate 2×2 or multi-panel sheets.
- **Chapter framing:** every chapter has opening and closing art; chapter landing views use whole, proportionally scaled thumbnails of story scenes. Slot list: `docs/ART-PLAN.md`.
- **Typography:** no lettering is painted into art. Text laid over art is coded and at least 16 px on screen.
- **Character kit is strict:** one face, one age, one build per character across every image; check each image against the kit and reroll on drift.
- **Precision diagrams:** all math visuals are coded SVG/KaTeX, computed from real geometry, never cartoonish. If a diagram cannot be made right it is left out.
- **The player character** is named by the player (default "Avi"); prompts and alt text never hardwire a name into the app. Ice hockey is the primary tie-in.
- Next step (M5): regenerate art under these rules. The current Chapter I panels predate them.

## History: how the Chapter I art was made (superseded method)
The sheet-and-crop steps below are a record of the 2026-12-13 art. Do not follow §2 and §3 for new art where they mention sheets, grids or cropping.

## 0. Rules (from `docs/WORKFLOW-RULES.md` rule 11)
- **Style:** "Chalk & Brass Foundry", painted anime / game-cinematic, **bright, high-key, sunlit** (golden-hour sandstone, honey-oak benches, polished brass shelves, royal-indigo chalk wall, star-chart dome). Warm/cool contrast; **never dark, murky or muddy**. The approved look is `production/art/swatch/tpf-style-swatch-v2.jpg` (also `refs/`). Swatch **v1 was rejected as too dark**; v2 is approved. Teen-appropriate, no violence.
- **No text, numbers, letters or logos** inside any generated image. Every board, scroll, tablet, display and plaque is **blank**. Exact geometry and all math is overlaid later as coded SVG/KaTeX, never painted.
- **Lab sheets** (modern cast) = swatch + **Avram refs** + **cast composite**. **Historical-only sheets** = only the historical model sheet (no Avram refs, no lab cast) and the prompt says **"NO modern people, NO teenagers"**. Historical figures never appear in lab sheets except in the hologram/keeper roles in the cast bible.
- **Only Avram has blue hair.** Iris is female, about 17, black hair in a bun, indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear. Kit Lemma is about 19, light-brown hair, oversized tan canvas apron, singed eyebrows, and must look nothing like Avram. The Pattern-Jumper = brass domino imp on spring legs; Zero-Divider = brass ring gremlin with cracks; Ouro = coiled brass serpent.
- **Max 4 reference images per generator call** (calls with more than that are rejected and nothing is produced). Use the **cast composite** to carry several characters in one image.
- **Dual backup** every approved image: `production/art/` in the repo plus a second copy on your own computer/store.
- **Privacy:** only stylised/generated character art goes in this public repo. Never a photograph of a real person. If Alex gives you real photos to help with likenesses, keep them private (outside the repo).

## 1. Inputs you need
| Input | Where |
|---|---|
| Style swatch v2 | `production/art/swatch/tpf-style-swatch-v2.jpg` (= `refs/tpf-style-swatch-v2.jpg`) |
| Avram canonical refs (cartoon art) | `refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png` |
| Cast model sheets (approved) | `production/art/ch1/model-sheets/`: `model-sheet-avram.jpg`, `model-sheet-iris.jpg`, `model-sheet-kit-lemma.jpg`, `model-sheet-troublemakers-ch1.jpg`, `model-sheet-historical-ch1.jpg` (also `refs/` for the first three) |
| Cast composite (one image carrying Iris + Kit + Troublemakers) | `production/art/ch1/model-sheets/lab-cast-composite-ch1.jpg` |
| Prompts that worked | `production/art/ch1/prompts/` (`lab-sheet-01..09`, `hist-sheet-01`, `reroll-sheet-A/B/C`, two model-sheet prompts); first line `PANELS:` maps the four panels, then `REFS:`, then `PROMPT:` |
| Raw outputs, contact sheets, review | `production/art/ch1/raw-sheets/` (incl. `rejected/`), `contact-sheets/`, `ch1-ART-REVIEW.md` |
| Crop + composite tools | `production/art/tools/crop_sheet.py`, `crop_from_prompt.py`, `make_composite.py` |
| Cast/character descriptions | `docs/CAST-BIBLE.md`, `docs/plans/src/c_common.py` (`CAST`, `STYLE`) |

Image generation tool: any text-to-image tool that accepts a prompt, `aspect_ratio "4:3"` and up to 4 reference image paths (Chapter I used `generateImage({description, reference_image_paths, aspect_ratio:"4:3"})`). Prompts are long (500+ words); keep them verbatim.

## 2. Step by step
1. **Script first.** Each panel in the approved script has an image prompt (see `docs/plans/ch1-script.md`). Group panels into sheets of **four** (2×2). Put panels with the same cast and setting together; keep historical-only panels on their own sheets.
2. **Model sheets for any new character** (only after Alex approves the cast). 2×2 model sheet: full body, close-up, expression variants, plus one of a unified look. Look at it once; reject and redo if the look drifts. Save to `production/art/<chapter>/model-sheets/`.
3. **Cast composite.** `python3 production/art/tools/make_composite.py OUT.jpg SHEET1.jpg SHEET2.jpg …` pastes approved sheets side by side into one image so one reference slot carries several characters.
4. **Write the prompt file** `production/art/<chapter>/prompts/<sheet>.txt` with the first line `PANELS: ch2/f1/p1, ch2/f1/p2, ch2/f1/p3, ch2/f1/p4` (upper-left, upper-right, lower-left, lower-right), then `REFS:` (repo-relative paths, ≤ 4), then `PROMPT:` and the text. Use the templates in §3.
5. **Generate** with the refs listed. Save the raw 2×2 sheet to `production/art/<chapter>/raw-sheets/<sheet>.jpg` immediately (backup #1) and copy to your second backup (#2).
6. **Look once** at the sheet (a montage of several sheets is cheaper than separate looks). Check per panel: right cast present, ONLY Avram has blue hair, Iris reads female, no text/numbers anywhere, no stray extra characters, hands/faces sane, mood bright. Note each flaw.
7. **Crop:** `python3 production/art/tools/crop_from_prompt.py <sheet> --chapter ch1` (finds the white gutters, trims each quadrant to a centred 4:3 crop, resizes to **576×432 JPEG q80**, writes `assets/art/<panel id>.jpg`). Re-cropping `lab-sheet-01` reproduces the shipped panels byte for byte.
8. **Contact sheet** per lesson (all panels in order) for the review, and **write the art review** (`ch1-ART-REVIEW.md` format): generation count, refs policy actually used, per-sheet verdict, kept flaws, reroll candidates.
9. **Rerolls** (targeted): new prompt file `reroll-sheet-X.txt` with the panels to fix, same refs; keep rejected raws in `raw-sheets/rejected/`. Budget these; check usage first (rule 7).
10. **Dual backup + docs:** copy everything under `production/art/<chapter>/` to both backups; update `docs/PATCH-LIST.md` and the art review.
11. **Wire in:** panel ids and `alt` text come from the script sources; run `tools/gen_data.py`, `tools/gen_sw.py` and the QA gate (the tests check every panel image exists, loads and fits).

## 3. Prompt templates (copy and fill the ALL-CAPS slots)
**Lab story sheet** (refs: swatch, both Avram refs, cast composite):
```text
PANELS: chN/fK/p1, chN/fK/p2, chN/fK/p3, chN/fK/p4
REFS:
refs/tpf-style-swatch-v2.jpg
refs/avram-arena-drums.png
refs/avram-bunk-stretch.png
production/art/chN/model-sheets/lab-cast-composite-chN.jpg

PROMPT:
Story sheet for an illustrated math adventure set in The Foundry, a bright sunlit forge-observatory workshop (sandstone walls, honey-oak workbenches, polished brass Proof Vault shelves, royal-indigo chalk wall, star-chart dome) matching the style swatch reference: high-key, airy, brightly lit like the swatch. Layout: a 2x2 grid of four separate equal-size illustration panels on one 4:3 landscape sheet, separated by clean thin straight white gutters (a thin white cross dividing the four quadrants) and a thin white outer border; each panel is its own complete 4:3 scene. Faces large and readable even when the panel is small; keep the lower third of every panel calm and uncluttered. Characters (keep each one consistent with its reference; never duplicate a character within a panel): AVRAM = Avram, a teenage boy: SAME face, age, skin and hair as the two Avram reference images (lean face, tan-olive skin, swept dark hair with a bright blue top, dark brows); lab look: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a small roll of white hockey tape clipped to the apron strap. Avram is the ONLY character with blue hair. IRIS = Iris, an older teen girl (about 17) exactly as the left character in the cast reference sheet: dark hair in a messy high bun, indigo hoodie with chalk dust on the sleeves, dark trousers, brass stylus behind one ear, practical boots, no glasses, no clipboard; dry deadpan expression. KIT = Kit Lemma, a lanky young man (about 19) exactly as the middle character in the cast reference sheet: tousled light-brown hair, fair skin, cream shirt, oversized tan canvas apron with chalk sticks poking out of every pocket, slightly singed eyebrows. Kit looks completely different from Avram (NO blue hair, taller and older). [ADD ONE LINE PER OTHER CHARACTER, e.g. PJ = The Pattern-Jumper, a knee-high spring-legged imp built of polished brass dominoes]. Panel one (upper left): SCENE. Cast: WHO, EXPRESSION. Panel two (upper right): SCENE. Cast: … Panel three (lower left): … Panel four (lower right): … Style: match the reference style swatch exactly: bright, clean painted anime / game-cinematic Chalk & Brass Foundry look; sunlit golden-hour sandstone and honey-oak workshop, royal-indigo chalk wall with glowing chalk-white lines, gleaming polished brass shelves and instruments; high-key bright lighting, crisp readable details, vivid but warm colours, NEVER dark, murky or muddy. Every board, display, tag, scroll and plaque is blank. Teen-appropriate. Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text, NO logos anywhere in the image.
```
**Historical-only story sheet** (refs: ONLY the historical model sheet; no Avram, no lab cast):
```text
PANELS: chN/fK/p3, chN/fK/p5, …
REFS:
production/art/chN/model-sheets/model-sheet-historical-chN.jpg

PROMPT:
Historical-only story sheet, SETTING AND ERA. NO modern people, NO teenagers, no modern clothing; only the ancient adult figures from the historical model sheet reference. Layout: a 2x2 grid of four separate equal-size illustration panels on one 4:3 landscape sheet, separated by clean thin straight white gutters (a thin white cross dividing the four quadrants) and a thin white outer border; each panel is its own complete 4:3 scene. Faces large and readable even when the panel is small; keep the lower third of every panel calm and uncluttered. Panel one (upper left): … [four scenes]. [Name each historical figure and the look that must match the model sheet.] Painted anime / game-cinematic style with warm golden light, bright, crisp and clear, never muddy; every scroll and tablet blank. Teen-appropriate, no violence, no one in the water. NO modern people, NO teenagers. Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text, NO logos anywhere in the image.
```
**Historical model sheet** (style swatch only): "Historical character model sheet for an ancient-history scene set. NO modern people, NO teenagers, no modern clothing, no anime schoolkids. Layout: a 2x2 grid of four separate equal-size illustration panels on one 4:3 landscape sheet, separated by clean thin straight white gutters (a thin white cross dividing the four quadrants) and a thin white outer border; each panel is its own complete 4:3 scene. Faces large and readable even when the panel is small; keep the lower third of every panel calm and uncluttered. Panel one: FIGURE, era, clothing, props (blank), setting … Absolutely NO labels, NO captions, NO words, NO letters, NO numbers, NO text, NO logos anywhere in the image." with `REFS: tpf-style-swatch-v2.jpg (style only; no cast refs)`.
**Lab model sheet for a new character:** `REFS:` swatch only (plus any cast sheet for style continuity); ask for 4 panels: full-body turnaround pose, large face close-up, two expressions/props; state age, hair, clothes, accessories, "NO blue hair" unless it is Avram; end with the NO-TEXT clause.

## 4. Lessons learned in Chapter I (16 successful generations)
- Passing too few refs: the first `lab-sheet-01` had no Kit ref, so Kit came out as an Avram clone (kept as `raw-sheets/rejected/lab-sheet-01-v1-rejected.jpg`). Fix = the cast composite.
- Calls with too many reference images fail before generating anything; stay at ≤ 4.
- Ask for "never duplicate a character within a panel"; extra mini-figures still appear sometimes (see the review).
- Put the lower third of each panel in the "calm and uncluttered" clause so captions have room.
