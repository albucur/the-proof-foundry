# Chapter Map & Lesson-by-Lesson Plan

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 3, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

Each lesson runs **STORY · TOY · CODEX · Forge Job · PROOF LOG** . Lessons marked BONUS: are optional stretch content. heavy and adv flags are internal (Section 5.5).


### 3.1 Overview of all shelves


| **Shelf** | **Title** | **Core claim / crisis** | **Core 1 (reframed)** | **Core 2 (wonder)** |
|---|---|---|---|---|
| 0 | Bench Check | Calibrate 9 brass instruments (optional, never a gate) | End-of-middle-school baseline | — |
| I | The Liar's Workshop | Patterns lie; only proof survives | Checking examples → conjecture, test, break, prove; even/odd algebra | Contradiction & invariants |
| II | Algebra You Can See | Formulas are pictures, not spells | Quadratic formula via completing the square; AM-GM | Cubic duel; ‘impossible’ numbers preview; Vieta |
| III | Line Meets Circle | Every system is a picture | Systems; Pythagoras; distance & circle equations; GRAPH PRESS | Tangency = double root; taxicab geometry |
| IV | One Clever Line | One auxiliary object cracks it | Geometry proofs via one line, reflection, compass | Gauss's 17-gon; BONUS: trisection impossible |
| V | The Spinning Circle | Trig is a spinning vector | Unit circle; sin²θ + cos²θ = 1; GRAPH PRESS | Spherical/non-Euclidean triangles; BONUS: complex rotation |
| VI | The Undo Machine | Logs undo exponentials | Exponents & logs; inverse = mirror; GRAPH PRESS | Rice on a chessboard; exponential vs linear |
| VII | Clock Codes | Remainders run the world's secrets | Divisibility rules proved | Fermat's Little Theorem; toy public-key code |
| VIII | Networks & Chance | Intuition is not evidence | Counting & probability | Euler graphs; V − E + F = 2; Monty Hall; Braess |
| IX | Taming Infinity | Infinity can be tamed, and sized | Area of a circle; series | Archimedes; Koch; Cantor's diagonal |
| F | Finale | REMOVE ONE AXIOM · ALL-UP TEST · OPEN PROBLEMS SHELF | Everything | Open problems (all BONUS:) |


### 3.2 Shelf I · The Liar's Workshop (Contradiction & Invariants)


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Patterns lie; only proof survives. The Pattern-Jumper's prime machine and circle-regions forecast crack the first shelf on day one. |
| **Anchor people & drama** | The Pythagoreans and Hippasus (√2; the drowning story is stamped LEGEND); Euclid's *Elements* (~300 BCE). |
| **Core 1** | Checking examples reframed as conjecture → test → break → prove; even/odd algebra (2k, 2k + 1) as a proof tool; familiar square roots meet irrationality. |
| **Core 2** | Proof by contradiction and invariants: Euclid's infinite primes, √2 irrational, mutilated-chessboard parity colouring. |
| **Signature toy** | **BREAK-IT SANDBOX** (break-one-rule: allow “proof by 1,000 examples” and watch the Scrap Heap fill). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **I.1 The Prime Machine Lies.** The machine n² + n + 41 prints primes 40 times running; Kit vaults it; at n = 40 it prints 1,681 = 41² and the plate cracks. Then circle regions 1, 2, 4, 8, 16 → 31. | Toy: BREAK-IT SANDBOX (scrub n, pin killers to the Scrap Heap). Forge Job: forecast regions for 6 points on a circle, count, explain why ‘doubling’ was never proved. | Conjecture vs Theorem · Counterexample · DEPRECATED: Proof by many examples · STACK LINK: *Build the Suit* , where measurement confirms but only proof vaults | Scrap Heap opens; first hidden coffee cup |
| **I.2 Euclid's Endless Primes.** Iris: “Fine. List every prime.” Multiply them all and add 1. | Toy: Proof Scrubber through Euclid's argument; 2·3·5·7·11·13 + 1 = 30,031 = 59 × 509 shows the new number need not be prime, only have a new prime factor. Forge Job: given a ‘complete’ finite list, produce a prime missing from it. | Proof by contradiction · Euclid's theorem · DEPRECATED: “Euclid's number is always prime” | Euclid's *Elements* , ~300 BCE |
| **I.3 The Drowned Number.** The Pythagoreans' cult of whole-number ratios meets the diagonal of a unit square. | Toy: proof strip on a² = 2b² in lowest terms (even/odd chase). Forge Job: run the same proof on √3 and on √4; find the exact line where it fails for √4. | Irrational number · Even/odd algebra · Lowest terms / well-ordering (adv) | LEGEND card: Hippasus's drowning is unverified |
| **I.4 The Mutilated Chessboard.** Kit has 31 dominoes and a board missing two opposite corners. | Toy: BREAK-IT SANDBOX tiling mode with colour toggle. Forge Job: damaged bathroom floor: which damaged-tile patterns can still be domino-tiled? Count colours, justify. | Invariant · Parity colouring · DEPRECATED: “Try harder and it'll fit” · STACK LINK: conservation laws (*Build the Suit* ) | BONUS: Gomory's theorem: remove one black and one white square and a tiling always exists |


