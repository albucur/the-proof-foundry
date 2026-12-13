# Checkride System (IRIS ASKS), Tier Metaphor & Animated Splash

*Dated 2026-12-13 · owner: Alex Bucur. Extracted from the M0 proposal (M0 section 5, full text in docs/plans/M0-proposal.md). Alex approved M0 with the recommended defaults on 2026-12-13; where later decisions changed something, docs/OWNER-RULES-LEDGER.md wins. Words like "Proposed" or "Awaiting reply" below are the original gate wording.*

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


