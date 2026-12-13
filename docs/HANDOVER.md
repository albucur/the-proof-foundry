# HANDOVER · The Proof Foundry (zero-start)

*Dated 2026-12-13 · release v1.1.2 · owner: Alex Bucur · written for a bot that knows nothing about this project and has no access to the previous bot's computer, storage or chat history.*

Everything needed to continue is in this repo. Read `READ-ME-FIRST.md` (workflow rules box) and `STATUS.md` first. The rules are **non-negotiable**: `docs/WORKFLOW-RULES.md`.

## 1. What the app is
- **The Proof Foundry**: an interactive, offline-capable, iPad-first course in mathematical thinking, elegance and proof for **Avram** (a teen; full teen level, never talked down to). Static site: plain HTML/CSS/vanilla JS, a global `TPF` namespace with IIFE modules, no bundler, no CDN.
- Sister app: *Build the Suit* (physics, `albucur/physics-workshop`), whose workflow, UX patterns and QA this project inherits.
- **Live:** https://albucur.github.io/the-proof-foundry/index.html · **Repo:** `albucur/the-proof-foundry` (public) · GitHub Pages from `main` root, `.nojekyll`.
- **Concept** (details in `docs/CONCEPT-AND-STYLE.md`): "Dual Core" per chapter (Core 1 = a familiar school tool reframed as theorem/proof; Core 2 = a stretch into pure wonder). Setting: **The Foundry**, a hillside forge-observatory. Artifact: **The Proof Vault** with nine bare shelves, one per chapter; a theorem Avram proves earns a gold THEOREM VAULTED plate, tested by Iris's Break-It Hammer. Broken conjectures are pinned on **The Scrap Heap** with their killer counterexample. Checkride = **IRIS ASKS** (tiers Sketch → Workbench → Theorem → The Book).
- **Status:** Chapter I is live; see `STATUS.md`. Chapters II–IX, the Finale and Chapter 0 · Bench Check are planned (`docs/CHAPTER-PLAN.md`, `docs/CHAPTER-0-BENCH-CHECK.md`) but nothing is built until Alex approves a plan.

## 2. Repository map
| Path | What |
|---|---|
| `READ-ME-FIRST.md`, `STATUS.md`, `README.md`, `CHANGES.md`, `PATCH-LIST.md` | Living docs (keep current every release) |
| `index.html`, `toys.html`, `checkrides.html` | Hub (The Vault), all toys, all checkrides |
| `chapters/ch1/` | Chapter I: `index.html` overview (`chapter.js`), `f1..f4/` lessons (`index.html`, `lesson.js`, generated `story.js`, `toys.js`, `field.js` = Forge Job), `ride.html` + `ride-data.js` (IRIS ASKS item bank), `ch1.css` (lesson/story layout, `--story-chrome`), `ch1lib.js` (`TPF.lessonPage(k)`) |
| `assets/js/` | Engine: `chapters.js` (`TPF.BUILD`, SHELVES, TIERS, REQ gates, header API `TPF.header/setHeader`, rng), `store.js` (progress, key `tpf.v1`), `save.js` (`TPF1.<base64url>.<crc32>` save codes), `admin.js` + `admin-hashes.js` (modes, hashes only), `icons.js` (`TPF.icon(name)`), `math.js` (KaTeX), `ride.js` + `ride-config.js` + `ride-splash.js`, `deck.js` / `decktab.js` / `deck-data.js` (CODEX), `vault-data.js`, `hub.js`, `toys-page.js`, `checkrides-page.js` |
| `assets/css/` | `shared.css` (navy palette variables, header, buttons), `hub.css`, `ride.css`, `deck.css`, `admin.css` |
| `assets/art/ch1/fK/pN.jpg` | 40 story panels, 576×432 JPEG q80. `assets/art/cast/` = 8 cast portraits |
| `assets/vendor/katex/` | Vendored KaTeX (JS, CSS, fonts); never load it from a CDN |
| `data/ch1/*.json` | JSON mirrors of lessons, CODEX, vault, proof log (generated) |
| `admin/`, `deck/`, `archive/` | Console (passcode-gated), CODEX deck view, records archive (`records.js` generated) |
| `sw.js` | Generated service worker (cache `tpf-vX.Y.Z`). Never hand-edit; run `tools/gen_sw.py` |
| `tests/verify_math.py` | sympy + networkx verification of every answer key |
| `tools/` | `gen_data.py`, `gen_sw.py`, `inject_hashes.py`, `export_items.js`, `check_tex.js`, `overflow.js`, `contrast.js`, `test_v1.py`, `package_release.py`, `setup_fresh_box.sh` |
| `docs/` | Plans and rules (index: `docs/README.md`). `docs/plans/src/c_*.py` are the **sources of truth** for Chapter I content |
| `refs/` | Model sheets (Avram, Iris, Kit) + style swatch v2 + the two Avram canonical refs (cartoon art) used for generation |
| `production/art/` | Art pipeline: prompts, model sheets, raw sheets, contact sheets, swatches v1/v2, crop and composite tools (`production/README.md`) |
| `production/plan-docs/` | Generators for the .docx/.pdf gate documents (optional) |
| `handover/` | Onboarding prompt, owner-supplied items list, publish prompt template, installable skills |