### 3.3 Shelf II · Algebra You Can See


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Formulas are pictures, not spells. Kit has memorised FOIL and the formula; Iris asks “why?” and the plate cracks. |
| **Anchor people & drama** | Al-Khwarizmi (~820 CE, House of Wisdom, Baghdad); Cardano vs Tartaglia (1535 duel, 1539 oath, 1545 *Ars Magna* , 1548 Ferrari challenge); Viète. |
| **Core 1** | (a + b)² and difference of squares as area; completing the square with literal sliding tiles → quadratic formula; AM-GM visually, (a + b)² ≥ 4ab. |
| **Core 2** | The cubic duel; square roots of negatives appearing inside correct real answers (preview of Ch V); Vieta's formulas. |
| **Signature toy** | **TILE SLIDER** (break-one-rule: allow a negative-area tile → preview of ‘impossible’ numbers). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **II.1 Tiles That Multiply.** A drum riser grows by b on each side. | Toy: TILE SLIDER area model of (a + b)² and a² − b² = (a − b)(a + b). Forge Job: mental 49 × 51 = 2,500 − 1 = 2,499, then design your own shortcut and prove it. | Distributive law as area · DEPRECATED: FOIL · Scrap Heap: (a + b)² = a² + b² | ‘al-jabr’ → algebra; al-Khwarizmi → algorithm |
| **II.2 Al-Khwarizmi's Missing Corner.** His own puzzle: x² + 10x = 39. | Toy: slide tiles; add the missing 5 × 5 corner: (x + 5)² = 64, so x = 3. Forge Job: complete the square on ax² + bx + c = 0 as a proof strip; the quadratic formula falls out, then gets its name. | Completing the square · Quadratic formula (derived, then named) · Discriminant · DEPRECATED: quadratic-formula jingle | House of Wisdom, ~820 CE |
| **II.3 The Cubic Duel.** Secret formulas, a broken oath and a public challenge. | Toy: TILE SLIDER with negative-area tile (break-one-rule). Forge Job: Bombelli's x³ = 15x + 4 has the real root x = 4, yet the cubic formula routes through √(−121). | Cubic formula (DEEP, heavy, adv) · ‘Impossible’ numbers preview → Ch V | 1535 duel · 1539 oath · 1545 *Ars Magna* · 1548 Ferrari challenge |
| **II.4 The Best Fence.** Fixed fence, biggest volleyball practice pen. | Toy: four a × b rectangles in a square of side a + b leave a (a − b)² hole, so (a + b)² ≥ 4ab. Forge Job: 40 m of fence, three sides against a wall: best pen is 10 × 20 = 200 m²; prove it. | AM-GM · Vieta's formulas (sum −b/a, product c/a) · STACK LINK: square-cube law (*Build the Suit* Ch II) | Viète's letters for unknowns |


