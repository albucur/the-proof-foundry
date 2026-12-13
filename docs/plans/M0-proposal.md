**MILESTONE 0 · CONCEPT & ARCHITECTURE PROPOSAL**

**The Proof Foundry**

*Mathematics · an interactive, offline-capable, iPad-first course in mathematical thinking, elegance and proof*


| **Item** | **Detail** |
|---|---|
| **Prepared for** | Alex Bucur (Owner) |
| **Learner** | Avram (a teen) |
| **Date** | Sunday, Dec 13, 2026 (ET) |
| **Sister app** | *Build the Suit* (physics), repo albucur/physics-workshop, live builds v1–v29 |
| **Proposed repo** | albucur/the-proof-foundry · GitHub Pages |
| **Status** | M0 gate document: concept and architecture only, for approval |


| **Gate reminder: M0 only** This document proposes the concept, cast, chapter map, toys, checkrides, anchor text, Bench Check and engineering plan. It contains no chapter scripts, no app code and no art. Nothing is built until the owner approves (see Section 9, reply by number). |
|---|

**Contents**

**1.**  Executive Summary & Concept Note

**2.**  Cast & Model-Sheet Prompts

**3.**  Chapter Map & Lesson-by-Lesson Plan

**4.**  Interactive Toy Architecture & Forge Jobs

**5.**  Checkride System (IRIS ASKS), Tier Metaphor & Animated Splash

**6.**  Anchor-Text Recommendation

**7.**  Baseline Inventory & Chapter 0 · Bench Check Plan

**8.**  Engineering, Hosting, QA & Milestone Roadmap

**9.**  Direct Open Questions for Approval (Reply by Number)


## 1. Executive Summary & Concept Note


### 1.1 Mission

*The Proof Foundry* is a complete, interactive, offline-capable course for an iPad that sets out to make a sharp teenager fall in love with mathematical thinking, elegance and proof. It is the sister app to *Build the Suit* and inherits its philosophy, UX patterns, and its engineering, art, QA, backup and publish workflow (live builds v1–v29). It is a game-like workshop, not a homeschool checklist, a tutoring worksheet or an Olympiad-grind bootcamp.


### 1.2 Target bar

- **Learner:** Avram, a teen, end of middle school / early high school. Sharp, curious, quick; plays drums and volleyball; likes video games.
- **Allergies:** condescension, textbook lectures, rote memorisation. Baby talk never lands.
- **What lands:** drums (polyrhythms as LCMs), volleyball (serve angles as reflections), games (levels, par, stars, unlocks).
- **Calibration:** 9th–10th grade mathematics with real stretch (the middle-upper-stretch spectrum).

### 1.3 Dual Core philosophy (non-negotiable in every chapter)

Every chapter pairs **Core 1** , a familiar school tool reframed as theorem, proof, construction and synthesis, with **Core 2** , a stretch into pure mathematical wonder. Method: reasons, not rituals; conjecture → test → break → prove; constraints first, solutions second; derive, then name; history as debugging; never dumb down.


| **#** | **Core 1 · Familiar tool reframed** | **Proof Foundry treatment** |
|---|---|---|
| 1 | Systems of equations | Algebra and geometry as one picture: line x + y = s meets circle x² + y² = r²; (x + y)² = x² + y² + 2xy; tangency = double root. |
| 2 | Quadratic formula | Completing the square with literal sliding tiles (Al-Khwarizmi), so the formula becomes inevitable. |
| 3 | Geometry proofs | One clever auxiliary line, reflection or compass construction cracks a hard problem in two steps. |
| 4 | Trigonometry | A vector spinning on the unit circle; sine and cosine as shadows; sin²θ + cos²θ = 1 is Pythagoras. |
| 5 | Logarithms | Napier's machine turns multiplication into addition, and its undo. |
| 6 | Inequalities | AM-GM proved visually with squares; the best rectangle for a fixed fence is a square, for a reason. |
| 7 | Pythagoras | Shearing and sliding squares live until the areas visibly match; distance formula and circle equation fall out. |
| 8 | Functions & graphs | Machine f with domain and range; f(x − h) + k slides; a·f(x) and f(bx) stretch; inverse = mirror across y = x. |


