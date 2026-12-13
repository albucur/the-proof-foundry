# HANDOVER · The Proof Foundry

Owner: Alex Bucur · Live: https://albucur.github.io/the-proof-foundry/index.html · Repo: `albucur/the-proof-foundry` (GitHub Pages, `main` root)

## Workflow
1. **Build on the box** in `/workspace/v1-build` (plain HTML/CSS/JS, no bundler).
2. Regenerate data and the service worker when content changes: `python3 tools/gen_data.py`, then `python3 tools/gen_sw.py`.
3. Run the QA gate (below) until it is 100% green.
4. Package the release: stage everything that belongs on `main` and tar it **from inside the stage dir** (files land at the repo root, no wrapper folder). Archive, sha256 and manifest go to the persistent store under `backups/the-proof-foundry/releases/`.
5. **Publish with a CloudAgent:** extract `site-v1.tar.gz` into a checkout of `albucur/the-proof-foundry`, commit to `main`, push. Pages serves `main` root; `.nojekyll` is present.
6. Passcode hashes: as of v1.1.1 the shipped `assets/js/admin-hashes.js` holds the real **Demo** hash (set by the owner) and a throwaway **Professor** placeholder. Professor mode will be configured later, once there are saved games and scores to watch. `tools/inject_hashes.py` rewrites BOTH hashes (from env `TPF_ADMIN_PASSWORD` / `TPF_DEMO_PASSCODE`, or random placeholders if unset), so never run it on the shipped file without restoring the real Demo hash. `tools/test_v1.py` swaps in random dev hashes while it runs and restores the shipped file afterwards. Passcodes are never written to disk or committed, only their salted SHA-256 hashes (`tpf|<role>|<trimmed passcode>`).

## Layout rules (v1.1)
- Header: one slim bar (`TPF.header` + `TPF.setHeader` for back button and kicker/title). The build label lives in the header; long-press still opens Professor Mode.
- Story fit: art column width = min(57%, (100dvh - banner - `--story-chrome`) x 4/3). If you change header or tab heights, update `--story-chrome` in `ch1.css` and re-run the fit gate.
- New tabs or nav buttons must call `TPF.icon(name)`; add new concepts to `icons.js` once and reuse them.
- Use palette variables (`--bg`, `--surface`, `--text`, `--gold`...), not literal colours.

## Repo map
| Path | What |
|---|---|
| `index.html`, `toys.html`, `checkrides.html` | Hub, all toys, all checkrides |
| `chapters/ch1/` | Chapter I: overview, `f1..f4` lessons (story, lesson, toys, field/Forge Job), `ride.html` + `ride-data.js` |
| `assets/js`, `assets/css` | Engine: store, save, math, hub, ride, admin, deck. `icons.js` is the single icon set (`TPF.icon(name)`, one icon per concept). `shared.css` holds the navy palette variables, header and buttons; `chapters/ch1/ch1.css` holds the lesson/story layout |
| `assets/art/ch1/fK/pN.jpg` | 40 story panels (576x432) |
| `assets/art/cast/` | 8 cast portraits |
| `assets/vendor/katex/` | Offline KaTeX (JS, CSS, fonts) |
| `data/ch1/*.json` | JSON mirrors of lessons, codex, vault, prooflog |
| `admin/`, `deck/`, `archive/` | Console, deck view, records archive |
| `refs/` | Model sheets and style swatch used for art generation |
| `tests/verify_math.py` | sympy + networkx verification of every answer key |
| `tools/` | gen_data, gen_sw, inject_hashes, export_items, check_tex, overflow, contrast, test_v1 |
| `docs/` | This file, owner rules, plans, art review |
| `sw.js` | Generated service worker (`tpf-v1.1.1`) |

## Test commands
```
node tools/export_items.js            # refresh tools/items.json from the item bank
python3 tests/verify_math.py          # must report 0 failed
node tools/check_tex.js tools/out-tex.json   # must report bad 0
python3 tools/test_v1.py              # Playwright, 4 viewports online + offline, walkthroughs, greps; exit 0 only on 100%
```
`test_v1.py` also runs the v1.1 layout gate (every story panel at 1024x690 and 1180x740: no page scroll, nav row in view, dialogue fits), the icon-on-every-tab check and the WCAG AA contrast audit (`tools/contrast.js`).
Playwright needs Chromium (`python3 -m playwright install chromium`).

## Secrets
None in the repo. `assets/js/admin-hashes.js` holds SHA-256 hashes only. No tokens or plaintext passcodes anywhere; `tools/test_v1.py` greps for them.