### 3.4 Shelf III · Line Meets Circle


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Every system of equations is a picture. Two classmates' answers disagree; both pictures are right. |
| **Anchor people & drama** | Descartes and Fermat (coordinates, independently); Pythagoras and the Chinese Gougu proof. Archie arrives mid-sentence about levers. |
| **Core 1** | Systems as intersections; (x + y)² = x² + y² + 2xy; Pythagoras by shearing squares; distance and circle equations. |
| **Core 2** | Tangency is a double root (Δ = 0); taxicab distance turns a circle into a square. |
| **Signature toys** | **DUAL PANE** (break-one-rule: taxicab distance) + **GRAPH PRESS** bridge (first appearance). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **III.1 Two Pictures, One Problem.** x + y = 7 and x² + y² = 25. | Toy: DUAL PANE (algebra left, geometry right). Forge Job: get xy = 12 from the identity without solving, then read (3, 4) and (4, 3) off the picture. | System = intersection · Identity (x + y)² = x² + y² + 2xy | Descartes and Fermat, coordinates independently |
| **III.2 The Kissing Point.** Slide the line until it just touches. | Toy: DUAL PANE s slider: 2 roots, 1 double root, 0 roots; tangent exactly when s = r√2. Break-one-rule: taxicab circle. Forge Job: predict-then-prove the tangent s for a given r. | Discriminant as geometry · Tangent line · DEPRECATED: “No solution means you made a mistake” | Taxicab geometry |
| **III.3 Squares That Slide.** Archie draws in sand. | Toy: Proof Scrubber shearing squares (Euclid I.47) and the Gougu dissection. Forge Job: place a cell tower covering two towns equally (perpendicular bisector + distance formula + a road constraint). | Pythagoras · Distance formula · Circle equation · STACK LINK: vector magnitude (*Build the Suit* ) | Gougu proof; Archie's first coffee-cup cameo |
| **III.4 The Graph Press.** Every parabola is y = x² in disguise. | Toy: GRAPH PRESS (drag h, k, stretch; MIRROR y = x warns on vertical-line failure). Forge Job: match three volleyball arcs to vertex-form equations. | Function machine (domain, range) · f(x − h) + k · Vertex form = completing the square as a move · STACK LINK: projectile arcs (*Build the Suit* ) | LEGEND: Descartes's fly on the ceiling |


### 3.5 Shelf IV · One Clever Line


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | One auxiliary object cracks a hard problem in two steps. The Diagram-Faker's ‘proofs’ all use secretly equilateral triangles. |
| **Anchor people & drama** | Thales; Euclid; Heron; Gauss (the regular 17-gon at 19); BONUS: angle trisection impossibility. |
| **Core 1** | Triangle sum via one parallel line; Thales and the inscribed angle via one radius; Heron's shortest path by reflection; Euclid I.1. |
| **Core 2** | Compass-and-straightedge constructibility; Gauss's 17-gon; BONUS: proofs that some constructions are impossible. |
| **Signature toy** | **CONSTRUCTION CANVAS** (par = fewest auxiliary objects; break-one-rule: drag ‘any’ triangle asymmetric and watch the fake theorem collapse). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **IV.1 One Parallel Line.** The Diagram-Faker ‘proves’ a theorem with a too-perfect triangle. | Toy: CONSTRUCTION CANVAS: one parallel line through a vertex; drag to test. Forge Job: exterior-angle theorem in one auxiliary line, par 1. | Alternate angles · Triangle-sum theorem (uses the parallel postulate → Ch V) · DEPRECATED: two-column template | Thales measures pyramids by shadows |
| **IV.2 Thales's Radius.** Any point on a semicircle sees the diameter at 90°. | Toy: drag a point around the circle; add one radius; two isosceles triangles appear. Forge Job: find the centre of a round drum head using only a carpenter's square. | Thales's theorem · Inscribed angle = half the central angle | Thales, traditionally the first named prover |
| **IV.3 Heron's Mirror.** Volleyball bank shot off a wall. | Toy: reflect the target across the wall; the straight line is shortest. Forge Job: shortest hose path from a tap to the river and on to the shed; prove equal angles. | Reflection principle · Angle in = angle out · STACK LINK: least-time light paths (*Build the Suit* ) | Heron of Alexandria |
| **IV.4 Compass Only.** Iris bans the protractor. | Toy: Euclid I.1 equilateral triangle; bisect and hexagon at par. Forge Job: construct a perpendicular bisector and a 30° angle at par. | Construction rules · Euclid I.1 · BONUS: angle trisection impossible (Wantzel, 1837; adv) | Gauss's 17-gon at 19 |


