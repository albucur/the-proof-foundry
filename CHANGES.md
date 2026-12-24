# CHANGES

## v2.0.0-alpha — Chalk & Brass stage cutover (2026-12-24; not yet published)
- **M13a, Shelf VIII (Networks & Chance):** (VIII.1–VIII.5 plus VIII.6 BONUS:): story, BRIDGE WALKER / PICK BOARD / POLYHEDRON PRESS / PASCAL TREE / DOOR SIM / TRAFFIC NETWORK toys, explanation pop-ups, Bench Demos, Forge Jobs, 19 CODEX cards, pins 51–56, 7 margin notes (coffee cup 8), John Nash cameo at VIII.6, and a 32-item Assay (`#/assay/8`). Coded SVG plates only; painted art is M13b. Tests: `tools/test_stage_m13a.py`. Not published.
- **M12b, Shelf VII painted art:** opening, closing and 4 lesson thumbnail plates at 960x720 (clock-dial vault with two keys, drum loops, brass tile trick, gear-wheel star dial, brass lockbox with gold and indigo keys). Wired into the Shelf VII hub, opening, closing and each lesson's first story panel; sw.js precaches all 6. Only Avi, Iris and Kit are shown. Not committed or published.
- **M12a, Shelf VII (Clock Codes):** four lessons (VII.1 to VII.4) with story, toys, explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 5 pins (46 to 50), 6 margin notes and a 32-item Assay (#/assay/7). Coded SVG plates only (painted art added in M12b). New tools/test_stage_m12a.py; verify_math covers Shelf VII; export_items now fails on Shelf VI or VII self-grade errors too. Not committed or published.
- **M11b, Shelf VI painted art:** opening, closing and 5 lesson thumbnail plates at 960x720 (rice on a chessboard, brass dominoes, brass slide rules, the mirror curves, score towers). Wired into the Shelf VI hub, opening, closing and each lesson's first story panel; sw.js precaches all 7. Only Avi, Iris and Kit are shown. Not committed or published.
- **M11a, Shelf VI (The Undo Machine):** five lessons (VI.1 to VI.5) with story, toys, explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 6 pins (40 to 45), 5 margin notes (coffee cup 6) and a 32-item Assay (#/assay/6). Coded SVG plates only (painted art added in M11b). Forge answers can now be compared digit for digit (2^64 − 1). New tools/test_stage_m11a.py; verify_math covers Shelf VI. Not committed or published.
- **M10b, Shelf V painted art:** opening, closing and 5 lesson thumbnail plates at 960x720 (V.4 shows a brass armillary globe with a curved spherical triangle). Wired into the Shelf V hub, opening, closing and each lesson's first story panel; sw.js precaches all 7. Only Avi, Iris and Kit are shown. Not committed or published.
- **M10a, Shelf V (The Spinning Circle):** five lessons (V.1 to V.5, V.5 being the BONUS: lesson; spherical triangles in V.4) with story, toys, explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 6 pins (34 to 39), 5 margin notes and a 32-item Assay (#/assay/5). Coded SVG plates only (painted art added in M10b). New tools/test_stage_m10a.py; verify_math covers Shelf V.
- **M9b, Shelf IV painted art:** opening, closing and 5 lesson thumbnail plates at 960x720.
- **M9a, Shelf IV (One Clever Line):** five lessons (IV.1 to IV.5) with story, toys, explanation pop-ups, Bench Demos, Forge Jobs, 16 CODEX cards, 6 pins, 5 margin notes and a 32-item Assay (#/assay/4). Coded SVG plates only (painted art to follow). New tools/test_stage_m9a.py; verify_math covers Shelf IV.
- **M8b, Shelf III painted art:** opening, closing and 4 lesson thumbnail plates at 960x720.
- **M8a, Shelf III (Line Meets Circle):** four lessons (III.1 to III.4) with story, toys, explanation pop-ups, Bench Demos, Forge Jobs, 14 CODEX cards, 6 pins, 5 margin notes and a 32-item Assay (#/assay/3); the taxicab BONUS: sits inside III.3. Coded SVG plates only (painted art to follow). Forge answers may now be typed as fractions where marked. New tools/test_stage_m8a.py; verify_math covers Shelf III.
- **M7b, Shelf 0 painted art:** 11 painted 960x720 plates (opening, closing, and one thumbnail/first-story plate for each of 0.1-0.9). The Vault Hub shows Shelf 0's painted hero and 9 painted thumbnails; lessons show the painted opening, first-story and closing panels. sw.js precaches all 11.
- **M7a, Shelf 0 (Bench Check):** optional warm-up shelf with nine lessons (story, toy, explanation pop-up, Bench Demo, Forge Job), CODEX cards, Scrap Heap pins, margin notes and a 32-item Assay, in coded SVG plates (painted art to follow). The hub opens it any time; NEXT still points at Shelf I, then II. SymPy checks and `tools/test_stage_m7a.py` cover it.
- **M6a, Shelf II (Algebra You Can See):** five lessons with toys, explanation pop-ups, Bench Demos, Forge Jobs, CODEX cards, Scrap Heap pins and a 32-item Assay; coded SVG plates (painted art to follow). Lesson, Assay, hub and save code now work per shelf; Chapter I saves are unchanged. SymPy checks and a new `tools/test_stage_m6a.py` cover it.
- **M5 art regeneration:** all 40 Chapter I story panels (I.1–I.4) and the Shelf I opening and closing plates regenerated directly at 4:3, 1152×864, and Lanczos-downscaled to 960×720 JPG, zero cropping and no 2×2 sheets (replacing the old 576×432 cropped panels). Rerolls only for clear rule violations (stray lettering, wrong or duplicated characters, scribble text).
- **The stage is now `index.html`.** `stage.html` redirects and keeps the `#/…` address. Old checkride, lesson, toy and deck pages redirect to their stage screens.
- **The Assay** replaces the old checkride: four tiers (Conceptual Check, Straightforward Application, Multi-Theorem / Recursive Synthesis, Creative Construct), tiers in order, hints, instant explanations, per-tier results, review, retake, shelf stamp. Opens from the Vault drawer, the Shelf I plate and the end of I.4.
- **Item bank re-sorted** into the new tiers (8/8/8/6); new or rewritten items: what 40 checks miss, the exact negation of a "for every" claim, √6 by parity, the 1-to-10 difference invariant.
- **Pass marks:** 4 of 5, 4 of 5, 2 of 3, 3 of 5.
- **Clean-up:** retired wording and the hardwired hero name removed from shared data and stage code; old finale pointer removed from the CODEX.
- **Offline:** `sw.js` rebuilt by a new `tools/gen_sw.py` that follows what pages load and fails on a missing file.
- **Tests:** new `tools/test_stage_m4.py`; M1–M3 suites now test `index.html`.

## v1.1.2 — Zero-start handover pack (2026-12-13)
- **New entry point:** `READ-ME-FIRST.md` (what the app is, live URL, status, WORKFLOW RULES box, reading order, first-hour checklist).
- **New/rewritten docs:** `docs/WORKFLOW-RULES.md` (14 rules), `docs/HANDOVER.md` (architecture, file map, data formats, add-a-chapter procedure, QA, packaging, publish prompt, known issues, open decisions), `docs/OWNER-RULES-LEDGER.md` (all decisions, dated), `docs/ART-PIPELINE.md`, `docs/README.md` index, plans split out of the M0 proposal (`CAST-BIBLE`, `CHAPTER-PLAN`, `CHAPTER-0-BENCH-CHECK`, `IRIS-ASKS`, `TOYS-AND-FORGE-JOBS`, `CONCEPT-AND-STYLE`, `ANCHOR-TEXT`, `ENGINEERING-PLAN`, `M0-OPEN-QUESTIONS`, full `plans/M0-proposal.md`). STATUS, PATCH-LIST, README refreshed.
- **Toolchain made portable:** `requirements.txt` (pinned), `requirements-docs.txt`, `package.json`, `tools/setup_fresh_box.sh`, `tools/package_release.py` (flat tar + sha256 + manifest). `tools/check_tex.js` no longer hard-codes a path; `tools/test_v1.py` greps work on an extracted archive without git and skip (not fail) the Demo-hash check when `TPF_DEMO_CHECK` is unset.
- **Art pipeline in the repo:** `production/art/` (Chapter I prompts, model sheets, raw and contact sheets, swatches v1/v2, crop and composite tools, review) and `production/plan-docs/` (gate-document generators).
- **Skills:** `handover/skills/` (proof-foundry-workflow, -art-pipeline, -publish, kids-character-kit, alex-mentor-voice; the last two are public-safe reductions), `handover/NEW-BOT-ONBOARDING.md`, `OWNER-MUST-SUPPLY.md`, `PUBLISH-PROMPT-TEMPLATE.md`.
- **Service worker:** `production/` and `handover/` (and `.venv`) added to `SKIP_DIRS` in `tools/gen_sw.py`, so nothing new is precached (precache list unchanged). Cache `tpf-v1.1.2`, build label `build v1.1.2`.
- **Privacy pass:** removed an app URL from a CSS comment and the learner's age and the old owner pseudonym from copied plan files; prompts now use repo-relative paths.
- No change to math, art, copy or behaviour. Shipped passcode hashes unchanged (real Demo hash, placeholder Professor hash).
- QA: 13,640 math checks, 166 TeX strings / 0 bad, 2,335 browser checks, fresh-clone dry run from the release archive.

## v1.1.1 — Demo passcode set (hash only)
- Demo passcode set (hash only): the real Demo hash is now in `assets/js/admin-hashes.js`; the plaintext is stored nowhere.
- Professor hash left as the throwaway placeholder; Professor mode will be configured later, once there are saved games and scores to watch.
- Build label `build v1.1.1`; service worker cache `tpf-v1.1.1`.
- QA: `tools/test_v1.py` checks that the shipped Demo hash unlocks Demo mode with the real passcode (supplied only through an environment variable at runtime) and rejects a wrong one, and restores the shipped hash file after the run.

## v1.1 — UI layout patch (owner feedback; no math, art or copy changes)
1. **Panels fit the screen.** Art column = min(57% width, available height × 4/3), `aspect-ratio: 4/3`, `object-fit: contain`, dialogue beside it, so heading, tabs, panel, nav row and dialogue sit on one iPad screen (verified at 1024×690 and 1180×740, no page scroll). Text size unchanged. One slim header; the lesson hook and plate tag moved into a strip under the tabs on TOY / CODEX / Forge Job / PROOF LOG. Toy boards and circle diagrams are capped by viewport height too.
2. **Navigation like Oil and Water, on dark.** Square outlined left arrow, clickable dots (current gold), filled right arrow (last panel: "To the TOY"), small `n / N` counter; panel ID chip over the art (`I.1 P01 · LAB`). Keyboard arrows and swipe work.
3. **Icons everywhere.** `assets/js/icons.js`: inline SVG stroke icons (`currentColor`, zero requests), one per concept; used by lesson tabs, header nav, hub and overview buttons, checkride tiers and toy mode tabs.
4. **Dark navy theme.** Palette as CSS variables in `assets/css/shared.css` (bg #070c22, surface #101b40, raised #15224f, ink #eef1fb, dim #9aa6c8) with the brass/gold and chalk accents kept; WCAG AA audited in `tools/test_v1.py` (`tools/contrast.js`).
- QA additions: per-panel fit check, icon-on-every-tab check, AA contrast audit.

## v1 — M1a: Core Engine + Chapter I + Real Art
- The Vault hub (nine shelves, Shelf I live, Scrap Heap pins, build label).
- Chapter I · The Liar's Workshop: Lessons I.1–I.4 each with story, toy (4 missions), CODEX, Forge Job and Proof Log.
- IRIS ASKS checkride (Sketch, Workbench, Theorem, The Book), 30 items × seeded instances, graded in-browser.
- Toys page, checkrides page, deck, archive (records), admin console with demo/professor banners; save/restore codes with Undo.
- Offline-first service worker (`tpf-v1`) precaching every page, script, style, image and KaTeX font; vendored KaTeX with zero network calls.
- Art: 40 real story panels (576×432 JPEG) and 8 cast portraits; Iris examiner portrait on the checkride; crew gallery on the Chapter I overview.
- QA: verify_math 100% (0 wrong keys), 0 KaTeX errors, 4-viewport Playwright audit online and offline.
