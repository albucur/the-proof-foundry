# production/plan-docs/ · gate-document generators (optional)

*Dated 2026-12-13.* These Python scripts (python-docx, `pip install -r requirements-docs.txt`) built the review documents Alex approved: the **M0 proposal** (`m0-generator/`) and the **Chapter I script and checkride plan** (`ch1-plan-generator/`). The Markdown versions you can read directly are in `docs/plans/` and `docs/`; use these generators only if you want to produce a .docx/.pdf gate document for the next milestone.

- `m0-generator/`: `gen_lib.py` (document helpers: header/footer, tables, callouts), `gen_part1..4.py` (each imports the previous one). Run `cd production/plan-docs/m0-generator && python3 gen_part4.py` to write `The-Proof-Foundry-M0-Proposal.docx` into that folder.
- `ch1-plan-generator/`: `build_docx.py`, `render_md.py`, `make_md.py`, `gen_lib.py`. They import the Chapter I content from `docs/plans/src/` (copy or symlink `c_*.py` next to them, or add that folder to `sys.path`) and write the .docx/.md beside themselves. The math-verification summary text they quote is `verify_ch1_math_report.txt`. These are history/templates; adapt them for the next chapter's plan rather than running them unchanged.
- Convert .docx to .pdf with LibreOffice (`soffice --headless --convert-to pdf …`) if it is installed.
