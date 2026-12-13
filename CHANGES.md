# CHANGES

## v1.1.1 — Demo passcode set (hash only)
- Demo passcode set (hash only): the real Demo hash is now in `assets/js/admin-hashes.js`; the plaintext is stored nowhere.
- Professor hash left as the throwaway placeholder; Professor mode will be configured later, once there are saved games and scores to watch.
- Build label `build v1.1.1`; service worker cache `tpf-v1.1.1`.
- QA: `tools/test_v1.py` now checks that the shipped Demo hash unlocks Demo mode with the real passcode (supplied only through an environment variable at runtime) and rejects a wrong one, and restores the shipped hash file after the run instead of replacing it with throwaway hashes.

## v1.1 — UI layout patch (owner feedback; no math, art or copy changes)
1. **Panels fit the screen.** The story art is sized by the available height (art column = min(57% width, available height x 4/3), `aspect-ratio: 4/3`, `object-fit: contain`), with the dialogue cards beside it, so heading, tabs, panel, nav row and dialogue sit on one iPad screen (verified at 1024x690 and 1180x740, no page scroll). Text size is unchanged. The header is one slim bar; the lesson hook and plate tag moved into a strip under the tabs on TOY / CODEX / Forge Job / PROOF LOG. Toy boards and circle diagrams are capped by viewport height too.
2. **Navigation like Oil and Water, on dark.** Under the panel: square outlined left arrow, clickable dots (current gold), filled right arrow (the last panel's arrow becomes "To the TOY"), small `n / N` counter. The old BACK button and the caption line are gone; the panel ID is a chip over the art's top-left corner (`I.1 P01 · LAB`). Keyboard arrows and swipe work.
3. **Icons everywhere.** New `assets/js/icons.js`: inline SVG stroke icons (`currentColor`, zero requests), one per concept (story, toy, codex, forge, log, ride, vault, notes, save, demo, back/next, cog, circle, tiers). Lesson tabs, header nav, hub and overview buttons, checkride tiers and toy mode tabs use the same icons.
4. **Dark navy theme.** Palette rebuilt as CSS variables in `assets/css/shared.css` around the navy of pearl-aurora-eagle-umbra.grok.me (bg #070c22, surface #101b40, raised #15224f, line rgba(160,190,255,.14), ink #eef1fb, dim #9aa6c8) with the brass/gold and chalk accents kept. WCAG AA contrast is now audited in `tools/test_v1.py` (`tools/contrast.js`).
- Build label is now `build v1.1` and sits in the header (long-press for Professor Mode is unchanged). Service worker cache `tpf-v1.1`.
- QA additions: per-panel fit check at 1024x690 and 1180x740, icon-on-every-tab check, AA contrast audit on every page and on modal/feedback states.

## v1 — M1a: Core Engine + Chapter I + Real Art
- New: The Vault hub (nine shelves, Shelf I live, Scrap Heap pins, build label).
- New: Chapter I · The Liar's Workshop — Lessons I.1–I.4 each with story, toy (4 missions), CODEX, Forge Job and Proof Log.
- New: IRIS ASKS checkride (Sketch, Workbench, Theorem, The Book), 30 items x seeded instances, graded in-browser.
- New: toys page, checkrides page, deck, archive (records), admin console with demo/professor banners.
- New: save/restore codes with Undo; magic-link strip; return links.
- New: offline-first service worker (`tpf-v1`) precaching every page, script, style, image and KaTeX font; vendored KaTeX with zero network calls.
- Art: 40 real story panels (576x432 JPEG) replace the placeholder panels; 8 cast portraits; Iris examiner portrait on the checkride; "Meet the Foundry" crew gallery on the Chapter I overview.
- Fix: the Chapter I overview now shows the Chapter 0 "coming next" card (a missing concatenation had silently dropped it).
- Removed: placeholder generator (`tools/make_placeholders.py`) and the placeholder cast sheet.
- Docs: README, STATUS, CHANGES, PATCH-LIST, HANDOVER, OWNER-RULES-LEDGER, ch1 art review.
- QA: verify_math 100% (0 wrong keys), 0 KaTeX errors, 4-viewport Playwright audit online and offline.
