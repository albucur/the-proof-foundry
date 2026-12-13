from gen_lib import *
from gen_lib import _el
D=Doc(); d=D.d
D.header_footer("The Proof Foundry — Milestone 0 Proposal")

# ---------- COVER ----------
for _ in range(3): d.add_paragraph()
p=D.p("MILESTONE 0 · CONCEPT & ARCHITECTURE PROPOSAL",size=11,color=BRASS,after=4); p.runs[0].bold=True
p=d.add_paragraph(); r=p.add_run("The Proof Foundry"); r.font.size=Pt(40); r.bold=True; r.font.color.rgb=rgb(INDIGO)
p.paragraph_format.space_after=Pt(0)
D.p("Mathematics · an interactive, offline-capable, iPad-first course in mathematical thinking, elegance and proof",size=14,italic=True,color="4A5468",after=14)
p=d.add_paragraph(); pPr=p._p.get_or_add_pPr(); bdr=_el('w:pBdr')
bdr.append(_el('w:top',**{'w:val':'single','w:sz':'18','w:space':'1','w:color':BRASS})); pPr.append(bdr)
D.table(["Item","Detail"],[
 ["Prepared for","Alex Bucur (Owner)"],
 ["Learner","Avram (a teen)"],
 ["Date","Sunday, Dec 13, 2026 (ET)"],
 ["Sister app","*Build the Suit* (physics), repo `albucur/physics-workshop`, live builds v1–v29"],
 ["Proposed repo","`albucur/the-proof-foundry` · GitHub Pages"],
 ["Status","M0 gate document: concept and architecture only, for approval"]],[1.6,5.2],size=10,first_bold=True)
D.callout("Gate reminder: M0 only",[
 "This document proposes the concept, cast, chapter map, toys, checkrides, anchor text, Bench Check and engineering plan. It contains no chapter scripts, no app code and no art. Nothing is built until the owner approves (see Section 9, reply by number)."])
D.p("Contents",size=12,color=INDIGO,after=2).runs[0].bold=True
for i,t in enumerate(["Executive Summary & Concept Note","Cast & Model-Sheet Prompts","Chapter Map & Lesson-by-Lesson Plan","Interactive Toy Architecture & Forge Jobs","Checkride System (IRIS ASKS), Tier Metaphor & Animated Splash","Anchor-Text Recommendation","Baseline Inventory & Chapter 0 · Bench Check Plan","Engineering, Hosting, QA & Milestone Roadmap","Direct Open Questions for Approval (Reply by Number)"],1):
    D.p(f"**{i}.**\u2002{t}",size=10.5,after=1)

# ---------- 1 EXEC SUMMARY ----------
D.h("1. Executive Summary & Concept Note",1,page_break=True)
D.h("1.1 Mission",2)
D.p("*The Proof Foundry* is a complete, interactive, offline-capable course for an iPad that sets out to make a sharp teenager fall in love with mathematical thinking, elegance and proof. It is the sister app to *Build the Suit* and inherits its philosophy, UX patterns, and its engineering, art, QA, backup and publish workflow (live builds v1–v29). It is a game-like workshop, not a homeschool checklist, a tutoring worksheet or an Olympiad-grind bootcamp.")
D.h("1.2 Target bar",2)
D.bullets([
 "**Learner:** Avram, a teen, end of middle school / early high school. Sharp, curious, quick; plays drums and volleyball; likes video games.",
 "**Allergies:** condescension, textbook lectures, rote memorisation. Baby talk never lands.",
 "**What lands:** drums (polyrhythms as LCMs), volleyball (serve angles as reflections), games (levels, par, stars, unlocks).",
 "**Calibration:** 9th–10th grade mathematics with real stretch (the middle-upper-stretch spectrum)."])
D.h("1.3 Dual Core philosophy (non-negotiable in every chapter)",2)
D.p("Every chapter pairs **Core 1**, a familiar school tool reframed as theorem, proof, construction and synthesis, with **Core 2**, a stretch into pure mathematical wonder. Method: reasons, not rituals; conjecture → test → break → prove; constraints first, solutions second; derive, then name; history as debugging; never dumb down.")
D.table(["#","Core 1 · Familiar tool reframed","Proof Foundry treatment"],[
 ["1","Systems of equations","Algebra and geometry as one picture: line `x + y = s` meets circle `x² + y² = r²`; `(x + y)² = x² + y² + 2xy`; tangency = double root."],
 ["2","Quadratic formula","Completing the square with literal sliding tiles (Al-Khwarizmi), so the formula becomes inevitable."],
 ["3","Geometry proofs","One clever auxiliary line, reflection or compass construction cracks a hard problem in two steps."],
 ["4","Trigonometry","A vector spinning on the unit circle; sine and cosine as shadows; `sin²θ + cos²θ = 1` is Pythagoras."],
 ["5","Logarithms","Napier's machine turns multiplication into addition, and its undo."],
 ["6","Inequalities","AM-GM proved visually with squares; the best rectangle for a fixed fence is a square, for a reason."],
 ["7","Pythagoras","Shearing and sliding squares live until the areas visibly match; distance formula and circle equation fall out."],
 ["8","Functions & graphs","Machine `f` with domain and range; `f(x − h) + k` slides; `a·f(x)` and `f(bx)` stretch; inverse = mirror across `y = x`."]],[0.35,1.7,4.75])
