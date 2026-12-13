from gen_part3 import *
# ---------- 4 TOYS ----------
D.h("4. Interactive Toy Architecture & Forge Jobs",1,page_break=True)
D.h("4.1 Five signature toy archetypes",2)
D.table(["Archetype","What the player does","Where"],[
 ["**Drag-to-Break Counterexample Sandboxes**","Scrub inputs until a conjecture fails; pin the killer counterexample to the Scrap Heap","I, II, VIII, IX"],
 ["**Interactive Proof Scrubbers**","Step a proof forward and back; every step highlights the axiom or earlier plate it relies on","I, III, VII, IX"],
 ["**Construction Canvas**","Compass, straightedge, reflect; par = fewest auxiliary objects; drag to test genericity","III, IV"],
 ["**Algebra-Meets-Geometry Dual Panes**","Edit the equation, see the picture move, and the reverse","II, III, V"],
 ["**Break One Axiom / Predict-Then-Prove**","Commit to a prediction, flip a rule, watch consequences, then prove","Every toy; Finale"],
 ["**GRAPH PRESS** (shared bridge widget)","Drag `h`, `k`, stretch handles; `MIRROR y = x` with vertical-line-test warning","III → V → VI"]],[2.2,3.4,1.2])
D.h("4.2 Chapter toy summary",2)
D.table(["Toy (shelf)","Goal","Par / stars","Failure that teaches","Break One Rule"],[
 ["BREAK-IT SANDBOX (I)","Break every Pattern-Jumper law","★ break it · ★★ smallest counterexample · ★★★ explain why","Kit vaults a false pattern; plate cracks on screen","Allow “proof by 1,000 examples”"],
 ["TILE SLIDER (II)","Complete the square with real tiles","Par = fewest tile moves","Missing corner leaves a visible gap","Negative-area tile"],
 ["DUAL PANE (III)","Match algebra roots to picture intersections","★ per root case (2, 1, 0) found","Line misses circle → ‘no real root’ is shown, not scolded","Taxicab distance: circle becomes a square"],
 ["GRAPH PRESS (III, V, VI)","Hit a target curve","Par = fewest handle drags","Mirror image fails vertical-line test → warning","Mirror a non-function"],
 ["CONSTRUCTION CANVAS (IV)","Prove with one auxiliary object","Par = fewest auxiliary objects","Dragged figure breaks a faked theorem","Drag ‘any’ triangle asymmetric"],
 ["WAVE SPINNER (V)","Read sin/cos as shadows; unroll to waves","★ hit 3 target heights in one spin","Wrong quadrant sign shows a mirrored shadow","Drop parallel postulate (sphere mode)"],
 ["QUARTER-TURN DIAL (V, BONUS)","Rotate by multiplying","Par = fewest multiplications","Over-rotation shows the extra turn","Multiply by a non-unit (spiral out)"],
 ["SLIDE RULE FORGE (VI)","Multiply by adding lengths","★ accuracy bands","Misaligned scales give a visibly wrong product","Log base 1"],
 ["CLOCK DIAL (VII)","Find cycles; send a secret","Par = fewest spins to find the cycle","Wrong key decrypts to garbage","Composite ‘prime’"],
 ["BRIDGE WALKER (VIII)","Walk every bridge once","★ prove impossible · ★★ fix with fewest bridges","Walker gets stuck on an odd vertex","Cross one bridge twice"],
 ["POLYHEDRON PRESS (VIII)","Build regular solids","★ per solid found (5 max)","Too many faces at a vertex lie flat and won't close","Allow 6 triangles at a vertex"],
 ["DOOR SIM (VIII)","Commit stay/switch; run 1,000 games","★ correct prediction before running","Win rate contradicts gut feeling","Host opens a random door"],
 ["INFINITY SCRUBBER (IX)","Sum, slice and size infinities","★ per limit predicted","Partial sums cross a ‘finite’ claim","Harmonic series"]],[1.45,1.4,1.4,1.4,1.15],size=8.5)