**Not precached by `sw.js`:** `refs/`, `docs/`, `tools/`, `tests/`, `production/`, `handover/` (`SKIP_DIRS` in `tools/gen_sw.py`), so the big art folders never reach the iPad.

## 3. Set up a fresh Linux box (exact commands)
Needs: Python 3.11+ (verified on 3.13), Node ≥ 20 (verified on v24), git, ~1.5 GB disk, network for the first install. No root needed unless Chromium reports missing system libraries.
```bash
git clone https://github.com/albucur/the-proof-foundry.git && cd the-proof-foundry
bash tools/setup_fresh_box.sh          # creates .venv, pip install -r requirements.txt (+ requirements-docs.txt), playwright install chromium
. .venv/bin/activate
# if Chromium fails to start for missing libs (needs root once):  python -m playwright install-deps chromium
python3 -m http.server 8000            # optional: browse http://localhost:8000/index.html
```
Pinned versions: `sympy==1.14.0`, `mpmath==1.3.0`, `networkx==3.7`, `playwright==1.64.1` (+ greenlet, pyee, typing_extensions), `pillow==13.0.0`; optional `python-docx==1.2.0`, `lxml==6.2.1`. `package.json` has no dependencies (KaTeX is vendored); Node only runs the QA scripts.

## 4. QA gate (must be 100% green before any package)
```bash
node tools/export_items.js                    # refresh tools/items.json (gitignored) from the live item bank
python3 tests/verify_math.py                  # expect: 13,640 passed, 0 failed
node tools/check_tex.js tools/out-tex.json    # expect: checked 166 bad 0
python3 tools/test_v1.py                      # expect: 2,335 passed, 0 failed (2,331 without TPF_DEMO_CHECK, see below); exit 0 only if all pass; run in the background
python3 tools/test_v1.py --ui                 # fast subset while iterating on layout
```
What `test_v1.py` covers: 4 viewports (1024×768, 1180×820, 768×1024, 1440×900) online and offline with zero horizontal overflow, zero external requests, zero `.katex-error`; walkthroughs of every lesson, toy, Forge Job, checkride, save/restore and modes; the **fit gate** (every story panel at 1024×690 and 1180×740: no page scroll, nav row in view, dialogue fits); the icon-on-every-tab check; the WCAG AA contrast audit (`tools/contrast.js`); the shipped-Demo-hash check; and greps over every text file for banned copy, secrets, the banned owner pseudonym and calculus vocabulary in chapters.
**Demo-hash check:** supply the real Demo passcode (ask Alex) only as an environment variable for that run: `TPF_DEMO_CHECK='…' python3 tools/test_v1.py`. Without it the 4 Demo-hash checks are skipped (printed as SKIP, not a failure) and the total is **2,331**. Never put the passcode in a file or a log.
`tools/test_v1.py` replaces `assets/js/admin-hashes.js` with random dev hashes during the run and restores the shipped file at the end; if a run is killed, restore it from the release archive (`git checkout assets/js/admin-hashes.js` in a clone).

