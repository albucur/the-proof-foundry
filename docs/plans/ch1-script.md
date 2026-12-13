# The Proof Foundry · Chapter I Script

## Shelf I · The Liar's Workshop — Contradiction & Invariants

| Item | Detail |
|---|---|
| Owner | Alex Bucur |
| Learner | Avram (a teen) · Algebra I / intro Geometry baseline |
| Gate | Milestone 1 · Gate 1: Chapter I Script & Checkride Plan (no code, no art) |
| Date | Sunday, Dec 13, 2026 (ET) |
| Source of truth | Approved M0 proposal (Section 3.2 Shelf I, Sections 4–5) + locked M0 decisions |
| Status | Draft for Alex Bucur's approval. Chapter I art and code start only after approval. |

> **Gate reminder.** This is a script and plan only. No app code and no art are produced at this gate. Everything below is written so the M1 build needs zero additional writing.

## 0 · Chapter-Wide Decisions

| Decision | Chapter I value |
|---|---|
| Shelf I title | *The Liar's Workshop — Contradiction & Invariants*. Core claim: patterns lie; only proof survives. |
| Lessons (M0 split, unchanged) | **I.1 The Prime Machine Lies** · **I.2 Euclid's Endless Primes** · **I.3 The Drowned Number** · **I.4 The Mutilated Chessboard**. Each runs STORY · TOY · CODEX · Forge Job · PROOF LOG. |
| Avram's tie-ins | **Ice hockey is principal** (shootout streaks, line-change parity, rink symmetry and colour-blocked ice, puck angles; bank shots off the boards are planted as a COLD CASE for Ch IV reflections). **Video games stay core** (par, stars, unlocks, the Scrap Heap as a trophy wall). Volleyball and drums are secondary seasoning, one beat each at most per lesson. |
| Cast appearances | **Avram** in 30 of 40 panels. **Iris** (default look only; examiner look reserved for IRIS ASKS) in every lesson; rare half-smile once, at `ch1/f4/p10`. **Kit Lemma** every lesson; cracks the I.1 plate; right once in a small way at `ch1/f2/p5`. **The Pattern-Jumper** I.1, I.2, I.4. **Ouro** I.2 only (`ch1/f2/p7`). **The Zero-Divider** I.4 only (`ch1/f4/p7`–`p9`). **Not in Ch I art:** Diagram-Faker (Ch IV; appears in Ch I only as a named `mc` trap), Archie (Ch III), Uncle Paul (Book-tier screen only, no story panel). |
| Hidden coffee cup | Exactly one: `ch1/f1/p8`, a tiny cup on a high ledge of the Scrap Heap wall, half-hidden behind a pinned brass tag. Logged silently (`tpf.v1.cups.ch1`). |
| Art budget | **40 story panels** (10 per lesson: 36 LAB + 4 HISTORICAL-ONLY), inside the ~40–52 envelope; up to 12 re-roll slots held in reserve. **Model sheets:** 7 LAB (Avram lab look, Iris default, Iris examiner [IRIS ASKS only], Kit Lemma, Pattern-Jumper, Zero-Divider, Ouro) + 3 HISTORICAL-ONLY (Euclid in Alexandria, Pythagorean brotherhood, Hippasus). Lab sheets and historical-only sheets are generated, named and stored in separate folders; no lab cast ever appears in a historical-only panel. Exact geometry (boards, chords, fractions) is coded SVG, never painted. |
| Forge Job policy | Included from Chapter I. One per lesson, 3–5 minutes, fresh real-world setting, several variables at once, **zero multiple choice** (number entry, board taps, orderings, sentence-builder tiles). Stars: ★ core numbers · ★★ plus the second variable (cost, quote, overshoot) · ★★★ plus the justification or generalisation. No fuel, no gate; every value verified by `tests/verify_math.py`. |
| CODEX badge audit | Chapter I badge set: `CONTRADICTION`, `INVARIANT`, `PIGEONHOLE`. A badge is allowed only if the card's own proof uses that technique (audited line by line). Zero `vector-type` badges: every Ch I card is scalar, even when its STACK LINK mentions vectors. Card kinds (THEOREM, DEFINITION, DEPRECATED, STACK LINK, LEGEND) are labels, not badges. |
| Calculus-free guarantee | No derivatives, integrals or limits anywhere in Chapter I, in LITE or DEEP CODEX, toys, Forge Jobs or IRIS ASKS. The build greps Ch I copy for calculus vocabulary and fails on any hit. |
| Copy guardrails | Extra material is cued with `BONUS:` alone. Unverified history is stamped `LEGEND`. Owner name in every doc: Alex Bucur. No franchise names, brands or logos in copy or art. |
| Vault plates (4) | I.1 *The Machine Is Mortal* · I.2 *Infinitely Many Primes* · I.3 *√2 Is Irrational* · I.4 *The Mutilated Board Cannot Be Tiled*. Shelf stamp `UNBREAKABLE ✓ (VAULT CERTIFIED)` only after the Theorem tier of IRIS ASKS. |
| Scrap Heap pins (6) | #1 `n² + n + 41` always prime (killer `n = 40`) · #2 regions double (killer: 6 points → 31) · #3 Euclid's number is always prime (killer `30,031 = 59 × 509`) · #4 `√2 = 99/70` (killer `9,801 ≠ 9,800`) · #5 “try harder and it'll fit” (killer: 30 dark vs 32 light) · #6 `1 = 2` (killer: `÷ (a − b) = ÷ 0`). |
| Anchor books | Lockhart's *Measurement* sets the spirit (the square's diagonal as a thing you reason about, not measure: I.3). Gamow's *One Two Three... Infinity* gives family continuity (big primes, infinity; the mutilated board via Gamow & Stern's *Puzzle-Math*). All paraphrased, never quoted. |

### 0.1 Image style lock (appended to every prompt)

Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.

### 0.2 Cast costume locks (inserted verbatim into prompts)

| Key | Lock |
|---|---|
| avram | Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap) |
| iris | Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard) |
| kit | Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows) |
| pj | The Pattern-Jumper (spring-legged imp built of brass dominoes) |
| zd | The Zero-Divider (small hollow-ringed gremlin shaped like an empty zero, trailing hairline cracks wherever he steps) |
| ouro | Ouro (coiled brass serpent biting its own tail, body engraved with an arrow loop) |

### 0.3 Caption conventions

Speaker codes: `n` console · `a` Avram · `v` Iris · `f` Kit. Two to four short lines per panel, about 40 words maximum, dry and witty, no lectures. Measured: 40 panels, average 23.9 words, range 16–34.

### 0.4 CODEX schema

| Field | Meaning |
|---|---|
| `id` | Stable card id, `ch1-fK-cN` |
| `ch` | Chapter number (1) |
| `sub` | Lesson (1–4) |
| `kind` | THEOREM · DEFINITION · DEPRECATED · STACK LINK · LEGEND |
| `title` | Card title |
| `plain` | Plain-words statement (LITE body) |
| `eq` | Key equation(s), KaTeX-ready |
| `sym` | Symbols that open clickable explainers |
| `who` | People (history stamped LEGEND where unverified) |
| `when` | Date or era |
| `limits` | Where it stops working / common misreadings |
| `stack` | STACK LINK target in the stack (*Build the Suit* etc.) |
| `bonus` | `BONUS:` extension, or empty |
| `badges` | Audited technique badges (Ch I set only) |
| `lite` / `deep` | LITE CODEX text (unlocks with the lesson toy) and DEEP CODEX text (full proof) |

### 0.5 Shared toy test-hook contract

- Every toy exposes one global object `window.TPF_TOY_<NAME>` once its canvas is ready (`ready: true`).
- `reset(seed = 0)` restores a deterministic start state; the same seed always gives the same board, list or strip order.
- `state()` returns a JSON-serialisable snapshot (inputs, outputs, pins, mission flags, stars, break-rule flag).
- `set(param, value)` drives a control exactly as a touch would (sliders, toggles, number pads).
- `act(name, payload)` performs a discrete action (pin, place, remove, run, submit).
- `mission(id)` returns `{done, stars, par, moves}` for `M1`–`M4`.
- `solve(id)` exists only when Professor / Demo mode is unlocked (SHOW ANSWERS); it is absent for Avram.
- No randomness without a seed, no timers in assertions, no network: Playwright drives every mission through the hook in all 4 viewports.

## 1 · Lesson I.1 · The Prime Machine Lies

**Story hook (M0).** The machine `n² + n + 41` prints primes 40 times running; Kit vaults it; at `n = 40` it prints `1,681 = 41²` and the plate cracks. Then the circle regions `1, 2, 4, 8, 16` → `31`.

**Dual Core.** Core 1: checking examples reframed as conjecture → test → break → prove. Core 2 seed: one counterexample beats any number of examples.

### 1.1 STORY · panels

#### `ch1/f1/p1` · LAB

- **Image prompt (4:3):** Wide establishing shot of The Foundry at dusk: a hillside forge-observatory of brass gears and chalk walls under a star-chart dome. Centre: the round Proof Vault with nine bare brass shelves and a blank plaque. Avram walks in from the left, looking up; Iris leans against the vault door, arms folded, the Break-It Hammer resting at her boots. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), curious, head tilted up; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, arms folded. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram enters a dusk forge-observatory with an empty round vault of nine brass shelves; Iris leans on the vault door beside a large hammer.
- **Captions** (28 words):
  - `n:` SHELF I · THE LIAR'S WORKSHOP. Vault status: 0 of 9 shelves.
  - `v:` Nothing goes on a shelf until it can't be broken.
  - `a:` And who does the breaking?
  - `v:` Guess.

#### `ch1/f1/p2` · LAB

- **Image prompt (4:3):** Kit bursts through the workshop doors wheeling a hand-cranked brass machine with a glowing blank display drum and a paper ribbon slot. The Pattern-Jumper perches on top of the machine, grinning. Avram turns, eyebrows raised. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), thrilled, mid-stride; The Pattern-Jumper (spring-legged imp built of brass dominoes), grinning, crouched to spring; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), sceptical, eyebrows raised. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit wheels in a brass hand-cranked machine with the Pattern-Jumper perched on top; Avram looks sceptical.
- **Captions** (22 words):
  - `f:` Behold! Feed it any number, it prints a prime. Every time.
  - `a:` Every time, or every time you tried?
  - `f:` Is there a difference?

#### `ch1/f1/p3` · LAB

- **Image prompt (4:3):** Close-up of the brass machine's display drum glowing (blank, numbers overlaid in SVG), a long paper ribbon spilling onto the floor. Avram turns the crank with focus; Kit counts on his fingers behind him. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), focused, cranking; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), counting on fingers, delighted. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram cranks the machine as a long paper ribbon spills out; Kit counts outputs on his fingers.
- **Captions** (32 words):
  - `n:` RULE: n² + n + 41. Outputs n = 0 to 39: prime, prime, prime. Forty in a row.
  - `f:` Forty! That's basically forever.
  - `a:` Goalies stop forty straight and still lose the shootout.