D.h("4.3 Forge Jobs",2)
D.p("A **Forge Job** is a 3–5 minute multi-variable synthesis task in a fresh real-world setting (bathroom floor tiling, cell-tower placement, viral-video growth, fence optimisation). Zero multiple choice: answers are numbers, constructions, orderings or one-sentence justifications, all verified by `tests/verify_math.py`.")
D.callout("Recommendation: Forge Jobs from Chapter I",["Unlike *Build the Suit*, whose Chapter I had no Field Tests and later needed a retrofit, Forge Jobs should ship from Chapter I onward (open question #13)."])
D.h("4.4 CODEX design",2)
D.bullets([
 "**LITE CODEX:** the theorem in plain words + one picture + the key line of proof. Encrypted until the lesson's toy is done.",
 "**DEEP CODEX:** the full proof, generalisations, and calculus (calculus appears only in DEEP CODEX, never in LITE).",
 "**Clickable explainers:** every symbol and function (`√`, `π`, `θ`, `Σ`, `log`, `mod`) opens a short explainer.",
 "**Card types:** THEOREM, DEFINITION, DEPRECATED (the rote ritual or false belief the lesson retires), STACK LINK, LEGEND (unverified history).",
 "**Badge audit:** a strict VECTOR badge and proof-technique badges (contradiction, invariant, construction, induction, counting, diagonal) audited per card so every badge is earned."])

# ---------- 5 CHECKRIDES ----------
D.h("5. Checkride System (IRIS ASKS), Tier Metaphor & Animated Splash",1,page_break=True)
D.h("5.1 Four-tier ladder",2)
D.table(["Tier","Foundry zone","Pass rule","Pool share","Unlock"],[
 ["**Sketch**","Sketch loft","5 items, pass 4","8","Open after the chapter's lessons"],
 ["**Workbench**","Workbench floor","4 items, pass 3","8","After Sketch"],
 ["**Theorem**","Theorem kiln","3 items, pass 2","8","After Workbench"],
 ["**The Book** (CLOAKED)","Sealed Book vault, Uncle Paul","3 items, pass 2","6","Uncloaked by a perfect Theorem run"]],[1.4,1.5,1.3,1.0,1.6])
D.p("Tiers unlock sequentially. Each chapter has a ~30-item pool (8 / 8 / 8 / 6). Passing all available tiers stamps the shelf UNBREAKABLE ✓ (VAULT CERTIFIED).")
D.h("5.2 Animated splash (per tier)",2)
D.bullets([
 "Pure HTML/Canvas, 2.5 seconds, no video files, no external assets.",
 "A Sierpiński triangle drawn to depth **1 / 3 / 5 / 7** for Sketch / Workbench / Theorem / The Book, in deep indigo and warm gold.",
 "`SKIP →` button plus tap, Space, Enter or Esc to skip.",
 "`prefers-reduced-motion`: a single still frame of the finished triangle."])
D.h("5.3 The 10 item formats",2)
D.table(["Format","What Avram does"],[
 ["`tools`","Pick exactly the theorems/tools a job needs from the toolbox"],
 ["`commit`","Commit to a numeric prediction before the sim reveals the answer"],
 ["`bug`","Find the broken line in Kit's (or a Troublemaker's) worked solution"],
 ["`plan`","Order the steps of a solution plan"],
 ["`mc`","Multiple choice with exactly 4 traps (one per Troublemaker: Pattern-Jumper, Diagram-Faker, Zero-Divider, Ouro), each an exact, verified wrong value"],
 ["`argue`","Pick the true claim and its best one-sentence reason"],
 ["`break`","Enter a counterexample that breaks a conjecture"],
 ["`illegal`","Spot the illegal move (division by zero, circular step, unjustified diagram fact)"],
 ["`proof_strip`","Drag proof strips into a valid chain from axioms to the claim"],
 ["`construct`","Perform a construction on the canvas within par"]],[1.3,5.5])
D.h("5.4 Economy, sanity and calibration",2)
D.bullets([
 "**Fuel:** 100 per run; each hint costs 25 and caps that item's credit at 0.5.",
 "**Pass rules:** `5/4, 4/3, 3/2, 3/2` (Sketch, Workbench, Theorem, The Book).",
 "**200-seed sanity:** every randomised item is generated and verified across 200 seeds by `tests/verify_math.py`.",
 "**Target calibration:** 75–82% pass on numeric items at tiers 1–3; ~67% on conceptual items at tier 4."])
D.table(["Tier","Numeric target","Conceptual target"],[
 ["Sketch","75–82%","—"],["Workbench","75–82%","—"],["Theorem","75–82%","—"],["The Book","—","~67%"]],[2.2,2.3,2.3])
