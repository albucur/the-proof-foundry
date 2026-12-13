# -*- coding: utf-8 -*-
TITLE="The Proof Foundry · Chapter I Script"
SHELF="Shelf I · The Liar's Workshop — Contradiction & Invariants"
META=[
 ["Owner","Alex Bucur"],
 ["Learner","Avram (a teen) · Algebra I / intro Geometry baseline"],
 ["Gate","Milestone 1 · Gate 1: Chapter I Script & Checkride Plan (no code, no art)"],
 ["Date","Sunday, Dec 13, 2026 (ET)"],
 ["Source of truth","Approved M0 proposal (Section 3.2 Shelf I, Sections 4–5) + locked M0 decisions"],
 ["Status","Draft for Alex Bucur's approval. Chapter I art and code start only after approval."]]

STYLE=("Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, "
 "chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); "
 "no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.")
CAST={
 "avram":"Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap)",
 "iris":"Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard)",
 "kit":"Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows)",
 "pj":"The Pattern-Jumper (spring-legged imp built of brass dominoes)",
 "zd":"The Zero-Divider (small hollow-ringed gremlin shaped like an empty zero, trailing hairline cracks wherever he steps)",
 "ouro":"Ouro (coiled brass serpent biting its own tail, body engraved with an arrow loop)",
}
SPK={"n":"console","a":"Avram","v":"Iris","f":"Kit"}

DECISIONS=[
 ["Shelf I title","*The Liar's Workshop — Contradiction & Invariants*. Core claim: patterns lie; only proof survives."],
 ["Lessons (M0 split, unchanged)","**I.1 The Prime Machine Lies** · **I.2 Euclid's Endless Primes** · **I.3 The Drowned Number** · **I.4 The Mutilated Chessboard**. Each runs STORY · TOY · CODEX · Forge Job · PROOF LOG."],
 ["Avram's tie-ins","**Ice hockey is principal** (shootout streaks, line-change parity, rink symmetry and colour-blocked ice, puck angles; bank shots off the boards are planted as a COLD CASE for Ch IV reflections). **Video games stay core** (par, stars, unlocks, the Scrap Heap as a trophy wall). Volleyball and drums are secondary seasoning, one beat each at most per lesson."],
 ["Cast appearances","**Avram** in {AVRAM_N} of 40 panels. **Iris** (default look only; examiner look reserved for IRIS ASKS) in every lesson; rare half-smile once, at `ch1/f4/p10`. **Kit Lemma** every lesson; cracks the I.1 plate; right once in a small way at `ch1/f2/p5`. **The Pattern-Jumper** I.1, I.2, I.4. **Ouro** I.2 only (`ch1/f2/p7`). **The Zero-Divider** I.4 only (`ch1/f4/p7`–`p9`). **Not in Ch I art:** Diagram-Faker (Ch IV; appears in Ch I only as a named `mc` trap), Archie (Ch III), Uncle Paul (Book-tier screen only, no story panel)."],
 ["Hidden coffee cup","Exactly one: `ch1/f1/p8`, a tiny cup on a high ledge of the Scrap Heap wall, half-hidden behind a pinned brass tag. Logged silently (`tpf.v1.cups.ch1`)."],
 ["Art budget","**40 story panels** (10 per lesson: 36 LAB + 4 HISTORICAL-ONLY), inside the ~40–52 envelope; up to 12 re-roll slots held in reserve. **Model sheets:** 7 LAB (Avram lab look, Iris default, Iris examiner [IRIS ASKS only], Kit Lemma, Pattern-Jumper, Zero-Divider, Ouro) + 3 HISTORICAL-ONLY (Euclid in Alexandria, Pythagorean brotherhood, Hippasus). Lab sheets and historical-only sheets are generated, named and stored in separate folders; no lab cast ever appears in a historical-only panel. Exact geometry (boards, chords, fractions) is coded SVG, never painted."],
 ["Forge Job policy","Included from Chapter I. One per lesson, 3–5 minutes, fresh real-world setting, several variables at once, **zero multiple choice** (number entry, board taps, orderings, sentence-builder tiles). Stars: ★ core numbers · ★★ plus the second variable (cost, quote, overshoot) · ★★★ plus the justification or generalisation. No fuel, no gate; every value verified by `tests/verify_math.py`."],
 ["CODEX badge audit","Chapter I badge set: `CONTRADICTION`, `INVARIANT`, `PIGEONHOLE`. A badge is allowed only if the card's own proof uses that technique (audited line by line). Zero `vector-type` badges: every Ch I card is scalar, even when its STACK LINK mentions vectors. Card kinds (THEOREM, DEFINITION, DEPRECATED, STACK LINK, LEGEND) are labels, not badges."],
 ["Calculus-free guarantee","No derivatives, integrals or limits anywhere in Chapter I, in LITE or DEEP CODEX, toys, Forge Jobs or IRIS ASKS. The build greps Ch I copy for calculus vocabulary and fails on any hit."],
 ["Copy guardrails","Extra material is cued with `BONUS:` alone. Unverified history is stamped `LEGEND`. Owner name in every doc: Alex Bucur. No franchise names, brands or logos in copy or art."],
 ["Vault plates (4)","I.1 *The Machine Is Mortal* · I.2 *Infinitely Many Primes* · I.3 *√2 Is Irrational* · I.4 *The Mutilated Board Cannot Be Tiled*. Shelf stamp `UNBREAKABLE ✓ (VAULT CERTIFIED)` only after the Theorem tier of IRIS ASKS."],
 ["Scrap Heap pins (6)","#1 `n² + n + 41` always prime (killer `n = 40`) · #2 regions double (killer: 6 points → 31) · #3 Euclid's number is always prime (killer `30,031 = 59 × 509`) · #4 `√2 = 99/70` (killer `9,801 ≠ 9,800`) · #5 “try harder and it'll fit” (killer: 30 dark vs 32 light) · #6 `1 = 2` (killer: `÷ (a − b) = ÷ 0`)."],
 ["Anchor books","Lockhart's *Measurement* sets the spirit (the square's diagonal as a thing you reason about, not measure: I.3). Gamow's *One Two Three... Infinity* gives family continuity (big primes, infinity; the mutilated board via Gamow & Stern's *Puzzle-Math*). All paraphrased, never quoted."],
]