### 3.6 Shelf V · The Spinning Circle


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Trigonometry is a spinning vector, not a chant. Kit's SOHCAHTOA song meets a 200° angle and breaks. |
| **Anchor people & drama** | Hipparchus; Aryabhata (*jya* → sine, a chain of mistranslations); Ptolemy; Gauss, Bolyai and Lobachevsky (non-Euclidean geometry). |
| **Core 1** | Unit circle vector; sine and cosine as shadows; unroll into a wave; radians as arc length; sin²θ + cos²θ = 1. |
| **Core 2** | A spherical triangle with three right angles (270°); BONUS: complex numbers as rotation. |
| **Signature toys** | **WAVE SPINNER** + **GRAPH PRESS** bridge (cos x is sin x shifted 90° left) + BONUS **QUARTER-TURN DIAL** ; break-one-rule: drop the parallel postulate. |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **V.1 Shadows of a Spinning Vector.** A drumstick tip circling on a practice pad. | Toy: WAVE SPINNER: spin the vector, watch two shadows. Forge Job: height of a stick tip at any angle, including angles past 90°. | Unit circle · Sine and cosine as shadows · sin²θ + cos²θ = 1 is Pythagoras · DEPRECATED: SOHCAHTOA chant · STACK LINK: waves (*Build the Suit* ) | Hipparchus's chord table |
| **V.2 Unrolling the Wave.** Unroll the circle into a ribbon. | Toy: WAVE SPINNER unroll + GRAPH PRESS: slide sin x 90° left and it becomes cos x. Forge Job: Ferris-wheel seat height as a function of time. | Radian = arc length on the unit circle · Periodic function · Phase shift | *jya* → *jiba* → *jaib* (‘fold/pocket’) → Latin *sinus* |
| **V.3 BONUS: Complex Numbers as Rotation.** Bombelli's ‘impossible’ numbers come back. | Toy: QUARTER-TURN DIAL: ×i turns a drum-kit icon 90°; i² = −1 is two quarter-turns; ×(cos θ + i sin θ) turns by θ. Forge Job: predict where ×i four times lands, then three times. | i as quarter-turn · Multiplying = rotate and scale · DEEP: Euler's e^(iθ) = cos θ + i sin θ (heavy, adv) | Callback to II.3 |
| **V.4 Triangles That Break 180°.** Iris draws a triangle on a globe. | Toy: sphere triangle (pole + two equator points a quarter-turn apart = three 90° angles). Break-one-rule: drop the parallel postulate. Forge Job: angle sum of a flight-route triangle; why do flat maps lie? | Parallel postulate · Non-Euclidean geometry · DEPRECATED: “Angles always sum to 180°” (true only in the flat plane) · STACK LINK: curved spacetime (*Build the Suit* ) | Gauss, Bolyai, Lobachevsky |


### 3.7 Shelf VI · The Undo Machine


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | A logarithm is an undo button for exponentials. Kit underestimates doubling and the Foundry runs out of rice. |
| **Anchor people & drama** | John Napier (1614 tables), Henry Briggs (base 10), Jost Bürgi (independent tables). |
| **Core 1** | Exponent rules derived, not memorised; logs turn multiplication into addition; inverse = mirror across y = x. |
| **Core 2** | Rice on a chessboard (2⁶⁴ − 1 grains); exponential vs linear growth. |
| **Signature toys** | **SLIDE RULE FORGE** + **GRAPH PRESS** bridge (reflect y = 2ˣ across y = x → log₂ x); break-one-rule: log base 1. |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **VI.1 Doubling Gets Out of Hand.** One grain on the first square, doubling each square. | Toy: GRAPH PRESS y = 2ˣ with a chessboard counter. Forge Job: show the total is 2⁶⁴ − 1 (each square holds one more than all before it). | Exponent rules derived · a⁰ = 1, a⁻ⁿ = 1/aⁿ · STACK LINK: populations (*Keep It Alive* ), carbon (*Run the Planet* ) | The rice-and-chessboard legend (LEGEND) |
| **VI.2 Napier's Machine.** Multiplying huge numbers by adding. | Toy: SLIDE RULE FORGE: two log scales slide to multiply. Forge Job: multiply two 4-digit numbers using only addition and the scale. | Logarithm as an exponent · log(ab) = log a + log b · Briggs's base 10 | Napier's 1614 tables; Bürgi independently |
| **VI.3 Mirror Across y = x.** Every machine has an undo, if it passes the test. | Toy: GRAPH PRESS MIRROR y = x: 2ˣ → log₂ x; x² warns until the domain is cut. Break-one-rule: log base 1. Forge Job: undo three machines and state their domains. | Inverse function · Vertical-line test · Why base 1 fails · STACK LINK: decibels (*Build the Suit* ), pH, half-life (*Matter Kitchen* ) | — |
| **VI.4 When Viral Overtakes Steady.** Two videos, two growth laws. | Toy: GRAPH PRESS overlay of linear and exponential. Forge Job: A starts at 50,000 views +1,000/day; B starts at 100 and doubles daily. B overtakes on day 10 (102,400 > 60,000); prove day 9 is too early. | Exponential vs linear · Solving with logs · DEPRECATED: “Doubling is just adding a lot” | Second-half-of-the-chessboard idea |