| **#** | **Core 2 · Pure wonder** | **Home shelf** |
|---|---|---|
| 1 | Proof by contradiction & invariants: Euclid's infinite primes, √2 irrational, mutilated chessboard | Ch I |
| 2 | Modular clock arithmetic & codes: Fermat's Little Theorem → toy public-key encryption | Ch VII |
| 3 | Euler's graphs & polyhedra: Königsberg bridges, V − E + F = 2 → 5 Platonic solids | Ch VIII |
| 4 | Archimedes's infinite series & slicing: taming infinity ~1,800 years before calculus | Ch IX |
| 5 | Cantor's sizes of infinity: Hilbert's Hotel & the diagonal proof | Ch IX |
| 6 | BONUS: Complex numbers as rotation: ×i turns 90°, i² = −1 is two quarter-turns, the unit circle is a multiplication table of rotations | Ch V |
| 7 | Intuition-breaking paradoxes: Birthday Paradox, Monty Hall, Braess's paradox, Koch snowflake (infinite perimeter, finite area) | Ch VIII, IX |


### 1.4 Two woven bridge threads

- **Functions & Graph Transformations (Ch III → V → VI):** one shared **GRAPH PRESS** widget (drag h, k; stretch handles; a MIRROR y = x button that warns when the mirror image fails the vertical-line test). Flagged heavy when combined with quadratics, trig or logs.
- **BONUS: Complex Numbers as Rotation (Ch V):** ×i = 90° turn; i² = −1 = half-turn; ×(cos θ + i sin θ) = turn by θ; Euler's e^(iθ) = cos θ + i sin θ as a one-card DEEP CODEX teaser (heavy + adv).

### 1.5 Unifying artifact & setting

**The Proof Vault (Indestructible Theorem Engine).** An empty round vault with 9 bare brass shelves, one per chapter, under a plaque: *“Nothing enters until it cannot be broken.”* Iris's **Break-It Hammer** stress-tests every plate. A theorem Avram proves earns a gold **THEOREM VAULTED** plate; a shelf that survives its checkride earns the rail stamp **UNBREAKABLE ✓ (VAULT CERTIFIED)** .

**The Scrap Heap.** Beside the vault, every broken conjecture is pinned with its killer counterexample, for example n² + n + 41 at n = 40 (1,681 = 41²) and the circle-regions run 1, 2, 4, 8, 16, 31. The heap grows all game and is a trophy wall of good failures.

**The Foundry.** A hillside forge-observatory of brass gears and chalk walls under a star-chart dome, with four zones that mirror the tier ladder: the Sketch loft, the Workbench floor, the Theorem kiln and the sealed Book vault.


### 1.6 Term mapping from Build the Suit (for confirmation)