#### `ch1/f1/p4` · LAB

- **Image prompt (4:3):** Kit slides a gleaming gold plate into the first brass shelf of the vault, triumphant. Iris watches with one raised eyebrow. The Pattern-Jumper does a victory leap off the machine. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), triumphant, chest out; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), one eyebrow raised; The Pattern-Jumper (spring-legged imp built of brass dominoes), mid-leap, celebrating. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit proudly slots a gold plate onto the first vault shelf while Iris raises an eyebrow and the Pattern-Jumper leaps.
- **Captions** (21 words):
  - `f:` Vaulting it. “The Prime Machine: always prime.”
  - `v:` Did you prove it, or did you count it?
  - `f:` I counted it really hard.

#### `ch1/f1/p5` · LAB

- **Image prompt (4:3):** Avram at the crank, the machine shuddering, a puff of chalk dust; the display drum glows a warning amber (blank). Avram's expression: 'wait… what?'. Kit freezes behind him. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), 'wait… what?' face; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), frozen mid-cheer. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The machine shudders and glows amber as Avram stares at its output; Kit freezes.
- **Captions** (21 words):
  - `a:` n = 40. That's 40 · 41 + 41.
  - `a:` Which is 41 · 41.
  - `n:` OUTPUT 1,681 = 41². STATUS: NOT PRIME.

#### `ch1/f1/p6` · LAB

- **Image prompt (4:3):** The gold plate on Shelf I splits with a bright crack of light and a shower of brass flakes. Kit clutches his head in plate-cracked horror. Iris stands beside it, hammer still resting on the floor, untouched. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), plate-cracked horror, hands on head; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, hammer unused. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The gold plate on the first shelf cracks with a flash; Kit clutches his head while Iris's hammer stays on the floor.
- **Captions** (19 words):
  - `n:` VAULT ALERT: plate cracked. Cause: one counterexample.
  - `f:` It worked forty times!
  - `v:` It failed once. That's the number that counts.

#### `ch1/f1/p7` · LAB

- **Image prompt (4:3):** Iris leads Avram to The Scrap Heap, a tall wall beside the vault covered with pinned brass tags, cracked plates and chalk scrawls (all blank). She hands him a large brass pin. Cast: Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, holding out a brass pin; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), amused, taking it. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Iris hands Avram a brass pin in front of a tall wall of pinned tags and cracked plates beside the vault.
- **Captions** (23 words):
  - `v:` The Scrap Heap. Every broken conjecture gets pinned here, with its killer.
  - `a:` A trophy wall for losing?
  - `v:` For learning which wins were fake.

#### `ch1/f1/p8` · LAB

- **Image prompt (4:3):** Avram pins the cracked gold plate to the Scrap Heap wall. The Pattern-Jumper sulks on a beam above. Hidden detail: one tiny coffee cup on a high ledge, half-hidden behind a pinned brass tag (small, never central). Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), satisfied smirk, pressing the pin; The Pattern-Jumper (spring-legged imp built of brass dominoes), sulking on a beam; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), wincing. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram pins the cracked plate to the Scrap Heap while the Pattern-Jumper sulks on a beam above.
- **Captions** (22 words):
  - `n:` SCRAP HEAP · PIN #1: n² + n + 41 is always prime. Killer: n = 40.
  - `a:` Rest in pieces.
  - `f:` Too soon.
- **Hidden coffee cup:** yes (Chapter I's only cup).

#### `ch1/f1/p9` · LAB

- **Image prompt (4:3):** The Pattern-Jumper springs back holding a round brass disc studded with pins along its rim, glowing chalk chords joining every pair. Kit stares dazzled; Avram folds his arms. Cast: The Pattern-Jumper (spring-legged imp built of brass dominoes), smug, presenting the disc; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), dazzled; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), arms folded, unconvinced. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The Pattern-Jumper presents a round disc with pins on its rim joined by glowing chords; Kit is dazzled, Avram unconvinced.
- **Captions** (28 words):
  - `n:` NEW CLAIM. Points on a circle, every pair joined. Regions: 1, 2, 4, 8, 16…
  - `f:` Doubling! Six points makes 32. Obviously.
  - `a:` You said “obviously” about the last one.

#### `ch1/f1/p10` · LAB

- **Image prompt (4:3):** Avram counts the glowing regions of a six-pin disc with a brass stylus, each counted region lighting gold. Iris looks over his shoulder; Kit counts on his fingers and loses track. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), concentrating, stylus moving; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), watching over his shoulder; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), confused, fingers tangled. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram counts glowing regions on a six-pin disc while Iris watches and Kit loses count on his fingers.
- **Captions** (24 words):
  - `a:` …29, 30, 31. Thirty-one.
  - `n:` SCRAP HEAP · PIN #2: regions double. Killer: 6 points → 31.
  - `v:` Two pins before lunch. Now vault something true.

### 1.2 TOY · BREAK-IT SANDBOX · Prime Machine & Circle modes

| Field | Spec |
|---|---|
| Archetype | Drag-to-Break Counterexample Sandbox |
| Test hook | `window.TPF_TOY_BREAKIT_PRIMES` |
| Goal | Break every Pattern-Jumper law in the bay, pin each killer to the Scrap Heap, then vault the one claim that survives a proof. |
| Controls | • **n scrubber** (slider `0–120`, ±1 step buttons, number pad); the machine shows `n² + n + 41` and a factor tree when composite.<br>• **PIN TO SCRAP HEAP** button (active only when the current output is composite or the count breaks the claim).<br>• **Circle mode:** drag 2–7 pins around a circle; chords draw automatically; tap regions to count them (auto-count reveals only after Avram commits).<br>• **COMMIT** pad: Avram types a prediction before any count or output is revealed.<br>• **Break One Rule** switch (see below). |
| M1 | Find the first `n` where the machine prints a composite, and pin it.<br>Target: `n = 40`, `1,681 = 41²` |
| M2 | Find a composite at a multiple of 41 and enter its factorisation; then pick the sentence-builder tiles that explain why every `n = 41k` fails.<br>Target: `n = 41`: `1,763 = 41 × 43`; `n = 41k ⇒ 41(41k² + k + 1)` |
| M3 | Commit a prediction for 6 pins in general position, place them, count.<br>Target: Pattern says 32; true count `31` |
| M4 | STRETCH · BONUS: move the 6 pins until the count drops to 30, and say what happened.<br>Target: Evenly spaced pins: the 3 long chords meet at the centre → `30` |
| Par & stars | M1 par = 8 scrubber moves; M2 par = 2 entries; M3 par = 1 commit + 6 drags. Stars per M0: ★ break it · ★★ smallest counterexample · ★★★ explain why (factor or sentence tiles). |
| Failure that teaches | If Avram pins a prime, the pin bounces off the wall with a dull clank and the machine shows the prime's lonely factor tree (just itself). If he commits 32 in M3, the regions light up one by one and stop at 31; the 32nd light flickers and dies. |
| Break One Rule | **Allow “proof by 1,000 examples.”** With the switch on, Kit may vault any claim after enough checks. The toy auto-vaults the machine after 40 checks; scrubbing to 40 cracks it, and every plate vaulted by examples afterwards cracks in a chain while the Scrap Heap fills. Switching it off restores the vault. |
| Hook surface | `set('mode','primes'\|'circle')`, `set('n', int)`, `act('pin')`, `act('commit', int)`, `act('placePin', {deg})`, `state().output`, `state().factors`, `state().regions`, `state().pins[]`, `mission('M1'..'M4')`. |

### 1.3 Forge Job · The Stained-Glass Window (4 min)

**Setting.** A glazier is quoting a round stained-glass window for a hockey arena lobby. Six brass pins sit on the rim; lead lines join every pair of pins; each region becomes one pane at $18 per pane. Her apprentice quoted from the pattern 1, 2, 4, 8, 16.

**Inputs.** 6 pins (irregular spacing first, then evenly spaced), price per pane $18, the apprentice's quote.

| Step | Task (no multiple choice) | Verified answer |
|---|---|---|
| 1 | What count did the apprentice's doubling pattern forecast, and what quote did it give? | 32 panes · $576 |
| 2 | Count the panes on the toy-drawn window (irregular pins). | 31 panes · correct quote $558 (overcharge $18) |
| 3 | The architect wants the six pins evenly spaced around the rim. New count and quote? | 30 panes · $540 (three long lead lines meet at the centre) |
| 4 | Sentence builder: why was ‘doubling’ never safe to quote? | Five matching cases are evidence; nobody proved the doubling rule, and the sixth case breaks it. |

**Scoring.** ★ tasks 1–2 numbers · ★★ plus the corrected quote · ★★★ plus task 3 count with the centre-crossing reason and the task 4 sentence.

**Verification.** Region counts `1 + C(n,2) + C(n,4)` = 31; exact-geometry count for a regular hexagon = 30; quotes `31 × 18 = 558`, `30 × 18 = 540`, `32 × 18 = 576`.

### 1.4 CODEX cards

#### `ch1-f1-c1` · DEFINITION · Conjecture vs Theorem

| Field | Value |
|---|---|
| id | ch1-f1-c1 |
| ch | 1 |
| sub | 1 |
| kind | DEFINITION |
| title | Conjecture vs Theorem |
| plain | A conjecture is a claim that has survived some tests. A theorem is a claim with a proof: a chain of legal steps from things already known. Only theorems enter the Vault. |
| eq | `n² + n + 41` is prime for `n = 0, 1, …, 39` (conjecture-bait) but not for `n = 40`. |
| sym | `n`, `²` |
| who | Leonhard Euler (the 41 formula) |
| when | 1772 |
| limits | Passing tests is evidence, never proof. Tests are still how conjectures are found. |
| stack | *Build the Suit*: experiments confirm laws within error bars; here, only proof vaults. |
| bonus | — |
| badges | none |
| LITE CODEX | Forty wins don't make a theorem. One proof does. Key line: `40² + 40 + 41 = 41²`. |
| DEEP CODEX | A statement “for every `n`, P(n)” is a theorem only when it is proved for an arbitrary `n`. Goldbach's conjecture (every even number above 2 is a sum of two primes) has been checked by computer up to `4 × 10¹⁸` and is still unproved, so it lives on the OPEN PROBLEMS SHELF, not in the Vault. |

#### `ch1-f1-c2` · DEFINITION · Counterexample

| Field | Value |
|---|---|
| id | ch1-f1-c2 |
| ch | 1 |
| sub | 1 |
| kind | DEFINITION |
| title | Counterexample |
| plain | One case where a claim fails. A single counterexample kills a “for every” claim, no matter how many cases agreed before it. |
| eq | `n = 40`: `40² + 40 + 41 = 1,681 = 41²`; 6 pins: 31 regions, not 32. |
| sym | `n`, `²` |
| who | Pattern-Jumper (victim) |
| when | — |
| limits | A counterexample must be checked as carefully as a proof: one arithmetic slip and the killer is innocent. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Examples can't prove “always”. One example can disprove it. |
| DEEP CODEX | Logic: “not (for every `n`, P(n))” means “there is an `n` with not-P(n)”. That asymmetry is why the Scrap Heap fills fast and the Vault fills slowly. The circle claim dies at 6 pins because the true count is `1 + C(n,2) + C(n,4)`, which agrees with `2ⁿ⁻¹` only for `n = 1` to `5`. |

