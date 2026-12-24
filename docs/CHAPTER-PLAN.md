# Course Master Script · The Proof Foundry

*Dated 2026-12-24 · owner: Alex Bucur. Full revision of the 2026-12-13 chapter plan. This is the working script to build from; nothing in it is built until Alex approves the milestone that contains it. Where this file and docs/OWNER-RULES-LEDGER.md disagree on a standing rule, the ledger wins until it is updated. Companion file: docs/ART-PLAN.md.*

## 0. How to read this script

### 0.1 Lesson anatomy

Every lesson runs **STORY & BENCH DEMO · TOY · CODEX · FORGE JOB · PROOF LOG**. Each lesson block below gives:

| Field | Meaning |
|---|---|
| Hook | The opening paradox, in the cast's voices. Always before any explanation. |
| Story beats | The scene spine (captions are written at the shelf's own script stage). Painted scenes are listed in ART-PLAN.md. Shelf I's beats are its 40 built panels. |
| Toy | What Avram does with his hands, and what it shows. |
| Plate | The theorem vaulted, with the key steps of its proof. |
| Bench Demo | One worked problem, inside the exposition: Iris and Avram do it together before Avram gets his own Forge Job. Avram makes the key move; Iris cross-examines. |
| Fingerprint | The one picture he should still see a year later (coded SVG/Canvas, so labels are exact). |
| Forge Job | A fresh real-world task with concrete numbers and checked answers. |
| CODEX / Scrap / Margin | Cards, broken conjectures pinned with their killers, and history. |

### 0.2 Cast and voice rules

- **Avram** drives the reasoning. He is never talked down to and never rescued before he has tried.
- **Iris** is deadpan and asks the question that hurts. **Kit Lemma** is eager, usually wrong in a new way, and right exactly when everyone doubts him (twice in the course: III.1 and VIII.5).
- **Archie** enters in Shelf III and guides from there. **Uncle Paul** appears only at The Book tier and The Book vault, never in ordinary story panels.
- **Troublemakers:** the Pattern-Jumper (examples are not laws), the Diagram-Faker (secretly special figures), the Zero-Divider (illegal division), Ouro (circular reasoning).
- Ice hockey is the primary tie-in; drums and volleyball are secondary (at most one beat each per lesson); video games are core (par, stars, unlocks, commit-before-reveal).
- Panel captions: 2–4 short lines, about 20–30 words, 40 at most. Text never below 16 px.
- Optional stretch is labelled BONUS: and nothing else. No badge for a technique the card's own proof does not use.

### 0.3 Honesty rules (what may be stamped)

| Stamp | Use |
|---|---|
| **THEOREM VAULTED** | Proved on screen (or in DEEP CODEX) from earlier plates and stated starting assumptions. |
| **CITED** | A true, settled theorem whose proof is beyond the course. Shown as a card, never vaulted. |
| **IOU** | A starting fact we use before (or without) proving it. Listed on The Dependency Map. |
| **LEGEND** | A good story with weak or late evidence. |
| **STILL OPEN** | Nobody has proved it. Open Problems Shelf only. |

## 1. Academic Ladder Map

The course is not a parallel school syllabus. It is proof-first: school tools appear as things to be earned, never as formulas to plug into. The ladder below lets Avram (and Alex) recognise where he is.

| Shelf | School anchor (9th–10th grade honors) | Ladder rung | What the Foundry adds | Needs |
|---|---|---|---|---|
| 0 · Bench Check | Fractions, signs, primes and LCM, exponents, linear equations and inequalities, slope, angles, area, chance | Grade 8 exit | Diagnoses gaps without gating | none |
| I · The Liar's Workshop | Logic of claims, even/odd algebra, irrational numbers | Algebra I / Geometry opening | Counterexample, contradiction, invariants | 0 |
| II · Algebra You Can See | Expanding and factoring, completing the square, quadratic formula, discriminant, inequalities, polynomials, Factor and Remainder Theorems, Vieta | Algebra I → Algebra II | Every identity is an area; cubic duel | I |
| III · Line Meets Circle | Systems, Pythagoras, distance, circle equation, functions, transformations, parabolas | Algebra I / Geometry / Algebra II | Algebra and geometry as one picture | II |
| IV · One Clever Line | Parallel lines, angle sum, similarity and ratios, circle theorems, reflections, constructions | Geometry (core year) | One auxiliary object; find it yourself | III |
| V · The Spinning Circle | Right-triangle and unit-circle trig, radians, sine and cosine graphs, laws of sines and cosines, complex numbers | Geometry → Algebra II → Precalc bridge | Trig as a spinning vector; a sphere breaks 180° | IV |
| VI · The Undo Machine | Exponent laws, logarithms, inverse functions, exponential growth, sequences and series, **induction** | Algebra II → Precalc | Induction as a named weapon | III, V helpful |
| VII · Clock Codes | Divisibility and remainders (school); modular arithmetic (enrichment) | Enrichment, anchored in divisibility | Proved tricks; a toy public-key code | I, II |
| VIII · Networks & Chance | Counting, combinations, Pascal's triangle, probability, conditional probability | Algebra II / Precalc | Count by symmetry; graphs; distrust intuition | II, VI |
| IX · Taming Infinity | Geometric series, circle and sphere measurement, limits preview, set comparison | Precalc bridge | Sizes of infinity | II, III, VI |

**Ladder gaps closed in this revision:** similar triangles (IV.2); inequalities and why the sign flips, with AM-GM (II.3); Factor and Remainder Theorems (II.4); mathematical induction (VI.2); counting, overcounting and C(n,k) (VIII.2). **Also found and closed:** the laws of cosines and sines (V.3); Pythagoras now comes before the circle equation that depends on it (III.2 then III.3); the inscribed angle theorem has its own plate (IV.3); finite geometric sums are proved (VI.2) before the infinite ones (IX.1).

## 2. Shelf map

| Shelf | Title | Crisis | Lessons | Signature toys |
|---|---|---|---|---|
| 0 | Bench Check | Are your instruments true? (optional) | 9 instruments | Brass gauges |
| I | The Liar's Workshop | Patterns lie | 4 (built) | BREAK-IT SANDBOX, EUCLID SCRUBBER, DESCENT STRIP |
| II | Algebra You Can See | Formulas are pictures, not spells | 5 | TILE SLIDER, BALANCE FLIP, ROOT FINDER |
| III | Line Meets Circle | Every system is a picture | 4 | DUAL PANE, SHEAR LAB, GRAPH PRESS |
| IV | One Clever Line | One auxiliary object cracks it | 5 | CONSTRUCTION CANVAS, SHADOW SCALER, MIRROR RINK |
| V | The Spinning Circle | Trig is a spinning vector | 4 + 1 BONUS: | WAVE SPINNER, GLOBE DRAFTER, QUARTER-TURN DIAL |
| VI | The Undo Machine | Doubling gets out of hand | 5 | DOMINO RUN, SLIDE RULE FORGE, GRAPH PRESS |
| VII | Clock Codes | Remainders keep secrets | 4 | CLOCK DIAL |
| VIII | Networks & Chance | Intuition is not evidence | 5 + 1 BONUS: | BRIDGE WALKER, PICK BOARD, POLYHEDRON PRESS, DOOR SIM |
| IX | Taming Infinity | Infinity can be tamed, and sized | 5 | INFINITY SCRUBBER, DIAGONAL BUILDER |
| F | Finale | Does the whole vault hold? | 3 rooms | The Dependency Map, The Master Stamp, Open Problems Shelf |

## 3. The Assay Architecture (every shelf)

**The Assay** is the chapter assessment: *"Test the metal before it gets stamped."* Iris wears the examiner look only here. It climbs a four-tier ladder: each tier asks for a different kind of thinking, not just bigger numbers.

| Tier | Name and zone | What it tests | Typical formats |
|---|---|---|---|
| 1 | **Conceptual Check** · Sketch loft | Why the theorem holds, what breaks when a hypothesis is missing, spotting a fallacy | argue, break, illegal, bug, mc |
| 2 | **Straightforward Application** · Workbench floor | A clean, direct use of the shelf's theorem or technique | commit, tools, construct |
| 3 | **Synthesis / Recursive** · Theorem kiln | Several theorems together (including earlier shelves), or one technique applied repeatedly or in steps. Structure, not heavy arithmetic | plan, proof_strip, commit |
| 4 | **Creative Construct** · Book vault, Uncle Paul | An original move: "let x be…", "construct the bisector AD…", choosing an invariant or a clever substitution | construct, proof_strip, argue |

| Tier | Items shown | Pass | Pool |
|---|---|---|---|
| 1 | 5 | 4 | 8 |
| 2 | 4 | 3 | 8 |
| 3 | 3 | 2 | 8 |
| 4 (cloaked; a perfect Tier 3 run opens it) | 3 | 2 | 6 |

Rules: tiers unlock in order. Fuel is 100; a hint costs 25 and caps that item at half credit. Every multiple-choice wrong answer belongs to one Troublemaker. Tier 4 accepts more than one valid route; it is scored by ordering proof tiles or by the construction itself, never by guessing free text. Passing every open tier stamps the shelf **UNBREAKABLE ✓ (VAULT CERTIFIED)**. Each shelf below lists one sample per tier; the full pool of 30 is written inside that shelf's milestone and checked by tests/verify_math.py. Shelf 0 has no Assay.

## Shelf 0 · Bench Check (optional, never a gate)

**Hook.** Iris lays nine brass instruments on the bench. "Not a test. A test can fail you. This only tells you which ruler is bent." Kit's ruler is visibly bent. He is proud of it.

**Design.** First launch offers two equal buttons: CALIBRATE THE BENCH and SKIP TO SHELF I. One sharp one-minute check per instrument; a miss opens a two-minute Bench Repair card with a picture. Details: docs/CHAPTER-0-BENCH-CHECK.md.

| Instrument | Check | Answer | Fingerprint |
|---|---|---|---|
| Sign Gauge | Kit claims −3² + (−2)³ ÷ 4 = 7. Fix it. | −11 | Two machines: square-then-negate, negate-then-square |
| Prime Sieve | Drum loops of 12 and 18 beats start together. Next together? | 36 beats | Two loops on one circle |
| Power Dial | (2³)² or 2^(3²): which is bigger, by what factor? | 2⁹ is 8 times 2⁶ | Doubling chains |
| Balance Beam | Solve 5 − 2x > 11 | x < −3 | Number line mirrors |
| Slope Level | Line through (1, 2), (4, 11): slope; perpendicular slope | 3; −1/3 | Slope triangle turned 90° |
| Scale Press | A clay puck scaled 3× in every length: face area, volume multiply by? | 9; 27 | 3×3×3 block |
| Angle Square | Angles in ratio 2:3:4. Largest? | 80° | Torn corners on a line |
| Cutting Template | 8×6 cm rectangle loses a 2×3 cm corner notch: area, perimeter | 42 cm²; 28 cm | Notch edges pushed out |
| Odds Meter | P(two dice sum to 7)? Typical value of 2, 3, 3, 4, 100 hours? | 1/6; median 3 (mean 22.4) | Seesaw with an outlier |

**Forge Job · Sharpen and Tape (no stars, no score).** Skates get sharpened every 6 practices and sticks re-taped every 4; both happened today. They next coincide after **12** practices.

## Shelf I · The Liar's Workshop (built, v1.1.2)

**Crisis.** Patterns lie; only proof survives. **History.** The Pythagoreans and Hippasus (the drowning is LEGEND: the accounts are centuries late and disagree). Euclid's *Elements*, around 300 BCE, Book IX proposition 20: primes are "more than any assigned multitude". Worth saying: Euclid shows that any finite list can be extended; the tidy "suppose there are finitely many" version is a later retelling of the same idea. Euler's 1772 polynomial n² + n + 41. The story of a mutilated chessboard puzzle is modern (Max Black, 1946).

The four lessons, their 40 story panels and their Forge Jobs are built. They keep their content.

### I.1 The Prime Machine Lies

- **Hook.** The machine n² + n + 41 prints a prime, 40 times running. Kit vaults it. At n = 40 it prints 1,681 = 41².
- **Toy.** BREAK-IT SANDBOX: scrub n, pin killers; circle-regions mode (1, 2, 4, 8, 16, then 31).
- **Plate.** *The Machine Is Mortal:* composite at n = 40 and at every positive multiple of 41 (41 divides each term).
- **Fingerprint.** A gold plate splitting along a line marked 41 × 41.
- **BENCH DEMO · Never Prime.** Is n² + 5n + 6 ever prime for a positive whole n? Avram tries 12, 20, 30 and says "never". Iris: "That is a mood, not a reason." He factors it: (n + 2)(n + 3), both at least 3. Composite every time.
- **Forge Job · The Stained-Glass Window.** Six pins on an arena lobby window, $18 a pane: the pattern quote is 32 panes, $576; uneven pins give 31, $558; evenly spaced pins give 30, $540.
- **Scrap.** n² + n + 41 always prime (n = 40). Circle regions double (31).
- **Margin.** Why 41? (returns in VII). The real count 1 + C(n,2) + C(n,4) (paid off in VIII.3). Coffee cup 1.

### I.2 Euclid's Endless Primes

- **Hook.** Iris: "Fine. List every prime."
- **Toy.** EUCLID SCRUBBER: build N = product + 1, step the proof.
- **Plate.** *Infinitely Many Primes.* N leaves remainder 1 on every listed prime, so any prime factor of N is new.
- **Fingerprint.** A list of brass tags; one more always drops out of the furnace.
- **BENCH DEMO · A Short List.** Start with the list {2, 7}. Avram builds N = 2·7 + 1 = 15 = 3 × 5. Neither 3 nor 5 was listed. Iris: "15 is not prime. Did you need it to be?" No.
- **Forge Job · The Prime-Sieve Code Audit.** Lists {2,3,5}, {3,5,7}, {2,3,5,7,11,13} give N = 31, 106, 30,031; new factors 31; 2 or 53; 59 or 509.
- **Scrap.** Euclid's number is always prime (30,031 = 59 × 509).
- **Margin (proof note).** **Why 1 is not prime:** if 1 were a prime it would divide every N and sit on every list, so "N has a prime factor we missed" would find nothing new. It would also wreck unique factorisation (6 = 2·3 = 1·2·3 = 1·1·2·3).

### I.3 The Drowned Number

- **Hook.** A square of side 1. Its diagonal: measure it, then name it as a fraction. Kit is still measuring.
- **Toy.** DESCENT STRIP: order the proof of a² = 2b²; try √3 and √4.
- **Plate.** *√2 Is Irrational.*
- **Fingerprint.** The square-inside-square staircase that never reaches a smallest step.
- **BENCH DEMO · The Root of Five.** Suppose √5 = a/b in lowest terms, so a² = 5b². Squares of numbers not divisible by 5 leave 1 or 4, so 5 divides a. Put a = 5k: b² = 5k², so 5 divides b too. Lowest terms is broken.
- **Forge Job · The Rink Carpenter's Brace & the √4 Test.** 70 cm square: diagonal 70√2 ≈ 98.99 cm; 99² = 9,801 against 9,800; the √4 proof fails at "so b is even".
- **Scrap.** √2 = 99/70. **LEGEND** Hippasus.
- **Margin (proof note).** **Lowest terms stops the descent:** without it, halving a and b could be written forever; positive whole numbers cannot keep shrinking, and that is the contradiction.

### I.4 The Mutilated Chessboard

- **Hook.** 31 dominoes, a board missing two opposite corners, and Kit's complete confidence.
- **Toy.** BREAK-IT SANDBOX tiling mode with a colour toggle.
- **Plate.** *The Mutilated Board Cannot Be Tiled:* every domino covers one dark and one light; 30 ≠ 32.
- **Fingerprint.** Two colour counters that move only together.
- **BENCH DEMO · The 5×5 Board.** A 5×5 board has 13 dark and 12 light squares. Remove one light square: can dominoes cover the other 24? Avram counts 13 against 11 before touching a domino. No.
- **Forge Job · The Damaged Bathroom Floor.** 6×6 maps: A impossible (16 vs 18); B needs 17 panels, $238; C balanced yet impossible.
- **Scrap.** Try harder and it will fit. 1 = 2 (division by zero).
- **Margin (proof note).** **Dominoes must share an edge:** that is what makes the two squares different colours. Corner-touching squares match in colour and the count proves nothing. BONUS: Gomory's theorem: remove any one dark and one light square of an 8×8 board and a tiling exists.

### Shelf I revision list (milestone M3; the only new math is the four Bench Demos)

1. Remove the four rule-switches on the Chapter I toys and the CODEX pointer to the old finale. Keep every counterexample, contradiction and Scrap Heap pin.
2. Cut I.1's fake-proof switch outright; fold the other three insights into the Margin notes above.
3. Rename the assessment to The Assay everywhere the player can read it.
3a. Add the four Bench Demos below to the lesson exposition.
4. Existing 40 panels stay (see ART-PLAN.md for the optional refresh).

### The Assay · Shelf I

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | Kit checked 40 values of n² + n + 41 and vaulted "always prime". What exactly was missing? | A reason covering every n; 40 checks say nothing about n = 40 |
| 2 · Straightforward Application (Workbench) | Prove the square of an odd number is odd | (2k + 1)² = 2(2k² + 2k) + 1 |
| 3 · Synthesis / Recursive (Theorem) | Prove √6 is irrational using parity | a² = 6b² makes a even; then 3b² = 2k² makes b even |
| 4 · Creative Construct (The Book) | The numbers 1 to 10 are on the board. Repeatedly replace two, a and b, with their difference. Can 0 be the last one? | No: invariant is the parity of the total, and 55 is odd |

## Shelf II · Algebra You Can See

**Crisis.** Kit recites "first, outer, inner, last". Iris: "Why?" The plate he vaulted turns to sand.

**History: the men who kept formulas secret.**
- **Baghdad, about 820 CE.** Muhammad ibn Musa al-Khwarizmi, working at the House of Wisdom, writes the book whose title gives us *algebra* (*al-jabr*, restoring a broken part); his name gives us *algorithm*. He has no x and no negative numbers: his equations are sentences and his proofs are squares.
- **Venice, 1535.** Antonio Fior, holding a secret method inherited from Scipione del Ferro, challenges Niccolò Tartaglia ("the stammerer", his face slashed by a soldier when Brescia was sacked in 1512). Thirty problems each. Shortly before the deadline Tartaglia finds the method himself and solves all of Fior's; Fior solves none of his.
- **Milan, 1539.** Gerolamo Cardano coaxes the secret out of him, as a cryptic poem, under an oath not to publish.
- **1543–1545.** Cardano and his student Lodovico Ferrari see del Ferro's earlier notes in Bologna, decide the oath no longer binds, and *Ars Magna* (1545) prints the method, crediting both.
- **Milan, 1548.** Tartaglia meets **Ferrari** in a public contest and leaves before it ends.
- **1572.** Rafael Bombelli's *Algebra* dares to calculate with square roots of negative numbers and gets the right answer out.
- **1590s.** François Viète uses letters for knowns as well as unknowns.

### II.1 Tiles That Multiply

- **Hook.** A drum riser grows by b on each side. Kit orders a² + b² of new flooring and leaves two bald rectangles.
- **Beats.** Riser → Kit's short order → Avram lays tiles → two ab gaps → the identity → 49 × 51 as a party trick → "now invent your own trick".
- **Toy.** TILE SLIDER: drag side lengths a, b; tiles snap into (a + b)² and a² − b².
- **Plates.** *Square of a Sum:* (a + b)² = a² + 2ab + b². *Difference of Squares:* a² − b² = (a − b)(a + b). Proof: cut and slide (pictures for a > b > 0), then the distributive law for all numbers.
- **Fingerprint.** The square with the two gold ab rectangles.
- **BENCH DEMO · Mental Ice.** 103 × 97. Avram draws a 100 square, adds a strip, removes a strip: 100² − 3² = 9,991. Iris: "Now show me where the 9 went."
- **Forge Job · The Practice Sheet.** A square sheet of synthetic ice has 30 m sides. The club widens one side by 2 m and shortens the other by 2 m. Kit says "same area". New area: **896 m²**, not 900; **4 m²** lost. ★★ Without a calculator: 49 × 51 = **2,499** and 98 × 102 = **9,996**. ★★★ Explain why the loss is always d² for a change of d.
- **CODEX.** Distributive law as area; DEPRECATED: letter-order multiplying chants.
- **Scrap.** (a + b)² = a² + b² (a = b = 1: 4 ≠ 2).

### II.2 Al-Khwarizmi's Missing Corner

- **Hook.** "A square and ten of its roots make thirty-nine." No x anywhere. Solve it anyway.
- **Beats.** House of Wisdom → the sentence puzzle → square plus two 5-wide strips → a hole in the corner → fill 5 × 5 → side 8 → then ax² + bx + c.
- **Toy.** TILE SLIDER completes the square; then a proof strip on the general case.
- **Plate.** *The Quadratic Formula.* For a ≠ 0: (x + b/2a)² = (b² − 4ac)/4a², so x = (−b ± √(b² − 4ac))/2a when b² − 4ac ≥ 0. Derived first, named second. The sign of the discriminant counts real roots: 2, 1 or 0.
- **Fingerprint.** The square with one glowing missing corner.
- **BENCH DEMO · Six Roots Make Sixteen.** x² + 6x = 16. Two strips 3 wide, a 3×3 hole: (x + 3)² = 25, so x = 2. Iris: "The tiles forgot one." x = −8.
- **Forge Job · Over the Glass.** A clearing flip has height h = 8t − 5t² metres after t seconds (air ignored). The glass top is 2.4 m up. When is the puck above 2.4 m? 5t² − 8t + 2.4 = 0 gives t = **0.4 s and 1.2 s**. ★★★ Peak height **3.2 m** at t = 0.8 s, by completing the square.
- **CODEX.** Completing the square; Discriminant; LEGEND-free history card on al-jabr.
- **Margin.** x² + 10x = 39 gives x = 3 for al-Khwarizmi; we also find −13, a root he had no language for.

### II.3 The Flip and the Fence

- **Hook.** 3 < 5. Multiply both by −1. Kit keeps the arrow and announces −3 < −5.
- **Beats.** Kit's flip → the number line mirrors → order reverses → squares are never negative → four rectangles in a square → the fence.
- **Toy.** BALANCE FLIP: a number line with a ×(−1) lever; then four a × b tiles leaving a (a − b)² hole.
- **Plates.** *The Flip Rule:* if a < b then b − a > 0, so (−a) − (−b) = b − a > 0, giving −a > −b. Multiplying by any negative number does the same. *AM-GM for two:* for a, b ≥ 0, (a + b)/2 ≥ √(ab), with equality only when a = b, because (a + b)² − 4ab = (a − b)² ≥ 0.
- **Fingerprint.** The pinwheel of four rectangles around a small square hole that vanishes when a = b.
- **BENCH DEMO · Flip Check.** Solve 7 − 3x ≥ 19. Subtract 7: −3x ≥ 12. Divide by −3 and flip: x ≤ −4. Avram tests −5 (22, good) and 0 (7, no). Then: two positive numbers with product 36 have sum at least 12, reached at 6 and 6.
- **Forge Job · The Boards.** 40 m of portable rink boards fence three sides of a practice pen against a wall. Best pen: **10 m deep, 20 m along the wall, 200 m²**. Proof: x(40 − 2x) = 200 − 2(x − 10)². ★★★ With all four sides fenced by 40 m the best is a square, **10 × 10 = 100 m²** (AM-GM).
- **CODEX.** Inequality moves (which are safe, which flip, which are illegal: multiplying by a letter of unknown sign); DEPRECATED: "flip it because the rule says".
- **Scrap.** "The best pen against a wall is a square": a 13⅓ m square gives about 177.8 m²; 10 × 20 gives 200.

### II.4 Roots Are Factors

- **Hook.** The Zero-Divider offers a locked scoreboard: p(x) = x³ − 4x² − 7x + 10 reads zero at three secret numbers. Find one and the lock cracks.
- **Beats.** Guess x = 1 → factor out (x − 1) → the leftover quadratic → three roots → what the coefficients already knew.
- **Toy.** ROOT FINDER: slide x, watch p(x) and the remainder on division by (x − r) stay equal.
- **Plates.** *Remainder Theorem:* dividing p(x) by (x − r) leaves p(r). Proof: p(x) = (x − r)q(x) + c with c a constant; put x = r. *Factor Theorem:* p(r) = 0 exactly when (x − r) is a factor. *Vieta:* for x² + Bx + C with roots r, s: r + s = −B and rs = C (expand (x − r)(x − s)); the cubic version follows the same way. Corollary: a degree-n polynomial (not the zero polynomial) has at most n roots.
- **IOU.** That polynomial division always works; shown by long division on three examples, listed on The Dependency Map.
- **Fingerprint.** A curve touching the axis at three lit pins, each pin stamped with its bracket.
- **BENCH DEMO · Pick the First Lock.** p(x) = x³ − 7x + 6. Avram tries x = 1 and gets 0, so (x − 1) comes out: (x − 1)(x² + x − 6) = (x − 1)(x − 2)(x + 3). Roots 1, 2, −3; they sum to 0, matching the missing x² term.
- **Forge Job · The Scoreboard Code.** Roots **1, −2, 5**. Remainder on dividing by (x − 3): **−20**. ★★★ Check sum of roots = **4** and product = **−10** against the coefficients.
- **CODEX.** Remainder; Factor; Vieta; STACK LINK: square-cube law (*Build the Suit*).
- **Scrap.** "A cubic can have four roots if you look hard enough."

### II.5 The Cubic Duel

- **Hook.** x³ = 15x + 4 has the answer 4. The secret formula insists on visiting √(−121) on the way there.
- **Beats.** 1535 challenge → the poem → the oath → the printed book → the formula → the impossible step → Bombelli walks through it.
- **Toy.** DUEL CLOCK: a timeline with sealed envelopes; then carry out (2 + i)³ step by step with i² = −1 as a declared rule of the game (its picture arrives in V.5).
- **Plate.** *Bombelli's Passage:* (2 ± √(−1))³ = 2 ± √(−121), so the formula's two cube-root terms add to 4; and 4³ = 64 = 15·4 + 4 checks without any of it. The general cubic formula is DEEP CODEX (heavy, adv).
- **Fingerprint.** A bridge that dips into an indigo fog and comes out on solid ground.
- **BENCH DEMO · A Duel That Behaves.** x³ = 6x + 9. The formula gives cube roots of 9/2 ± √(81/4 − 8), that is of 8 and of 1: x = 2 + 1 = 3. Check: 27 = 18 + 9. Iris: "Enjoy it. The next one bites."
- **Forge Job · The Other Two.** Factor x³ − 15x − 4 = **(x − 4)(x² + 4x + 1)** and find the other roots: **−2 ± √3**. All three are real, yet the formula went through √(−121).
- **CODEX.** Impossible numbers, preview. **Margin.** Tartaglia's poem; Ferrari later solved the quartic. Coffee cup 2.

### The Assay · Shelf II

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | Kit says x + 1/x ≥ 2 for every non-zero x. Which hypothesis of AM-GM did he drop? | Non-negativity; x = −1 gives −2 |
| 2 · Straightforward Application (Workbench) | Solve x² − 6x + 5 ≤ 0 | 1 ≤ x ≤ 5 |
| 3 · Synthesis / Recursive (Theorem) | r and s are the roots of x² − 5x + 3. Find r² + s² without solving | (r + s)² − 2rs = 19 |
| 4 · Creative Construct (The Book) | Factor x⁴ + 4 into two quadratics | Add and subtract 4x²: (x² − 2x + 2)(x² + 2x + 2) |

## Shelf III · Line Meets Circle

**Crisis.** Kit and Iris solve the same problem, one with letters and one with a drawing, and seem to disagree. Both are right.

**History: who put numbers on the plane.**
- **China.** The *Zhoubi Suanjing* and Zhao Shuang's commentary (around the 3rd century CE) prove the Gougu rule with four triangles and a tilted square. Babylonian scribes used the number relation more than a thousand years before Pythagoras was born.
- **Alexandria, about 300 BCE.** Euclid I.47, the "windmill" proof by shearing.
- **France, 1630s.** René Descartes (*La Géométrie*, 1637) and Pierre de Fermat (a manuscript circulating from about 1636) invent coordinate geometry independently.
- **LEGEND.** Descartes, lazing in bed, invents coordinates by watching a fly on the ceiling.
- **Archie arrives** mid-sentence about levers, holding a sand tray.

### III.1 Two Pictures, One Problem

- **Hook.** x + y = 7 and x² + y² = 25. Kit says "I can see it, it's 3 and 4". Iris: "Seeing is one answer. How many are there?" (Kit is right for once, and incomplete.)
- **Beats.** Kit and Avram facing two boards, one covered in chalk scribbles and one with a drawing → Two skaters tracked by brass lenses → the Bench Demo → Avram overlaying the two views → Iris counting two lit points on her fingers.
- **Toy.** DUAL PANE: algebra left, picture right.
- **Plate.** *Two Views Agree:* a pair (x, y) solves a system exactly when it lies on every graph. With (x + y)² = x² + y² + 2xy: xy = 12, so x, y are the roots of t² − 7t + 12 (Vieta): (3, 4) and (4, 3). No others.
- **Fingerprint.** A gold line piercing a chalk circle at two lit points.
- **BENCH DEMO · One Line, One Circle.** x − y = 1 with x² + y² = 25. Put x = y + 1: y² + y − 12 = 0, so (4, 3) and (−3, −4). Avram sketches both crossings before Iris can ask.
- **Forge Job · Two Skaters.** Kit's tracker says two skaters' coordinates (in metres) add to 17 and their squares add to 169. Without solving first, find the product: **60**. Then the positions: **(5, 12) or (12, 5)**.
- **Scrap.** "Two equations, one answer."

### III.2 Squares That Slide

- **Hook.** Three squares on a right triangle. Move the two small ones into the big one without stretching.
- **Beats.** Archie pouring sand mid-sentence about levers → Avram shearing brass squares on a track → the Bench Demo → Camera being mounted on a rink rail → The Gougu four-triangle puzzle on the floor.
- **Toy.** SHEAR LAB: shear squares (Euclid I.47) and rearrange the Gougu four.
- **Plates.** *Pythagoras:* four copies of the triangle in a square of side a + b leave either c² or a² + b²; same frame, same triangles, same leftover. (The leftover tilted shape is a square because the two acute angles sum to 90°: IOU on the angle sum, repaid in IV.1.) *Distance Formula:* d² = (Δx)² + (Δy)². *Converse* (BONUS:).
- **Fingerprint.** The four triangles sliding while the empty area glows.
- **BENCH DEMO · Is It Square?** Corners (0, 0), (4, 2), (3, 4). Squared sides: 20, 25, 5. Since 20 + 5 = 25 (converse of Pythagoras), the angle at (4, 2) is right.
- **Forge Job · The Camera on the Rail.** Cameras see two players at A(2, 3) and B(10, 7) (metres). Mount one camera on the rail y = 1 at equal distance from both: **(8, 1)**, distance **√40 ≈ 6.32 m**. ★★★ Explain why every equal-distance point satisfies 2x + y = 17.
- **Scrap.** "The hypotenuse is a + b" (3, 4: 5, not 7). **Margin.** Gougu; coffee cup 3 (Archie's).

### III.3 The Kissing Point

- **Hook.** Slide a line toward the face-off circle. Two touches, then none. Is there a moment with exactly one?
- **Beats.** Avram pushing a light beam toward a face-off circle → Two dots on the ice merging into one → the Bench Demo → Archie tapping the touching point → An inline-skate drill course in the courtyard with right-angle cones.
- **Toy.** DUAL PANE with a slider s in x + y = s and a root counter.
- **Plates.** *Circle Equation:* x² + y² = r² is Pythagoras said about every point. *Tangency Is a Double Root:* substituting gives 2x² − 2sx + s² − r² = 0 with discriminant 4(2r² − s²); one contact exactly when s = ±r√2.
- **Fingerprint.** Two crossing dots merging into one bright point.
- **BENCH DEMO · Just Touching.** For which c does y = x + c touch x² + y² = 8 once? Substitute: 2x² + 2cx + c² − 8 = 0. Discriminant 64 − 4c² = 0, so c = ±4.
- **Forge Job · The Face-off Circle.** Radius 15 ft, centre at the origin. A skater crosses on the line y = 9: how long is the path inside the circle? **24 ft**. ★★ For the family x + y = s, the grazing value is **s = 15√2 ≈ 21.21**.
- **CODEX.** Tangent; DEPRECATED: "No solution means you made a mistake".
- **BONUS: Taxicab geometry.** Measure distance as |Δx| + |Δy|, the way a player restricted to up-and-across moves would travel. The "circle" of radius r is a square standing on a corner, and the ratio of its taxicab circumference to diameter is exactly 4. (Studied by Hermann Minkowski around 1900; the taxicab name was popularised by Karl Menger in the 1950s.) Real geometry, different distance, stated openly.

### III.4 The Graph Press

- **Hook.** Three slap-shot arcs on the video wall. Archie insists they are the same parabola wearing different coats.
- **Beats.** Three puck light trails over a video wall → Avram cranking a brass graph press → the Bench Demo → Archie delighted by a matched arc → Kit riding the press the wrong direction.
- **Toy.** GRAPH PRESS first appearance: drag h, k and stretch; function machine with domain and range.
- **Plate.** *Every Parabola Is y = x² in Disguise:* ax² + bx + c = a(x − h)² + k with h = −b/2a (II.2 again). Shifts: f(x − h) + k moves the graph right h and up k.
- **Fingerprint.** One glowing parabola stretched and slid onto three puck trails.
- **BENCH DEMO · Undress a Parabola.** y = x² − 6x + 5 = (x − 3)² − 4: the plain parabola moved right 3, down 4, crossing zero at 1 and 5.
- **Forge Job · Match the Arcs** (flight modelled as a parabola, air ignored; distances in metres, all through (0, 0)). Arc A, peak (6, 3): **y = −(x − 6)²/12 + 3**, height at x = 10 is **5/3 m**. Arc B, peak (4, 4): **a = −1/4**, lands at **x = 8**. Arc C, peak (5, 2.5): **a = −1/10**, lands at **x = 10**.
- **Scrap.** "f(x − 3) moves the graph left." **STACK LINK:** projectile arcs (*Build the Suit*).

### The Assay · Shelf III

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | Substituting y = x + 10 into x² + y² = 25 gives no real root. Kit says he made a slip. Did he? | No: the line misses the circle |
| 2 · Straightforward Application (Workbench) | Distance from (−1, 2) to (5, 10) | 10 |
| 3 · Synthesis / Recursive (Theorem) | For which k does y = 2x + k touch x² + y² = 5 exactly once? | Discriminant zero: k = ±5 |
| 4 · Creative Construct (The Book) | A = (0, 0), B = (3, 0). What shape is the set of points twice as far from A as from B? | Let P = (x, y): (x − 4)² + y² = 4, a circle |

## Shelf IV · One Clever Line

**Crisis.** The Diagram-Faker proves "every triangle is..." using a triangle that is secretly equilateral. Drag one corner and watch it fall apart.

**History: measuring the unreachable.**
- **Thales of Miletus, about 600 BCE.** Said to have measured a pyramid from its shadow (reported centuries later by Diogenes Laertius and Plutarch) and, LEGEND, to have sacrificed an ox after proving the angle in a semicircle is right.
- **Heron of Alexandria, 1st century CE.** His *Catoptrics* argues that reflected light takes the shortest path.
- **Braunschweig, 30 March 1796.** Carl Friedrich Gauss, aged **18**, finds that the regular 17-gon can be built with compass and straightedge, the first such advance in about two thousand years, and chooses mathematics over philology.
- **Paris, 1837.** Pierre Wantzel proves that a general angle cannot be trisected with those tools. CITED.

### IV.1 One Parallel Line

- **Hook.** Kit tears the corners off a triangle; they make a straight line "so it's proved". Iris: "For that triangle. With those scissors."
- **Beats.** Diagram-Faker presenting a too-perfect triangle → Kit tearing paper corners → the Bench Demo → Avram snapping one chalk line through a vertex → The fake triangle collapsing when dragged.
- **Toy.** CONSTRUCTION CANVAS: add one line through a vertex, par 1; drag to test.
- **Plate.** *Angle Sum:* draw the parallel to the base through the top vertex; alternate angles copy the two base angles beside the top one: 180°. Uses the **parallel postulate** (IOU; V.4 shows what happens on a sphere). Corollary: an exterior angle equals the two remote interior angles.
- **Fingerprint.** Three coloured wedges folding onto one straight chalk line.
- **BENCH DEMO · Four Corners.** A quadrilateral has angles 90°, 110°, 85°. Avram draws one diagonal, gets two triangles, 360° in all: the fourth is 75°.
- **Forge Job · The Stick Lie.** A triangle of tape on the ice has angles 48° and 67°. Third angle **65°**; exterior angle beside it **115°** ( = 48 + 67).
- **Scrap.** "I measured 1,000 triangles" (measurement is not proof).

### IV.2 Same Shape, New Size

- **Hook.** The arena light pole cannot be climbed. Its shadow can be paced.
- **Beats.** Avram pacing the long shadow of an arena light pole → Nested brass triangles sliding → the Bench Demo → Goalie practice seen from overhead with a light cone from the shooter → Avram as goalie skating out, cone closing.
- **Toy.** SHADOW SCALER: drag sun height and see the ratios hold; then GOALIE CONE: move the goalie out of the net and watch the open angle close.
- **Plates.** *Parallel Cut Theorem:* a line parallel to one side of a triangle divides the other two sides in the same ratio. Proof: two triangles with the same base between the same parallels have equal area; triangles with the same height have areas in the ratio of their bases (Euclid VI.2). *AA Similarity* follows. *Scaling:* lengths ×k, areas ×k², volumes ×k³.
- **Repays.** Slope is constant along a line (used since III). Sine and cosine will not depend on triangle size (V.1).
- **Fingerprint.** Nested triangles sliding like telescope tubes.
- **BENCH DEMO · The Parallel Cut.** DE is parallel to BC with D on AB and E on AC, AD = 4, DB = 2, AE = 6, BC = 9. Then EC = 3, DE = 6, and the small triangle has 4/9 of the area.
- **Forge Job · Cut the Angle.** (a) A 1.8 m player casts a 2.4 m shadow while the pole casts 12 m: pole height **9 m**. (b) Flat overhead model, shooter straight on, 20 ft from the centre of a 6 ft goal mouth. A goalie 3 ft wide covers the whole cone when standing **10 ft** out from the goal line. At 4 ft out he needs **4.8 ft** of width. ★★★ Why not skate all the way out? (Open: a pass beats him. No single right answer; not scored.)
- **Scrap.** "Double the sides, double the area" (×4).

### IV.3 Thales and the Inscribed Angle

- **Hook.** Find the exact centre of a painted face-off circle with only a carpenter's square.
- **Beats.** Kit hunting the centre of a face-off circle → Avram setting a carpenter square on the circle → the Bench Demo → Two diameters crossing in gold → Iris sliding a bead round a brass hoop.
- **Toy.** Drag a point around a circle; add one radius; two isosceles triangles appear.
- **Plates.** *Inscribed Angle:* the angle at the circle is half the central angle on the same arc (radius to the vertex, two isosceles triangles, exterior angle; three cases: centre inside, on, outside). *Thales:* the angle in a semicircle is 90°. *Converse:* a right angle on the circle cuts off a diameter (the circle through the corners of a right triangle has its centre at the hypotenuse midpoint).
- **Fingerprint.** The point sweeping the arc while the angle reading stays frozen.
- **BENCH DEMO · Which Side of the Chord?** Central angle AOB is 130°. A point C on the major arc sees AB at 65°; one on the minor arc sees it at 115°. Iris: "Same chord. Where are you standing?"
- **Forge Job · Centre Ice.** The square's corner sits on the circle; its arms cross the circle at points measured 18 ft and 24 ft from the corner. Diameter **30 ft**, radius **15 ft**. Repeat once and the two diameters cross at the centre. ★★ A central angle of 80° gives an inscribed angle of **40°**.
- **Margin.** Coffee cup 4.

### IV.4 Heron's Mirror

- **Hook.** Bank a pass off the boards. Where must it hit for the shortest path?
- **Beats.** Avram banking a puck off the boards → A ghost rink reflected behind the boards → the Bench Demo → Kit aiming at the midpoint and missing → Iris drawing one gold line into the mirror.
- **Toy.** MIRROR RINK: reflect the target across the boards; the shortest path becomes a straight line.
- **Plate.** *Reflection Principle:* the path A → wall → B has the same length as A → wall → B′, and a straight segment is shortest (triangle inequality, IOU). At the best point the two angles with the wall are equal.
- **Fingerprint.** A ghost rink behind the boards with one straight gold line.
- **BENCH DEMO · Off the Boards.** Boards on the line y = 0, puck at (0, 2), stick at (8, 6). Reflect to (8, −6). The straight line meets the boards at (2, 0); length 8√2.
- **Forge Job · The Bank Pass** (ideal bounce; a real puck loses speed). Passer 3 m from the boards, receiver 5 m from the boards, 6 m apart measured along the boards. Hit the boards **2.25 m** along from the point nearest the passer; total length **10 m**. ★★★ Show both angles have tangent 4/3.
- **Scrap.** "Aim at the midpoint." **Volleyball beat:** the same trick for a ball off a training wall.

### IV.5 Compass Only

- **Hook.** Iris confiscates the protractor. Kit hides a second one.
- **Beats.** Iris confiscating a protractor → Avram at the construction canvas with compass → the Bench Demo → Kit hiding a second protractor → A 17-point star lighting on the dome.
- **Toy.** CONSTRUCTION CANVAS with par: equilateral triangle, perpendicular bisector, angle bisector, hexagon.
- **Plates.** *Euclid I.1:* two circles give an equilateral triangle. *Perpendicular Bisector:* the points equidistant from A and B form it (congruent triangles by SSS, IOU). *30° at par:* bisect the 60°.
- **CITED, not vaulted.** Gauss's 17-gon; the Gauss–Wantzel rule (a regular n-gon is constructible exactly when n is a power of 2 times distinct Fermat primes); BONUS: trisection impossible.
- **Fingerprint.** A 17-gon drawing itself in gold arcs.
- **BENCH DEMO · Half a Right Angle.** Build 45°: perpendicular bisector first, then bisect one right angle. Avram names why each arc is there; the two small triangles are congruent by three sides.
- **Forge Job · The Logo Template.** Build a 30° angle and a regular hexagon for the team crest, within par. ★★★ Which of regular 5, 7, 17 gons are constructible? **5 and 17, not 7** (cited rule).

### The Assay · Shelf IV

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | A proof drops a perpendicular from A and assumes it lands between B and C. Draw the triangle that breaks it | Any triangle with an obtuse angle at B or C |
| 2 · Straightforward Application (Workbench) | Similar triangles with sides 2 : 5; the smaller has area 12. The larger? | 75 |
| 3 · Synthesis / Recursive (Theorem) | Prove opposite angles of a cyclic quadrilateral sum to 180° | Inscribed angle twice; the two central angles fill 360° |
| 4 · Creative Construct (The Book) | AB = 6, AC = 4, BC = 5 and AD bisects angle A. Find BD and prove it | Construct the parallel to AD through C; BD = 3, DC = 2 |

## Shelf V · The Spinning Circle

**Crisis.** Kit's triangle chant meets an angle of 200° and no triangle will hold it.

**History: a word lost in translation.**
- **Hipparchus, about 140 BCE** is credited in later sources with the first table of chords; the table itself is lost. **Ptolemy** (2nd century CE) builds a great one in the *Almagest*.
- **Aryabhata, India, 499 CE** tabulates half-chords, *jya* (also *jiva*). Arabic writers carry the sound over as *jiba*; written without vowels it is later read as *jaib*, a fold or pocket. **Twelfth-century Latin translators** render the pocket as *sinus*. We still say "sine": a two-thousand-year game of telephone.
- **Gauss, János Bolyai and Nikolai Lobachevsky** (early 1800s) find that a consistent geometry exists where the parallel postulate fails. Bolyai wrote to his father, in effect, that he had made a new world out of nothing (show as paraphrase, not quotation). Sphere geometry, by contrast, is ancient: navigators and astronomers needed it.

### V.1 Shadows of a Spinning Stick

- **Hook.** A drumstick tip circles a practice pad. Kit: "Sine is opposite over hypotenuse." Iris: "Opposite what? The angle is 200."
- **Beats.** Kit's chant → the tip goes past 90° → two lamps throw two shadows → name the shadows → a negative height is fine.
- **Toy.** WAVE SPINNER: drag the tip; read both shadows.
- **Plates.** *Unit Circle:* (cos θ, sin θ) is where the tip is, for any angle. It agrees with the triangle ratios from 0° to 90° because similar triangles make ratios size-free (IV.2). *sin²θ + cos²θ = 1:* Pythagoras on the radius.
- **Fingerprint.** A rotating arm with a gold vertical shadow and a chalk horizontal shadow.
- **BENCH DEMO · Past Ninety.** At 120° the tip is at (−1/2, √3/2). Squares: 1/4 + 3/4 = 1. On a 40 cm circle it sits about 34.64 cm up.
- **Forge Job · Stick Height.** Radius 40 cm, height above the pivot at 30°, 150°, 210°: **20, 20, −20 cm**. At 200°: about **−13.68 cm**.
- **Scrap.** "Sine only exists inside a right triangle."

### V.2 Unrolling the Wave

- **Hook.** Unroll the circle into a ribbon. What does the shadow draw?
- **Beats.** Circle peeling into a ribbon of light → Rotating arena display seat with Kit aboard → the Bench Demo → Avram walking along a floor wave → Archie catching the end of the ribbon.
- **Toy.** WAVE SPINNER unroll plus GRAPH PRESS: slide the sine wave 90° left and it lands on cosine.
- **Plates.** *Radian:* the angle that cuts an arc one radius long; arc length = rθ. A full turn is 2π radians (IOU: π is circumference over diameter, the same for all circles; revisited in IX.3). *Phase:* cos θ = sin(θ + 90°).
- **Fingerprint.** A circle peeling open into a glowing wave ribbon.
- **BENCH DEMO · Arc on the Rink.** A skater rounds a circle of radius 3 m through 2 radians: path 2 × 3 = 6 m. In degrees that turn is about 114.6°.
- **Forge Job · The Scoreboard Wheel.** A rotating display's seat: centre 12 m up, radius 10 m, one turn in 40 s, starting at the bottom: h(t) = 12 − 10 cos(9t°). Heights at 5, 10, 20 s: about **4.93, 12, 22 m**. Time per turn above 17 m: **13⅓ s** (from 13⅓ to 26⅔ s).
- **Margin.** *jya* to *sinus*. **STACK LINK:** waves (*Build the Suit*).

### V.3 The Bent Pythagoras

- **Hook.** A shooter wants the widest look at the net. The angle at him is not 90°. Pythagoras sulks.
- **Beats.** Avram with puck facing a goal from a sharp side angle → Goalie cutting the angle → the Bench Demo → Three brass rods on a hinge widening → Iris measuring the opening with a fan of light.
- **Toy.** WAVE SPINNER bridge: swing side b and watch the "correction term" −2ab cos C.
- **Plates.** *Law of Cosines:* put C at the origin and A on the axis; B = (a cos C, a sin C); the distance formula plus V.1 gives c² = a² + b² − 2ab cos C. *Law of Sines:* area = ½ab sin C three ways, so a/sin A = b/sin B = c/sin C.
- **Fingerprint.** Pythagoras's square growing or shrinking as the angle opens past 90°.
- **BENCH DEMO · Two Pucks.** From the face-off dot, pucks lie 3 m and 8 m away with 60° between: c² = 9 + 64 − 24 = 49, so 7 m. The triangle has area 6√3 m².
- **Forge Job · The Shooting Angle.** Posts 6 ft apart. (a) Straight on, 20 ft out: the opening is about **17.06°**. (b) 20 ft out and 10 ft to the side: about **13.73°**. (c) Straight on at the same distance as (b), √500 ≈ 22.36 ft: about **15.28°**. Conclusion: it is not only distance; the side angle costs you.
- **CODEX.** Both laws; STACK LINK: adding forces (*Build the Suit*).

### V.4 Triangles That Break 180°

- **Hook.** Iris draws a triangle on a globe with three right angles. Kit checks his protractor for faults.
- **Beats.** Iris drawing on a great globe → Kit inspecting a protractor → the Bench Demo → Avram stretching string along great circles → Flat map peeling badly off a sphere.
- **Toy.** GLOBE DRAFTER: pole plus two equator points; drag them apart.
- **Plate.** *Girard's Theorem:* on a sphere of radius R, triangle area = R² × (angle sum − π, in radians). Proof: three pairs of lunes cover the sphere once, except that the triangle and its mirror copy are each covered three times. (IOU: sphere area 4πR², repaid in IX.3.) So the angle sum always exceeds 180°. This is not a change of rules: the surface is different, and "straight" means great-circle arc.
- **Fingerprint.** An octant of a globe lit in gold, three square corners.
- **BENCH DEMO · One Eighth of the World.** On a globe of radius 2 the triangle with three right angles has excess π/2, so area 4 × π/2 = 2π. An eighth of 16π: it agrees.
- **Forge Job · Two Meridians.** A triangle with one corner at the North Pole and two on the equator 60° of longitude apart: angle sum **240°**, area **πR²/3** (one twelfth of the sphere). ★★★ Why must every flat map distort something?
- **Scrap.** "Angles always sum to 180°" (true in the plane).

### V.5 BONUS: Numbers That Turn

- **Hook.** Bombelli's impossible numbers are back, and they want a dance floor.
- **Beats.** Brass dial stage with a puck marker → Avram quarter-turning the marker → the Bench Demo → Two turns facing backwards, Kit delighted → Iris allowing a small nod.
- **Toy.** QUARTER-TURN DIAL: ×i turns by 90°; two turns make −1.
- **Plate.** *Multiplying by i Is a Quarter Turn:* i(a + bi) = −b + ai, which is (a, b) rotated 90°. DEEP (heavy, adv): multiplying by cos θ + i sin θ turns by θ (needs the angle-addition formulas, proved on the card); Euler's e^(iθ) is a CITED teaser.
- **Fingerprint.** A small puck icon spinning quarter by quarter round the plane.
- **BENCH DEMO · Turn It.** i(3 + i) = −1 + 3i. Avram plots both: same length √10, a quarter turn apart.
- **Forge Job · The Dial.** (2 + i)(1 + i) = **1 + 3i**. ×i four times returns home; three times equals ×(**−i**).

### The Assay · Shelf V

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | Why can no angle have cos θ = 1.2? | sin² would be negative; the tip never leaves the unit circle |
| 2 · Straightforward Application (Workbench) | Two sides 5 and 8 enclose 60°. Third side? | 7 |
| 3 · Synthesis / Recursive (Theorem) | A triangle has sides 5, 7, 8. Find the angle opposite 7, then the area | 60°; 10√3 |
| 4 · Creative Construct (The Book) | Find sin 15° exactly from an isosceles triangle with apex 30° and legs 1 | Drop the height: sin 15° = √(2 − √3)/2 |

## Shelf VI · The Undo Machine

**Crisis.** Kit orders rice for a chessboard, "a sack should do".

**History: the men who turned multiplying into adding.**
- **LEGEND.** An inventor of chess asks a king for one grain on the first square, two on the next, doubling. Versions are old; the best-known early written one is from the 13th century (Ibn Khallikan, 1256).
- **Francesco Maurolico** (1575) proves that the first n odd numbers make n²; **Pascal** (about 1654) spells out the base case and step; **Augustus De Morgan** names "mathematical induction" in 1838.
- **John Napier, Edinburgh, 1614** publishes logarithm tables after some twenty years of work. **Henry Briggs** rides to meet him in 1615 and they move to base 10. **Jost Bürgi**, a Swiss clockmaker, reaches a similar idea independently and publishes in 1620.
- **LEGEND (flagged).** The schoolboy Gauss summing 1 to 100 in moments: told by a friend after his death; details grew with retelling.

### VI.1 Doubling Gets Out of Hand

- **Hook.** One grain, then two, then four. Which square breaks the Foundry?
- **Beats.** Kit carrying one small rice sack → Grains doubling across squares → the Bench Demo → Rice avalanche through the doors → Avram counting on a crank counter.
- **Toy.** GRAPH PRESS with a chessboard counter.
- **Plate.** *Exponent Laws:* for positive whole exponents count the factors; then a⁰ = 1 and a⁻ⁿ = 1/aⁿ (a ≠ 0) are the only choices that keep aᵐ·aⁿ = aᵐ⁺ⁿ true.
- **Fingerprint.** A chessboard whose last squares bury the hall.
- **BENCH DEMO · Laws at Work.** 2¹⁰ × 2⁻³ = 2⁷ = 128, and (2⁵)² = 2¹⁰ = 1,024. Iris: "Count factors, then tell me why the minus sign cancels them."
- **Forge Job · The Halfway Square.** Grains on square 33 alone: **2³² = 4,294,967,296**, one more than everything on the first 32 squares together.
- **Scrap.** "Doubling is just adding a lot." **STACK LINK:** populations (*Keep It Alive*), carbon (*Run the Planet*).

### VI.2 Dominoes That Actually Knock Each Other Down (Mathematical Induction)

- **Hook.** Kit checked the chessboard total on 10 squares. Iris: "And square 64? And square one million?"
- **Beats.** A real domino run → the first one must fall → each must knock the next → both, or nothing → the chessboard sum → the fake proof that all pucks are one colour.
- **Toy.** DOMINO RUN: supply a base case and a step; remove either and watch the run fail.
- **Plates.** *Principle of Induction* (IOU: a starting assumption of the whole numbers, equivalent to the well-ordering used in I.3). *The Chessboard Sum:* 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1. Base n = 1: 1 = 2¹ − 1. Step: if true for k, then adding 2ᵏ gives 2ᵏ − 1 + 2ᵏ = 2ᵏ⁺¹ − 1. *Geometric Sum:* 1 + r + … + rⁿ⁻¹ = (rⁿ − 1)/(r − 1) for r ≠ 1.
- **Badge.** INDUCTION. It is a named proof weapon from here on.
- **Fingerprint.** A brass domino chain with a glowing first tile and a glowing arrow between neighbours.
- **BENCH DEMO · The Odd Staircase.** Claim: 1 + 3 + … + (2n − 1) = n². Base: 1 = 1². Step: k² + (2k + 1) = (k + 1)². Avram adds one L-shaped gnomon to a square of tiles and it is the next square.
- **Forge Job · Load the Board.** All 64 squares: **2⁶⁴ − 1 = 18,446,744,073,709,551,615** grains. A 16-team knockout bracket: **15 = 1 + 2 + 4 + 8** games.
- **Scrap.** "All pucks are the same colour": the step from 1 puck to 2 has no overlap, so the second domino is never touched.

### VI.3 Napier's Machine

- **Hook.** Multiply 2,048 by 4,096 without multiplying.
- **Beats.** Avram sliding two long brass rules → Kit multiplying on endless paper → the Bench Demo → Rules clicking into line → Archie admiring the scale.
- **Toy.** SLIDE RULE FORGE: two log scales add lengths.
- **Plate.** *Log of a Product:* log_b(xy) = log_b x + log_b y for x, y > 0, b > 0, b ≠ 1. Proof: write x = bᵐ, y = bⁿ; then xy = bᵐ⁺ⁿ.
- **Fingerprint.** Two brass rules sliding until 2 and 3 line up over 6.
- **BENCH DEMO · Adding Exponents.** log₂ 8 + log₂ 32 = 3 + 5 = 8 = log₂ 256, and 8 × 32 = 256.
- **Forge Job · Add to Multiply.** 2¹¹ × 2¹² = 2²³ = **8,388,608**. Then estimate 3,217 × 4,689 from logs 3.5075 + 3.6711 = 7.1786: about **1.51 × 10⁷** (exact 15,084,513). Three figures is what a slide gives; say so.
- **CODEX.** Briggs's base 10. **STACK LINK:** decibels (*Build the Suit*), pH (*Matter Kitchen*).

### VI.4 Mirror Across y = x

- **Hook.** Every machine has an undo button, if it never gives two inputs the same output.
- **Beats.** Tall brass mirror across a diagonal floor line → Machine running forward with a token → the Bench Demo → Same machine running backward → A jammed lever with two tokens to one slot.
- **Toy.** GRAPH PRESS MIRROR: 2ˣ becomes log₂x; x² triggers a warning until the domain is cut.
- **Plate.** *Inverse Is Reflection:* (a, b) is on f exactly when (b, a) is on the inverse, and swapping coordinates reflects in y = x. An inverse exists exactly when f is one-to-one.
- **Fingerprint.** A curve and its twin across a chalk mirror.
- **BENCH DEMO · Run It Backwards.** f(x) = 3x − 4 sends 5 to 11. Undo in reverse order: add 4, divide by 3. The inverse (x + 4)/3 sends 11 back to 5.
- **Forge Job · Three Undo Buttons.** 2x + 6 → **(x − 6)/2**; x² with x ≥ 0 → **√x** (x ≥ 0); 10ˣ → **log₁₀x** (x > 0). ★★★ Why does base 1 have no logarithm?
- **Scrap.** "Every function can be undone."

### VI.5 When Viral Overtakes Steady

- **Hook.** Two game clips. One gains 1,000 views a day from 50,000; one starts at 100 and doubles.
- **Beats.** Two video-game style score towers, one steady → The doubling tower shooting past → the Bench Demo → Avram with a day-counter wheel → Iris pinning a chart-shaped blank plate.
- **Toy.** GRAPH PRESS overlay with a day scrubber.
- **Plate.** *Doubling Eventually Wins* over any fixed daily gain: once the daily doubled amount exceeds the fixed gain, the gap closes by more every day. (Induction, VI.2.)
- **BENCH DEMO · Day Five.** 100 + 100d against 5·3ᵈ. Day 4: 500 against 405. Day 5: 600 against 1,215. Exponential passes on day 5.
- **Forge Job · Overtake Day.** After d days: 50,000 + 1,000d against 100·2ᵈ. Day 9: 51,200 against 59,000. Day 10: **102,400 against 60,000**. Answer: **day 10**.
- **Margin.** Coffee cup 6. Half-life (*Matter Kitchen*) is doubling run backwards.

### The Assay · Shelf VI

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | Find the broken step in "all pucks are the same colour" | 1 to 2: the two groups do not overlap |
| 2 · Straightforward Application (Workbench) | Solve 3·2ˣ = 96 | x = 5 |
| 3 · Synthesis / Recursive (Theorem) | T(1) = 1 and T(n) = 2T(n − 1) + 1. Find and prove T(n); give T(10) | 2ⁿ − 1 by induction; 1,023 |
| 4 · Creative Construct (The Book) | Tile any 2ⁿ by 2ⁿ board with one square missing using L-shaped triples | Induction; place one L at the centre so each quarter lacks one square |

## Shelf VII · Clock Codes

**Crisis.** Iris needs to send Avram a message the Troublemakers can read but not understand.

**History: secrets and pseudonyms.**
- **Pierre de Fermat, 1640** states his "little theorem" in a letter without proof; **Leonhard Euler** publishes a proof in 1736.
- **Carl Friedrich Gauss, 1801** writes the triple-bar congruence sign in *Disquisitiones Arithmeticae*.
- **Sophie Germain**, barred from the École Polytechnique, gets its lecture notes and writes to Gauss from 1804 as "Monsieur LeBlanc". In 1806–07, when French troops occupy his city, she asks a general she knows to see that Gauss stays safe; the truth comes out, and Gauss writes with open admiration. In 1816 she wins the Paris Academy prize for work on vibrating plates.
- **Clifford Cocks, 1973** devises a public-key method at Britain's GCHQ in a short time after joining; it is kept secret until **1997**. **Rivest, Shamir and Adleman** find it independently in 1977, after Diffie and Hellman posed the public-key idea in 1976.

### VII.1 Clock Arithmetic

- **Hook.** A 7-beat drum loop and a 4-beat loop. Where does the short one land inside the long one?
- **Beats.** Avram playing two drum loops → Hockey bench line change under a big dial → the Bench Demo → Kit reading a clock past twelve → Iris spinning the dial.
- **Toy.** CLOCK DIAL: add and multiply mod n.
- **Plate.** *Congruence Respects + and ×:* if a ≡ b and c ≡ d (mod n) then a + c ≡ b + d and ac ≡ bd, since n divides the differences.
- **Fingerprint.** A dial where numbers wrap into coloured spokes.
- **BENCH DEMO · Shrink Before Multiplying.** 38 × 29 on a 12-clock: 38 ≡ 2 and 29 ≡ 5, so the answer is 10.
- **Forge Job · Light and Horn.** A goal light blinks every 7 s and a horn loop repeats every 4 s, both starting at 0. Next together: **28 s**. The 4-loop downbeats land on 7-beats **0, 4, 1, 5, 2, 6, 3**: every beat once, because 4 and 7 share no factor.

### VII.2 Divisibility Tricks, Proved

- **Hook.** Kit's "magic": add the digits, know the remainder.
- **Beats.** Kit performing a magic trick with number tiles → Digit tiles dropping into slots → the Bench Demo → A smudged arena ticket → Avram recovering the missing tile.
- **Toy.** CLOCK DIAL digit machines mod 9 and mod 11.
- **Plates.** *Digit Sum:* 10 ≡ 1 (mod 9), so a number is congruent to its digit sum. *Alternating Sum:* 10 ≡ −1 (mod 11), so it is congruent to the alternating digit sum from the right.
- **Fingerprint.** Each digit's power-of-ten collapsing to a plain 1, or blinking +1, −1.
- **BENCH DEMO · One Number, Two Tests.** 4,725: digit sum 18, so divisible by 9. Alternating sum 5 − 2 + 7 − 4 = 6, so it leaves 6 on division by 11.
- **Forge Job · The Smudged Ticket.** The code 82?5 is divisible by 9: the digit is **3**. Test 80,927 for 11: alternating sum 22, so **divisible** (= 11 × 7,357).
- **Margin.** Sophie Germain. BONUS: Why 41 returns: Euler's lucky numbers (CITED).

### VII.3 Fermat's Repeating Clock

- **Hook.** Powers of 3 mod 7: 3, 2, 6, 4, 5, 1, then 3 again. Coincidence?
- **Beats.** Dial with a lit star path → Avram pulling a crank many turns → the Bench Demo → Cycle closing on itself, Ouro watching jealously → Archie tracing the star.
- **Toy.** CLOCK DIAL powers: cycle tracer.
- **Plate.** *Fermat's Little Theorem:* p prime and p not dividing a gives aᵖ⁻¹ ≡ 1 (mod p). Proof: multiplying 1, …, p − 1 by a only shuffles them (cancelling is legal mod a prime, by Bezout, proved on the card with the Euclidean algorithm); compare the two products and cancel (p − 1)!.
- **Fingerprint.** A star polygon drawn by the hopping powers.
- **BENCH DEMO · A Very High Power.** 2¹⁰³ mod 11. Fermat: 2¹⁰ ≡ 1, so only 2³ = 8 survives.
- **Forge Job · Day 2026.** 3²⁰²⁶ mod 7 = **4** (cycle length 6, 2026 leaves 4). Warm-up: the last digit of 7²⁰²⁶ is **9** (cycle 7, 9, 3, 1; this one is just a cycle, not Fermat).
- **Scrap.** "aⁿ⁻¹ ≡ 1 for every n" (2³ = 8 ≡ 0 mod 4).

### VII.4 A Secret Message for Iris

- **Hook.** Anyone may lock the box. Only Iris can open it.
- **Beats.** Iris handing over an open lockbox → Avram snapping it shut with a public key → the Bench Demo → Troublemakers failing to open it → Iris opening it with an indigo key, half smile.
- **Toy.** CLOCK DIAL lockbox.
- **Plate.** *The Toy Lock Works:* n = 33 = 3 × 11, e = 3, d = 7, and ed = 21 ≡ 1 (mod 20). For every m from 0 to 32, m²¹ ≡ m mod 3 and mod 11 (Fermat, or both sides 0), hence mod 33. Real locks use enormous primes; that factoring them is hard is believed, **not proved** (say so; adv).
- **Fingerprint.** Two keys: one gold and public, one indigo and private.
- **BENCH DEMO · A Lock of Fifteen.** n = 15, e = 3, d = 3. The message 2 locks to 8; 8³ = 512 ≡ 2. It opens.
- **Forge Job · Send "NET".** A = 1 … Z = 26. N, E, T = 14, 5, 20 encrypts to **5, 26, 14**; raising each to the 7th power mod 33 returns 14, 5, 20. ★★★ Why is this toy lock useless against anyone who can factor 33?
- **Margin.** Iris's first coded message; coffee cup 7.

### The Assay · Shelf VII

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | 6x ≡ 6y (mod 9). Must x ≡ y (mod 9)? Say what cancellation needs | No: x = 1, y = 4; the factor must share nothing with the modulus |
| 2 · Straightforward Application (Workbench) | Find 2⁵⁰ mod 7 | 4 |
| 3 · Synthesis / Recursive (Theorem) | Prove n⁵ − n is always divisible by 30 | Fermat mod 5; (n − 1)n(n + 1) covers 2 and 3 |
| 4 · Creative Construct (The Book) | Are there whole numbers with x² + y² = 2027? | Choose mod 4: squares are 0 or 1, but 2027 ≡ 3. No |

## Shelf VIII · Networks & Chance

**Crisis.** Intuition is not evidence. A professional's professional is fooled by three doors.

**History: walks, wagers and a stubborn genius.**
- **Königsberg, 1735–36.** Euler settles the seven-bridge walk and founds graph theory. He later loses most of his sight and keeps producing mathematics.
- **1654.** The Chevalier de Méré's gambling questions start a run of letters between **Pascal and Fermat** on splitting an unfinished game. Pascal's triangle was known centuries earlier in India, Persia and China.
- **Euler's polyhedron formula, 1750s**; Descartes had a closely related result more than a century before.
- **Dietrich Braess, 1968:** adding a road can slow everyone.
- **John Nash, 1950** (cameo at VIII.6): a Nash equilibrium is a set of choices where nobody can do better by changing alone. It need not be the best outcome for the group.
- **1990.** Marilyn vos Savant answers the door puzzle in a magazine column; thousands of letters, many from people with doctorates, say she is wrong. **Paul Erdős** would not accept "switch" until Andrew Vázsonyi showed him a computer simulation (Vázsonyi's own account). Steve Selvin had posed it in 1975.
- **Hockey drama.** 1942 Stanley Cup Final: Toronto loses the first three to Detroit and wins the next four. Longest NHL game: 24–25 March 1936, Detroit beats the Montreal Maroons 1–0 in the **sixth** overtime (Mud Bruneteau).

### VIII.1 Seven Bridges

- **Hook.** Cross every bridge exactly once. Kit has been walking since breakfast.
- **Beats.** Kit exhausted crossing model bridges → Avram colouring landmasses → the Bench Demo → Rink resurfacing route on a floor map without markings → A new little bridge snapping in.
- **Toy.** BRIDGE WALKER with degree counters.
- **Plates.** *Handshake Lemma:* degrees sum to twice the edges. *Euler Walks:* a connected network has a walk using every edge once exactly when it has 0 or 2 odd places (both directions proved; the construction splices loops).
- **Fingerprint.** Four odd places glowing red.
- **BENCH DEMO · Draw the House.** A square with a roof and both diagonals: two corners have degree 3, the others 4, 4, 2. Two odd places, so start at one bottom corner and finish at the other.
- **Forge Job · One More Bridge.** Königsberg degrees are 5, 3, 3, 3. Fewest new bridges for a walk: **1**; for a round trip ending where it began: **2**.

### VIII.2 Count Without Counting

- **Hook.** How many different forward lines can a coach send out? Kit starts listing.
- **Beats.** Ordered picks → each group counted six times → divide → choosing who plays is choosing who sits → Pascal's triangle appears.
- **Toy.** PICK BOARD: tap skaters; duplicates stack to show overcounting.
- **Plates.** *Multiplication Principle.* *C(n, k) = n!/(k!(n − k)!):* count ordered picks, divide by k! orders of each group. *Symmetry:* C(n, k) = C(n, n − k). *Pascal's Rule:* C(n, k) = C(n − 1, k − 1) + C(n − 1, k): the captain is in or out.
- **Fingerprint.** Pascal's triangle with mirrored halves lighting together.
- **BENCH DEMO · Captain and Alternate.** From 5 skaters: captain then alternate is 5 × 4 = 20 ways. A pair with no titles is 20/2 = 10. Iris: "What did the titles buy you?"
- **Forge Job · Roll the Lines.** 12 forwards, lines of 3: **220** (and C(12, 9) = 220). 6 defenders, pairs: **15**. One line with one pair: **3,300**.
- **Scrap.** "Order never matters."

### VIII.3 Only Five Perfect Dice

- **Hook.** Why can nobody forge a fair seven-faced regular die?
- **Beats.** Five brass solids on velvet → Avram stitching a panel ball → the Bench Demo → A seventh die falling apart → Solids unfolding flat.
- **Toy.** POLYHEDRON PRESS.
- **Plates.** *Euler's Formula:* V − E + F = 2 for a connected planar drawing, by induction on edges (VI.2); applies to convex solids. *Five Platonic Solids:* faces meeting q at a corner, p sides each: 1/p + 1/q = 1/2 + 1/E leaves only five pairs.
- **Fingerprint.** Five solids unfolding into flat nets.
- **BENCH DEMO · Count a Cube.** 8 corners, 12 edges, 6 faces: 8 − 12 + 6 = 2. Cut one corner off and count again: 10 − 15 + 7 = 2.
- **Forge Job · The Stitched Ball.** 12 pentagons and 20 hexagons: V = **60**, E = **90**, F = **32**, and 60 − 90 + 32 = 2. **Cold case paid:** six pins on a circle give **31** regions, from the same formula (I.1).

### VIII.4 The Interrupted Series

- **Hook.** A best-of-7 final stops at 3–2 when the ice plant dies. How should the prize be split?
- **Beats.** Dark rink, broken ice plant, blank prize trophy → Avram drawing a branching tree on glass → the Bench Demo → Vintage 1942-style series drama with no logos → Long sixth-overtime players slumped, 1936 style.
- **Toy.** Branching tree of unplayed games on Pascal's triangle.
- **Plate.** *Fair Split:* share the prize by each side's chance of winning if play continued, assuming independent games with equal chances. Say the assumption out loud: real teams are not coins.
- **Fingerprint.** A tree with gold and indigo leaves.
- **BENCH DEMO · Two Games Up.** First to 3, stopped at 2–0. The trailer must win three coin flips: 1/8. Split 7/8 to 1/8.
- **Forge Job · Split the Pot.** At 3–2: leader **3/4**, trailer **1/4**. At 2–0: **13/16** and **3/16**. Coin-flip chance a team down 0–3 wins the series: **1/16**. Chance a best-of-7 goes to game 7: **5/16**.
- **CODEX.** Birthday surprise: with 23 people the chance of a shared birthday is about **50.7%** (365 equally likely days assumed). Count 253 pairs, not 23 people.

### VIII.5 The Door That Fooled Erdős

- **Hook.** Three doors, one gold puck. The host, who knows, opens an empty one. Stay or switch?
- **Beats.** Three brass doors and a gold puck → Host automaton opening an empty door → the Bench Demo → Kit insisting on switch, everyone doubtful → Hundred tiny doors swinging open.
- **Toy.** DOOR SIM: commit first, then 1,000 games.
- **Plate.** *Switch Wins Two Thirds,* given: the host knows, always opens an empty unchosen door, and always offers the switch. Staying wins only if your first pick was right.
- **Fingerprint.** 100 doors, 98 swinging open, one suspicious survivor.
- **BENCH DEMO · Four Doors.** Four doors, the host opens two empties. Your first pick is right 1/4 of the time, so switching wins 3/4.
- **Forge Job · The Hundred Doors.** Host opens 98 empties: switching wins **99/100**. ★★★ If the host opens doors at random and happens to reveal nothing, then with three doors it is **1/2** each.
- **Story.** Kit, doubted by everyone, says "switch" and is right.
- **Scrap.** "Two doors left means 50/50."

### VIII.6 BONUS: The Road That Slowed Everyone

- **Hook.** A free tunnel to the arena opens. Everyone arrives later.
- **Beats.** Two roads to the arena, orderly → Bright new free tunnel → the Bench Demo → Everything jammed → Iris pinning her own conjecture to the Scrap Heap.
- **Toy.** Braess network with 4,000 cars (model: two roads take cars/100 minutes, two take 45).
- **Plate.** *Braess Example:* without the tunnel the drivers split evenly, **65 minutes**; with a zero-minute tunnel nobody gains by leaving the tunnel route, **80 minutes**.
- **BENCH DEMO · A Smaller Jam.** 2,000 cars, two roads at cars/100 minutes, two at 25. Split evenly: 35 minutes. Add a free tunnel and all 2,000 use it: 40 minutes.
- **Forge Job · Close the Tunnel.** Minutes saved by closing it: **15** per driver.
- **Cameo · John Nash.** Why does everyone still take the tunnel? With all 4,000 drivers on it, no single driver gains by switching: a Nash equilibrium. Everyone is playing a best reply, and everyone is 15 minutes worse off.
- **Margin.** Iris admits one of her own conjectures is on the Scrap Heap. Coffee cup 8.

### The Assay · Shelf VIII

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | 23 people. Why is the shared-birthday chance not about 23/365? | Matches live in pairs: 253 of them |
| 2 · Straightforward Application (Workbench) | How many lines of 3 from 12 forwards? | 220 |
| 3 · Synthesis / Recursive (Theorem) | Shortest grid paths 4 right and 3 up that pass through the point 2 right, 1 up | C(3, 1) × C(4, 2) = 18 |
| 4 · Creative Construct (The Book) | Six players: prove three all know each other or three are all strangers | Fix one player; pigeonhole on five links, then chase the triangle |

## Shelf IX · Taming Infinity

**Crisis.** Zeno insists Avram's serve never reaches the net: first it must get halfway.

**History: the edge of the infinite.**
- **Zeno of Elea, about 450 BCE**, argues that motion is impossible.
- **Archimedes of Syracuse** (died 212 BCE) squeezes π between 3 10/71 and 3 1/7, finds the parabola segment, and asks for a sphere in a cylinder on his tomb. **Cicero** found that neglected tomb in 75 BCE.
- **The Palimpsest.** A copy of Archimedes was scraped off and reused as a prayer book; J. L. Heiberg read much of it in 1906; imaging after its 1998 sale recovered more.
- **Nicole Oresme, about 1350** shows the harmonic series grows past every bound.
- **Helge von Koch, 1904** (snowflake); **Wacław Sierpiński, 1915** (triangle).
- **Georg Cantor, 1874 and 1891** shows some infinities are bigger; **Leopold Kronecker** fiercely resisted this style of mathematics.
- **David Hilbert** described his hotel in a 1924 lecture; **George Gamow** made it famous in 1947.
- **John von Neumann, 1923** (the cameo at IX.5): builds the natural numbers out of the empty set. 0 is the empty set, and each next number is the set of all the numbers before it. A colourful Princeton polymath: game theory, computer architecture, and famously lively parties.
- **BONUS margin.** Évariste Galois, dead at 20 after an 1832 duel (calm caption, no violence shown). Emmy Noether, 1918: every symmetry of this kind has a conservation law (STACK LINK).

### IX.1 Zeno and the Endless Sum

- **Hook.** Half the way, then half the rest, then half again. When does the puck arrive?
- **Beats.** Avram serving a volleyball toward the net → Puck stopping halfway again and again → the Bench Demo → Bouncing ball trails → Kit adding blocks that never stop.
- **Toy.** INFINITY SCRUBBER: partial sums.
- **Plates.** *Meaning of an Endless Sum:* the number the partial sums get and stay as close to as you like (the definition, stated plainly). *Geometric Series:* for −1 < r < 1, 1 + r + r² + … = 1/(1 − r), from VI.2 with rⁿ shrinking to 0. *Harmonic Series Diverges:* each block 1/3 + 1/4, 1/5 + … + 1/8, … exceeds 1/2.
- **Fingerprint.** A rink line halved again and again.
- **BENCH DEMO · Thirds.** 1/3 + 1/9 + 1/27 + … = (1/3)/(1 − 1/3) = 1/2. Avram shades a bar and watches the gap shrink to a third each step.
- **Forge Job · The Bouncing Puck Ball.** Dropped from 2 m, rebounding to half each time: total path **6 m**. And 1 + 1/4 + 1/16 + … = **4/3**.
- **Scrap.** "Shrinking terms always give a finite sum."

### IX.2 Archimedes and the Parabola

- **Hook.** Archie draws one triangle in a parabolic arch: "The rest is exactly a third of this."
- **Beats.** Archie framing a parabolic arch window → Avram placing the first triangle → the Bench Demo → Smaller triangles filling in → Archie peaking with joy.
- **Toy.** Triangle stacker.
- **Plate.** *Parabola Segment = 4/3 of its Triangle:* each new pair of triangles has area a quarter of the previous layer (coordinates, III), then IX.1.
- **Fingerprint.** Triangles of fading gold filling an arch.
- **BENCH DEMO · A Taller Arch.** Under y = 4 − x² the big triangle has area 8; the whole arch is 4/3 of it, 32/3.
- **Forge Job · The Arch Window.** Under y = 1 − x² from −1 to 1: triangle area **1**, segment area **4/3**.

### IX.3 Squeezing π

- **Hook.** Trap the circle between two polygons and tighten.
- **Beats.** Polygon rings closing on a brass circle → Circle unrolled into wedges → the Bench Demo → Avram painting a dome → Sphere nested in a cylinder.
- **Toy.** 6, 12, 24, 48, 96 sides; wedge unroll.
- **Plates.** *π Bounds:* 3 10/71 < π < 3 1/7 from the 96-gons (exact square-root recurrence on the DEEP card). *Circle Area = πr²:* thin wedges approach a rectangle r by πr. *Sphere Volume = 4πr³/3:* at every height a hemisphere slice equals a cylinder-minus-cone slice (IOU: the Slice Principle, equal slices give equal volume). *Sphere Area = 4πr²:* thin pyramids give V = rS/3. These repay V.2 and V.4.
- **Fingerprint.** Sphere, cylinder and tombstone, 2 : 3.
- **BENCH DEMO · The First Squeeze.** Inside a circle of diameter 2 a hexagon has perimeter 6; outside, a square has perimeter 8. So 3 < π < 4. Iris: "Sloppy. True. Tighten it."
- **Forge Job · Paint the Dome.** Hemisphere radius 10 m: area **200π ≈ 628.3 m²**; at 10 m² per litre buy **63 L**. Face-off circle area, radius 15 ft: **225π ≈ 706.9 ft²**.

### IX.4 Monsters with Finite Area

- **Hook.** A snowflake with an endless edge that fits inside a puck case.
- **Beats.** Snowflake lamp growing edges → Avram holding it inside a small round case → the Bench Demo → Kit unspooling endless border ribbon → Triangle lamp full of holes.
- **Toy.** Koch stepper; odd entries of Pascal's triangle lighting up Sierpiński.
- **Plate.** *Koch:* perimeter multiplies by 4/3 each step, so it passes every bound; area tends to 8/5 of the start.
- **Fingerprint.** The snowflake inside a fixed circle.
- **BENCH DEMO · One Step of Frost.** Triangle side 9: perimeter 27 becomes 36, and three small triangles add 1/3 of the area.
- **Forge Job · Three Steps.** Side 1: perimeter after 3 steps **64/9**; area **376/243** of the original; limit **8/5**.
- **STACK LINK:** coastlines (*Run the Planet*).

### IX.5 Hilbert's Hotel and Cantor's Diagonal

- **Hook.** The hotel is full. A new guest arrives. Then a bus with infinitely many.
- **Beats.** Hotel corridor with endless brass doors → Guests shifting one door along → the Bench Demo → Avram slashing a diagonal through a tile table → Iris and Avram under the open dome.
- **Toy.** Hotel shuffler; DIAGONAL BUILDER that defeats any list Avram makes.
- **Plates.** *Same Size* means a perfect pairing. *Evens Match Whole Numbers* (n with 2n). *Decimals Cannot Be Listed:* build a number differing from the n-th entry in the n-th digit, using only 4s and 5s so no double spellings arise.
- **Fingerprint.** A gold diagonal slashing a table of digits.
- **BENCH DEMO · One More Guest.** Move room n to n + 1; room 1 is free. Avram: "Nobody is evicted." Iris: "Where did the last guest go?" There is no last guest.
- **Forge Job · Make Room.** One new guest: room n moves to **n + 1**. Endlessly many: room n moves to **2n**, newcomer k takes **2k − 1**.
- **Cameo · John von Neumann.** Every room number in the hotel can be built from nothing: {} is 0, {0} is 1, {0, 1} is 2, and so on. The same restless mind went on to shape game theory and the stored-program computer (shared work, credit it that way).
- **Margin.** More irrationals than fractions (cold case from I.3, paid). Coffee cup 9 unlocks the PROOF LOG egg.

### The Assay · Shelf IX

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 · Conceptual Check (Sketch) | The harmonic terms shrink to 0. Why does that not settle the sum? | Shrinking is needed but not enough; blocks each exceed 1/2 |
| 2 · Straightforward Application (Workbench) | Sum 2 + 2/3 + 2/9 + … | 3 |
| 3 · Synthesis / Recursive (Theorem) | Join the midpoints of a unit square, repeatedly. Total area and total perimeter of all the squares? | 2; 8 + 4√2 |
| 4 · Creative Construct (The Book) | Make one list containing every positive fraction | Order by top plus bottom, then by top, skipping repeats |

## Finale

Three rooms. Opens after Shelves I–IX are certified; BONUS: lessons are never required.

### The Dependency Map

A wall of every vaulted plate with gold threads running back to what it used. Avram taps a plate and traces it down to definitions and IOUs.

| Plate (shelf) | Rests on |
|---|---|
| Infinitely many primes (I) | every number above 1 has a prime factor (induction) |
| √2 irrational (I) | parity, lowest terms, well-ordering |
| Quadratic formula (II) | square identities, distributive law |
| Factor Theorem (II) | polynomial division |
| Distance formula (III) | Pythagoras, angle sum |
| Tangency is a double root (III) | circle equation, discriminant |
| Parallel cut, similarity (IV) | area of triangles, parallel postulate |
| Inscribed angle (IV) | angle sum, isosceles triangles |
| Unit circle (V) | similarity |
| Law of cosines (V) | distance formula, unit circle |
| Girard (V) | sphere area (IX.3) |
| Chessboard sum (VI) | induction |
| Fermat's Little Theorem (VII) | congruence rules, cancellation |
| Toy lock (VII) | Fermat |
| Euler's formula (VIII) | induction |
| Geometric series (IX) | finite geometric sum |
| Sphere area (IX) | sphere volume, Slice Principle |

**The IOU list:** whole-number arithmetic and induction; basic facts of real numbers; the parallel postulate; congruence and area facts; the triangle inequality; polynomial division; the constancy of π; the Slice Principle. Honest, short, visible.

**Audit game.** Four forged plates are hidden in the wall: the Pattern-Jumper's (examples only), the Zero-Divider's 1 = 2, the Diagram-Faker's "every triangle is isosceles" (the drawn point is in the wrong place), and Ouro's circular proof (Girard used to prove the sphere area that Girard rests on). Find each broken thread.

### The Master Stamp

*"All nine shelves, one crucible. Earn the seal."* A cross-shelf exam with the same four tiers, drawing from every shelf's pool. Passing The Book tier brings Iris's one full smile.

| Tier | Sample prompt | Answer |
|---|---|---|
| 1 Conceptual | A simulation ran a million games. What has it proved? | Nothing general; it is evidence |
| 2 Application | Where does y = x meet x² + y² = 50? | (5, 5), (−5, −5) |
| 3 Synthesis | Prove by any shelf's tool that 7ⁿ − 1 is always divisible by 6 | 7 ≡ 1 (mod 6) |
| 4 Creative | Colour every point of the plane in two colours. Prove two points exactly 1 apart share a colour | Take an equilateral triangle of side 1; pigeonhole |

### Open Problems Shelf

Stamped **STILL OPEN**, never vaulted, all BONUS:. **Twin Primes** (are there endlessly many pairs like 11, 13?). **Goldbach** (is every even number above 2 a sum of two primes?). **Collatz** (halve if even, triple and add one if odd: does every start reach 1?; live tester: 27 takes 111 steps). **Odd perfect numbers** (does one exist?). Each card says how far computers have looked without quoting a figure that will age, and why that is not proof.

## Cross-cutting notes

- **Hockey dimensions used:** NHL goal mouth 6 ft wide by 4 ft high; face-off circle radius 15 ft. Rink problems are flat idealised models and say so.
- **Coffee cups:** one per shelf, I to IX (III is Archie's, V hides on the globe stand).
- **Every Forge Job** is free-entry or sentence-tile, starred ★ to ★★★, and verified in tests/verify_math.py when its shelf is built. Numbers in this script were checked with exact or numerical Python on 2026-12-24.
- **Before build:** each shelf gets its own panel-by-panel script file in docs/plans (captions, image prompts, CODEX text, full 30-item Assay pool).

## Build order (approved sequence)

| Milestone | Content |
|---|---|
| M1 | Zero-scroll Chalk & Brass stage, 16 px floor |
| M2 | Non-scrolling Vault hub |
| M3 | Chapter I on the stage; Shelf I revision list; four Bench Demos |
| M4 | CODEX, Proof Log, The Assay, admin and archive on the stage; living docs |
| M5 | Art pass at slot size, full QA gate, screenshots for review |
| M6+ | Shelf II first, then one shelf (or half shelf) per milestone, in order |

## Calls for Alex before the shelves they touch

1. **Lesson counts** grew to II:5, III:4, IV:5, V:4 plus BONUS:, VI:5, VII:4, VIII:5 plus BONUS:, IX:5. Recommended: keep, and build the larger shelves in two milestones.
2. **Laws of cosines and sines (V.3)** are an added ladder patch. Recommended: keep.
3. **Assay tier meanings** are now Conceptual, Application, Synthesis, Creative. The built Chapter I pool predates this. Recommended: re-sort and rewrite its pool inside M4.
4. **Pass targets:** the earlier 75–82% numeric and about 67% conceptual targets assumed the old mix. **Approved by Alex, 2026-12-24:** aim about 80% for Tiers 1–2, 70% for Tier 3, 55–65% for Tier 4, then tune from play.
