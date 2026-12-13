# The Proof Foundry · Chapter I Checkride Plan (IRIS ASKS)

## Shelf I · The Liar's Workshop — Contradiction & Invariants

| Item | Detail |
|---|---|
| Owner | Alex Bucur |
| Learner | Avram (a teen) · Algebra I / intro Geometry baseline |
| Gate | Milestone 1 · Gate 1: Chapter I Script & Checkride Plan (no code, no art) |
| Date | Sunday, Dec 13, 2026 (ET) |
| Source of truth | Approved M0 proposal (Section 3.2 Shelf I, Sections 4–5) + locked M0 decisions |
| Status | Draft for Alex Bucur's approval. Chapter I art and code start only after approval. |

> Plan level for Alex Bucur's approval: item intents, formats, tags and verified answers. Full item code and the 200-seed generators are written at build time.

## 1 · Tier Ladder, Splash & Economy

| Tier | Foundry zone | Pool / draw / pass | Splash (Sierpiński depth) | Unlock | Stamp |
|---|---|---|---|---|---|
| Sketch | Sketch loft | 8 / 5 / 4 | 1 | After I.1–I.4 lessons are complete | Sketch stamp |
| Workbench | Workbench floor | 8 / 4 / 3 | 3 | After Sketch | Workbench stamp |
| Theorem | Theorem kiln | 8 / 3 / 2 | 5 | After Workbench | Shelf I `UNBREAKABLE ✓ (VAULT CERTIFIED)` |
| The Book (CLOAKED) | Sealed Book vault · Uncle Paul | 6 / 3 / 2 | 7 | Uncloaked only by a perfect Theorem run (3/3, no hints) | “Straight from The Book” seal from Uncle Paul |

- Splash: pure HTML/Canvas, 2.5 s, indigo and warm gold; `SKIP →`, tap, Space, Enter or Esc; `prefers-reduced-motion` shows one still frame.
- Iris wears the **examiner look** (glasses low, hair pinned up, brass clipboard, Break-It Hammer) on IRIS ASKS screens only. Uncle Paul appears only on The Book tier.
- Fuel 100 per run; each hint costs 25 and caps that item's credit at 0.5. Pass rules `5/4 · 4/3 · 3/2 · 3/2`.
- Draws are seeded; randomised items (S4, W2, H3, B4 variants) are verified over 200 seeds by `tests/verify_math.py`.
- On a Theorem-tier pass: PROOF LOG `v1.5 · LEDGER · SHELF I CERTIFIED: UNBREAKABLE ✓ (VAULT CERTIFIED)`.

## 2 · Per-Tier Item Plan

### 1 · Sketch (pool 8, draw 5, pass 4)