CODEX_SCHEMA=[
 ["`id`","Stable card id, `ch1-fK-cN`"],["`ch`","Chapter number (1)"],["`sub`","Lesson (1–4)"],
 ["`kind`","THEOREM · DEFINITION · DEPRECATED · STACK LINK · LEGEND"],["`title`","Card title"],
 ["`plain`","Plain-words statement (LITE body)"],["`eq`","Key equation(s), KaTeX-ready"],
 ["`sym`","Symbols that open clickable explainers"],["`who`","People (history stamped LEGEND where unverified)"],
 ["`when`","Date or era"],["`limits`","Where it stops working / common misreadings"],
 ["`stack`","STACK LINK target in the stack (*Build the Suit* etc.)"],["`bonus`","`BONUS:` extension, or empty"],
 ["`badges`","Audited technique badges (Ch I set only)"],["`lite` / `deep`","LITE CODEX text (unlocks with the lesson toy) and DEEP CODEX text (full proof)"]]

HOOK_CONTRACT=[
 "Every toy exposes one global object `window.TPF_TOY_<NAME>` once its canvas is ready (`ready: true`).",
 "`reset(seed = 0)` restores a deterministic start state; the same seed always gives the same board, list or strip order.",
 "`state()` returns a JSON-serialisable snapshot (inputs, outputs, pins, mission flags, stars, break-rule flag).",
 "`set(param, value)` drives a control exactly as a touch would (sliders, toggles, number pads).",
 "`act(name, payload)` performs a discrete action (pin, place, remove, run, submit).",
 "`mission(id)` returns `{done, stars, par, moves}` for `M1`–`M4`.",
 "`solve(id)` exists only when Professor / Demo mode is unlocked (SHOW ANSWERS); it is absent for Avram.",
 "No randomness without a seed, no timers in assertions, no network: Playwright drives every mission through the hook in all 4 viewports."]