## 5. Data formats
- **Chapter I content source:** `docs/plans/src/c_l12.py`, `c_l34.py` (lessons L1..L4 as Python dicts: `panels`, `toy`, `forge`, `plate`, `log`, `margin`, `codex`), `c_checkride.py`, `c_extra.py` (Scrap Heap pins, vault ledger), `c_common.py` (cast descriptions, style string, speakers). `python3 tools/gen_data.py` is idempotent and writes the generated files below. **Do not hand-edit generated files.**
- **`data/ch1/lessons.json`**: list of 4 lesson objects `{num, code, title, hook, core, panels[10], toy{name,hook,archetype,goal,controls[],missions[4],par,failure,breakrule,hookspec}, forge{title,time,setting,inputs,tasks[],scoring,verify}, plate{title,stmt,online,offline,stmt_html}, log[], margin[], codex[]}`. `codex.json`: cards `{id,ch,sub,kind,title,badges[],plain,eq,sym,who,…_raw}`. `vault.json`: `{pins[{n,lesson,claim,killer,tex_claim,tex_killer}], plates[]}`. `prooflog.json`: `[{lesson,v,tag,html}]`.
- **`chapters/ch1/fK/story.js`** sets `window.TPF_LESSON` = one lesson object; each panel is `{id:"ch1/f1/p1", n, sheet:"LAB"|"HISTORICAL-ONLY", alt, img:"assets/art/ch1/f1/p1.jpg", caps:[{s:"n|v|a|f", who, t}], cup}` (`s` = speaker style: n console, v Iris, a Avram, f Kit; `cup` marks the one hidden coffee cup per chapter).
- **`assets/js/deck-data.js`** `window.TPF_DECK` (CODEX cards, LITE/DEEP), **`vault-data.js`** `window.TPF_VAULT`, **`archive/records.js`** `window.TPF_RECORDS`, **`tools/out-tex.json`** (every TeX string, checked by `check_tex.js`): all generated by `gen_data.py`.
- **`chapters/ch1/ride-data.js`** `TPF_RIDE_DATA`: 30 items `{id, tier:T1..T4, fmt, core, nc, heavy?, adv?, gen(R)}` where `gen(R)` is deterministic for a seeded RNG `R` (seeds make every instance reproducible; `heavy`/`adv` flags live in data only and are never shown to students). Loadable in the browser and in Node (`export_items.js` draws 200 seeds per item for `verify_math.py`).
- **Toys** (`chapters/ch1/fK/toys.js`) expose a deterministic hook `window.TPF_TOY_*` (e.g. `TPF_TOY_BREAKIT_PRIMES`) that the tests drive; each toy has missions M1–M3 plus an M4 STRETCH · BONUS and a Break One Rule switch. **Forge Jobs** (`fK/field.js`) are free-entry (no multiple choice).
- **Progress:** localStorage `tpf.v1` (UI prefs `tpf.ui.v1`, CODEX mode `tpf.scmode`, Bench hook `tpf.bench.v1`). Save code `TPF1.<base64url>.<6-hex CRC-32>`. **Modes:** student, demo, professor; professor is opened by long-pressing the build label. Hashes: `window.TPF_HASHES={admin,demo}` in `assets/js/admin-hashes.js`.
- **Gates:** `TPF.REQ` in `chapters.js` (one place for every unlock); `TPF.TIERS` (Sketch pool 8/draw 5/pass 4, Workbench 8/4/3, Theorem 8/3/2, The Book 6/3/2 cloaked).
- **UI contracts:** header via `TPF.header`/`TPF.setHeader`; icons via `TPF.icon(name)` (add a new concept to `icons.js` once, reuse it); the story fit rule uses `--story-chrome` in `chapters/ch1/ch1.css` (header 60 + tab bar 62 + pane padding 16 + nav row 46 + counter 22 + gaps 14): if you change a header or tab height, update it and re-run the fit gate. Palette = CSS variables in `shared.css`.

