# -*- coding: utf-8 -*-
OPEN_QS=[
 ("Plate I.1: I.1 breaks a claim rather than proving one. Vault *The Machine Is Mortal* (`n² + n + 41` is composite at 40 and at every multiple of 41) so Shelf I has one plate per lesson?","**Yes**, 4 plates on Shelf I."),
 ("Ice hockey as Avram's principal tie-in: it now runs through 4 captions, 4 panel props or poses (puck, glove, goal celebration), 2 Forge Jobs (arena window, rink carpenter's brace), 3 checkride items (S8, W6/B4 carpenter, W8 locker room) and a Ch IV bank-shot COLD CASE. Add a roll of white hockey tape on Avram's apron strap in the lab model sheet (the canonical refs stay otherwise unchanged)?","**Yes**: hockey tape roll added. Drums and volleyball each get at most one beat per lesson."),
 ("Hidden coffee cup at `ch1/f1/p8` (Scrap Heap ledge) — OK, or move it to a later lesson so it's harder to find?","**Keep** `ch1/f1/p8`: the first cup should be findable."),
 ("Hippasus panel `ch1/f3/p9`: ship under storm clouds with a lone figure at the rail, no drowning shown, LEGEND stamp as a UI overlay?","**Yes**, restrained and teen-appropriate."),
 ("Euclid card badges: `CONTRADICTION` only, plus the MYTH BUSTED note that Euclid's own proof is mostly constructive? (A `CONSTRUCTION` badge is held back for Ch IV.)","`CONTRADICTION` **only**, keep the note."),
 ("Plate I.4 badges: `INVARIANT` + `PIGEONHOLE`, without `CONTRADICTION` (the proof is a direct count)?","**Yes**."),
 ("Parity Lemma and the definition cards carry no badge (contrapositive isn't in the Ch I badge set). Add a `CONTRAPOSITIVE` badge instead?","**No new badge**; leave them unbadged."),
 ("Diagram-Faker in Ch I: named only as an `mc` trap and a decoy-strip tag, with no art and no story panel?","**Yes**, save him for Ch IV."),
 ("Forge Job one-sentence justifications: sentence-builder tiles (auto-checkable, not multiple choice) instead of free typing?","**Sentence-builder tiles**."),
 ("Calibration shares: 6 of 8 numeric (75%) on tiers 1–3, 4 of 6 conceptual (67%) on The Book. Push one tier to 7/8 numeric (87.5%, over the 82% ceiling)?","**Keep 75% / 67%**."),
 ("Book item B3 (`10×10` can't be tiled by `1×4` straight tiles, 4-colour argument): keep it, flagged `heavy:1 · adv:1`, in the cloaked tier?","**Keep**: it's cloaked and optional."),
 ("Owner name: M0 question 16 defaulted to a public pseudonym in repo docs, but the locked M1 decision says Alex Bucur in all docs. Use Alex Bucur everywhere from now on, including `STATUS.md` and `HANDOVER.md`?","**Alex Bucur everywhere**."),
 ("Chapter-end checkride PROOF LOG entry `v1.5 · SHELF I CERTIFIED` shows the half-smile frame again as the certificate image (no new art)?","**Yes**, reuse `ch1/f4/p10`."),
]
MODEL_SHEETS=[
 ["LAB","Avram · lab look","Rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks in apron pocket, white hockey tape roll on the strap; turnaround + focused / triumphant / ‘wait… what?’"],
 ["LAB","Iris · default","Indigo hoodie, chalk-dusted sleeves, brass stylus behind ear, boots; deadpan / raised eyebrow / rare half-smile"],
 ["LAB","Iris · examiner (IRIS ASKS only)","Glasses low, hair pinned up, brass clipboard, Break-It Hammer on shoulder"],
 ["LAB","Kit Lemma","Lanky, oversized canvas apron, chalk in every pocket, singed eyebrows; thrilled / plate-cracked horror / quietly vindicated"],
 ["LAB","The Pattern-Jumper","Spring-legged imp of brass dominoes; leap, smug, sulk"],
 ["LAB","The Zero-Divider","Hollow-ringed zero gremlin trailing cracks; mischievous, shrinking"],
 ["LAB","Ouro","Coiled brass serpent biting its tail, arrow-loop engraving; calm, smug"],
 ["HISTORICAL-ONLY","Euclid (Alexandria, c. 300 BCE)","Bearded scholar, simple himation, scrolls and wax tablet; colonnade light"],
 ["HISTORICAL-ONLY","Pythagorean brotherhood (c. 500 BCE)","White-robed group, monochord, pebble triangles, starlit terrace"],
 ["HISTORICAL-ONLY","Hippasus","Young robed Pythagorean; sand-drawing pose; ship-rail pose (back turned)"],
]
HANDOFF=[
 "Panel files: `assets/art/ch1/fK/pN.webp` (4:3), alt text and captions exactly as written here; captions render in the calm lower third.",
 "All math in captions, toys and cards renders through vendored KaTeX; numbers never appear inside painted art.",
 "CODEX records load from `data/ch1/codex.json` using the schema in Section 0.3; badge audit runs in `tests/verify_math.py`.",
 "Toy hooks follow Section 0.4; Playwright drives `M1`–`M4` for all four toys at `1024×768`, `1180×820`, `768×1024`, `1440×900`.",
 "Scrap Heap pins `#1`–`#6` and plates I.1–I.4 load from `data/ch1/vault.json`; PROOF LOG entries `v1.1`–`v1.4` from `data/ch1/prooflog.json`.",
 "MARGIN NOTES unlock exactly at the events listed per lesson; the coffee cup tap target sits on `ch1/f1/p8` only.",
 "Every number in this script is re-checked by `tests/verify_math.py` (ported from `src/verify_ch1_math.py`).",
]