#### `ch1-f1-c3` · THEOREM · The Machine Is Mortal (Plate I.1)

| Field | Value |
|---|---|
| id | ch1-f1-c3 |
| ch | 1 |
| sub | 1 |
| kind | THEOREM |
| title | The Machine Is Mortal (Plate I.1) |
| plain | The Prime Machine `n² + n + 41` prints a composite at `n = 40`, and at every positive multiple of 41. |
| eq | `40² + 40 + 41 = 40 · 41 + 41 = 41²`; `n = 41k ⇒ n² + n + 41 = 41(41k² + k + 1)` |
| sym | `n`, `k`, `²` |
| who | Euler (formula); Avram (vault plate) |
| when | 1772 / today |
| limits | It says the machine fails, not how often. Between failures it still prints many primes. |
| stack | — |
| bonus | BONUS: No polynomial with whole-number coefficients (other than a constant) is prime for every whole number `n` (Goldbach, 1752). |
| badges | none |
| LITE CODEX | Factor it: `n² + n = n(n + 1)`, so at `n = 40` the output is `41 · 41`. |
| DEEP CODEX | If `n = 41k` with `k ≥ 1`, then `n² + n + 41 = 41(41k² + k + 1)` and the second factor is at least 43, so the output is composite. BONUS sketch (`adv`): if `f(a) = p` is prime, every `f(a + tp)` is a multiple of `p`; a non-constant polynomial takes the value `p` only finitely often and eventually exceeds `p`, so some output is a multiple of `p` bigger than `p`: composite. |

#### `ch1-f1-c4` · DEPRECATED: Proof by many examples

| Field | Value |
|---|---|
| id | ch1-f1-c4 |
| ch | 1 |
| sub | 1 |
| kind | DEPRECATED |
| title | DEPRECATED: Proof by many examples |
| plain | Retired belief: “It worked every time I checked, so it's true.” Replaced by: a proof covers every case at once; examples only suggest what to prove. |
| eq | 40 successes, 1 failure: the failure wins. |
| sym | — |
| who | The Pattern-Jumper |
| when | Retired today |
| limits | Deprecated as proof only. Testing is still the best way to find conjectures and counterexamples. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Forty in a row is a streak, not a law. |
| DEEP CODEX | Famous late failures: the circle regions agree with doubling for 5 cases; `n² − n + 41` survives 40 cases; some patterns survive for numbers far too large to check by hand. Only a proof ends the worry. |

#### `ch1-f1-c5` · STACK LINK · Measurement confirms; only proof vaults

| Field | Value |
|---|---|
| id | ch1-f1-c5 |
| ch | 1 |
| sub | 1 |
| kind | STACK LINK |
| title | Measurement confirms; only proof vaults |
| plain | In *Build the Suit*, a measurement that matches a law within error bars confirms it. In the Foundry, no measurement can vault a theorem: a tape measure reads `1.414`, never `√2`. |
| eq | — |
| sym | `√` |
| who | — |
| when | — |
| limits | Physics trusts repeatable measurement; mathematics needs proof. Both are honest about their limits. |
| stack | *Build the Suit* (physics): measurement, error bars, falsifiable laws. |
| bonus | — |
| badges | none |
| LITE CODEX | Physics: confirm by measuring. Maths: confirm by proving. |
| DEEP CODEX | A physical law is provisional and can be overturned by a better experiment; a proved theorem cannot be overturned, only its assumptions questioned (Finale: REMOVE ONE AXIOM). |

### 1.5 PROOF LOG

| Version | Tag | Entry |
|---|---|---|
| v1.1 | NEW FEATURE | The Scrap Heap is online. Broken conjectures are pinned with their killers. |
| v1.1 | DEPRECATED | Proof by many examples. |
| v1.1 | ROLLED BACK | Plate “The Prime Machine: always prime” (Kit, 40 checks). Cracked at `n = 40`. |
| v1.1 | SIDE EFFECT | Kit now says “probably” before every sentence. |
| v1.1 | LEDGER | Plates 1 · Pins 2 (`n² + n + 41` at `n = 40`; regions-double at 6 pins) · Coffee cups 1 of 1 hidden. |
| v1.1 | NEXT | Iris wants a list of every prime. |

**THEOREM VAULTED plate · The Machine Is Mortal.** `n² + n + 41` is composite at `n = 40` and at every positive multiple of 41.

- Online: `THEOREM VAULTED · Shelf I · Plate 1 of 4 · The Machine Is Mortal · Break-It Hammer: no crack`
- Offline: `THEOREM VAULTED · Shelf I · Plate 1 of 4 · The Machine Is Mortal · Saved on this iPad · Offline ✓`

### 1.6 MARGIN NOTES

| Tag | Record | Text | Unlocks |
|---|---|---|---|
| COLD CASE | Why 41? | `n² + n + p` is prime for `n = 0` to `p − 2` only for `p = 2, 3, 5, 11, 17, 41` (Euler's lucky numbers). File reopens as a BONUS: card in Ch VII (Clock Codes). | After toy M2 |
| COLD CASE | The real circle formula | The count is `1 + C(n,2) + C(n,4)`: start region + one per chord + one per crossing. Payoff in Ch VIII when `V − E + F = 2` explains it. | After Forge Job |
| EASTER EGG | Coffee cup 1 of 9 | Found it in `ch1/f1/p8`. A mathematician, the joke goes, is a machine for turning coffee into theorems. | On tap of the hidden cup |

## 2 · Lesson I.2 · Euclid's Endless Primes

**Story hook (M0).** Iris: “Fine. List every prime.” Multiply them all and add 1.

**Dual Core.** Core 2: proof by contradiction. Core 1: remainders, factor trees and the difference between ‘is prime’ and ‘has a prime factor’.

### 2.1 STORY · panels

#### `ch1/f2/p1` · LAB

- **Image prompt (4:3):** Iris stands at a long chalk wall that has a column of blank chalk marks trailing off toward the edge. Avram and Kit watch from a workbench, Kit already rolling up his sleeves. Cast: Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, chalk in hand; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), intrigued; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), eager, rolling up sleeves. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Iris stands at a long chalk wall with a trailing column of marks; Avram and Kit watch from a workbench.
- **Captions** (23 words):
  - `v:` New job. List every prime.
  - `f:` Easy. 2, 3, 5, 7, 11, 13… I'll need a bigger wall.
  - `a:` How much bigger?
  - `v:` That's the job.

#### `ch1/f2/p2` · LAB

- **Image prompt (4:3):** Kit lies half-buried under an endless paper scroll, exhausted, chalk dust everywhere; the Pattern-Jumper sits on the scroll pile. Avram leans on a pillar, spinning a hockey puck in his fingers, thinking. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), exhausted, flat on his back; The Pattern-Jumper (spring-legged imp built of brass dominoes), lounging on the scroll; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), thinking, spinning a puck. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit lies exhausted under a huge scroll while the Pattern-Jumper lounges on it; Avram leans on a pillar spinning a puck.
- **Captions** (26 words):
  - `f:` There must be a last prime. Everything ends.
  - `a:` A scoreboard can always show one more goal.
  - `v:` Prove there's no last one, or it's just a vibe.

#### `ch1/f2/p3` · HISTORICAL-ONLY

- **Image prompt (4:3):** Alexandria, about 300 BCE: Euclid, a bearded scholar in a simple himation, at a sunlit table in a stone colonnade, unrolling a scroll beside a wax tablet with a geometric sketch; two students listen. Warm Mediterranean light, harbour glimpsed beyond columns. No lab cast. Historical-only sheet: no lab characters. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Euclid unrolls a scroll at a sunlit table in an Alexandrian colonnade while two students listen.
- **Captions** (26 words):
  - `n:` ALEXANDRIA · c. 300 BCE. Euclid, Elements, Book IX.
  - `n:` His move: hand me any list of primes, and I'll find a prime that isn't on it.

#### `ch1/f2/p4` · LAB

- **Image prompt (4:3):** Avram at the chalk wall drawing a giant multiplication sweep across Kit's column of marks; Iris stands with arms folded, attentive; Kit peers from behind. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), focused, mid-stroke; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), attentive, arms folded; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), peering, curious. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram draws a big sweeping stroke across the column of marks on the chalk wall while Iris and Kit watch.
- **Captions** (27 words):
  - `a:` Pretend your list is complete. Multiply every prime on it. Call it P.
  - `a:` Then add 1. N = P + 1.
  - `f:` Why plus one?
  - `a:` Watch the remainders.

#### `ch1/f2/p5` · LAB

- **Image prompt (4:3):** Close on Avram's drumstick tapping marks on the chalk wall one by one, each tapped mark glowing gold. Kit leans in, eyes wide, finger raised as he gets it. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), tapping rhythmically; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), eyes wide, finger raised, getting it. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram taps marks on the chalk wall with a drumstick, each glowing; Kit leans in with a finger raised.
- **Captions** (20 words):
  - `a:` Divide N by any prime on the list: remainder 1. Every time.
  - `f:` So none of them divides N!
  - `a:` Kit. Correct.

#### `ch1/f2/p6` · LAB

- **Image prompt (4:3):** Avram points at a single glowing mark floating off the end of the wall; Kit gasps; Iris's eyebrow lifts a fraction. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), pointing, certain; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), gasping; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), eyebrow lifted a fraction. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram points to a glowing mark that floats beyond the end of the list; Kit gasps and Iris lifts an eyebrow.
- **Captions** (24 words):
  - `a:` But every number above 1 has a prime factor. That prime isn't on your list.
  - `a:` So the list wasn't complete. Ever.
  - `v:` Contradiction. Keep going.

#### `ch1/f2/p7` · LAB

- **Image prompt (4:3):** Ouro, a coiled brass serpent biting its own tail, glides onto the workbench and offers a rolled scroll held in the loop of his body; smug. Avram leans back, suspicious. Cast: Ouro (coiled brass serpent biting its own tail, body engraved with an arrow loop), smug, offering a scroll; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), suspicious, leaning back. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Ouro, a coiled brass serpent, offers Avram a scroll on the workbench; Avram leans back suspiciously.
- **Captions** (24 words):
  - `n:` OURO submits a shorter proof: “Primes never run out, so there is always another prime.”
  - `a:` That's the claim in a fake moustache.
  - `v:` Circular. Next.

#### `ch1/f2/p8` · LAB