## 6. How to add a chapter, end to end
Chapter I is the template. `gen_data.py`, `verify_math.py` and parts of `test_v1.py` are written for Chapter I (paths `ch1`, 4 lessons, 30 items). **Generalise them as part of the chapter's first milestone and say so in the plan** (known issue in §10).
1. **Plan (gate).** Read the chapter's section in `docs/CHAPTER-PLAN.md` and the Chapter I examples (`docs/plans/ch1-script.md`, `ch1-checkride-plan.md`). Write a script + checkride plan for the new chapter (panel-by-panel captions, image prompts, toy missions, Forge Job, CODEX cards, plate statement, checkride pool, calibration, math verification list, art budget, open questions with defaults). Optionally render it to .docx/.pdf with `production/plan-docs/`. **Send it to Alex and wait for his numbered approval** (rule 2).
2. **Script sources.** Add `docs/plans/src/c_ch<N>_*.py` in the same dict format; extend `tools/gen_data.py` for chapter N (data files under `data/chN/`, `chapters/chN/fK/story.js`, deck/vault/records). Math check the plan first (copy the pattern in `docs/plans/src/verify_ch1_math.py`).
3. **Art.** Follow `docs/ART-PIPELINE.md`: model sheets for new cast, prompts per sheet, generate, crop (`crop_from_prompt.py`), look once, review, rerolls, dual backup.
4. **Code.** Copy `chapters/ch1/` to `chapters/chN/` and edit: lesson pages, `toys.js` (hooks `TPF_TOY_*`), `field.js`, `ride-data.js` (item bank, deterministic `gen(R)`), overview. Set the shelf live (`TPF.SHELVES` `live:true` + `TPF.CHN` metadata like `TPF.CH1`), add `TPF.REQ` gates, extend `icons.js` only for new concepts, keep every screen within the fit rule and palette variables.
5. **Verify.** Extend `tests/verify_math.py` (every key independently re-derived), `export_items.js`, and the `test_v1.py` walkers/greps; run the full gate (§4) until 100% green. Update the expected counts in the docs.
6. **Version, package.** Bump `TPF.BUILD` in `assets/js/chapters.js`, the `CACHE` name in `tools/gen_sw.py` and the `caches.open('tpf-v…')` check in `tools/test_v1.py`; run `python3 tools/gen_sw.py`; update the living docs (rule 6). Package (§8).
7. **Approval and publish.** Show Alex the result (screenshots reviewed once), get his explicit "publish", then run the cloud publish prompt (§9). Never publish a partial milestone.

## 7. Art pipeline (summary; full steps and prompt templates in `docs/ART-PIPELINE.md`)
Model sheets → cast composite (≤ 4 references per generator call) → 2×2 story sheets (4 panels each) → crop with `python3 production/art/tools/crop_from_prompt.py <sheet-name>` → 576×432 JPEG q80 into `assets/art/<ch>/fK/pN.jpg` → look once → write the art review → rerolls → dual backup. Lab sheets: swatch + Avram refs + cast composite. Historical-only sheets: only the historical model sheet, "NO modern people, NO teenagers". Zero text, numbers or logos.

## 8. Packaging (flat tar, checksum, manifest)
```bash
python3 tools/gen_sw.py                                   # refresh sw.js after any file or version change
python3 tools/package_release.py 1.1.2 --out ../releases --qa "math 13640/13640; tex 166/0 bad; test_v1 2335/2335"
( cd ../releases && sha256sum -c site-v1.1.2.tar.gz.sha256 )
```
This writes `site-v<V>.tar.gz` (flat: files at the archive root, no wrapper folder, same layout as the repo root), `.sha256` and `.manifest.txt` (header with size/file count/QA + sorted file list). It excludes `.git`, `.venv`, `node_modules`, `tools/shots`, `tools/items.json`, `__pycache__`, `*.pyc`, `*.log` and fails if any file is ≥ 50 MB or the archive ≥ 95 MB. Keep archives for the previous 1–2 releases (rule 5). **Fresh-clone dry run:** extract the archive into an empty folder and run §3–§4 there before handing it over.

