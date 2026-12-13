# Interactive Toy Architecture & Forge Jobs

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 4, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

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