| **Build the Suit** | **The Proof Foundry** |
|---|---|
| The suit (8 parts) | The Proof Vault (Indestructible Theorem Engine): 9 shelves, one per chapter |
| VERA | **IRIS** , “Inspector of Reasoning, Invariants & Spoofs” (alt: AXIOM) |
| Fen Pell, “the Intern” | **Kit Lemma** , “the Intern” (alt: Toby) |
| Geo (Gamow) | **Archie** (Archimedes's hologram) + **Uncle Paul** (Erdős) as keeper of The Book |
| Torque · Mister Slick · The Glare | The Pattern-Jumper · The Diagram-Faker · The Zero-Divider · Ouro |
| Spaceport Ferrum | The Foundry (Sketch loft, Workbench floor, Theorem kiln, sealed Book vault) |
| STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES | STORY · TOY · CODEX · Forge Job · PROOF LOG |
| SOURCE CODE vault (LITE / DEEP CODE) | CODEX (LITE / DEEP CODEX) |
| LAB ARCHIVE | MARGIN NOTES |
| VERA ASKS | IRIS ASKS |
| Moon → Mars → Earth → Jupiter (cloaked) | Sketch → Workbench → Theorem → The Book (cloaked) |
| FLIGHT CERTIFIED | UNBREAKABLE ✓ (VAULT CERTIFIED) |
| Part card ONLINE | THEOREM VAULTED plate |
| OVERDRIVE | STRETCH |
| ALL-UP TEST · KILL ONE SYSTEM · UNFINISHED BLUEPRINTS | REMOVE ONE AXIOM · ALL-UP TEST · OPEN PROBLEMS SHELF |
| Cache pw-vN · PW_BUILD · pw.v1 | tpf-vN · TPF_BUILD · tpf.v1 |


### 1.7 One Continuous Stack

*The Proof Foundry* is one app in a single continuous stack with *Build the Suit* (physics), *Matter Kitchen* (chemistry), *Keep It Alive* (biology) and *Run the Planet* (Earth, climate, deep time). **STACK LINK** cards in the CODEX connect each idea to where it does real work elsewhere in the stack:

- Pythagoras → vectors and magnitudes (*Build the Suit* ); unit circle → waves and oscillation (*Build the Suit* ).
- Logarithms → decibels, pH and half-life (*Build the Suit* , *Matter Kitchen* ); exponentials → populations and carbon (*Keep It Alive* , *Run the Planet* ).
- Square-cube law, length² vs length³ (*Build the Suit* Ch II); BONUS: Emmy Noether's symmetry-conservation theorem.
- Gamow's *One Two Three... Infinity* links Hilbert's Hotel to Geo, the *Build the Suit* guide.

| **Why this subject is different in the stack** Mathematics is the one subject in the stack where nothing is accepted just because it was measured. Only proof earns a vault plate. |
|---|


### 1.8 Visual direction: “Chalk & Brass Foundry”

Anime / game-cinematic painted family (continuous with *Build the Suit* ), set in a dusk forge-observatory: deep indigo and a star-chart dome, warm gold forge light, and glowing chalk-white filament diagrams. Warm/cool contrast always; never all-blue or too dark. Exact geometry (triangles, circles, graphs, tilings) is drawn in coded SVG, never painted. No text, numbers or logos inside generated images. Lab model sheets are kept strictly separate from historical-only sheets. Every approved image gets a mandatory dual backup (persistent store + staging branch).


### 1.9 Non-negotiables at a glance


| **Non-negotiables** • **No rote:** no SOHCAHTOA chants, quadratic-formula jingles, FOIL or keep-change-flip rituals, two-column proof templates or 40-problem drills. • **Mathematical integrity:** every vaulted theorem is genuinely true. Tested-but-unproved claims (Collatz, Goldbach) are never vaulted; they live on the OPEN PROBLEMS SHELF. • **Offline-first:** vendored KaTeX, service worker tpf-vN, zero external requests online or offline. • **Symbolic math gate:** tests/verify_math.py (sympy) verifies every number the app shows. • **4-viewport Playwright QA:** 1024×768, 1180×820, 768×1024, 1440×900; zero .katex-error, zero horizontal overflow. • **Dual art backup** , **clean-clone releases** , **hashes-only passcodes** (SHA-256), nothing on main without the owner's OK. • **Copy guardrail:** extra material is cued with BONUS: alone. No franchise names, product brands, logos or look-alikes in UI, text or art. |
|---|


### 1.10 M0 gate table


| **M0 gate item** | **Where in this proposal** | **Status** |
|---|---|---|
| Concept note, Dual Core, setting, stack, visual direction | Section 1 | Proposed |
| Cast, arcs and model-sheet prompt sketches | Section 2 | Proposed |
| Chapter map with 3–4 lessons per chapter + Finale | Section 3 | Proposed |
| Toy archetypes, toy table, Forge Jobs, CODEX | Section 4 | Proposed |
| IRIS ASKS tiers, splash, formats, economy, calibration | Section 5 | Proposed |
| Anchor-text comparison and recommendation | Section 6 | Proposed |
| Baseline inventory and Chapter 0 · Bench Check | Section 7 | Proposed |
| Engineering, hosting, QA, roadmap | Section 8 | Proposed |
| Open questions with defaults | Section 9 | Awaiting reply |


## 2. Cast & Model-Sheet Prompts


### 2.1 Cast table


| **Character** | **Role** | **Look & voice** | **Rules** |
|---|---|---|---|
| **Iris** “Inspector of Reasoning, Invariants & Spoofs” | Examiner and Avram's peer at the Foundry; swings the Break-It Hammer | ~17; dry, deadpan; chalk dust on her sleeves; indigo hoodie; brass stylus. Examiner look: glasses low, hair pinned up, clipboard | Teen-appropriate always; never romantic or flirty. Examiner look appears ONLY on IRIS ASKS. One rare half-smile per chapter end; ONE full smile at the game finale |
| **Kit Lemma** “the Intern” | Comic foil and over-eager helper | ~19; oversized apron, chalk in every pocket; enthusiastic and lovable | Cracks a vault plate whenever wrong; occasionally, gloriously, right (so Avram learns to check, not dismiss) |
| **Archie** | Archimedes's hologram; the historical guide | Sunburnt, carries a sand tray for drawing; glitches when he goes off on lever tangents | Enters in Ch III; guide for the rest of the game |
| **Uncle Paul** | Paul Erdős; keeper of The Book only | Suitcase, espresso, “My brain is open” | Appears only around The Book tier and The Book vault |
| **Avram** | The hero, a teen | Drums and volleyball analogies; canonical refs refs/avram-arena-drums.png and refs/avram-bunk-stretch.png (from albucur/physics-workshop) | Never talked down to; his reasoning drives every lesson |
| **The Pattern-Jumper** | Troublemaker | Leaps from a few examples to a “law” | Defeated by counterexamples (Ch I onward) |
| **The Diagram-Faker** | Troublemaker | Draws secretly special figures (always-equilateral “any” triangles) | Defeated by dragging the figure until the fake theorem collapses (Ch IV) |
| **The Zero-Divider** | Troublemaker | Sneaks a division by zero into “proofs” that 1 = 2 | Defeated by the illegal move check |
| **Ouro** | Troublemaker (circular reasoning) | A coiled, tail-chasing figure who assumes what he is proving | Defeated by tracing every proof step back to an axiom |


### 2.2 Character arc beats

- **Iris (slow arc):** Ch I–III, she breaks everything Avram brings her and says little. Ch IV–VI, she starts handing him the hammer. Ch VII, she sends him a coded message she trusts him to crack. Ch VIII–IX, she admits one of her own conjectures landed on the Scrap Heap. Finale, after REMOVE ONE AXIOM and the ALL-UP TEST, her one full smile.
- **Kit Lemma:** wrong in a new way each chapter (and cracks a plate), but right exactly when everyone doubts him at least twice in the game (for example Monty Hall in Ch VIII).
- **Archie:** arrives in Ch III mid-sentence about levers; peaks in Ch IX with the parabola, π and the sphere-in-cylinder tombstone.
- **Uncle Paul:** only at The Book; awards “straight from The Book” to the most elegant proof of each chapter.
- **Running gag:** one tiny hidden coffee cup per chapter, a nod to the Rényi/Erdős quip that a mathematician is a machine for turning coffee into theorems. Finding all nine unlocks a PROOF LOG easter egg.

### 2.3 Model-sheet prompt sketches (for M1 art kickoff)


| **Lab sheets vs historical sheets: strict rule** Lab model sheets (Avram, Iris, Kit Lemma, Archie as hologram, Uncle Paul in the Book vault, the 4 Troublemakers) are generated and stored separately from historical-only sheets (Euclid, Al-Khwarizmi, Cardano, Napier, Euler, Germain, Cantor, and so on). Historical figures never appear in lab sheets except as the hologram/keeper roles above. All sheets: Chalk & Brass Foundry painted style, warm gold rim light against dusk indigo, no text, numbers or logos, no franchise look-alikes. |
|---|


| **Sheet** | **Prompt sketch** |
|---|---|
| Avram · lab look | teenage boy matching the canonical refs (avram-arena-drums.png, avram-bunk-stretch.png); rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket; front, ¾, side, back turnaround plus 3 expressions (focused, triumphant, ‘wait…what?’). |
| Iris · default | ~17-year-old teen girl, deadpan, indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots; turnaround plus expressions (deadpan, raised eyebrow, rare half-smile). Teen-appropriate, modest, never glamourised. |
| Iris · examiner look | Same character: glasses low on her nose, hair pinned up, brass clipboard, Break-It Hammer resting on one shoulder; used ONLY on IRIS ASKS screens. |
| Kit Lemma | ~19-year-old intern, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows; expressions: thrilled, plate-cracked horror, quietly vindicated. |
| Archie (hologram) | Archimedes as a translucent gold-white hologram: sunburnt, curly beard, simple Greek chiton, sand tray with compass marks; scan-line glitch variant for lever tangents. |
| Uncle Paul | Paul Erdős as keeper of The Book: slight older man, rumpled suit, battered suitcase, tiny espresso cup, open warm expression; stands beside a sealed brass Book vault door. |
| The Pattern-Jumper | Spring-legged imp made of brass dominoes, leaping between three glowing dots toward a wrong fourth. |
| The Diagram-Faker | Slick draughtsman figure in a long coat lined with too-perfect triangles, holding a suspiciously straight ruler. |
| The Zero-Divider | Small hollow-ringed gremlin shaped like an empty zero, trailing cracks wherever he touches a fraction bar. |
| Ouro | Coiled brass serpent biting its own tail, its body engraved with an arrow loop; calm and smug. |


## 3. Chapter Map & Lesson-by-Lesson Plan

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


## 4. Interactive Toy Architecture & Forge Jobs


### 4.1 Five signature toy archetypes


| **Archetype** | **What the player does** | **Where** |
|---|---|---|
| **Drag-to-Break Counterexample Sandboxes** | Scrub inputs until a conjecture fails; pin the killer counterexample to the Scrap Heap | I, II, VIII, IX |
| **Interactive Proof Scrubbers** | Step a proof forward and back; every step highlights the axiom or earlier plate it relies on | I, III, VII, IX |
| **Construction Canvas** | Compass, straightedge, reflect; par = fewest auxiliary objects; drag to test genericity | III, IV |
| **Algebra-Meets-Geometry Dual Panes** | Edit the equation, see the picture move, and the reverse | II, III, V |
| **Break One Axiom / Predict-Then-Prove** | Commit to a prediction, flip a rule, watch consequences, then prove | Every toy; Finale |
| **GRAPH PRESS** (shared bridge widget) | Drag h, k, stretch handles; MIRROR y = x with vertical-line-test warning | III → V → VI |


### 4.2 Chapter toy summary


| **Toy (shelf)** | **Goal** | **Par / stars** | **Failure that teaches** | **Break One Rule** |
|---|---|---|---|---|
| BREAK-IT SANDBOX (I) | Break every Pattern-Jumper law | ★ break it · ★★ smallest counterexample · ★★★ explain why | Kit vaults a false pattern; plate cracks on screen | Allow “proof by 1,000 examples” |
| TILE SLIDER (II) | Complete the square with real tiles | Par = fewest tile moves | Missing corner leaves a visible gap | Negative-area tile |
| DUAL PANE (III) | Match algebra roots to picture intersections | ★ per root case (2, 1, 0) found | Line misses circle → ‘no real root’ is shown, not scolded | Taxicab distance: circle becomes a square |
| GRAPH PRESS (III, V, VI) | Hit a target curve | Par = fewest handle drags | Mirror image fails vertical-line test → warning | Mirror a non-function |
| CONSTRUCTION CANVAS (IV) | Prove with one auxiliary object | Par = fewest auxiliary objects | Dragged figure breaks a faked theorem | Drag ‘any’ triangle asymmetric |
| WAVE SPINNER (V) | Read sin/cos as shadows; unroll to waves | ★ hit 3 target heights in one spin | Wrong quadrant sign shows a mirrored shadow | Drop parallel postulate (sphere mode) |
| QUARTER-TURN DIAL (V, BONUS) | Rotate by multiplying | Par = fewest multiplications | Over-rotation shows the extra turn | Multiply by a non-unit (spiral out) |
| SLIDE RULE FORGE (VI) | Multiply by adding lengths | ★ accuracy bands | Misaligned scales give a visibly wrong product | Log base 1 |
| CLOCK DIAL (VII) | Find cycles; send a secret | Par = fewest spins to find the cycle | Wrong key decrypts to garbage | Composite ‘prime’ |
| BRIDGE WALKER (VIII) | Walk every bridge once | ★ prove impossible · ★★ fix with fewest bridges | Walker gets stuck on an odd vertex | Cross one bridge twice |
| POLYHEDRON PRESS (VIII) | Build regular solids | ★ per solid found (5 max) | Too many faces at a vertex lie flat and won't close | Allow 6 triangles at a vertex |
| DOOR SIM (VIII) | Commit stay/switch; run 1,000 games | ★ correct prediction before running | Win rate contradicts gut feeling | Host opens a random door |
| INFINITY SCRUBBER (IX) | Sum, slice and size infinities | ★ per limit predicted | Partial sums cross a ‘finite’ claim | Harmonic series |


### 4.3 Forge Jobs

A **Forge Job** is a 3–5 minute multi-variable synthesis task in a fresh real-world setting (bathroom floor tiling, cell-tower placement, viral-video growth, fence optimisation). Zero multiple choice: answers are numbers, constructions, orderings or one-sentence justifications, all verified by tests/verify_math.py.


| **Recommendation: Forge Jobs from Chapter I** Unlike *Build the Suit* , whose Chapter I had no Field Tests and later needed a retrofit, Forge Jobs should ship from Chapter I onward (open question #13). |
|---|


### 4.4 CODEX design

- **LITE CODEX:** the theorem in plain words + one picture + the key line of proof. Encrypted until the lesson's toy is done.
- **DEEP CODEX:** the full proof, generalisations, and calculus (calculus appears only in DEEP CODEX, never in LITE).
- **Clickable explainers:** every symbol and function (√, π, θ, Σ, log, mod) opens a short explainer.
- **Card types:** THEOREM, DEFINITION, DEPRECATED (the rote ritual or false belief the lesson retires), STACK LINK, LEGEND (unverified history).
- **Badge audit:** a strict VECTOR badge and proof-technique badges (contradiction, invariant, construction, induction, counting, diagonal) audited per card so every badge is earned.

## 5. Checkride System (IRIS ASKS), Tier Metaphor & Animated Splash


### 5.1 Four-tier ladder


| **Tier** | **Foundry zone** | **Pass rule** | **Pool share** | **Unlock** |
|---|---|---|---|---|
| **Sketch** | Sketch loft | 5 items, pass 4 | 8 | Open after the chapter's lessons |
| **Workbench** | Workbench floor | 4 items, pass 3 | 8 | After Sketch |
| **Theorem** | Theorem kiln | 3 items, pass 2 | 8 | After Workbench |
| **The Book** (CLOAKED) | Sealed Book vault, Uncle Paul | 3 items, pass 2 | 6 | Uncloaked by a perfect Theorem run |

Tiers unlock sequentially. Each chapter has a ~30-item pool (8 / 8 / 8 / 6). Passing all available tiers stamps the shelf UNBREAKABLE ✓ (VAULT CERTIFIED).


### 5.2 Animated splash (per tier)

- Pure HTML/Canvas, 2.5 seconds, no video files, no external assets.
- A Sierpiński triangle drawn to depth **1 / 3 / 5 / 7** for Sketch / Workbench / Theorem / The Book, in deep indigo and warm gold.
- SKIP → button plus tap, Space, Enter or Esc to skip.
- prefers-reduced-motion: a single still frame of the finished triangle.

### 5.3 The 10 item formats


| **Format** | **What Avram does** |
|---|---|
| tools | Pick exactly the theorems/tools a job needs from the toolbox |
| commit | Commit to a numeric prediction before the sim reveals the answer |
| bug | Find the broken line in Kit's (or a Troublemaker's) worked solution |
| plan | Order the steps of a solution plan |
| mc | Multiple choice with exactly 4 traps (one per Troublemaker: Pattern-Jumper, Diagram-Faker, Zero-Divider, Ouro), each an exact, verified wrong value |
| argue | Pick the true claim and its best one-sentence reason |
| break | Enter a counterexample that breaks a conjecture |
| illegal | Spot the illegal move (division by zero, circular step, unjustified diagram fact) |
| proof_strip | Drag proof strips into a valid chain from axioms to the claim |
| construct | Perform a construction on the canvas within par |


### 5.4 Economy, sanity and calibration

- **Fuel:** 100 per run; each hint costs 25 and caps that item's credit at 0.5.
- **Pass rules:** 5/4, 4/3, 3/2, 3/2 (Sketch, Workbench, Theorem, The Book).
- **200-seed sanity:** every randomised item is generated and verified across 200 seeds by tests/verify_math.py.
- **Target calibration:** 75–82% pass on numeric items at tiers 1–3; ~67% on conceptual items at tier 4.

| **Tier** | **Numeric target** | **Conceptual target** |
|---|---|---|
| Sketch | 75–82% | — |
| Workbench | 75–82% | — |
| Theorem | 75–82% | — |
| The Book | — | ~67% |


### 5.5 Heavy-Math (heavy:1) and Advanced-Proof (adv:1) flags

Items and cards beyond Algebra I and intro geometry carry heavy:1; advanced proof techniques (diagonal arguments, well-ordering, impossibility proofs, public-key reasoning) carry adv:1. Flags are **hidden from Avram** and surfaced only in the owner's review PDFs, where a combined Quick Index lists every flagged item by chapter.


## 6. Anchor-Text Recommendation


| **Candidate** | **Strengths** | **Gaps** | **Proposed role** |
|---|---|---|---|
| Paul Lockhart, *Measurement* | Pure spirit of play and proof; geometry, measurement and infinity done as art; never rote | Light on history, codes and probability | **Primary spirit / spine** (esp. Ch III, IV, IX) |
| George Gamow, *One Two Three... Infinity* | Big numbers, Hilbert's Hotel, sizes of infinity; same author family as *Build the Suit* | Dated in places; not a proof course | **Family continuity** (Hilbert's Hotel, big numbers, Geo cameo) |
| Steven Strogatz, *The Joy of x* | Friendly tour of school math with wonder | Survey-style; fewer proofs to build on | Optional tone reference |
| Aigner & Ziegler, *Proofs from THE BOOK* | The definitive collection of elegant proofs | Far above the teen bar | **Author background only** for The Book tier |
| AoPS, *Introduction to Geometry* | Rigorous, problem-rich geometry | Drill-heavy; textbook voice | Problem-calibration reference |


