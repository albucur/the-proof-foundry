# STATUS · The Proof Foundry

*Updated 2026-12-24.*

- **Owner:** Alex Bucur
- **Live URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Hosting:** GitHub Pages from `main` root (`.nojekyll`), repo `albucur/the-proof-foundry`
- **Build:** **v2.0.0-alpha**, the Chalk & Brass stage, built and verified on the bot's computer. **Not yet published** at the time of writing (last recorded publish: v1.1.2); update this line when it goes live.
- **Start here:** `READ-ME-FIRST.md` → `docs/HANDOVER.md` → `docs/WORKFLOW-RULES.md` → `docs/OWNER-RULES-LEDGER.md`.

## Done in v2.0.0-alpha
- M1–M2: fixed zero-scroll stage and non-scrolling Vault Hub.
- M3: Chapter I lesson stage (story, toys, Bench Demos, Forge Jobs, opening and closing).
- M4: **The Assay** (`#/assay/1`, four tiers, 30 items), cutover to `index.html`, rebuilt offline service worker, living docs.

## Next
1. **M5: art regeneration** under the direct-size, no-crop rules (opening and closing plates, thumbnails).
2. Not yet moved to the stage: the **Proof Log**; the admin console and archive pages still use the old styling.
3. Professor mode still needs a real passcode (placeholder hash).
4. Chapters II–IX, Shelf 0, the Finale and The Master Stamp: planned, not built.

## Known caveats
- The old v1 lesson, toy, deck and checkride pages now redirect to the stage. Their old script files remain in the repo, unused and not precached.
- Proof Log entries already saved stay in the save file but have no screen until the log moves to the stage.
- `tools/test_v1.py` tests the old v1 pages and is retired; the stage suites replace it.
