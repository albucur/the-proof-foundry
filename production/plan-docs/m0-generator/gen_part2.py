from gen_part1 import *
# ---------- 2 CAST ----------
D.h("2. Cast & Model-Sheet Prompts",1,page_break=True)
D.h("2.1 Cast table",2)
D.table(["Character","Role","Look & voice","Rules"],[
 ["**Iris**\n“Inspector of Reasoning, Invariants & Spoofs”","Examiner and Avram's peer at the Foundry; swings the Break-It Hammer","~17; dry, deadpan; chalk dust on her sleeves; indigo hoodie; brass stylus. Examiner look: glasses low, hair pinned up, clipboard","Teen-appropriate always; never romantic or flirty. Examiner look appears ONLY on IRIS ASKS. One rare half-smile per chapter end; ONE full smile at the game finale"],
 ["**Kit Lemma**\n“the Intern”","Comic foil and over-eager helper","~19; oversized apron, chalk in every pocket; enthusiastic and lovable","Cracks a vault plate whenever wrong; occasionally, gloriously, right (so Avram learns to check, not dismiss)"],
 ["**Archie**","Archimedes's hologram; the historical guide","Sunburnt, carries a sand tray for drawing; glitches when he goes off on lever tangents","Enters in Ch III; guide for the rest of the game"],
 ["**Uncle Paul**","Paul Erdős; keeper of The Book only","Suitcase, espresso, “My brain is open”","Appears only around The Book tier and The Book vault"],
 ["**Avram**","The hero, a teen","Drums and volleyball analogies; canonical refs `refs/avram-arena-drums.png` and `refs/avram-bunk-stretch.png` (from `albucur/physics-workshop`)","Never talked down to; his reasoning drives every lesson"],
 ["**The Pattern-Jumper**","Troublemaker","Leaps from a few examples to a “law”","Defeated by counterexamples (Ch I onward)"],
 ["**The Diagram-Faker**","Troublemaker","Draws secretly special figures (always-equilateral “any” triangles)","Defeated by dragging the figure until the fake theorem collapses (Ch IV)"],
 ["**The Zero-Divider**","Troublemaker","Sneaks a division by zero into “proofs” that 1 = 2","Defeated by the `illegal` move check"],
 ["**Ouro**","Troublemaker (circular reasoning)","A coiled, tail-chasing figure who assumes what he is proving","Defeated by tracing every proof step back to an axiom"]],[1.35,1.35,2.2,1.9])
D.h("2.2 Character arc beats",2)
D.bullets([
 "**Iris (slow arc):** Ch I–III, she breaks everything Avram brings her and says little. Ch IV–VI, she starts handing him the hammer. Ch VII, she sends him a coded message she trusts him to crack. Ch VIII–IX, she admits one of her own conjectures landed on the Scrap Heap. Finale, after REMOVE ONE AXIOM and the ALL-UP TEST, her one full smile.",
 "**Kit Lemma:** wrong in a new way each chapter (and cracks a plate), but right exactly when everyone doubts him at least twice in the game (for example Monty Hall in Ch VIII).",
 "**Archie:** arrives in Ch III mid-sentence about levers; peaks in Ch IX with the parabola, π and the sphere-in-cylinder tombstone.",
 "**Uncle Paul:** only at The Book; awards “straight from The Book” to the most elegant proof of each chapter.",
 "**Running gag:** one tiny hidden coffee cup per chapter, a nod to the Rényi/Erdős quip that a mathematician is a machine for turning coffee into theorems. Finding all nine unlocks a PROOF LOG easter egg."])
D.h("2.3 Model-sheet prompt sketches (for M1 art kickoff)",2)
D.callout("Lab sheets vs historical sheets: strict rule",[
 "Lab model sheets (Avram, Iris, Kit Lemma, Archie as hologram, Uncle Paul in the Book vault, the 4 Troublemakers) are generated and stored separately from historical-only sheets (Euclid, Al-Khwarizmi, Cardano, Napier, Euler, Germain, Cantor, and so on). Historical figures never appear in lab sheets except as the hologram/keeper roles above. All sheets: Chalk & Brass Foundry painted style, warm gold rim light against dusk indigo, no text, numbers or logos, no franchise look-alikes."])
