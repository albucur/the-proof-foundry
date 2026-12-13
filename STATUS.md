# STATUS · The Proof Foundry

*Updated 2026-12-13.*

- **Owner:** Alex Bucur
- **Live URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Hosting:** GitHub Pages from `main` root (`.nojekyll`), repo `albucur/the-proof-foundry`
- **Release:** **v1.1.2**, the zero-start handover pack (docs, toolchain, art pipeline, skills; see CHANGES.md). The **live site** is v1.1.1 until Alex approves publishing this release. v1.1.2 changes only a CSS comment and the build label (`build v1.1.2`, service worker cache `tpf-v1.1.2`); no behaviour, math, art or copy changes.
- **Start here:** `READ-ME-FIRST.md` (workflow rules box) → `docs/HANDOVER.md` → `docs/WORKFLOW-RULES.md` → `docs/OWNER-RULES-LEDGER.md`.

## Done
- **M0 approved** (concept, cast, nine-chapter plan, IRIS ASKS, Chapter 0 plan; all defaults). Plans in `docs/`.
- **M1 = engine + Chapter I + art:** store, save codes, service worker, modes (student / professor / demo), admin console (hash-only passcodes); Chapter I · The Liar's Workshop: 4 lessons, 4 toys, 4 Forge Jobs, 19 CODEX cards, 6 Scrap Heap pins; IRIS ASKS checkride (30 items, 4 tiers); 40 story panels and 8 cast portraits.
- **v1.1 UI:** panel + text fit one iPad screen, ← dots → nav with n/N and panel ID chip, icons on every tab, navy dark theme with AA contrast.
- **v1.1.1:** real Demo passcode hash shipped (hash only); Professor hash still a placeholder.
- **v1.1.2:** handover pack. QA gate green: 13,640 math checks, 166 TeX strings (0 bad), 2,335 browser checks (2,331 without the Demo passcode).

## Open items / next
1. **Next milestone choice pending (ask Alex):** Chapter 0 · Bench Check (nine calibration instruments; hub tile wired but disabled) **or** Chapter II · Algebra You Can See. Nothing is built until he approves a plan.
2. **Four optional art rerolls:** `ch1/f2/p9` (Avram missing), `ch1/f4/p8` (Zero-Divider missing), `ch1/f4/p9` (Kit missing), `ch1/f4/p2` (extra figure). Minor kept flaws are listed in `PATCH-LIST.md`.
3. **Professor mode later:** the Professor hash is a placeholder; configure it once there are saved games and scores to watch (needs a passcode from Alex).
4. **UI follow-up:** Toy and Forge Job screens can still scroll when their controls are tall.
5. **Backup prune pending Alex's OK:** three backup branches `backup/main-<sha>` (`5b19565` oldest, `7c467d0`, `ddc9593`). Ask before the first prune.
6. Chapters II–IX and the Finale: shelves are drawn as locked ("coming").

## Known caveats
- The Demo and Professor passcodes live only with Alex. Do not run `tools/inject_hashes.py` on the shipped file unless the real Demo hash is re-injected afterwards (`tools/test_v1.py` restores the shipped file after a run).
- Cast and panel art is AI-generated; a few panels miss a secondary character.
- `gen_data.py`, `verify_math.py` and the `test_v1.py` walkers are Chapter I-specific; generalise when building the next chapter (HANDOVER §10).