D.h("5.5 Heavy-Math (heavy:1) and Advanced-Proof (adv:1) flags",2)
D.p("Items and cards beyond Algebra I and intro geometry carry `heavy:1`; advanced proof techniques (diagonal arguments, well-ordering, impossibility proofs, public-key reasoning) carry `adv:1`. Flags are **hidden from Avram** and surfaced only in the owner's review PDFs, where a combined Quick Index lists every flagged item by chapter.")

# ---------- 6 ANCHOR ----------
D.h("6. Anchor-Text Recommendation",1,page_break=True)
D.table(["Candidate","Strengths","Gaps","Proposed role"],[
 ["Paul Lockhart, *Measurement*","Pure spirit of play and proof; geometry, measurement and infinity done as art; never rote","Light on history, codes and probability","**Primary spirit / spine** (esp. Ch III, IV, IX)"],
 ["George Gamow, *One Two Three... Infinity*","Big numbers, Hilbert's Hotel, sizes of infinity; same author family as *Build the Suit*","Dated in places; not a proof course","**Family continuity** (Hilbert's Hotel, big numbers, Geo cameo)"],
 ["Steven Strogatz, *The Joy of x*","Friendly tour of school math with wonder","Survey-style; fewer proofs to build on","Optional tone reference"],
 ["Aigner & Ziegler, *Proofs from THE BOOK*","The definitive collection of elegant proofs","Far above the teen bar","**Author background only** for The Book tier"],
 ["AoPS, *Introduction to Geometry*","Rigorous, problem-rich geometry","Drill-heavy; textbook voice","Problem-calibration reference"]],[1.7,2.0,1.6,1.5])
D.callout("Recommendation",["**Paul Lockhart's** ***Measurement*** as the primary spirit and spine (especially Ch III, IV and IX), paired with **George Gamow's** ***One Two Three... Infinity*** for family continuity with *Build the Suit* (Hilbert's Hotel, big numbers, one Geo cameo). Aigner & Ziegler serve strictly as author background for The Book tier. All anchor material is paraphrased, never quoted at length (the repo is public)."])

# ---------- 7 BASELINE ----------
D.h("7. Baseline Inventory & Chapter 0 · Bench Check Plan",1,page_break=True)
D.h("7.1 End-of-middle-school baseline inventory",2)
D.table(["Domain","Assumed cold","Common silent gaps","Where the Foundry uses it"],[
 ["Number sense","Signed arithmetic, fractions, ratios, percentages, order of operations","`−3²` vs `(−3)²`; dividing fractions without meaning","Everywhere; Ch II, VII"],
 ["Factors & primes","Divisibility (2, 3, 5, 9, 10), GCD/LCM, modular intuition","LCM vs product; why digit-sum tests work","Ch I, VII"],
 ["Exponents & roots","Integer exponents, rules, `a⁰ = 1`, `a⁻ⁿ = 1/aⁿ`, roots, scientific notation","`(2³)²` vs `2^(3²)`; why `a⁰ = 1`","Ch II, VI, IX"],
 ["Linear algebra (school)","Distributive law, like terms, GCF, linear equations & inequalities, rearranging","Flipping the inequality sign","Ch II, III"],
 ["Lines & slope","Slope, `y = mx + b`, parallel/perpendicular, distance/midpoint, graphs","Perpendicular slope sign","Ch III, V, VI"],
 ["Proportion & scale","Unit rates, similarity, `k / k² / k³` scaling","Area scales by `k²`, volume by `k³`","Ch III, IV, IX"],
 ["Angles & triangles","Angle pairs, transversals, 180° sum, congruence (SSS/SAS/ASA), similarity (AA), Pythagoras, circles","Why 180° (not just that)","Ch III, IV, V"],
 ["Area & volume","2D/3D area, decomposition, prisms, cylinders, cones, pyramids, spheres","Perimeter vs area under a notch","Ch II, IV, IX"],
 ["Data & chance","Sample spaces, independence, complements, mean/median/mode/range, chart reading","Mean dragged by outliers","Ch VIII"]],[1.3,2.2,1.9,1.4],size=8.5)
D.h("7.2 Chapter 0 · Bench Check design",2)
D.bullets([
 "First launch offers two **equal-weight** buttons: `CALIBRATE THE BENCH` and `SKIP TO SHELF I`. It is **never a gate**: no score, no fuel, no plate. A hub tile keeps it available later.",
 "The nine domains appear as nine brass instruments on a bench, never as remediation. `CALIBRATE ALL` runs all 9 back to back.",
 "Results are logged silently to `tpf.bench.v1` and feed the 9-light Professor CONSOLE board: `CALIBRATED · REPAIRED · REPAIR PENDING · SKIPPED`.",
 "Optional just-in-time `QUICK CALIBRATION` pip inside chapters when an uncalibrated domain is first needed."])