| ID | Format | Core | N/C | Flag | Item plan | Verified answer | Concept & math verification |
|---|---|---|---|---|---|---|---|
| S1 | `break` | Core 1 | Numeric | — | The Prime Machine `n² + n + 41`: enter the smallest `n ≥ 0` that breaks “always prime”. | `n = 40` (`1,681 = 41²`) | sympy: prime for `n = 0..39`; `f(40) = 41²`. |
| S2 | `commit` | Core 1 | Numeric | — | Commit the machine's output at `n = 41` and its factorisation before the reveal. | `1,763 = 41 × 43` | `41² + 41 + 41 = 41 · 43`. |
| S3 | `mc` | Core 1 | Numeric | — | Six pins on a circle in general position, every pair joined: how many regions? **4 traps:** Pattern-Jumper `32` (keeps doubling) · Diagram-Faker `30` (secretly evenly spaced pins, 3 chords meet at the centre) · Ouro `16` (“the count must stay a power of two, so it's still 16”: assumes the conclusion) · Zero-Divider `15` (counts only the `C(6,4)` crossings, dividing away the chords and the starting region). | `31` | `1 + C(6,2) + C(6,4) = 31`; exact-geometry checks: generic 31, regular hexagon 30; traps `32, 30, 16, 15` all distinct and wrong. |
| S4 | `commit` | Core 2 | Numeric | — | List `{2, 3, 5, 7, 11, 13}`: build Euclid's `N` and commit its smallest prime factor. | `N = 30,031`; smallest factor `59` | `30,031 = 59 × 509`; `min factor = 59`; `30,031 mod 17 = 9`. |
| S5 | `bug` | Core 1 | Numeric | — | Kit's 3-line proof that an odd number squared is odd writes `(2k + 1)² = 4k² + 2k + 1`. Tap the broken line and enter the correct middle coefficient. | Line 2; coefficient `4` (`4k² + 4k + 1`) | sympy `expand((2k + 1)²)`. |
| S6 | `commit` | Core 2 | Numeric | — | Mutilated `8×8` (opposite corners removed): commit the dark and light counts. | 30 dark, 32 light | Counted on the board model (both corners dark). |
| S7 | `tools` | Core 2 | Conceptual | — | Pick exactly the tools that prove the mutilated board can't be tiled from: colouring · counting (pigeonhole) · 1,000 random attempts · dividing by the number of dominoes · symmetry of the board · a calculator. | Colouring + counting | Matches Plate I.4 proof; decoys each map to a Ch I DEPRECATED card. |
| S8 | `plan` | Core 1 | Conceptual | — | A goalie has stopped 40 straight shootout attempts and a fan calls him unbeatable. Order the 5 steps: state the claim · test cases · look for a counterexample · prove or pin · vault or Scrap Heap. | claim → test → hunt counterexample → prove (or pin the killer) → vault (or Scrap Heap) | Mirrors the I.1 workflow; ordering checked as a strict sequence. |

### 2 · Workbench (pool 8, draw 4, pass 3)

| ID | Format | Core | N/C | Flag | Item plan | Verified answer | Concept & math verification |
|---|---|---|---|---|---|---|---|
| W1 | `break` | Core 1 | Numeric | — | Pattern-Jumper: “`2ᵖ − 1` is prime whenever `p` is prime” (true for 2, 3, 5, 7). Enter the smallest prime `p` that breaks it. | `p = 11`: `2,047 = 23 × 89` | `2ᵖ − 1` prime for `p = 2, 3, 5, 7`; `2¹¹ − 1 = 23 · 89`. |
| W2 | `commit` | Core 2 | Numeric | — | List `{3, 5, 7}`: commit `N` and the smallest prime missing from the list that divides it. | `N = 106`; `2` | `106 = 2 × 53`. |
| W3 | `bug` | Core 2 | Numeric | — | Kit runs the `√2` proof on `√4` and ‘proves’ `√4` irrational. Tap the false line and enter a witness fraction `a/b` with `b` odd. | “so `b` is even”; witness `2/1` | `a = 2k` gives `b² = k²`: no parity conclusion; `√4 = 2`. |
| W4 | `illegal` | Core 1 | Numeric | — | Zero-Divider's `1 = 2` with `a = b = 5`: tap the illegal step and enter the value it divides by. | Dividing by `a − b`; value `0` | Lines before the division verified as identities; `a − b = 0`. |
| W5 | `proof_strip` | Core 2 | Conceptual | — | Drag 6 strips into Euclid's proof (assume finite list · build `N` · remainder 1 · `N` has a prime factor · factor not listed · contradiction); reject 2 decoys (Ouro: “primes never run out”; Pattern-Jumper: “`N` is prime”). | Correct 6-strip order; both decoys rejected | Matches CODEX `ch1-f2-c2` DEEP proof. |
| W6 | `commit` | Core 1 | Numeric | — | The rink carpenter's `70 cm` square bench frame: commit `99² − 2 · 70²`. | `1` | `9,801 − 9,800 = 1`. |
| W7 | `plan` | Core 2 | Conceptual | — | Order the plan for `√2` irrational: lowest terms · square both sides · `a` even · substitute `a = 2k` · `b` even · contradiction. | As listed | Matches Plate I.3; Parity Lemma cited at step 3. |
| W8 | `commit` | Core 2 | Numeric | — | Locker-room floor, `6×6` rubber tiles in two colours, two opposite corners cut out for drains: commit the colour imbalance. | `2` (16 vs 18) | Board model count; matching max 16 < 17. |

### 3 · Theorem (pool 8, draw 3, pass 2)

| ID | Format | Core | N/C | Flag | Item plan | Verified answer | Concept & math verification |
|---|---|---|---|---|---|---|---|
| H1 | `proof_strip` | Core 2 | Conceptual | adv:1 — Uses lowest terms / well-ordering to stop the descent. | Full `√2` chain from 9 strips (7 valid), rejecting a circular decoy (“since `√2` is irrational, `a/b` can't equal it”) and an illegal one (“divide both sides by `a − 2k`”). | 7-strip valid chain | Matches CODEX `ch1-f3-c3`; decoys tagged Ouro and Zero-Divider. |
| H2 | `commit` | Core 1 | Numeric | heavy:1 — Concurrent chords: combinatorial geometry beyond the Algebra I baseline. | The architect evenly spaces the 6 pins of the arena window. Commit the region count. | `30` | Exact sympy geometry: three long diagonals meet at the centre; `31 − 1 = 30`. |
| H3 | `commit` | Core 2 | Numeric | — | Run the proof on `√3`: from `a² = 3b²` and `a = 3k`, commit `b²` in terms of `k`. | `b² = 3k²` | sympy solve; squares mod 3 are 0 or 1. |
| H4 | `bug` | Core 2 | Numeric | — | Kit's write-up says Euclid's `N` for `{2, 3, 5, 7, 11, 13}` is the missing prime. Tap the false line and enter the factor pair. | `30,031 = 59 × 509` | factorint. |
| H5 | `commit` | Core 2 | Numeric | adv:1 — Balance is necessary, not sufficient: needs a structural (trapped-square) argument. | Lobby floor `6×6` with tiles `(1,2)`, `(2,1)`, `(5,5)`, `(6,6)` removed (balanced 16/16): commit the most `1×2` panels that fit. | `15` | Hopcroft–Karp max matching = 15; `(1,1)` has degree 0. |
| H6 | `break` | Core 1 | Numeric | — | Pattern-Jumper: “`n² − n + 41` is prime for every `n ≥ 1`.” Enter the smallest breaking `n`. | `n = 41` (`1,681 = 41²`) | Prime for `n = 1..40`; `41² − 41 + 41 = 41²`. |
| H7 | `illegal` | Core 1 | Numeric | — | Start `x = 3`; `x² = 3x`; `x² − 9 = 3x − 9`; `(x − 3)(x + 3) = 3(x − 3)`; `x + 3 = 3`; so `3 = 0`. Tap the illegal step and enter the value divided by. | Dividing by `x − 3`; value `0` | `(x − 3)(x + 3) = x² − 9` identity; `x − 3 = 0` at `x = 3`. |
| H8 | `argue` | Core 2 | Conceptual | adv:1 — Gomory's theorem is BONUS: material; colour counting alone cannot prove existence. | Kit: “Remove one dark and one light square from an `8×8`; colours balance, so the colour count proves a tiling exists.” Pick the true claim and its best reason. | False as reasoned: balance is necessary, not sufficient (the trapped-corner `6×6` shows it); for `8×8` a tiling does exist, but by Gomory's snake path, not by counting. | All 1,024 dark/light removals tiled by matching; `6×6` counterexample max 15. |

### 4 · The Book (CLOAKED) (pool 6, draw 3, pass 2)

| ID | Format | Core | N/C | Flag | Item plan | Verified answer | Concept & math verification |
|---|---|---|---|---|---|---|---|
| B1 | `argue` | Core 2 | Conceptual | — | **Pushback round.** Avram's proof says “`N = p₁⋯pₖ + 1` is a new prime.” Iris pushes back with `30,031`. Choose the claim that rescues the proof, then defend it against her second pushback (“but what if `N`'s factor is smaller than every listed prime?”). | `N` need not be prime; its smallest prime factor is unlisted because every listed prime leaves remainder 1. Size doesn't matter: `{3, 5, 7}` gives `2`. | `30,031 = 59 × 509`; `106 = 2 × 53`. |
| B2 | `illegal` | Core 2 | Conceptual | — | **Spot the Illegal Step.** Ouro's 5-line proof that there is no largest prime contains one line that quietly assumes the conclusion (“and the next prime after `pₖ` exists, so…”). Tap it. | The line asserting a next prime exists | Circularity check: that line is equivalent to the theorem. |
| B3 | `proof_strip` | Core 2 | Conceptual | heavy:1 · adv:1 — 4-colour invariant and an unequal count: a two-layer impossibility proof. | Order the strips proving a `10×10` board can't be tiled by straight `1×4` tiles: colour `(row + column) mod 4` · each tile covers one of each colour · so each colour needs 25 · count the colours · unequal · contradiction. | Correct order; counts `25, 26, 25, 24` | Python count of `(i + j) mod 4` on `10×10`: `[25, 26, 25, 24]`. |
| B4 | `commit` | Core 2 | Numeric | heavy:1 — Irrational approximation (near-misses of `√2`). | The rink carpenter wants a square frame whose diagonal is within `0.01 cm` of a whole number. Commit the smallest whole-number side in cm. | `70` (diagonal `98.995…`) | Python scan `n = 1..199`: first `n` with `\|n√2 − round\| < 0.01` is 70. |
| B5 | `argue` | Core 2 | Conceptual | adv:1 — Closure argument by contradiction on sums and products of irrationals. | Iris: “Irrational times irrational is always irrational. Vault it.” Pick the true claim and reason; then answer her pushback about `√2 + (a fraction)`. | False: `√2 · √2 = 2`. But `√2 + q` is always irrational for rational `q` (else `√2` would be rational). | sympy `sqrt(2)·sqrt(2) = 2`; closure of rationals under subtraction. |
| B6 | `break` | Core 1 | Numeric | — | Euler's cousin machine `n² + n + 17`: enter the first `n` that breaks it, then pick the one-line reason it had to fail exactly there. | `n = 16` (`289 = 17²`); `(p − 1)² + (p − 1) + p = p²` | Prime for `n = 0..15`; sympy identity. |

## 3 · Calibration Matrix

**Numeric vs Conceptual share and target pass rates.** Tiers 1–3 hold 6 of 8 numeric items (75%, inside the 75–82% band); The Book holds 4 of 6 conceptual (67%).

| Tier | Items | Numeric | Conceptual | Core 1 / Core 2 | Target pass rate |
|---|---|---|---|---|---|
| Sketch | 8 | 6 (75%) | 2 (25%) | 5 / 3 | 75–82% pass |
| Workbench | 8 | 6 (75%) | 2 (25%) | 3 / 5 | 75–82% pass |
| Theorem | 8 | 6 (75%) | 2 (25%) | 3 / 5 | 75–82% pass |
| The Book (CLOAKED) | 6 | 2 (33%) | 4 (67%) | 1 / 5 | ~67% pass |
| All tiers | 30 | 20 (67%) | 10 (33%) | 12 / 18 | — |

**Format distribution.** All 9 Chapter I formats appear (`construct` starts in Ch III–IV). `plan` ×2, `proof_strip` ×3, `mc` ×1 (rare, 4 Troublemaker traps).

| Tier | `tools` | `commit` | `bug` | `plan` | `mc` | `argue` | `break` | `illegal` | `proof_strip` |
|---|---|---|---|---|---|---|---|---|---|
| Sketch | 1 | 3 | 1 | 1 | 1 | 0 | 1 | 0 | 0 |
| Workbench | 0 | 3 | 1 | 1 | 0 | 0 | 1 | 1 | 1 |
| Theorem | 0 | 3 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |
| The Book (CLOAKED) | 0 | 1 | 0 | 0 | 0 | 2 | 1 | 1 | 1 |
| Total | 1 | 10 | 3 | 2 | 1 | 3 | 4 | 3 | 3 |

## 4 · Heavy-Math & Advanced-Proof Quick Index

| Item | Tier | Flag | Note |
|---|---|---|---|
| H1 | Theorem | adv:1 | Uses lowest terms / well-ordering to stop the descent. |
| H2 | Theorem | heavy:1 | Concurrent chords: combinatorial geometry beyond the Algebra I baseline. |
| H5 | Theorem | adv:1 | Balance is necessary, not sufficient: needs a structural (trapped-square) argument. |
| H8 | Theorem | adv:1 | Gomory's theorem is BONUS: material; colour counting alone cannot prove existence. |
| B3 | The Book (CLOAKED) | heavy:1 · adv:1 | 4-colour invariant and an unequal count: a two-layer impossibility proof. |
| B4 | The Book (CLOAKED) | heavy:1 | Irrational approximation (near-misses of `√2`). |
| B5 | The Book (CLOAKED) | adv:1 | Closure argument by contradiction on sums and products of irrationals. |

Script-side flags: CODEX `ch1-f3-c4` Lowest Terms & Well-Ordering (`adv:1`); CODEX `ch1-f1-c3` BONUS polynomial sketch (`adv:1`); Toy I.1 `M4` concurrent chords (`heavy:1`, BONUS). Flags are hidden from Avram and shown only in Alex Bucur's review PDFs.

## 5 · Math Verification

**Python (sympy 1.14.0 + networkx) verification: 53 checks, 53 passed, 0 failed.** Script: `src/verify_ch1_math.py`; full log: `verify_ch1_math_report.txt`.

| Result | Check |
|---|---|
| PASS | n^2+n+41 prime for n=0..39 |
| PASS | n=40 -> 1681 = 41^2 |
| PASS | n=41 -> 1763 = 41·43 |
| PASS | n=82 -> 6847 = 41·167 |
| PASS | n=41k factorization |
| PASS | 40^2+40+41 = 40·41+41 |
| PASS | n^2-n+41 prime n=1..40, composite at 41 |
| PASS | Euler lucky numbers = 2,3,5,11,17,41  [[2, 3, 5, 11, 17, 41]] |
| PASS | n^2+n+17 prime n=0..15; n=16 -> 289=17^2 |
| PASS | (p-1)^2+(p-1)+p = p^2 |
| PASS | circle regions 1,2,4,8,16,31,57 |
| PASS | quartic form |
| PASS | 6 generic points on circle -> 31 regions (exact geometry) |
| PASS | regular hexagon pins -> 30 regions (3 long diagonals concur) |
| PASS | glass quotes 31·18=558, 30·18=540, 32·18=576 |
| PASS | mc traps 32,30,16,15 distinct from 31 and derived |
| PASS | Euclid numbers 3,7,31,211,2311 prime |
| PASS | 2·3·5·7·11·13+1 = 30031 = 59·509 |
| PASS | smallest prime factor of 30031 is 59 |
| PASS | 30031 mod each listed prime = 1 |
| PASS | 30031 mod 17 = 9 (17 does not divide) |
| PASS | 510511 = 19·97·277 |
| PASS | {3,5,7}: 106 = 2·53 |
| PASS | {2,3,5}: 31 prime |
| PASS | 2·3·5·7+1 = 211 prime |
| PASS | 2^11-1 = 2047 = 23·89; 2^p-1 prime p=2,3,5,7 |
| PASS | (2k+1)^2 = 4k^2+4k+1 |
| PASS | a=2k in a^2=2b^2 -> b^2=2k^2 |
| PASS | a=3k in a^2=3b^2 -> b^2=3k^2 |
| PASS | squares mod 3 in {0,1}; mod 4 in {0,1} |
| PASS | sqrt(4)=2/1 witness, b=1 odd |
| PASS | sqrt2, sqrt3 irrational (sympy) |
| PASS | 7/5 squared = 49/25 = 1.96 |
| PASS | 99/70 squared = 9801/4900; 99^2-2·70^2 = 1 |
| PASS | Pell near-misses a^2-2b^2 = +-1 |
| PASS | next near-miss after 41/29 is 99/70 |
| PASS | 70·sqrt2 = 98.9949...; 99 overshoots by 0.0051 cm |
| PASS | sqrt2 · sqrt2 = 2 (rational) |
| PASS | smallest n with n·sqrt2 within 0.01 of an integer is 70  [[70, 99, 169]] |
| PASS | mutilated 8x8: 62 squares, 30 dark / 32 light |
| PASS | mutilated 8x8: max dominoes = 30 (not 31) |
| PASS | Break-One-Rule: diagonal dominoes allowed -> 31-domino tiling exists |
| PASS | Gomory: every (dark,light) removal from 8x8 is tileable (1024 cases) |
| PASS | toy M1: 4x4 minus (1,1)&(4,3) tileable (7 dominoes) |
| PASS | floor A: 6x6 opp corners: 16 dark / 18 light, imbalance 2, untileable |
| PASS | floor B: 6x6 adjacent corners tileable with 17 panels |
| PASS | floor B cost 17·$14 = $238 |
| PASS | floor C: balanced 16/16 yet max 15 panels (corner trapped) |
| PASS | 10x10 diagonal 4-colouring counts 25,26,25,24 (unequal -> no 1x4 tiling)  [[25, 26, 25, 24]] |
| PASS | Zero-Divider: a=b => a-b=0 |
| PASS | 1=2 chain identities hold before the illegal step |
| PASS | x=3 variant divides by x-3 = 0 |
| PASS | 31 dominoes x 2 = 62 |

**CODEX badge audit.** 19 cards (5 THEOREM, 6 DEFINITION, 5 DEPRECATED, 2 STACK LINK, 1 LEGEND). Badges outside the Ch I set: 0. `vector-type` badges: 0. `CONTRADICTION` on `ch1-f2-c1`, `ch1-f2-c2`, `ch1-f3-c3`; `INVARIANT` on `ch1-f4-c1`, `ch1-f4-c2`; `PIGEONHOLE` on `ch1-f4-c2`. `DEPRECATED` “All lengths are whole-number ratios” present (`ch1-f3-c5`).

**Copy guardrail scan** of all script sources: both banned book-scope phrases (M0 copy guardrail) 0 hits · previous owner name 0 hits · calculus vocabulary 0 outside the calculus-free guarantee line.

## 6 · Open Questions

See `ch1-script.md` Section 9 (questions 10 and 11 cover checkride calibration and item B3).