D.table(["Sheet","Prompt sketch"],[
 ["Avram · lab look","teenage boy matching the canonical refs (`avram-arena-drums.png`, `avram-bunk-stretch.png`); rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket; front, ¾, side, back turnaround plus 3 expressions (focused, triumphant, ‘wait…what?’)."],
 ["Iris · default","~17-year-old teen girl, deadpan, indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots; turnaround plus expressions (deadpan, raised eyebrow, rare half-smile). Teen-appropriate, modest, never glamourised."],
 ["Iris · examiner look","Same character: glasses low on her nose, hair pinned up, brass clipboard, Break-It Hammer resting on one shoulder; used ONLY on IRIS ASKS screens."],
 ["Kit Lemma","~19-year-old intern, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows; expressions: thrilled, plate-cracked horror, quietly vindicated."],
 ["Archie (hologram)","Archimedes as a translucent gold-white hologram: sunburnt, curly beard, simple Greek chiton, sand tray with compass marks; scan-line glitch variant for lever tangents."],
 ["Uncle Paul","Paul Erdős as keeper of The Book: slight older man, rumpled suit, battered suitcase, tiny espresso cup, open warm expression; stands beside a sealed brass Book vault door."],
 ["The Pattern-Jumper","Spring-legged imp made of brass dominoes, leaping between three glowing dots toward a wrong fourth."],
 ["The Diagram-Faker","Slick draughtsman figure in a long coat lined with too-perfect triangles, holding a suspiciously straight ruler."],
 ["The Zero-Divider","Small hollow-ringed gremlin shaped like an empty zero, trailing cracks wherever he touches a fraction bar."],
 ["Ouro","Coiled brass serpent biting its own tail, its body engraved with an arrow loop; calm and smug."]],[1.5,5.3])

# ---------- 3 CHAPTER MAP ----------
D.h("3. Chapter Map & Lesson-by-Lesson Plan",1,page_break=True)
D.p("Each lesson runs **STORY · TOY · CODEX · Forge Job · PROOF LOG**. Lessons marked BONUS: are optional stretch content. `heavy` and `adv` flags are internal (Section 5.5).")
D.h("3.1 Overview of all shelves",2)
D.table(["Shelf","Title","Core claim / crisis","Core 1 (reframed)","Core 2 (wonder)"],[
 ["0","Bench Check","Calibrate 9 brass instruments (optional, never a gate)","End-of-middle-school baseline","—"],
 ["I","The Liar's Workshop","Patterns lie; only proof survives","Checking examples → conjecture, test, break, prove; even/odd algebra","Contradiction & invariants"],
 ["II","Algebra You Can See","Formulas are pictures, not spells","Quadratic formula via completing the square; AM-GM","Cubic duel; ‘impossible’ numbers preview; Vieta"],
 ["III","Line Meets Circle","Every system is a picture","Systems; Pythagoras; distance & circle equations; GRAPH PRESS","Tangency = double root; taxicab geometry"],
 ["IV","One Clever Line","One auxiliary object cracks it","Geometry proofs via one line, reflection, compass","Gauss's 17-gon; BONUS: trisection impossible"],
 ["V","The Spinning Circle","Trig is a spinning vector","Unit circle; `sin²θ + cos²θ = 1`; GRAPH PRESS","Spherical/non-Euclidean triangles; BONUS: complex rotation"],
 ["VI","The Undo Machine","Logs undo exponentials","Exponents & logs; inverse = mirror; GRAPH PRESS","Rice on a chessboard; exponential vs linear"],
 ["VII","Clock Codes","Remainders run the world's secrets","Divisibility rules proved","Fermat's Little Theorem; toy public-key code"],
 ["VIII","Networks & Chance","Intuition is not evidence","Counting & probability","Euler graphs; `V − E + F = 2`; Monty Hall; Braess"],
 ["IX","Taming Infinity","Infinity can be tamed, and sized","Area of a circle; series","Archimedes; Koch; Cantor's diagonal"],
 ["F","Finale","REMOVE ONE AXIOM · ALL-UP TEST · OPEN PROBLEMS SHELF","Everything","Open problems (all BONUS:)"]],[0.5,1.25,1.75,1.8,1.5])
