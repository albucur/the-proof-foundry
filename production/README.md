# production/ · art pipeline and plan-document sources

*Dated 2026-12-13.* Nothing in this folder is served or precached by the site (`sw.js` skips `production/`). It exists so another bot can continue the art and planning work.

| Path | Contents |
|---|---|
| `art/swatch/` | `tpf-style-swatch-v2.jpg` (approved) and `v1` (rejected: too dark) |
| `art/ch1/prompts/` | Every prompt used for Chapter I (`lab-sheet-01..09`, `hist-sheet-01`, `reroll-sheet-A/B/C`, two model-sheet prompts). First line `PANELS:` → crop mapping |
| `art/ch1/model-sheets/` | Approved model sheets: Avram, Iris, Kit Lemma, Troublemakers, Historical, plus `lab-cast-composite-ch1.jpg` |
| `art/ch1/raw-sheets/` | The raw generated 2×2 sheets (≈ 0.5 MB each) incl. rerolls and `rejected/` |
| `art/ch1/contact-sheets/` | One contact sheet per lesson for review |
| `art/ch1/ch1-ART-REVIEW.md` | Review: counts, reference policy, per-sheet verdicts, flaws |
| `art/tools/crop_sheet.py` | Core 2×2 → four 576×432 q80 panels (gutter detection) |
| `art/tools/crop_from_prompt.py` | `python3 production/art/tools/crop_from_prompt.py lab-sheet-01` → `assets/art/ch1/f1/p1..p4.jpg` (verified byte-identical to the shipped panels) |
| `art/tools/make_composite.py` | Side-by-side cast composite (the generator takes ≤ 4 refs per call) |
| `plan-docs/` | Python (python-docx) generators for the M0 proposal and Chapter I plan .docx files; see `plan-docs/README.md` |

Full procedure: `docs/ART-PIPELINE.md`. The two Avram canonical refs and the three cast model sheets also sit in `refs/` at the repo root. **Excluded on purpose:** the finished panels are not duplicated here (they are in `assets/art/`); no real photographs of real people are in this repo (see `handover/OWNER-MUST-SUPPLY.md`).