- **Image prompt (4:3):** The Pattern-Jumper juggles glowing orbs of increasing size, triumphant; Kit cheers; Avram stands at a chalkboard, chalk raised, about to compute. Cast: The Pattern-Jumper (spring-legged imp built of brass dominoes), juggling, triumphant; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), cheering; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), calm, chalk raised. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The Pattern-Jumper juggles glowing orbs while Kit cheers; Avram stands ready at a chalkboard.
- **Captions** (28 words):
  - `f:` 2 + 1, 2·3 + 1, 2·3·5 + 1: 3, 7, 31. Euclid numbers are always prime!
  - `a:` Try 2·3·5·7·11·13 + 1.
  - `n:` 30,031 = 59 × 509. NOT PRIME.

#### `ch1/f2/p9` · LAB

- **Image prompt (4:3):** Kit deflates against the workbench, then brightens as Avram pins a brass tag to the Scrap Heap wall; Iris watches with arms folded. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), deflated, then brightening; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), pinning a tag; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), arms folded, approving silence. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram pins a tag to the Scrap Heap wall as Kit brightens; Iris watches.
- **Captions** (27 words):
  - `f:` So Euclid's proof is broken?
  - `a:` No. 59 and 509 aren't on the list. That's all it needed.
  - `n:` SCRAP HEAP · PIN #3: Euclid's number is always prime.

#### `ch1/f2/p10` · LAB

- **Image prompt (4:3):** A second gold plate slides onto Shelf I beside the first. Iris taps it hard with the Break-It Hammer; it rings, unbroken. Avram grins; Kit stares in awe. Cast: Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, mid-swing; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), grinning; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), awed. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Iris strikes a new gold plate on the first shelf with her hammer; it rings unbroken as Avram grins and Kit stares.
- **Captions** (17 words):
  - `v:` Hm. Holds.
  - `n:` THEOREM VAULTED · There are infinitely many primes.
  - `a:` Two plates. Zero cracks.
  - `v:` Don't get attached.

### 2.2 TOY · EUCLID SCRUBBER

| Field | Spec |
|---|---|
| Archetype | Interactive Proof Scrubber |
| Test hook | `window.TPF_TOY_EUCLID_SCRUBBER` |
| Goal | Hand the machine any finite list of primes; it builds `N = (product) + 1`, shows remainder 1 for every listed prime, factors `N`, and lights a prime missing from the list. Then scrub Euclid's proof line by line. |
| Controls | • **Prime grid:** tap primes up to 113 to build a list (1 to 10 primes).<br>• **BUILD N** button: shows the product, `N`, a remainder clock for each listed prime, and `N`'s factor tree.<br>• **Proof scrubber:** step the 6-line proof forward and back; each line highlights the earlier fact it relies on.<br>• **Justification tags:** drag one of 5 tags onto each line (definition of N · remainder 1 · every number > 1 has a prime factor · that factor is not listed · contradiction).<br>• **Break One Rule** switch. |
| M1 | List `{2, 3, 5, 7, 11, 13}`, build N, find a missing prime.<br>Target: `N = 30,031 = 59 × 509`; 59 and 509 are missing |
| M2 | Build a list whose missing prime is smaller than every prime on it.<br>Target: `{3, 5, 7}`: `N = 106 = 2 × 53`; 2 is missing |
| M3 | Scrub the proof and tag every line; reject Ouro's decoy line.<br>Target: 5 tags placed; decoy “primes never run out” rejected as circular |
| M4 | STRETCH · BONUS: factor the next Euclid number, `2·3·5·7·11·13·17 + 1`.<br>Target: `510,511 = 19 × 97 × 277` |
| Par & stars | M1 par = 7 taps; M2 par = 4 taps; M3 par = 5 tag drops, 0 wrong. ★ missing prime found · ★★ under par · ★★★ every line tagged with no hint. |
| Failure that teaches | If Avram claims `N` itself is the new prime when it is composite, `N` splits on screen into its factors and the Pattern-Jumper cheers; the proof line “N has a prime factor” then lights up as the one that actually does the work. |
| Break One Rule | **Allow 1 to be prime.** Now `1` sits on every list and divides every `N`, so the line “N has a prime factor not on the list” collapses: 1 always qualifies and nothing new is found. Iris: “That's why 1 isn't prime. Definitions are load-bearing.” (Feeds the Finale's REMOVE ONE AXIOM.) |
| Hook surface | `act('toggle', p)`, `act('build')`, `state().N`, `state().remainders{}`, `state().factors[]`, `state().missing[]`, `set('line', 0..5)`, `act('tag', {line, tag})`, `mission('M1'..'M4')`. |

### 2.3 Forge Job · The Prime-Sieve Code Audit (4 min)

**Setting.** A junior developer's lock-code module hard-codes `PRIMES = [...]` and a comment claims the list is “complete, so codes built from it can't collide.” You audit three versions of the list.

**Inputs.** List A `{2, 3, 5}` · List B `{3, 5, 7}` · List C `{2, 3, 5, 7, 11, 13}`.

| Step | Task (no multiple choice) | Verified answer |
|---|---|---|
| 1 | For each list compute `N = (product) + 1`. | A: 31 · B: 106 · C: 30,031 |
| 2 | For each list give one prime not on the list that divides `N`. | A: 31 · B: 2 (or 53) · C: 59 (or 509) |
| 3 | Enter `N mod p` for every listed prime in List C. | All remainders are 1 |
| 4 | Sentence builder: write the one-line bug report. | No finite list of primes is complete: N leaves remainder 1 for every listed prime, so its prime factors are missing from the list. |

**Scoring.** ★ all three N values · ★★ plus a missing prime for each list (List B's 2 is the trap) · ★★★ plus the remainders and the bug report.

**Verification.** `31` prime; `106 = 2 × 53`; `30,031 = 59 × 509`; `30,031 mod p = 1` for `p = 2, 3, 5, 7, 11, 13`.

### 2.4 CODEX cards

#### `ch1-f2-c1` · DEFINITION · Proof by Contradiction

| Field | Value |
|---|---|
| id | ch1-f2-c1 |
| ch | 1 |
| sub | 2 |
| kind | DEFINITION |
| title | Proof by Contradiction |
| plain | To prove a claim, assume it is false and follow legal steps until something impossible appears. The assumption must go, so the claim stands. |
| eq | assume not-P → … → impossible ⇒ P |
| sym | `⇒` |
| who | Used by Euclid; named later |
| when | c. 300 BCE onward |
| limits | Different from circular reasoning (Ouro): contradiction assumes the opposite of the claim; circular reasoning assumes the claim itself. |
| stack | — |
| bonus | — |
| badges | `CONTRADICTION` |
| LITE CODEX | Assume the opposite. Break it. Keep what's left. |
| DEEP CODEX | Form: if “not P” leads to a statement that is both true and false, then “not P” is false, so P is true. Every Ch I plate except I.1 uses this shape or its cousin, the counting argument. |

#### `ch1-f2-c2` · THEOREM · Infinitely Many Primes (Plate I.2)

| Field | Value |
|---|---|
| id | ch1-f2-c2 |
| ch | 1 |
| sub | 2 |
| kind | THEOREM |
| title | Infinitely Many Primes (Plate I.2) |
| plain | There is no largest prime. Any finite list of primes is missing at least one. |
| eq | `N = p₁ · p₂ · … · pₖ + 1`; `N mod pᵢ = 1` for every listed `pᵢ` |
| sym | `pᵢ`, `mod`, `·` |
| who | Euclid |
| when | c. 300 BCE, *Elements*, Book IX, Proposition 20 |
| limits | `N` need not be prime (`30,031 = 59 × 509`); it only has a prime factor missing from the list. The missing prime can even be smaller than the listed ones (`{3, 5, 7}` → 2). |
| stack | — |
| bonus | BONUS: Euclid's own version builds a new prime from any given list; only one small step is by contradiction. |
| badges | `CONTRADICTION` |
| LITE CODEX | Multiply your list, add 1. Every listed prime leaves remainder 1, so some unlisted prime divides the result. |
| DEEP CODEX | Suppose `p₁, …, pₖ` were all the primes. Let `N = p₁⋯pₖ + 1 > 1`. The smallest divisor `d > 1` of `N` is prime (any smaller factor of `d` would also divide `N`). `d` is not any `pᵢ`, since each `pᵢ` leaves remainder 1. So `d` is a prime missing from a list that was supposedly complete: contradiction. |

#### `ch1-f2-c3` · DEPRECATED: “Euclid's number is always prime”

| Field | Value |
|---|---|
| id | ch1-f2-c3 |
| ch | 1 |
| sub | 2 |
| kind | DEPRECATED |
| title | DEPRECATED: “Euclid's number is always prime” |
| plain | Retired belief: the number Euclid builds is itself a new prime. Replaced by: it always has a prime factor missing from the list. |
| eq | `3, 7, 31, 211, 2,311` are prime; `30,031 = 59 × 509`; `510,511 = 19 × 97 × 277` |
| sym | `×` |
| who | The Pattern-Jumper |
| when | Retired today |
| limits | The proof never needed N to be prime. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Five primes in a row, then 30,031 breaks the streak. |
| DEEP CODEX | Whether infinitely many of the numbers `2·3·5⋯p + 1` are prime is still unknown, so that question sits on the OPEN PROBLEMS SHELF, not in the Vault. |

### 2.5 PROOF LOG

| Version | Tag | Entry |
|---|---|---|
| v1.2 | NEW FEATURE | Proof by contradiction added to the toolbox. Euclid Scrubber online. |
| v1.2 | DEPRECATED | “Euclid's number is always prime.” |
| v1.2 | ROLLED BACK | Ouro's “primes never run out, so there's always another” (circular; assumed the conclusion). |
| v1.2 | SIDE EFFECT | The Pattern-Jumper now refuses to say the number 30,031. |
| v1.2 | LEDGER | Plates 2 · Pins 3 · First Ouro sighting logged. |
| v1.2 | NEXT | A square, its diagonal, and a 2,500-year-old secret. |

**THEOREM VAULTED plate · Infinitely Many Primes.** There is no largest prime.

- Online: `THEOREM VAULTED · Shelf I · Plate 2 of 4 · Infinitely Many Primes · Break-It Hammer: no crack`
- Offline: `THEOREM VAULTED · Shelf I · Plate 2 of 4 · Infinitely Many Primes · Saved on this iPad · Offline ✓`

### 2.6 MARGIN NOTES

| Tag | Record | Text | Unlocks |
|---|---|---|---|
| MYTH BUSTED | Euclid didn't write a big contradiction | Euclid's Book IX proof shows that from any given primes you can find another; only the step “the new factor isn't on the list” is argued by contradiction. The all-contradiction version is a later retelling. | After toy M3 |
| COLD CASE | Remainder 1, everywhere | `N` leaves remainder 1 for every listed prime. Remainders become a whole machine (and a secret code) in Ch VII (Clock Codes). | After Forge Job |

## 3 · Lesson I.3 · The Drowned Number

**Story hook (M0).** The Pythagoreans' creed of whole-number ratios meets the diagonal of a unit square.

**Dual Core.** Core 1: familiar square roots and even/odd algebra (`2k`, `2k + 1`) as a proof tool. Core 2: irrationality by contradiction.

### 3.1 STORY · panels

#### `ch1/f3/p1` · HISTORICAL-ONLY

- **Image prompt (4:3):** Southern Italy, about 500 BCE: a night gathering of the Pythagorean brotherhood in plain white robes on a stone terrace, one plucking a single-string monochord, others arranging pebbles in neat triangular patterns; starry sky, calm reverent mood. No lab cast. Historical-only sheet: no lab characters. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Robed Pythagoreans gather on a starlit terrace around a one-string instrument and pebble patterns.
- **Captions** (22 words):
  - `n:` SOUTHERN ITALY · c. 500 BCE. The Pythagoreans.
  - `n:` Their creed: everything is whole numbers and their ratios. Music, stars, all of it.

#### `ch1/f3/p2` · HISTORICAL-ONLY

- **Image prompt (4:3):** A young Pythagorean, Hippasus, kneels alone at the edge of the terrace drawing a square and its diagonal in the sand with a stick, frowning; lamplight; others blurred in the background. No lab cast. Historical-only sheet: no lab characters. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** A young man kneels drawing a square and its diagonal in sand by lamplight, frowning.
- **Captions** (25 words):
  - `n:` A member named Hippasus studies a square and its diagonal.
  - `n:` Side 1. Diagonal d, with d² = 2. Which ratio of whole numbers is d?

#### `ch1/f3/p3` · LAB

- **Image prompt (4:3):** Back in the Foundry: Kit holds up a square brass frame with a diagonal brace and a tape measure, confident; Avram inspects the brace; Iris leans on a bench. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), confident, holding the frame; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), inspecting the brace; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), leaning, unimpressed. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit holds a square brass frame with a diagonal brace and a tape measure while Avram inspects it and Iris looks on.
- **Captions** (20 words):
  - `f:` Diagonal's 1.414. Ish. I'll have the exact fraction by Friday.
  - `v:` Which Friday?
  - `a:` Try 7/5. Squared, 49/25. Just short of 2.