## 9. Publish (cloud coding agent only publishes; Alex must say "publish")
Paste the prompt below into a **fresh** cloud run with the archive and `.sha256` attached (also saved as `handover/PUBLISH-PROMPT-TEMPLATE.md`).
```text
You are publishing a finished, verified release of The Proof Foundry. Do exactly these steps, nothing else. Do not build, test, screenshot or edit content.

Inputs: the release archive <ARCHIVE> (site-vX.Y.Z.tar.gz) and its checksum file <ARCHIVE>.sha256, attached or at <PATH>. Repo: albucur/the-proof-foundry, branch main (GitHub Pages serves main root). Alex Bucur has explicitly approved publishing vX.Y.Z.

1. Verify the archive: run sha256sum -c on the .sha256 file. Stop and report if it does not say OK.
2. Record the current main commit as <sha>. Create and push the branch backup/main-<sha> pointing at it. Do this BEFORE changing main.
3. Replace the contents of main with the archive, KEEPING ITS STRUCTURE: extract so files sit at the repo root (the archive is flat, no wrapper folder), delete tracked files that are not in the archive, keep .nojekyll. Do not edit any file.
4. Commit ("Release vX.Y.Z") and push to main.
5. Make a follow-up commit that updates STATUS.md (published version and date only) and push it.
6. Wait for Pages, then check that https://albucur.github.io/the-proof-foundry/index.html returns HTTP 200 and that https://albucur.github.io/the-proof-foundry/sw.js contains the expected cache name tpf-vX.Y.Z.
7. Report briefly: published version, live 200 yes/no, sw cache version, backup branch created. Do NOT include SHAs or hashes in a clean report; include them only if something failed.
If any step fails, stop, report which step and why, and change nothing further.
```

## 10. Known issues
- `gen_data.py`, `verify_math.py` and the `test_v1.py` walkers are Chapter I-specific (hard-coded `ch1`, 4 lessons, 30 items); generalise them when building the next chapter.
- Toy and Forge Job screens can still scroll when their controls are tall; only the fixed-size visuals are height-capped. Portrait iPad (768 wide) stacks the dialogue under a smaller panel and wraps the header; fine to read, not a fit target.
- Art flaws kept in v1 (see `docs/ch1-ART-REVIEW.md`): `ch1/f2/p9` Avram missing; `ch1/f4/p8` Zero-Divider missing; `ch1/f4/p9` Kit missing and faint doodles on the scroll; `ch1/f4/p2` a stray extra figure where the Pattern-Jumper should cheer; Iris is drawn with a high bun while the script says hair loose (pick one); Ouro's tail ends in an arrow instead of biting it (appears only in `ch1/f2/p7`).
- Professor mode is not configured yet (placeholder hash); Chapter 0 hub tile is wired but disabled; Shelves II–IX are drawn as locked.
- The generator rejects calls with too many reference images; stay at 4 or fewer.
- Cast and panel art is AI-generated; a few panels miss a secondary character (listed above).

## 11. Open decisions (ask Alex; do not decide alone)
1. **Next milestone:** Chapter 0 · Bench Check (backfilled after Chapter I as planned) or Chapter II · Algebra You Can See?
2. Whether to spend the 4 optional art rerolls (above) now or fold them into the next art batch.
3. **Backup prune:** three `backup/main-<sha>` branches exist (`5b19565` oldest, `7c467d0`, `ddc9593`). Rule 5: ask before the first prune.
4. When to configure Professor mode (needs saved games and scores to watch) and supply its passcode.
5. Iris's hair (bun on the sheet vs "loose" in the script) and Ouro's redraw.

## 12. What you must ask Alex for (not in the repo)
See `handover/OWNER-MUST-SUPPLY.md` (Demo passcode for the optional hash check, any real photo references he wants used privately, the generator/storage access you will have, his approval for each milestone and publish).