| **Recommendation** **Paul Lockhart's** ***Measurement*** as the primary spirit and spine (especially Ch III, IV and IX), paired with **George Gamow's** ***One Two Three... Infinity*** for family continuity with *Build the Suit* (Hilbert's Hotel, big numbers, one Geo cameo). Aigner & Ziegler serve strictly as author background for The Book tier. All anchor material is paraphrased, never quoted at length (the repo is public). |
|---|


## 7. Baseline Inventory & Chapter 0 · Bench Check Plan


### 7.1 End-of-middle-school baseline inventory


| **Domain** | **Assumed cold** | **Common silent gaps** | **Where the Foundry uses it** |
|---|---|---|---|
| Number sense | Signed arithmetic, fractions, ratios, percentages, order of operations | −3² vs (−3)²; dividing fractions without meaning | Everywhere; Ch II, VII |
| Factors & primes | Divisibility (2, 3, 5, 9, 10), GCD/LCM, modular intuition | LCM vs product; why digit-sum tests work | Ch I, VII |
| Exponents & roots | Integer exponents, rules, a⁰ = 1, a⁻ⁿ = 1/aⁿ, roots, scientific notation | (2³)² vs 2^(3²); why a⁰ = 1 | Ch II, VI, IX |
| Linear algebra (school) | Distributive law, like terms, GCF, linear equations & inequalities, rearranging | Flipping the inequality sign | Ch II, III |
| Lines & slope | Slope, y = mx + b, parallel/perpendicular, distance/midpoint, graphs | Perpendicular slope sign | Ch III, V, VI |
| Proportion & scale | Unit rates, similarity, k / k² / k³ scaling | Area scales by k², volume by k³ | Ch III, IV, IX |
| Angles & triangles | Angle pairs, transversals, 180° sum, congruence (SSS/SAS/ASA), similarity (AA), Pythagoras, circles | Why 180° (not just that) | Ch III, IV, V |
| Area & volume | 2D/3D area, decomposition, prisms, cylinders, cones, pyramids, spheres | Perimeter vs area under a notch | Ch II, IV, IX |
| Data & chance | Sample spaces, independence, complements, mean/median/mode/range, chart reading | Mean dragged by outliers | Ch VIII |


### 7.2 Chapter 0 · Bench Check design

- First launch offers two **equal-weight** buttons: CALIBRATE THE BENCH and SKIP TO SHELF I. It is **never a gate** : no score, no fuel, no plate. A hub tile keeps it available later.
- The nine domains appear as nine brass instruments on a bench, never as remediation. CALIBRATE ALL runs all 9 back to back.
- Results are logged silently to tpf.bench.v1 and feed the 9-light Professor CONSOLE board: CALIBRATED · REPAIRED · REPAIR PENDING · SKIPPED.
- Optional just-in-time QUICK CALIBRATION pip inside chapters when an uncalibrated domain is first needed.

### 7.3 The nine brass instruments


| **Instrument** | **1-minute sharp check** | **CALIBRATED** | **2-minute Bench Repair card** |
|---|---|---|---|
| **Sign Gauge** | Kit claims −3² + (−2)³ ÷ 4 = 7. Fix it. | −11 | Square-then-negate vs negate-then-square machines side by side |
| **Prime Sieve** | Drum loops of 12 and 18 beats start together. When do they next land together? | 36 beats | Factor trees side by side (LCM keeps the highest power of each prime) + both loops on one circle |
| **Power Dial** | Which is larger, (2³)² or 2^(3²), and by what factor? | 2⁹ = 512 is 8 times 2⁶ = 64 | Doubling chains of length 6 and 9; halving backwards shows 2⁰ = 1 and 2⁻³ = 1/8 |
| **Balance Beam** | Solve 5 − 2x > 11. | x < −3 | Multiplying both pans by −1 mirrors the number line and flips the arrow |
| **Slope Level** | Line through (1, 2) and (4, 11): slope, and slope of every perpendicular? | 3 and −1/3 | Rotate the slope triangle 90°: rise and run swap and one changes sign |
| **Scale Press** | Clay model scaled 3× in every length: paint (area) and clay (volume) multiply by? | 9 and 27 | One cube becomes a 3 × 3 × 3 block; count faces and small cubes |
| **Angle Square** | Triangle angles in ratio 2 : 3 : 4. Largest angle? | 80° | Torn-off corners slide along a parallel line into 180°, split into 9 equal parts |
| **Cutting Template** | 8 cm × 6 cm rectangle loses a 2 cm × 3 cm corner notch. New area and perimeter? | 42 cm² and 28 cm (perimeter unchanged) | Push the notch's two inner edges outward onto the outline |
| **Odds Meter** | Two fair dice: P(sum 7)? Practice hours 2, 3, 3, 4, 100: typical value, mean or median? | 1/6; median 3 (mean 22.4 dragged by the outlier) | 6 × 6 grid with the 7-diagonal lit; seesaw with the outlier dragging the mean |


## 8. Engineering, Hosting, QA & Milestone Roadmap


### 8.1 Architecture & hosting

- **Repo:** albucur/the-proof-foundry (public). **Hosting:** GitHub Pages from main, root folder, with .nojekyll. Not Vercel.
- **URL:** https://albucur.github.io/the-proof-foundry/index.html
- **Stack:** 100% static, offline-first HTML/CSS/JS, no build step, no CDNs; service worker sw.js with cache tpf-vN and TPF_BUILD; save key tpf.v1.
- **Math rendering:** vendored KaTeX in assets/vendor/katex/ + assets/js/math.js.
- **Touch & layout:** html{font-size:114%}, touch targets ≥ 44 px, iPad Safari landscape-first with portrait kept.
- **Save code:** TPF1.<base64url>.<6-hex CRC-32>.
- **Professor & Demo modes:** SHA-256 passcode hashes only (never plaintext), banner height via --banner-h, SHOW ANSWERS + PLUG THEM IN, magic link ?demo=<passcode>.

### 8.2 Quality gates


| **Gate** | **Requirement** |
|---|---|
| Symbolic math | tests/verify_math.py (sympy) checks every checkride item (200 seeds), Bench Check challenge, toy target, Forge Job, counterexample, mod table, mc trap and proof_strip chain |
| Playwright, 4 viewports | 1024×768, 1180×820, 768×1024, 1440×900; zero horizontal overflow |
| Rendering | Zero .katex-error on every page |
| Network | Zero external requests, online and offline |
| Art | Mandatory dual backup: persistent store + staging branch |
| Release | Clean-clone builds in a fresh build folder; overlay tarball + .sha256 + .manifest.txt in the store |
| Publish | CloudAgent publish flow only after the owner says “publish”; clean publish report without SHAs or hashes |


### 8.3 Milestone roadmap


| **Milestone** | **Scope** |
|---|---|
| **M0** | This proposal: concept & architecture; approval by numbered reply |
| **M1** | Engine (hub, vault, CODEX, IRIS ASKS, GRAPH PRESS core, save, Professor/Demo, sw.js) + Chapter 0 · Bench Check + Shelf I, model sheets |
| **M2–M9** | One shelf per milestone: II, III, IV, V, VI, VII, VIII, IX (each with toys, Forge Jobs, CODEX, checkride pool, art, tests) |
| **Final** | Finale (REMOVE ONE AXIOM, ALL-UP TEST, OPEN PROBLEMS SHELF) + teaser + audit / review PDFs with the combined Quick Index |


## 9. Direct Open Questions for Approval (Reply by Number)


| **How to reply** Every question has a recommended default. One short reply approves the lot, for example: **“All defaults, except #6 is Geometry.”** |
|---|


| **#** | **Question** | **Recommendation / Default** |
|---|---|---|
| 1 | Examiner name: Iris, Axiom, or another? | **Iris** |
| 2 | Intern name: Kit Lemma or Toby? | **Kit Lemma** |
| 3 | Ghost: Archimedes as guide + Erdős only as keeper of The Book, or Erdős throughout? | **Archie as guide from Ch III + Uncle Paul in The Book** |
| 4 | Tier names: Sketch → Workbench → Theorem → The Book, or another ladder? | **Sketch → Workbench → Theorem → The Book** |
| 5 | Chapter structure: nine chapters as proposed, or split VIII (Networks / Chance) into two and merge VI with VII? | **Nine chapters as proposed** |
| 6 | Calibration: which math course is Avram in now (Algebra I, Geometry, Algebra II), so the Sketch tier is tuned accurately? | **Algebra I / intro Geometry** |
| 7 | Heavy-math baseline: flag anything beyond Algebra I and intro geometry as heavy, and use adv for advanced proof techniques? | **Yes** |
| 8 | Anchor book: none, Lockhart's *Measurement* , Gamow's *One Two Three... Infinity* , or another? | **Lockhart's** ***Measurement*** **as primary spirit/spine + Gamow for** ***Build the Suit*** **continuity** |
| 9 | Crossover: one Geo (Gamow) cameo at Hilbert's Hotel, cued as BONUS: content? | **Yes, one cameo only** |
| 10 | Repo slug: albucur/the-proof-foundry (public)? | **Yes** |
| 11 | Chapter 0 · Bench Check: first-launch offer with equal-weight CALIBRATE THE BENCH / SKIP TO SHELF I plus hub tile, or hub tile only? Confirm the 9 instruments and sharp checks. | **First-launch offer + hub tile; keep all 9 instruments** |
| 12 | Complex numbers as rotation in Ch V: one short BONUS: lesson with the QUARTER-TURN DIAL, or DEEP CODEX card + toy only? | **One short BONUS: lesson with QUARTER-TURN DIAL** |
| 13 | Forge Jobs in Chapter I: build Forge Jobs from Chapter I onward (avoiding *Build the Suit* 's Ch I retrofit)? | **Yes, include from Chapter I** |
| 14 | Optional booster shelf name, if a STRETCH lesson proves too hard in playtesting (no weapon names): Extra Castings or Foundry Extensions? | **Extra Castings** |
| 15 | Avram reference images: reuse refs/avram-arena-drums.png and refs/avram-bunk-stretch.png from albucur/physics-workshop? | **Yes, reuse both** |
| 16 | Owner name in public-facing docs | **Resolved by the owner: Alex Bucur everywhere** (the original default pseudonym was overridden; see docs/OWNER-RULES-LEDGER.md) |

*On approval, M1 begins: engine, Chapter 0 · Bench Check, Shelf I and the model sheets.*