#### `ch1/f3/p4` · LAB

- **Image prompt (4:3):** Kit scribbles fractions frantically across a chalk wall (blank marks), one circled with a flourish; Avram studies it; Iris arms folded. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), frantic, then proud; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), studying; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), arms folded. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit scribbles across the chalk wall and circles one result proudly while Avram studies it.
- **Captions** (22 words):
  - `f:` 99/70! Squared: 9,801/4,900. That's 2!
  - `a:` 9,801 versus 9,800. Off by one. Off the post isn't a goal.
  - `v:` Hippasus's question: is anything equal?

#### `ch1/f3/p5` · LAB

- **Image prompt (4:3):** Avram at the chalk wall drawing a fraction bar inside a bold chalk box; Iris hands him a fresh stick of chalk without a word. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), determined; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), handing chalk, deadpan. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram draws a fraction inside a chalk box while Iris silently hands him fresh chalk.
- **Captions** (22 words):
  - `a:` Suppose √2 = a/b, fully reduced. a and b aren't both even.
  - `a:` Square it: a² = 2b². So a² is even.
  - `v:` And?

#### `ch1/f3/p6` · LAB

- **Image prompt (4:3):** Close on Avram mid-reasoning, tapping a two-beat pattern on the bench his hockey glove on the bench beside him; Kit nodding along, chalk behind his ear. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), mid-reasoning, intense; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), nodding along. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram reasons aloud, tapping a rhythm on the bench beside a hockey glove; Kit nods along.
- **Captions** (28 words):
  - `a:` Odd times odd is odd. So if a² is even, a is even: a = 2k.
  - `a:` Then 4k² = 2b², so b² = 2k². b is even too.

#### `ch1/f3/p7` · LAB

- **Image prompt (4:3):** The chalk box on the wall splits with a glowing red crack; Avram triumphant, fist clenched like a goal celebration; Kit stunned; Iris raises an eyebrow. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), triumphant, goal-celebration fist; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), stunned; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), eyebrow raised. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The chalk box on the wall cracks with red light as Avram celebrates, Kit gapes and Iris raises an eyebrow.
- **Captions** (20 words):
  - `a:` Both even. But we said fully reduced.
  - `n:` CONTRADICTION. Assumption √2 = a/b rejected.
  - `v:` So √2 is…
  - `a:` Not any fraction. Ever.

#### `ch1/f3/p8` · LAB

- **Image prompt (4:3):** A heavy brass stamp slams down on an old bronze plaque (blank) mounted near the Scrap Heap; Kit sheepishly holds his square frame; Avram pins a small tag beside the plaque. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), sheepish; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), pinning a tag. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** A brass stamp slams onto an old plaque by the Scrap Heap as Kit holds his frame sheepishly and Avram pins a tag.
- **Captions** (26 words):
  - `n:` DEPRECATED: all lengths are whole-number ratios. PIN #4: √2 = 99/70. Killer: 9,801 ≠ 9,800.
  - `f:` My Friday plan is cancelled.
  - `v:` It was cancelled 2,500 years ago.

#### `ch1/f3/p9` · HISTORICAL-ONLY

- **Image prompt (4:3):** A small ancient Greek ship on a dark sea under gathering storm clouds; one robed figure stands alone at the rail with his back turned, looking at the horizon. Moody, restrained, no violence, no one in the water. No lab cast. Historical-only sheet: no lab characters. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** A small ancient ship sails a dark sea under storm clouds, one robed figure alone at the rail.
- **Captions** (26 words):
  - `n:` LEGEND · The story says Hippasus was drowned at sea for this.
  - `n:` It was written down centuries later and can't be verified. Stamped LEGEND, not fact.

#### `ch1/f3/p10` · LAB

- **Image prompt (4:3):** A third gold plate on Shelf I under the star dome; Iris swings the Break-It Hammer full force and it rings off the plate; Avram watches calmly; Kit covers his ears. Cast: Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), full swing, deadpan; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), calm, confident; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), covering ears. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Iris swings her hammer at a third gold plate, which rings unbroken; Avram watches calmly and Kit covers his ears.
- **Captions** (16 words):
  - `n:` THEOREM VAULTED · √2 is irrational.
  - `v:` Still there.
  - `a:` Some numbers just refuse to be fractions.
  - `f:` Relatable.

### 3.2 TOY · DESCENT STRIP

| Field | Spec |
|---|---|
| Archetype | Interactive Proof Scrubber (proof-strip mode) |
| Test hook | `window.TPF_TOY_DESCENT_STRIP` |
| Goal | Assemble the even/odd proof that `√2` is no fraction, then rerun it on other square roots and find exactly where it breaks. |
| Controls | • **Strips:** drag 7 proof strips into a chain; a strip snaps only if every earlier fact it needs is already above it.<br>• **Radicand dial:** choose `k ∈ {2, 3, 4, 5, 6, 8, 9}` for `√k`; the strips rewrite themselves.<br>• **Fraction tester:** number pads for `a` and `b`; shows `a²` beside `k·b²` and the gap.<br>• **Descent viewer:** animates halving `a` and `b` together.<br>• **Break One Rule** switch. |
| M1 | Assemble the `√2` chain within par.<br>Target: Lowest terms → `a² = 2b²` → `a` even → `a = 2k` → `b² = 2k²` → `b` even → contradiction |
| M2 | Set the dial to 3 and rebuild with the “multiple of 3” strips.<br>Target: `a² = 3b²` → `3 \| a` → `a = 3k` → `b² = 3k²` → `3 \| b` → contradiction |
| M3 | Set the dial to 4: find the strip that refuses to snap and give a witness fraction.<br>Target: “so `b` is even” fails (`b² = k²` says nothing about parity); witness `2/1` |
| M4 | STRETCH · BONUS: find the next near-miss after `41/29` where `a²` and `2b²` differ by exactly 1.<br>Target: `99/70`: `9,801 − 9,800 = 1` |
| Par & stars | M1 par = 7 drags; M2 par = 7; M3 par = 1 tap + 2 entries. ★ chain complete · ★★ at par · ★★★ M3 witness entered without hint. |
| Failure that teaches | A strip dropped too early glows red and draws a dotted line up to the missing fact it needs. In the fraction tester, a near-miss like `99/70` shows the gap `1` in gold: close, never equal. |
| Break One Rule | **Drop “lowest terms.”** The chain no longer ends in a contradiction: the descent viewer keeps halving `a` and `b` forever (`a/b = 2a′/2b′ = 4a″/4b″ …`). Iris: “Somebody has to stop the halving. That's what lowest terms (well-ordering) does.” |
| Hook surface | `set('k', int)`, `act('place', {strip, slot})`, `act('test', {a, b})`, `state().chain[]`, `state().snapped[]`, `state().gap`, `mission('M1'..'M4')`. |

### 3.3 Forge Job · The Rink Carpenter's Brace & the √4 Test (5 min)

**Setting.** The rink's carpenter builds a square 70 cm × 70 cm frame for the team bench and wants a diagonal brace cut to an exact whole number of centimetres. Then the apprentice tries Hippasus's proof on other roots.

**Inputs.** Side 70 cm · candidate brace 99 cm · tape precision 0.01 cm · radicands 3 and 4.

| Step | Task (no multiple choice) | Verified answer |
|---|---|---|
| 1 | Exact diagonal (in terms of `√2`) and its value to 0.01 cm. | `70√2 ≈ 98.99 cm` |
| 2 | Is 99 cm exact? Compare `99²` with `2 · 70²`. | `9,801` vs `9,800`: no; it overshoots by about `0.005 cm` |
| 3 | Can any whole-number side give a whole-number diagonal for a square? One sentence. | No: that would make `√2` a fraction, which Plate I.3 forbids. |
| 4 | Run the proof on `√3`: what replaces “even”? | “multiple of 3”; `a = 3k` gives `b² = 3k²`, contradiction |
| 5 | Run it on `√4`: tap the exact line that fails. | “so `b` is even”: from `b² = k²` nothing follows (`√4 = 2/1`, `b = 1` odd) |

**Scoring.** ★ tasks 1–2 · ★★ plus task 3 · ★★★ plus tasks 4–5.

**Verification.** `70√2 = 98.9949…`; `99² − 2·70² = 1`; `99 − 70√2 ≈ 0.0051`; `(3k)² = 3b² ⇒ b² = 3k²`; `√4 = 2`.

### 3.4 CODEX cards

#### `ch1-f3-c1` · DEFINITION · Irrational Number

| Field | Value |
|---|---|
| id | ch1-f3-c1 |
| ch | 1 |
| sub | 3 |
| kind | DEFINITION |
| title | Irrational Number |
| plain | A number that cannot be written as a fraction `a/b` of whole numbers (with `b ≠ 0`). |
| eq | `√2`, `√3` are irrational; `√4 = 2/1` is not |
| sym | `√`, `a/b` |
| who | Pythagorean school |
| when | c. 5th century BCE |
| limits | Irrational does not mean unknowable: `√2` is an exact length you can draw (the diagonal of a unit square). |
| stack | — |
| bonus | BONUS: an irrational number's decimal never ends and never repeats. |
| badges | none |
| LITE CODEX | Exact, drawable, and no fraction at all. |
| DEEP CODEX | Rational numbers are those of the form `a/b`. A rational plus or times a non-zero rational is rational, so `√2 + 1` and `3√2` are irrational too (if `√2 + 1 = q`, then `√2 = q − 1` would be rational). But `√2 · √2 = 2`: two irrationals can multiply to a rational. |