D.table(["#","Core 2 · Pure wonder","Home shelf"],[
 ["1","Proof by contradiction & invariants: Euclid's infinite primes, `√2` irrational, mutilated chessboard","Ch I"],
 ["2","Modular clock arithmetic & codes: Fermat's Little Theorem → toy public-key encryption","Ch VII"],
 ["3","Euler's graphs & polyhedra: Königsberg bridges, `V − E + F = 2` → 5 Platonic solids","Ch VIII"],
 ["4","Archimedes's infinite series & slicing: taming infinity ~1,800 years before calculus","Ch IX"],
 ["5","Cantor's sizes of infinity: Hilbert's Hotel & the diagonal proof","Ch IX"],
 ["6","BONUS: Complex numbers as rotation: `×i` turns 90°, `i² = −1` is two quarter-turns, the unit circle is a multiplication table of rotations","Ch V"],
 ["7","Intuition-breaking paradoxes: Birthday Paradox, Monty Hall, Braess's paradox, Koch snowflake (infinite perimeter, finite area)","Ch VIII, IX"]],[0.35,5.25,1.2])
D.h("1.4 Two woven bridge threads",2)
D.bullets([
 "**Functions & Graph Transformations (Ch III → V → VI):** one shared **GRAPH PRESS** widget (drag `h`, `k`; stretch handles; a `MIRROR y = x` button that warns when the mirror image fails the vertical-line test). Flagged `heavy` when combined with quadratics, trig or logs.",
 "**BONUS: Complex Numbers as Rotation (Ch V):** `×i` = 90° turn; `i² = −1` = half-turn; `×(cos θ + i sin θ)` = turn by `θ`; Euler's `e^(iθ) = cos θ + i sin θ` as a one-card DEEP CODEX teaser (`heavy` + `adv`)."])
D.h("1.5 Unifying artifact & setting",2)
D.p("**The Proof Vault (Indestructible Theorem Engine).** An empty round vault with 9 bare brass shelves, one per chapter, under a plaque: *“Nothing enters until it cannot be broken.”* Iris's **Break-It Hammer** stress-tests every plate. A theorem Avram proves earns a gold **THEOREM VAULTED** plate; a shelf that survives its checkride earns the rail stamp **UNBREAKABLE ✓ (VAULT CERTIFIED)**.")
D.p("**The Scrap Heap.** Beside the vault, every broken conjecture is pinned with its killer counterexample, for example `n² + n + 41` at `n = 40` (`1,681 = 41²`) and the circle-regions run `1, 2, 4, 8, 16, 31`. The heap grows all game and is a trophy wall of good failures.")
D.p("**The Foundry.** A hillside forge-observatory of brass gears and chalk walls under a star-chart dome, with four zones that mirror the tier ladder: the Sketch loft, the Workbench floor, the Theorem kiln and the sealed Book vault.")
D.h("1.6 Term mapping from Build the Suit (for confirmation)",2)
D.table(["Build the Suit","The Proof Foundry"],[
 ["The suit (8 parts)","The Proof Vault (Indestructible Theorem Engine): 9 shelves, one per chapter"],
 ["VERA","**IRIS**, “Inspector of Reasoning, Invariants & Spoofs” (alt: AXIOM)"],
 ["Fen Pell, “the Intern”","**Kit Lemma**, “the Intern” (alt: Toby)"],
 ["Geo (Gamow)","**Archie** (Archimedes's hologram) + **Uncle Paul** (Erdős) as keeper of The Book"],
 ["Torque · Mister Slick · The Glare","The Pattern-Jumper · The Diagram-Faker · The Zero-Divider · Ouro"],
 ["Spaceport Ferrum","The Foundry (Sketch loft, Workbench floor, Theorem kiln, sealed Book vault)"],
 ["STORY · TOY · SOURCE CODE · FIELD TEST · PATCH NOTES","STORY · TOY · CODEX · Forge Job · PROOF LOG"],
 ["SOURCE CODE vault (LITE / DEEP CODE)","CODEX (LITE / DEEP CODEX)"],
 ["LAB ARCHIVE","MARGIN NOTES"],
 ["VERA ASKS","IRIS ASKS"],
 ["Moon → Mars → Earth → Jupiter (cloaked)","Sketch → Workbench → Theorem → The Book (cloaked)"],
 ["FLIGHT CERTIFIED","UNBREAKABLE ✓ (VAULT CERTIFIED)"],
 ["Part card ONLINE","THEOREM VAULTED plate"],
 ["OVERDRIVE","STRETCH"],
 ["ALL-UP TEST · KILL ONE SYSTEM · UNFINISHED BLUEPRINTS","REMOVE ONE AXIOM · ALL-UP TEST · OPEN PROBLEMS SHELF"],
 ["Cache `pw-vN` · `PW_BUILD` · `pw.v1`","`tpf-vN` · `TPF_BUILD` · `tpf.v1`"]],[3.0,3.8])