### 3.8 Shelf VII · Clock Codes


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Remainders run the world's secrets. Iris wants to send Avram a message the Troublemakers can read but not understand. |
| **Anchor people & drama** | Fermat, Euler, Gauss; Sophie Germain (writing as “Monsieur LeBlanc”); Clifford Cocks (1973, secret); BONUS: Rivest–Shamir–Adleman (1977). |
| **Core 1** | Divisibility tricks proved, not chanted (10 ≡ 1 (mod 9) makes the digit-sum test work). |
| **Core 2** | Clock arithmetic mod n; Fermat's Little Theorem as a repeating clock; a toy-sized public-key code (principle only). |
| **Signature toy** | **CLOCK DIAL** (spin powers mod n, find the cycle, send Iris a secret message; break-one-rule: a composite ‘prime’ makes decryption garble). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **VII.1 Clock Arithmetic.** Two drum loops and a 12-hour clock. | Toy: CLOCK DIAL addition and multiplication mod n. Forge Job: a 7-beat and a 4-beat loop: which beat of the 7-loop lines up with every 4-loop downbeat? | Congruence mod n · Remainder arithmetic · STACK LINK: Bench Check Prime Sieve (LCM) | Gauss's ≡ notation, 1801 |
| **VII.2 Divisibility Tricks Proved.** Kit's ‘magic’ digit-sum trick. | Toy: CLOCK DIAL mod 9 and mod 11 digit machines. Forge Job: prove the alternating-sum test for 11. | Digit-sum test via 10 ≡ 1 (mod 9) · Alternating test via 10 ≡ −1 (mod 11) · DEPRECATED: unexplained divisibility rules | Sophie Germain as “Monsieur LeBlanc” |
| **VII.3 Fermat's Repeating Clock.** Powers of 3 mod 7 spin around the dial. | Toy: CLOCK DIAL powers mod a prime; cycle length divides p − 1. Forge Job: last digit of 7²⁰²⁶ (cycle 7, 9, 3, 1 → 9). | Fermat's Little Theorem aᵖ⁻¹ ≡ 1 (mod p) for p ∤ a · Cycle length | Fermat stated it without proof; Euler proved it |
| **VII.4 A Secret Message for Iris.** Public lock, private key. | Toy: toy code with n = 33 = 3 × 11, e = 3, d = 7: 4 encrypts to 31, and 31⁷ ≡ 4 (mod 33). Break-one-rule: a composite ‘prime’. Forge Job: encrypt a 3-letter word, swap with Iris, decrypt. | Public-key principle (adv) · Why factoring is hard · BONUS: RSA (1977) | Cocks, 1973, kept secret until 1997 |


### 3.9 Shelf VIII · Networks & Chance


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Intuition is not evidence. Uncle Paul himself was fooled by a door. |
| **Anchor people & drama** | Euler (Königsberg, 1736; later nearly blind yet prolific); Pascal & Fermat (1654 letters, the problem of points); Dietrich Braess; Erdős and Monty Hall. |
| **Core 1** | Counting, Pascal's triangle and probability as careful reasoning over sample spaces. |
| **Core 2** | Odd-degree vertices; V − E + F = 2 → 5 Platonic solids; Braess's paradox; Birthday Paradox (23 people > 50%); Monty Hall. |
| **Signature toys** | **BRIDGE WALKER** (break-one-rule: cross one bridge twice), **POLYHEDRON PRESS** , **DOOR SIM** (commit stay/switch, run 1,000 games). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **VIII.1 Seven Bridges.** Walk every bridge exactly once. | Toy: BRIDGE WALKER (all four land masses odd → impossible). Forge Job: add the fewest bridges so a full walk exists; prove minimality. | Graph · Degree · Euler-path theorem (0 or 2 odd vertices) · Handshake lemma | Königsberg, 1736 |
| **VIII.2 Only Five Perfect Dice.** Why no fair 7-faced regular die? | Toy: POLYHEDRON PRESS (snap faces, count V, E, F). Forge Job: a stitched ball of 12 pentagons and 20 hexagons: 60 − 90 + 32 = 2. | Euler's formula · Five Platonic solids proof (adv) | Plato's solids, Euclid Book XIII |
| **VIII.3 Points, Pascal & Paradox.** A volleyball match is interrupted at 2–1 (first to 3 sets). | Toy: Pascal's triangle builder + Braess road network. Forge Job: split the prize fairly: leader 3/4, trailer 1/4; then the Birthday Paradox (23 people ≈ 50.7%). | Problem of points · Pascal's triangle · Braess's paradox · DEPRECATED: “Adding a road always helps” | Pascal & Fermat letters, 1654 |
| **VIII.4 The Door That Fooled Erdős.** Stay or switch? | Toy: DOOR SIM: commit, then run 1,000 games (switch wins ≈ 2/3). Forge Job: explain why with the 3-case table and the 100-door version. | Conditional probability · DEPRECATED: “Two doors left means 50/50” | Erdős was convinced only by simulation |