#### `ch1-f3-c2` · THEOREM · Even/Odd Algebra (Parity Lemma)

| Field | Value |
|---|---|
| id | ch1-f3-c2 |
| ch | 1 |
| sub | 3 |
| kind | THEOREM |
| title | Even/Odd Algebra (Parity Lemma) |
| plain | If a whole number's square is even, the number itself is even. |
| eq | `(2k + 1)² = 4k² + 4k + 1 = 2(2k² + 2k) + 1` |
| sym | `k`, `2k`, `2k + 1` |
| who | — |
| when | — |
| limits | Works for 2 because 2 is prime. The same idea works for 3 (`a²` a multiple of 3 ⇒ `a` a multiple of 3) but not for 4. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Odd squared is odd. So an even square must come from an even number. |
| DEEP CODEX | Every whole number is `2k` or `2k + 1`. `(2k)² = 4k²` is even and `(2k + 1)² = 2(2k² + 2k) + 1` is odd. So if `a²` is even, `a` cannot be odd. For 3: squares leave remainder 0 or 1 on division by 3, never 2, and remainder 0 only when `a` is a multiple of 3. |

#### `ch1-f3-c3` · THEOREM · √2 Is Irrational (Plate I.3)

| Field | Value |
|---|---|
| id | ch1-f3-c3 |
| ch | 1 |
| sub | 3 |
| kind | THEOREM |
| title | √2 Is Irrational (Plate I.3) |
| plain | No fraction squares to exactly 2. |
| eq | `a² = 2b²` ⇒ `a = 2k` ⇒ `b² = 2k²` ⇒ both even: contradiction |
| sym | `√`, `a`, `b`, `k` |
| who | Pythagorean school (credit to Hippasus is uncertain); the parity proof is referenced by Aristotle |
| when | c. 5th century BCE |
| limits | The same proof fails for `√4` at the step “so `b` is even”, as it must, since `√4 = 2`. |
| stack | *Build the Suit*: the `√2` diagonal returns as the size of a one-step-across, one-step-up displacement. (Scalar card: no vector-type badge.) |
| bonus | — |
| badges | `CONTRADICTION` |
| LITE CODEX | Assume `√2 = a/b` in lowest terms. Then `a` and `b` are both even. Contradiction. |
| DEEP CODEX | Suppose `√2 = a/b` with `a, b` whole and the fraction in lowest terms. Then `a² = 2b²`, so `a²` is even, so `a` is even (Parity Lemma): `a = 2k`. Then `4k² = 2b²`, so `b² = 2k²`, so `b` is even. Both even contradicts lowest terms. Hence `√2` is not a fraction. |

#### `ch1-f3-c4` · DEFINITION · Lowest Terms & Well-Ordering

| Field | Value |
|---|---|
| id | ch1-f3-c4 |
| ch | 1 |
| sub | 3 |
| kind | DEFINITION |
| title | Lowest Terms & Well-Ordering |
| plain | Every fraction can be reduced until top and bottom share no common factor, because you can't keep shrinking whole numbers forever. |
| eq | `a/b = (a/d)/(b/d)`, `d` = greatest common divisor |
| sym | `d` |
| who | — |
| when | — |
| limits | This is the step that stops the descent in Plate I.3. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Whole numbers can't shrink forever, so every fraction has a lowest form. |
| DEEP CODEX | Well-ordering: every non-empty set of positive whole numbers has a smallest member. Choose the fraction equal to `√2` with the smallest possible `b`; the proof then builds one with a smaller `b`, which is impossible (infinite descent). `adv:1`. |

#### `ch1-f3-c5` · DEPRECATED: “All lengths are whole-number ratios”

| Field | Value |
|---|---|
| id | ch1-f3-c5 |
| ch | 1 |
| sub | 3 |
| kind | DEPRECATED |
| title | DEPRECATED: “All lengths are whole-number ratios” |
| plain | Retired belief (the Pythagorean creed): every length compares to every other as whole number to whole number. Replaced by: some lengths are incommensurable, like a square's side and its diagonal. |
| eq | side : diagonal = `1 : √2` |
| sym | `:` |
| who | The Pythagoreans |
| when | Retired c. 5th century BCE; retired again today |
| limits | Ratios still rule music intervals and gear trains; they just don't rule every length. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | All is ratio? Not the diagonal. |
| DEEP CODEX | This crisis pushed Greek mathematics toward geometry over arithmetic for centuries (Eudoxus's theory of proportion, later in Euclid's *Elements* Book V). |

#### `ch1-f3-c6` · LEGEND: Hippasus Drowned at Sea

| Field | Value |
|---|---|
| id | ch1-f3-c6 |
| ch | 1 |
| sub | 3 |
| kind | LEGEND |
| title | LEGEND: Hippasus Drowned at Sea |
| plain | The story: Hippasus revealed the irrationality of the diagonal (or, in other versions, a secret about the dodecahedron) and was drowned at sea, by the gods or by his brothers. |
| eq | — |
| sym | — |
| who | Hippasus of Metapontum; told by Iamblichus and others |
| when | Events c. 5th century BCE; written centuries later |
| limits | Unverified. Sources are late and disagree about what he revealed and how he died. Stamped LEGEND, never presented as fact. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | A great story with weak evidence: LEGEND. |
| DEEP CODEX | Our main sources wrote roughly 700–800 years after the events. Even who first proved irrationality is uncertain. The Foundry rule: history is debugged like a proof, and unverified steps are labelled. |

### 3.5 PROOF LOG

| Version | Tag | Entry |
|---|---|---|
| v1.3 | NEW FEATURE | Parity Lemma (`2k`, `2k + 1`) and the Descent Strip. |
| v1.3 | DEPRECATED | “All lengths are whole-number ratios.” |
| v1.3 | ROLLED BACK | Kit's “exact fraction by Friday” (`99/70`, off by `1/4,900` when squared). |
| v1.3 | SIDE EFFECT | Hippasus file stamped LEGEND; Kit's tape measure demoted to ‘estimating device’. |
| v1.3 | LEDGER | Plates 3 · Pins 4. |
| v1.3 | NEXT | 31 dominoes, 62 squares, one very confident intern. |

**THEOREM VAULTED plate · √2 Is Irrational.** No fraction of whole numbers squares to exactly 2.

- Online: `THEOREM VAULTED · Shelf I · Plate 3 of 4 · √2 Is Irrational · Break-It Hammer: no crack`
- Offline: `THEOREM VAULTED · Shelf I · Plate 3 of 4 · √2 Is Irrational · Saved on this iPad · Offline ✓`

### 3.6 MARGIN NOTES

| Tag | Record | Text | Unlocks |
|---|---|---|---|
| MYTH BUSTED | Hippasus drowned at sea = LEGEND | The drowning story comes from writers centuries later who disagree on the details. Stamped LEGEND. The proof is real; the murder mystery isn't settled. | On reaching `ch1/f3/p9` |
| RIVALRY FILE | Brotherhood vs member | Ratio-loving Pythagoreans vs the member who broke the creed. Even who first found the proof is disputed, so the file stays open. | After toy M1 |
| COLD CASE | More irrationals than fractions? | Both lists are endless. Are they the same size? Payoff in Ch IX (Cantor's diagonal). | After Forge Job |

## 4 · Lesson I.4 · The Mutilated Chessboard

**Story hook (M0).** Kit has 31 dominoes and a board missing two opposite corners.

**Dual Core.** Core 2: invariants and parity colouring; pigeonhole counting. Core 1: legal algebra moves preserve truth; dividing by zero does not (the Zero-Divider's `1 = 2`).

### 4.1 STORY · panels

#### `ch1/f4/p1` · LAB

- **Image prompt (4:3):** Kit staggers in carrying a large checkered wooden slab with two opposite corner squares sawn off, a crate of brass-edged dominoes under one arm, thrilled. Iris sits on a workbench edge. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), thrilled, staggering; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan, sitting on bench edge. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit carries in a checkered board with two opposite corners cut off and a crate of dominoes; Iris watches from a bench.
- **Captions** (23 words):
  - `f:` Board minus two corners: 62 squares. I've got 31 dominoes. Each covers 2.
  - `f:` 31 × 2 = 62. Done before dinner.
  - `v:` Whose dinner?

#### `ch1/f4/p2` · LAB

- **Image prompt (4:3):** Kit kneels on the floor surrounded by dozens of dominoes in half-finished layouts, hair messy, determined; the Pattern-Jumper cheers him on from a stack of dominoes. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), messy-haired, determined; The Pattern-Jumper (spring-legged imp built of brass dominoes), cheering from a domino stack. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Kit kneels among scattered dominoes in failed layouts while the Pattern-Jumper cheers from a domino stack.
- **Captions** (21 words):
  - `n:` ATTEMPT 1: two squares left. ATTEMPT 2: two squares left. ATTEMPT 47: …
  - `f:` I just need to try harder.
  - `a:` Or count.

#### `ch1/f4/p3` · LAB

- **Image prompt (4:3):** Avram crouches by the board holding a single domino over one dark and one light square, studying the colours; a hockey puck sits beside the board. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), studying the domino. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram crouches by the board holding one domino over a dark and a light square.
- **Captions** (26 words):
  - `a:` Every domino covers one dark square and one light one. Always.
  - `a:` Like a line change: one off, one on. The count on the ice never budges.

#### `ch1/f4/p4` · LAB

- **Image prompt (4:3):** Avram counts squares with a brass stylus, the dark squares glowing faint gold under his touch; Iris leans in from behind, watching closely. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), counting, precise; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), leaning in, watching. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram counts the board's squares with a stylus as dark squares glow gold; Iris leans in.
- **Captions** (20 words):
  - `a:` Both missing corners are dark. So 30 dark, 32 light.
  - `a:` 31 dominoes need 31 dark squares. There are only 30.

#### `ch1/f4/p5` · LAB

- **Image prompt (4:3):** The board glows beside a brass balance scale tipped to one side (no markings); Kit sits down hard on the floor, stunned. Cast: Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), stunned, sitting down hard; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** A brass balance scale tips beside the glowing board as Kit sits down hard, stunned.
- **Captions** (22 words):
  - `n:` INVARIANT: each domino covers 1 dark + 1 light. The 2-square gap can never close.
  - `v:` So how many more attempts, Kit?
  - `f:` …Zero?

#### `ch1/f4/p6` · LAB