D.h("1.7 One Continuous Stack",2)
D.p("*The Proof Foundry* is one app in a single continuous stack with *Build the Suit* (physics), *Matter Kitchen* (chemistry), *Keep It Alive* (biology) and *Run the Planet* (Earth, climate, deep time). **STACK LINK** cards in the CODEX connect each idea to where it does real work elsewhere in the stack:")
D.bullets([
 "Pythagoras → vectors and magnitudes (*Build the Suit*); unit circle → waves and oscillation (*Build the Suit*).",
 "Logarithms → decibels, pH and half-life (*Build the Suit*, *Matter Kitchen*); exponentials → populations and carbon (*Keep It Alive*, *Run the Planet*).",
 "Square-cube law, `length²` vs `length³` (*Build the Suit* Ch II); BONUS: Emmy Noether's symmetry-conservation theorem.",
 "Gamow's *One Two Three... Infinity* links Hilbert's Hotel to Geo, the *Build the Suit* guide."])
D.callout("Why this subject is different in the stack",["Mathematics is the one subject in the stack where nothing is accepted just because it was measured. Only proof earns a vault plate."],fill=TINT2)
D.h("1.8 Visual direction: “Chalk & Brass Foundry”",2)
D.p("Anime / game-cinematic painted family (continuous with *Build the Suit*), set in a dusk forge-observatory: deep indigo and a star-chart dome, warm gold forge light, and glowing chalk-white filament diagrams. Warm/cool contrast always; never all-blue or too dark. Exact geometry (triangles, circles, graphs, tilings) is drawn in coded SVG, never painted. No text, numbers or logos inside generated images. Lab model sheets are kept strictly separate from historical-only sheets. Every approved image gets a mandatory dual backup (persistent store + staging branch).")
D.h("1.9 Non-negotiables at a glance",2)
D.callout("Non-negotiables",[
 "• **No rote:** no SOHCAHTOA chants, quadratic-formula jingles, FOIL or keep-change-flip rituals, two-column proof templates or 40-problem drills.",
 "• **Mathematical integrity:** every vaulted theorem is genuinely true. Tested-but-unproved claims (Collatz, Goldbach) are never vaulted; they live on the OPEN PROBLEMS SHELF.",
 "• **Offline-first:** vendored KaTeX, service worker `tpf-vN`, zero external requests online or offline.",
 "• **Symbolic math gate:** `tests/verify_math.py` (sympy) verifies every number the app shows.",
 "• **4-viewport Playwright QA:** `1024×768`, `1180×820`, `768×1024`, `1440×900`; zero `.katex-error`, zero horizontal overflow.",
 "• **Dual art backup**, **clean-clone releases**, **hashes-only passcodes** (SHA-256), nothing on `main` without the owner's OK.",
 "• **Copy guardrail:** extra material is cued with `BONUS:` alone. No franchise names, product brands, logos or look-alikes in UI, text or art."])
D.h("1.10 M0 gate table",2)
D.table(["M0 gate item","Where in this proposal","Status"],[
 ["Concept note, Dual Core, setting, stack, visual direction","Section 1","Proposed"],
 ["Cast, arcs and model-sheet prompt sketches","Section 2","Proposed"],
 ["Chapter map with 3–4 lessons per chapter + Finale","Section 3","Proposed"],
 ["Toy archetypes, toy table, Forge Jobs, CODEX","Section 4","Proposed"],
 ["IRIS ASKS tiers, splash, formats, economy, calibration","Section 5","Proposed"],
 ["Anchor-text comparison and recommendation","Section 6","Proposed"],
 ["Baseline inventory and Chapter 0 · Bench Check","Section 7","Proposed"],
 ["Engineering, hosting, QA, roadmap","Section 8","Proposed"],
 ["Open questions with defaults","Section 9","Awaiting reply"]],[3.4,2.2,1.2])