D.h("7.3 The nine brass instruments",2,page_break=True)
D.table(["Instrument","1-minute sharp check","CALIBRATED","2-minute Bench Repair card"],[
 ["**Sign Gauge**","Kit claims `−3² + (−2)³ ÷ 4 = 7`. Fix it.","`−11`","Square-then-negate vs negate-then-square machines side by side"],
 ["**Prime Sieve**","Drum loops of 12 and 18 beats start together. When do they next land together?","`36` beats","Factor trees side by side (LCM keeps the highest power of each prime) + both loops on one circle"],
 ["**Power Dial**","Which is larger, `(2³)²` or `2^(3²)`, and by what factor?","`2⁹ = 512` is `8` times `2⁶ = 64`","Doubling chains of length 6 and 9; halving backwards shows `2⁰ = 1` and `2⁻³ = 1/8`"],
 ["**Balance Beam**","Solve `5 − 2x > 11`.","`x < −3`","Multiplying both pans by `−1` mirrors the number line and flips the arrow"],
 ["**Slope Level**","Line through `(1, 2)` and `(4, 11)`: slope, and slope of every perpendicular?","`3` and `−1/3`","Rotate the slope triangle 90°: rise and run swap and one changes sign"],
 ["**Scale Press**","Clay model scaled 3× in every length: paint (area) and clay (volume) multiply by?","`9` and `27`","One cube becomes a `3 × 3 × 3` block; count faces and small cubes"],
 ["**Angle Square**","Triangle angles in ratio `2 : 3 : 4`. Largest angle?","`80°`","Torn-off corners slide along a parallel line into 180°, split into 9 equal parts"],
 ["**Cutting Template**","`8 cm × 6 cm` rectangle loses a `2 cm × 3 cm` corner notch. New area and perimeter?","`42 cm²` and `28 cm` (perimeter unchanged)","Push the notch's two inner edges outward onto the outline"],
 ["**Odds Meter**","Two fair dice: P(sum 7)? Practice hours `2, 3, 3, 4, 100`: typical value, mean or median?","`1/6`; median `3` (mean `22.4` dragged by the outlier)","`6 × 6` grid with the 7-diagonal lit; seesaw with the outlier dragging the mean"]],[1.2,2.1,1.5,2.0],size=8.5)

# ---------- 8 ENGINEERING ----------
D.h("8. Engineering, Hosting, QA & Milestone Roadmap",1,page_break=True)
D.h("8.1 Architecture & hosting",2)
D.bullets([
 "**Repo:** `albucur/the-proof-foundry` (public). **Hosting:** GitHub Pages from `main`, root folder, with `.nojekyll`. Not Vercel.",
 "**URL:** `https://albucur.github.io/the-proof-foundry/index.html`",
 "**Stack:** 100% static, offline-first HTML/CSS/JS, no build step, no CDNs; service worker `sw.js` with cache `tpf-vN` and `TPF_BUILD`; save key `tpf.v1`.",
 "**Math rendering:** vendored KaTeX in `assets/vendor/katex/` + `assets/js/math.js`.",
 "**Touch & layout:** `html{font-size:114%}`, touch targets ≥ 44 px, iPad Safari landscape-first with portrait kept.",
 "**Save code:** `TPF1.<base64url>.<6-hex CRC-32>`.",
 "**Professor & Demo modes:** SHA-256 passcode hashes only (never plaintext), banner height via `--banner-h`, SHOW ANSWERS + PLUG THEM IN, magic link `?demo=<passcode>`."])
D.h("8.2 Quality gates",2)
D.table(["Gate","Requirement"],[
 ["Symbolic math","`tests/verify_math.py` (sympy) checks every checkride item (200 seeds), Bench Check challenge, toy target, Forge Job, counterexample, mod table, `mc` trap and `proof_strip` chain"],
 ["Playwright, 4 viewports","`1024×768`, `1180×820`, `768×1024`, `1440×900`; zero horizontal overflow"],
 ["Rendering","Zero `.katex-error` on every page"],
 ["Network","Zero external requests, online and offline"],
 ["Art","Mandatory dual backup: persistent store + staging branch"],
 ["Release","Clean-clone builds in `a fresh build folder`; overlay tarball + `.sha256` + `.manifest.txt` in the store"],
 ["Publish","CloudAgent publish flow only after the owner says “publish”; clean publish report without SHAs or hashes"]],[1.6,5.2])