- **Image prompt (4:3):** The Pattern-Jumper wheels in a clattering brass contraption bristling with arms that shuffle dominoes at high speed; Avram waves it away; Iris deadpan. Cast: The Pattern-Jumper (spring-legged imp built of brass dominoes), eager, presenting the machine; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), waving it off; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), deadpan. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The Pattern-Jumper presents a clattering domino-shuffling machine; Avram waves it off.
- **Captions** (21 words):
  - `f:` What if the machine tries a million layouts?
  - `a:` A million tries can't beat one count.
  - `n:` DEPRECATED: try harder and it'll fit.

#### `ch1/f4/p7` · LAB

- **Image prompt (4:3):** The Zero-Divider, a small hollow-ringed gremlin, scampers in pushing a wheeled chalkboard covered in neat blank lines of working; hairline cracks spread from his feet; Kit leans in fascinated. Cast: The Zero-Divider (small hollow-ringed gremlin shaped like an empty zero, trailing hairline cracks wherever he steps), mischievous, pushing the board; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), fascinated. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** The Zero-Divider pushes in a chalkboard of neat working, leaving cracks behind him; Kit leans in.
- **Captions** (34 words):
  - `n:` THE ZERO-DIVIDER submits: proof that 1 = 2.
  - `n:` Let a = b. Then a² − b² = ab − b², so (a + b)(a − b) = b(a − b)…
  - `f:` Every line looks legal!

#### `ch1/f4/p8` · LAB

- **Image prompt (4:3):** Avram jabs a brass stylus at one line on the chalkboard; the Zero-Divider shrinks back; Iris stands ready with the Break-It Hammer on her shoulder. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), sharp, pointing; The Zero-Divider (small hollow-ringed gremlin shaped like an empty zero, trailing hairline cracks wherever he steps), shrinking back; Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), hammer on shoulder, ready. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram points at one line on the chalkboard as the Zero-Divider shrinks back and Iris readies her hammer.
- **Captions** (30 words):
  - `a:` You divided both sides by a − b. But a = b. That's dividing by zero.
  - `v:` Legal moves keep true things true. That one didn't.
  - `n:` ILLEGAL STEP · ÷ 0.

#### `ch1/f4/p9` · LAB

- **Image prompt (4:3):** Avram pins the Zero-Divider's scroll to the now-crowded Scrap Heap wall; Kit pins a crumpled note beside it; both grinning. Cast: Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), grinning, pinning a scroll; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), sheepish grin, pinning a note. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Avram and Kit pin a scroll and a crumpled note to the crowded Scrap Heap wall, grinning.
- **Captions** (25 words):
  - `n:` PIN #5: try harder. PIN #6: 1 = 2. Killer: ÷ (a − b) = ÷ 0.
  - `f:` I pinned my own note. For honesty.
  - `a:` Growth.

#### `ch1/f4/p10` · LAB

- **Image prompt (4:3):** Shelf I glows with four gold plates under the star-chart dome at deep dusk. Iris stands beside it, hammer lowered, with a rare, subtle half-smile; Avram and Kit beside her looking up at the shelf. Cast: Iris (~17, default look only: indigo hoodie with chalk dust on the sleeves, brass stylus behind one ear, practical boots, hair loose; no glasses, no clipboard), rare subtle half-smile, hammer lowered; Avram (a teen, lab look matching refs avram-arena-drums.png and avram-bunk-stretch.png: rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks tucked in the apron pocket, a roll of white hockey stick tape clipped to the apron strap), proud, looking up; Kit Lemma (~19, lanky, oversized canvas apron, chalk sticking out of every pocket, slightly singed eyebrows), beaming. Chalk & Brass Foundry painted anime / game-cinematic style; warm gold forge light against dusk indigo, chalk-white filament glow; 4:3 landscape; every board, display, tag, scroll and plaque is blank (math is overlaid later in SVG); no text, numbers, letters or logos anywhere; calm, uncluttered lower third for captions; teen-appropriate.
- **Alt text:** Four gold plates glow on the first shelf; Iris gives a rare half-smile beside Avram and Kit.
- **Captions** (26 words):
  - `n:` THEOREM VAULTED · The mutilated board can't be tiled by dominoes.
  - `n:` SHELF I: 4 plates. IRIS ASKS unlocked.
  - `v:` Not bad. For a workshop full of liars.

### 4.2 TOY · BREAK-IT SANDBOX · Tiling mode

