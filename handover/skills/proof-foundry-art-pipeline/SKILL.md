---
name: proof-foundry-art-pipeline
description: >-
  Use when generating, cropping, reviewing or backing up art for The Proof
  Foundry (model sheets, 2x2 story sheets, panel crops, rerolls). Holds the
  reference-image rules and the prompt/crop/backup procedure.
---
# The Proof Foundry: art pipeline

Authoritative detail: `docs/ART-PIPELINE.md` and `production/README.md` in the repo (`albucur/the-proof-foundry`). Approved Chapter I prompts, model sheets and raw sheets are under `production/art/ch1/`.

## Rules
- Style swatch v2 (`production/art/swatch/tpf-style-swatch-v2.jpg`) is the look: bright, high-key Chalk & Brass Foundry. Swatch v1 was rejected as too dark.
- **Lab sheets:** swatch + both Avram refs (`refs/avram-*.png`) + the cast composite. **Historical-only sheets:** only the historical model sheet; prompt includes "NO modern people, NO teenagers"; no Avram refs.
- **At most 4 reference images per generator call**; use `production/art/tools/make_composite.py` to pack several characters into one.
- **No text, numbers or logos** in panels (every prompt ends with the full NO-TEXT clause). Math is coded SVG/KaTeX.
- Only Avram has blue hair. Iris: female, about 17, black hair in a bun, indigo hoodie. Kit Lemma looks nothing like Avram.
- **Dual backup** of all art (repo `production/art/` + a second copy on your computer).
- Public repo: stylised art only, never real photographs of real people.

## Procedure
Write `production/art/<ch>/prompts/<sheet>.txt` (first line `PANELS: ch2/f1/p1, …`, then `REFS:` ≤ 4, then `PROMPT:`) → generate (4:3) → save raw sheet to `raw-sheets/` → look once → `python3 production/art/tools/crop_from_prompt.py <sheet> --chapter <ch>` (576×432 q80 into `assets/art/`) → contact sheet + art review → targeted rerolls → backups → `tools/gen_data.py`, `tools/gen_sw.py`, QA gate. Check subscription usage before big batches; use small batches when it is high.