D.h("8.3 Milestone roadmap",2)
D.table(["Milestone","Scope"],[
 ["**M0**","This proposal: concept & architecture; approval by numbered reply"],
 ["**M1**","Engine (hub, vault, CODEX, IRIS ASKS, GRAPH PRESS core, save, Professor/Demo, sw.js) + Chapter 0 · Bench Check + Shelf I, model sheets"],
 ["**M2–M9**","One shelf per milestone: II, III, IV, V, VI, VII, VIII, IX (each with toys, Forge Jobs, CODEX, checkride pool, art, tests)"],
 ["**Final**","Finale (REMOVE ONE AXIOM, ALL-UP TEST, OPEN PROBLEMS SHELF) + teaser + audit / review PDFs with the combined Quick Index"]],[1.3,5.5])

# ---------- 9 OPEN QUESTIONS ----------
D.h("9. Direct Open Questions for Approval (Reply by Number)",1,page_break=True)
D.callout("How to reply",["Every question has a recommended default. One short reply approves the lot, for example: **“All defaults, except #6 is Geometry.”**"],fill=TINT2,size=9.5)
QS=[
 ("Examiner name: Iris, Axiom, or another?","**Iris**"),
 ("Intern name: Kit Lemma or Toby?","**Kit Lemma**"),
 ("Ghost: Archimedes as guide + Erdős only as keeper of The Book, or Erdős throughout?","**Archie as guide from Ch III + Uncle Paul in The Book**"),
 ("Tier names: Sketch → Workbench → Theorem → The Book, or another ladder?","**Sketch → Workbench → Theorem → The Book**"),
 ("Chapter structure: nine chapters as proposed, or split VIII (Networks / Chance) into two and merge VI with VII?","**Nine chapters as proposed**"),
 ("Calibration: which math course is Avram in now (Algebra I, Geometry, Algebra II), so the Sketch tier is tuned accurately?","**Algebra I / intro Geometry**"),
 ("Heavy-math baseline: flag anything beyond Algebra I and intro geometry as `heavy`, and use `adv` for advanced proof techniques?","**Yes**"),
 ("Anchor book: none, Lockhart's *Measurement*, Gamow's *One Two Three... Infinity*, or another?","**Lockhart's** ***Measurement*** **as primary spirit/spine + Gamow for** ***Build the Suit*** **continuity**"),
 ("Crossover: one Geo (Gamow) cameo at Hilbert's Hotel, cued as BONUS: content?","**Yes, one cameo only**"),
 ("Repo slug: `albucur/the-proof-foundry` (public)?","**Yes**"),
 ("Chapter 0 · Bench Check: first-launch offer with equal-weight `CALIBRATE THE BENCH` / `SKIP TO SHELF I` plus hub tile, or hub tile only? Confirm the 9 instruments and sharp checks.","**First-launch offer + hub tile; keep all 9 instruments**"),
 ("Complex numbers as rotation in Ch V: one short BONUS: lesson with the QUARTER-TURN DIAL, or DEEP CODEX card + toy only?","**One short BONUS: lesson with QUARTER-TURN DIAL**"),
 ("Forge Jobs in Chapter I: build Forge Jobs from Chapter I onward (avoiding *Build the Suit*'s Ch I retrofit)?","**Yes, include from Chapter I**"),
 ("Optional booster shelf name, if a STRETCH lesson proves too hard in playtesting (no weapon names): Extra Castings or Foundry Extensions?","**Extra Castings**"),
 ("Avram reference images: reuse `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png` from `albucur/physics-workshop`?","**Yes, reuse both**"),
 ("Owner name in public-facing docs","**Resolved by the owner: Alex Bucur everywhere**")]
D.table(["#","Question","Recommendation / Default"],[[str(i),q,a] for i,(q,a) in enumerate(QS,1)],[0.35,4.25,2.2],size=8.5,pad=(50,100,50,100))
D.p("*On approval, M1 begins: engine, Chapter 0 · Bench Check, Shelf I and the model sheets.*",size=9.5,color=INDIGO)
d.save("./The-Proof-Foundry-M0-Proposal.docx")
print("saved")
