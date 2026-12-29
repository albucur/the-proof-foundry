---
name: proof-foundry-art-pipeline
description: >-
  Use when generating, reviewing or backing up art for The Proof Foundry (model
  sheets, single-panel story art, opening/closing plates, thumbnails, rerolls).
  Holds the reference-image rules, the no-crop direct-size generation rule, and
  the backup procedure.
---
# The Proof Foundry: art pipeline

Authoritative detail: `docs/ART-PIPELINE.md` ("Current rules"), `docs/ART-PLAN.md`, and `production/README.md` in the repo (`albucur/the-proof-foundry`). Approved Chapter I prompts, model sheets and raw outputs are under `production/art/ch1/`; later shelves keep prompts and raw outputs under `production/art/<ch>/`.

## Rules
- **NEVER crop art and never generate multi-panel (2×2) sheets to crop.** Generate every image directly at the exact aspect ratio and slot size, crisp at 2× Retina where displayed (current plates: 4:3, generated at 1152x864 and Lanczos-downscaled to 960x720).
- **Every chapter has opening and closing art**, and every lesson on a chapter landing view has a proper thumbnail.
- Style swatch v2 (`refs/tpf-style-swatch-v2.jpg`, also `production/art/swatch/tpf-style-swatch-v2.jpg`) is the look: bright, high-key Chalk & Brass Foundry. Swatch v1 was rejected as too dark.
- **Lab scenes:** swatch + both Avram canonicals (`refs/avram-arena-drums.png`, `refs/avram-bunk-stretch.png`) + the cast composite. **Historical-only scenes:** only the historical model sheet; prompt includes "NO modern people, NO teenagers"; no Avram refs.
- **At most 4 reference images per generator call**; use `production/art/tools/make_composite.py` to pack several characters into one.
- **No text, numbers or logos** in art (every prompt ends with the full NO-TEXT clause). Math visuals are precise coded SVG/KaTeX, never cartoonish.
- Only Avram has blue hair. Iris: female, about 17, black hair in a bun, indigo hoodie. Kit Lemma looks nothing like Avram. Characters without approved model sheets (Archie, historical figures) are not painted; show only Avi, Iris and Kit.
- **Dual backup** of all art (repo `production/art/` + a second copy on your computer). On a new account, the repo's `production/art/` is the copy you start from.
- No real photographs of real people in the repo.

## Procedure
Write `production/art/<ch>/prompts/<panel>.txt` (slot size, `REFS:` ≤ 4, `PROMPT:`) → generate directly at the exact slot aspect ratio and resolution → downscale to slot size if generated at 2× → save into `assets/art/<ch>/` and the backup copy → look once (contact sheet) → targeted rerolls only for clear rule violations → wire into the stage → `python3 tools/gen_sw.py` → QA gate. Check subscription usage before big batches; use small batches when it is high.