| Field | Spec |
|---|---|
| Archetype | Drag-to-Break Counterexample Sandbox + Break One Axiom |
| Test hook | `window.TPF_TOY_BREAKIT_TILES` |
| Goal | Tile damaged boards with dominoes, discover when it is impossible, and prove impossibility with a colour count instead of more attempts. |
| Controls | • **Board size** stepper `2×2` to `8×8`, plus presets (mutilated `8×8`, `6×6` floor).<br>• **Tap a square** to remove or restore it; **drag** a domino to snap it over two neighbouring squares.<br>• **Colour toggle** (off at start): reveals dark/light and a live dark–light counter.<br>• **PROVE IMPOSSIBLE** button: asks for the two counts and one sentence-builder reason.<br>• **AUTO-TRY ×1000** button (spends no fuel; reports only “no tiling found”, never a proof).<br>• **Break One Rule** switch. |
| M1 | Tile a `4×4` board missing one dark corner and one light square.<br>Target: 7 dominoes; e.g. remove `(1,1)` and `(4,3)` |
| M2 | Try the mutilated `8×8`; when stuck, switch colours on and prove it impossible.<br>Target: 30 dark vs 32 light; 31 dominoes need 31 of each |
| M3 | Remove 4 squares from a `6×6` (2 dark, 2 light) so colours balance but no tiling exists.<br>Target: e.g. remove `(1,2)`, `(2,1)`, `(5,5)`, `(6,6)`: corner `(1,1)` is trapped |
| M4 | STRETCH · BONUS: remove any one dark and one light square of the `8×8`; tile it with the Gomory snake overlay.<br>Target: Always possible (Gomory's theorem) |
| Par & stars | M1 par = 7 drags; M2 par = 3 taps after colours on; M3 par = 4 taps. ★ mission done · ★★ at par · ★★★ M2 proved without pressing AUTO-TRY. |
| Failure that teaches | After 3 failed full layouts on the mutilated board, the two leftover squares pulse; both are always light. That is the hint, not a scolding. In M3, a balanced-but-impossible board shows the trapped square boxed: balance is necessary, not sufficient. |
| Break One Rule | **Allow diagonal dominoes.** A domino may now cover two squares touching at a corner (always the same colour). The dark–light counter stops being invariant, and the toy finds a full 31-domino tiling of the mutilated board in seconds. Iris: “The proof was only as strong as the rule it counted.” |
| Hook surface | `set('size', n)`, `act('remove', {r, c})`, `act('place', {r1, c1, r2, c2})`, `set('colours', bool)`, `act('autotry', 1000)`, `act('prove', {dark, light, reason})`, `state().counts`, `state().tiles[]`, `mission('M1'..'M4')`. |

### 4.3 Forge Job · The Damaged Bathroom Floor (5 min)

**Setting.** A `6×6` bathroom floor of alternating dark and light tiles (the owner's kid calls it the ‘rink floor’). Damaged tiles are cut out; the fitter only stocks `1×2` replacement panels that each cover two neighbouring tiles, at $14 a panel. Three damage maps arrive.

**Inputs.** Map A: two opposite corners · Map B: two corners on the same side · Map C: tiles `(1,2)`, `(2,1)`, `(5,5)`, `(6,6)` · price $14 per panel.

| Step | Task (no multiple choice) | Verified answer |
|---|---|---|
| 1 | Map A: dark and light counts, and verdict. | 16 dark, 18 light: impossible |
| 2 | Map B: verdict, panels needed and cost. | Possible: 17 panels, $238 |
| 3 | Map C: counts and verdict. | 16 dark, 16 light, still impossible: corner `(1,1)` is cut off from every neighbour |
| 4 | Sentence builder: what does colour balance prove, and what doesn't it? | Unbalanced colours prove a tiling is impossible; balanced colours don't prove one exists. |

**Scoring.** ★ Maps A and B verdicts · ★★ plus counts and the $238 cost · ★★★ plus Map C and the sentence.

**Verification.** Bipartite matching (networkx Hopcroft–Karp): A max 16 panels (needs 17); B perfect 17; C balanced, max 15. `17 × 14 = 238`.

### 4.4 CODEX cards

#### `ch1-f4-c1` · DEFINITION · Invariant

| Field | Value |
|---|---|
| id | ch1-f4-c1 |
| ch | 1 |
| sub | 4 |
| kind | DEFINITION |
| title | Invariant |
| plain | A quantity that no legal move can change. If the start and the goal have different values, no sequence of moves connects them. |
| eq | each domino: dark covered − light covered = 0 |
| sym | — |
| who | — |
| when | — |
| limits | An invariant can prove impossibility; it can never, by itself, prove that something is possible. |
| stack | — |
| bonus | — |
| badges | `INVARIANT` |
| LITE CODEX | Find what never changes. Compare start and goal. |
| DEEP CODEX | Placing a domino changes the uncovered dark count and light count by 1 each, so (uncovered dark − uncovered light) is invariant. Start: `30 − 32 = −2`. Goal (all covered): `0`. Unreachable. Same idea: a legal algebra step keeps an equation's truth invariant; dividing by zero is not a legal step. |

#### `ch1-f4-c2` · THEOREM · The Mutilated Board Cannot Be Tiled (Plate I.4)

| Field | Value |
|---|---|
| id | ch1-f4-c2 |
| ch | 1 |
| sub | 4 |
| kind | THEOREM |
| title | The Mutilated Board Cannot Be Tiled (Plate I.4) |
| plain | An `8×8` board with two opposite corners removed cannot be covered by 31 dominoes. |
| eq | 30 dark + 32 light; 31 dominoes need 31 dark |
| sym | `×` |
| who | Posed by Max Black (1946); popularised by Gamow & Stern's *Puzzle-Math* (1958) and Martin Gardner |
| when | 1946 |
| limits | Colour balance is necessary, not sufficient: a balanced `6×6` with a trapped corner still fails. |
| stack | — |
| bonus | BONUS: Gomory's theorem: remove any one dark and one light square from an `8×8` and a tiling always exists. |
| badges | `INVARIANT`, `PIGEONHOLE` |
| LITE CODEX | Opposite corners share a colour. Every domino needs one of each. The counts don't match. |
| DEEP CODEX | Opposite corners have the same colour, say dark, leaving 30 dark and 32 light squares. Each domino covers exactly one dark square (the colouring is the invariant). 31 dominoes would need 31 distinct dark squares, but only 30 exist (pigeonhole). So no tiling exists, and no number of attempts can change that. |

#### `ch1-f4-c3` · DEPRECATED: “Try harder and it'll fit”

| Field | Value |
|---|---|
| id | ch1-f4-c3 |
| ch | 1 |
| sub | 4 |
| kind | DEPRECATED |
| title | DEPRECATED: “Try harder and it'll fit” |
| plain | Retired belief: failure means you haven't tried enough. Replaced by: sometimes one count proves that no attempt can work. |
| eq | 47 attempts vs 1 count |
| sym | — |
| who | Kit Lemma |
| when | Retired today |
| limits | Persistence still matters when a solution exists. The skill is knowing which case you're in. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | When a count says no, stop trying. |
| DEEP CODEX | The mutilated board has an astronomically large number of possible layouts; checking them is hopeless, while the colour count takes ten seconds. |

#### `ch1-f4-c4` · DEPRECATED: “Cancel whatever matches”

| Field | Value |
|---|---|
| id | ch1-f4-c4 |
| ch | 1 |
| sub | 4 |
| kind | DEPRECATED |
| title | DEPRECATED: “Cancel whatever matches” |
| plain | Retired move: crossing out a factor that appears on both sides. Replaced by: you may divide both sides by `c` only when `c ≠ 0`. |
| eq | `(a + b)(a − b) = b(a − b)` with `a = b`: dividing by `a − b = 0` is illegal |
| sym | `÷`, `≠` |
| who | The Zero-Divider |
| when | Retired today |
| limits | Correct version: `(a + b − b)(a − b) = 0`, so `a = 0` or `a = b`. Both cases are honest. |
| stack | — |
| bonus | — |
| badges | none |
| LITE CODEX | Never divide by something that could be zero. |
| DEEP CODEX | Every line of the `1 = 2` chain is true when `a = b`, up to the division. After dividing by zero, true statements can lead to false ones, so the step is banned. The same trap loses solutions: from `x(x − 3) = 4(x − 3)`, cancelling gives only `x = 4` and loses `x = 3`. |

#### `ch1-f4-c5` · STACK LINK · Invariants = Conservation Laws

| Field | Value |
|---|---|
| id | ch1-f4-c5 |
| ch | 1 |
| sub | 4 |
| kind | STACK LINK |
| title | Invariants = Conservation Laws |
| plain | In *Build the Suit*, energy and momentum are conserved: no legal interaction changes the total. The board's colour balance is the same kind of law, and so is the head count on the ice through a line change. |
| eq | — |
| sym | — |
| who | — |
| when | — |
| limits | Physics finds conservation laws by experiment and symmetry; here, the invariant is proved. |
| stack | *Build the Suit* (physics): conservation of energy and momentum. |
| bonus | BONUS: Emmy Noether (1918) linked every symmetry of physics to a conservation law. |
| badges | none |
| LITE CODEX | Conserved quantity = invariant. Physics and proofs use the same trick. |
| DEEP CODEX | Spotting the invariant early turns a search problem into a one-line impossibility proof. (Scalar card: no vector-type badge, even though momentum is a vector in *Build the Suit*.) |

### 4.5 PROOF LOG

| Version | Tag | Entry |
|---|---|---|
| v1.4 | NEW FEATURE | Invariants and the colour toggle. PROVE IMPOSSIBLE button online. |
| v1.4 | DEPRECATED | “Try harder and it'll fit.” · “Cancel whatever matches.” |
| v1.4 | ROLLED BACK | The Zero-Divider's `1 = 2` (illegal `÷ (a − b)` with `a = b`). |
| v1.4 | SIDE EFFECT | Kit's 47 failed layouts donated to the Scrap Heap as a mosaic. |
| v1.4 | LEDGER | Plates 4 of 4 · Pins 6 · Shelf I awaiting checkride. |
| v1.4 | NEXT | IRIS ASKS · Shelf I checkride. Bring a pencil. Iris brings the hammer. |

**THEOREM VAULTED plate · The Mutilated Board Cannot Be Tiled.** An `8×8` board missing two opposite corners cannot be covered by 31 dominoes.

- Online: `THEOREM VAULTED · Shelf I · Plate 4 of 4 · The Mutilated Board Cannot Be Tiled · Break-It Hammer: no crack`
- Offline: `THEOREM VAULTED · Shelf I · Plate 4 of 4 · The Mutilated Board Cannot Be Tiled · Saved on this iPad · Offline ✓`

### 4.6 MARGIN NOTES

| Tag | Record | Text | Unlocks |
|---|---|---|---|
| BONUS: | Gomory's theorem | Remove one dark and one light square anywhere on an `8×8` and a domino tiling always exists (Ralph Gomory). A closed snake path through all 64 squares does the proof. | After toy M4 |
| COLD CASE | Parity on the bridges | Odd and even return in Ch VIII: Euler's Königsberg bridges fail for the same kind of parity reason. | After Forge Job |
| COLD CASE | Bank shots off the boards | A puck banked off the boards leaves at the angle it arrived. Why that is the shortest path is a one-line reflection proof in Ch IV (One Clever Line). | After toy M2 |

## 5 · Scrap Heap & Vault Ledger

| After | Plates | Pins | Plate vaulted |
|---|---|---|---|
| I.1 | 1 | 2 | The Machine Is Mortal |
| I.2 | 2 | 3 | Infinitely Many Primes |
| I.3 | 3 | 4 | √2 Is Irrational |
| I.4 | 4 | 6 | The Mutilated Board Cannot Be Tiled |

## 6 · Art Budget & Model Sheets

Story panels: **40** (36 LAB + 4 HISTORICAL-ONLY), within the ~40–52 envelope; up to 12 re-roll slots in reserve. Lab and historical-only sheets live in separate folders (`art/sheets/lab/`, `art/sheets/historical/`).

| Sheet type | Sheet | Contents |
|---|---|---|
| LAB | Avram · lab look | Rolled-sleeve work shirt over a tee, leather work apron, chalk on fingertips, drumsticks in apron pocket, white hockey tape roll on the strap; turnaround + focused / triumphant / ‘wait… what?’ |
| LAB | Iris · default | Indigo hoodie, chalk-dusted sleeves, brass stylus behind ear, boots; deadpan / raised eyebrow / rare half-smile |
| LAB | Iris · examiner (IRIS ASKS only) | Glasses low, hair pinned up, brass clipboard, Break-It Hammer on shoulder |
| LAB | Kit Lemma | Lanky, oversized canvas apron, chalk in every pocket, singed eyebrows; thrilled / plate-cracked horror / quietly vindicated |
| LAB | The Pattern-Jumper | Spring-legged imp of brass dominoes; leap, smug, sulk |
| LAB | The Zero-Divider | Hollow-ringed zero gremlin trailing cracks; mischievous, shrinking |
| LAB | Ouro | Coiled brass serpent biting its tail, arrow-loop engraving; calm, smug |
| HISTORICAL-ONLY | Euclid (Alexandria, c. 300 BCE) | Bearded scholar, simple himation, scrolls and wax tablet; colonnade light |
| HISTORICAL-ONLY | Pythagorean brotherhood (c. 500 BCE) | White-robed group, monochord, pebble triangles, starlit terrace |
| HISTORICAL-ONLY | Hippasus | Young robed Pythagorean; sand-drawing pose; ship-rail pose (back turned) |

## 7 · Build Hand-off Checklist

- Panel files: `assets/art/ch1/fK/pN.webp` (4:3), alt text and captions exactly as written here; captions render in the calm lower third.
- All math in captions, toys and cards renders through vendored KaTeX; numbers never appear inside painted art.
- CODEX records load from `data/ch1/codex.json` using the schema in Section 0.3; badge audit runs in `tests/verify_math.py`.
- Toy hooks follow Section 0.4; Playwright drives `M1`–`M4` for all four toys at `1024×768`, `1180×820`, `768×1024`, `1440×900`.
- Scrap Heap pins `#1`–`#6` and plates I.1–I.4 load from `data/ch1/vault.json`; PROOF LOG entries `v1.1`–`v1.4` from `data/ch1/prooflog.json`.
- MARGIN NOTES unlock exactly at the events listed per lesson; the coffee cup tap target sits on `ch1/f1/p8` only.
- Every number in this script is re-checked by `tests/verify_math.py` (ported from `src/verify_ch1_math.py`).

## 8 · Math Verification & Guardrail Audit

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

## 9 · OPEN QUESTIONS (defaults used)

1. Plate I.1: I.1 breaks a claim rather than proving one. Vault *The Machine Is Mortal* (`n² + n + 41` is composite at 40 and at every multiple of 41) so Shelf I has one plate per lesson? **Default:** **Yes**, 4 plates on Shelf I.
2. Ice hockey as Avram's principal tie-in: it now runs through 4 captions, 4 panel props or poses (puck, glove, goal celebration), 2 Forge Jobs (arena window, rink carpenter's brace), 3 checkride items (S8, W6/B4 carpenter, W8 locker room) and a Ch IV bank-shot COLD CASE. Add a roll of white hockey tape on Avram's apron strap in the lab model sheet (the canonical refs stay otherwise unchanged)? **Default:** **Yes**: hockey tape roll added. Drums and volleyball each get at most one beat per lesson.
3. Hidden coffee cup at `ch1/f1/p8` (Scrap Heap ledge) — OK, or move it to a later lesson so it's harder to find? **Default:** **Keep** `ch1/f1/p8`: the first cup should be findable.
4. Hippasus panel `ch1/f3/p9`: ship under storm clouds with a lone figure at the rail, no drowning shown, LEGEND stamp as a UI overlay? **Default:** **Yes**, restrained and teen-appropriate.
5. Euclid card badges: `CONTRADICTION` only, plus the MYTH BUSTED note that Euclid's own proof is mostly constructive? (A `CONSTRUCTION` badge is held back for Ch IV.) **Default:** `CONTRADICTION` **only**, keep the note.
6. Plate I.4 badges: `INVARIANT` + `PIGEONHOLE`, without `CONTRADICTION` (the proof is a direct count)? **Default:** **Yes**.
7. Parity Lemma and the definition cards carry no badge (contrapositive isn't in the Ch I badge set). Add a `CONTRAPOSITIVE` badge instead? **Default:** **No new badge**; leave them unbadged.
8. Diagram-Faker in Ch I: named only as an `mc` trap and a decoy-strip tag, with no art and no story panel? **Default:** **Yes**, save him for Ch IV.
9. Forge Job one-sentence justifications: sentence-builder tiles (auto-checkable, not multiple choice) instead of free typing? **Default:** **Sentence-builder tiles**.
10. Calibration shares: 6 of 8 numeric (75%) on tiers 1–3, 4 of 6 conceptual (67%) on The Book. Push one tier to 7/8 numeric (87.5%, over the 82% ceiling)? **Default:** **Keep 75% / 67%**.
11. Book item B3 (`10×10` can't be tiled by `1×4` straight tiles, 4-colour argument): keep it, flagged `heavy:1 · adv:1`, in the cloaked tier? **Default:** **Keep**: it's cloaked and optional.
12. Owner name: M0 question 16 defaulted to a public pseudonym in repo docs, but the locked M1 decision says Alex Bucur in all docs. Use Alex Bucur everywhere from now on, including `STATUS.md` and `HANDOVER.md`? **Default:** **Alex Bucur everywhere**.
13. Chapter-end checkride PROOF LOG entry `v1.5 · SHELF I CERTIFIED` shows the half-smile frame again as the certificate image (no new art)? **Default:** **Yes**, reuse `ch1/f4/p10`.
