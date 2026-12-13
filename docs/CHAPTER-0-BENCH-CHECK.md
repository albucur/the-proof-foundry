# Baseline Inventory & Chapter 0 · Bench Check Plan

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 7, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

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