### 3.10 Shelf IX · Taming Infinity


| **Element** | **Plan** |
|---|---|
| **Core claim / crisis** | Infinity can be tamed, and even sized. Zeno says Avram's serve never reaches the net. |
| **Anchor people & drama** | Archimedes (parabola, π via 96-gons, sphere = 2/3 cylinder on his tombstone, the Archimedes Palimpsest); Zeno; Koch; Sierpiński; Cantor (1891 diagonal proof, Kronecker's opposition); Hilbert (Hilbert's Hotel; BONUS Geo cameo). Margin: Galois (1832 duel, calm off-panel caption; BONUS quintic unsolvability) and Emmy Noether (1918, BONUS symmetry-conservation STACK LINK). |
| **Core 1** | Area of a circle unrolled to πr²; geometric series. |
| **Core 2** | Archimedes's series; Koch snowflake (infinite perimeter, finite area); odd Pascal entries → Sierpiński; Cantor's sizes of infinity. |
| **Signature toy** | **INFINITY SCRUBBER** (break-one-rule: the harmonic series explodes even though its terms shrink). |


| **Lesson · story hook** | **Toy · Forge Job** | **CODEX cards** | **MARGIN NOTES** |
|---|---|---|---|
| **IX.1 Zeno and the Parabola.** Archie stacks triangles inside a parabola. | Toy: INFINITY SCRUBBER: 1 + 1/4 + 1/16 + … = 4/3; break-one-rule: harmonic series diverges. Forge Job: a bouncing ball's total distance as a series. | Geometric series · DEPRECATED: “Infinitely many terms means an infinite sum” · Scrap Heap: “shrinking terms always converge” | Archimedes, ~1,800 years before calculus |
| **IX.2 Squeezing π.** Polygons inside and outside a circle. | Toy: 6 → 12 → 24 → 48 → 96 sides: 3 10/71 < π < 3 1/7; wedge-unroll to πr². Forge Job: paint a hemispherical dome using the sphere-in-cylinder result. | π via polygons · Circle area by slicing · Sphere = 2/3 cylinder · DEEP: limits (calculus only in DEEP CODEX) | Archimedes Palimpsest; the tombstone |
| **IX.3 Monsters with Finite Area.** The Koch snowflake grows forever. | Toy: Koch steps (perimeter ×4/3 each step → ∞; area → 8/5 of the start) + odd Pascal entries light up Sierpiński. Forge Job: perimeter and area after 3 steps, then the limit. | Fractal · Self-similarity · STACK LINK: coastlines (*Run the Planet* ) | Koch, 1904; Sierpiński, 1915 |
| **IX.4 Hilbert's Hotel & Cantor's Diagonal.** A full hotel takes infinitely many new guests. | Toy: Hotel shuffler, then a diagonal builder that defeats every list of decimals. Forge Job: show the even numbers and the whole numbers have the same size. | Countable vs uncountable · Diagonal argument (adv) · STACK LINK: Gamow's *One Two Three... Infinity* · BONUS: Geo cameo | Cantor 1891; Kronecker; BONUS: Galois 1832; BONUS: Noether 1918 |


### 3.11 Finale


| **Finale element** | **Design** |
|---|---|
| **REMOVE ONE AXIOM** | Switch off one axiom (no-division-by-zero, the parallel postulate, well-ordering, or the definition of a prime). Avram predicts which vault plates fail; the simulation then cascades cracks through every shelf that depended on it. 3 undo tokens + a 1-sentence defence for each prediction. |
| **ALL-UP TEST** | An all-chapters, 4-tier IRIS ASKS checkride drawing from every shelf's pool. Passing The Book tier here triggers Iris's one full smile. |
| **OPEN PROBLEMS SHELF** | All BONUS: Twin Primes; Goldbach; a live Collatz tester that explains why billions of checks still do not earn a vault plate; odd perfect numbers. The last frame reads STILL OPEN. |


| **Mathematical integrity check** Every theorem proposed above for a vault plate is a proved result. Collatz, Goldbach, Twin Primes and odd perfect numbers appear only on the OPEN PROBLEMS SHELF and are never vaulted. |
|---|


