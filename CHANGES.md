# CHANGES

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
