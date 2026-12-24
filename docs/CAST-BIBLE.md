# Cast & Model-Sheet Prompts

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 2, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

## Player character (updated 2026-12-24)
- The hero is **the player**. The name is chosen in the app and defaults to **"Avi"**; stage code and data use `{{PLAYER}}`, formatted by `TPFStage.formatPlayerText()`.
- **No hardwired "Avram"** in code, dialogue, alt text or item banks. "Avram" in this bible and in art file names means the visual character kit only.
- **Primary tie-in: ice hockey.** Volleyball and drums are secondary; video games are core.
- Iris's examiner look belongs to **The Assay** (it replaces the old assessment name in the tables below).

### 2.1 Cast table


| **Character** | **Role** | **Look & voice** | **Rules** |
|---|---|---|---|
| **Iris** “Inspector of Reasoning, Invariants & Spoofs” | Examiner and Avram's peer at the Foundry; swings the Break-It Hammer | ~17; dry, deadpan; chalk dust on her sleeves; indigo hoodie; brass stylus. Examiner look: glasses low, hair pinned up, clipboard | Teen-appropriate always; never romantic or flirty. Examiner look appears ONLY on IRIS ASKS. One rare half-smile per chapter end; ONE full smile at the game finale |
| **Kit Lemma** “the Intern” | Comic foil and over-eager helper | ~19; oversized apron, chalk in every pocket; enthusiastic and lovable | Cracks a vault plate whenever wrong; occasionally, gloriously, right (so Avram learns to check, not dismiss) |
| **Archie** | Archimedes's hologram; the historical guide | Sunburnt, carries a sand tray for drawing; glitches when he goes off on lever tangents | Enters in Ch III; guide for the rest of the game |
| **Uncle Paul** | Paul Erdős; keeper of The Book only | Suitcase, espresso, “My brain is open” | Appears only around The Book tier and The Book vault |
| **Avram** | The hero, a teen | Ice hockey first, then drums and volleyball analogies; canonical refs refs/avram-arena-drums.png and refs/avram-bunk-stretch.png (from albucur/physics-workshop) | Never talked down to; his reasoning drives every lesson |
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
| Iris · examiner look | Same character: glasses low on her nose, hair pinned up, brass clipboard, Break-It Hammer resting on one shoulder; used ONLY on The Assay screens. |
| Kit Lemma | ~19-year-old intern, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows; expressions: thrilled, plate-cracked horror, quietly vindicated. |
| Archie (hologram) | Archimedes as a translucent gold-white hologram: sunburnt, curly beard, simple Greek chiton, sand tray with compass marks; scan-line glitch variant for lever tangents. |
| Uncle Paul | Paul Erdős as keeper of The Book: slight older man, rumpled suit, battered suitcase, tiny espresso cup, open warm expression; stands beside a sealed brass Book vault door. |
| The Pattern-Jumper | Spring-legged imp made of brass dominoes, leaping between three glowing dots toward a wrong fourth. |
| The Diagram-Faker | Slick draughtsman figure in a long coat lined with too-perfect triangles, holding a suspiciously straight ruler. |
| The Zero-Divider | Small hollow-ringed gremlin shaped like an empty zero, trailing cracks wherever he touches a fraction bar. |
| Ouro | Coiled brass serpent biting its own tail, its body engraved with an arrow loop; calm and smug. |


