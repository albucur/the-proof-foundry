# Art and Visual Plan · The Proof Foundry

*Dated 2026-12-24 · owner: Alex Bucur. Companion to docs/CHAPTER-PLAN.md. A plan only: no image is generated until Alex approves the milestone that needs it. For new art this file supersedes the sheet-and-crop method in docs/ART-PIPELINE.md, which is to be brought up to date in M4.*

## 1. Rules

1. **Zero cropping and zero 2×2 sheets.** One image per generator call, composed for its slot.
2. **Exact aspect ratio, practical resolution.** Sharp where shown is enough. The generator offers only 1:1, 4:3, 3:4, 16:9 and 9:16 and takes no pixel size, so: request the slot's ratio, then **downscale proportionally** to the shipping size. If the returned ratio is off by more than 1%, reroll; never trim. Never upscale.
3. **Style:** "Chalk & Brass Foundry", swatch v2: bright, high-key, sunlit; never murky.
4. **No text, numbers, letters or logos** in any painted image. Boards, scoreboards, jerseys and screens are blank.
5. **At most 4 reference images** per call.
6. **Only Avram has blue hair.** Teen-appropriate; no romance, no violence.
7. **Dual backup** of every approved image. No photographs of real people in the repo.
8. Every image gets a one-line alt text. Look at each result once; reroll only for a real fault.

## 2. Reference classes

| Class | References | Prompt guard |
|---|---|---|
| **Lab** | Swatch v2 + both Avram refs (refs/avram-arena-drums.png, refs/avram-bunk-stretch.png) + one cast composite for that scene (4 total) | "never duplicate a character" |
| **Historical-only** | That figure's historical model sheet only (up to 4 figures' sheets if several share a scene). No Avram refs, no lab cast | "NO modern people, NO teenagers". For 20th-century settings: "only period adults of that year, NO present-day people, NO teenagers" |
| **Model sheet** | Swatch v2 (plus an existing cast image for continuity) | One view per image |

Composites are made by placing approved character images side by side (tools/make_composite in production/art/tools), which crops nothing. Archie, needed from Shelf III, gets a model sheet and joins the composites. Historical figures appear only in Historical-only art. Uncle Paul appears only in Book vault art.

## 3. Slot types and sizes

The stage is 1180×820 CSS px with a 64 px top bar and a 64 px instructions board (as in the get-home reference, left art column 640 px). Sizes below are about 1.33–1.5× the shown size.

| Slot | Ratio | Shown (CSS px) | Ship (px) | Painted or coded |
|---|---|---|---|---|
| Title | 16:9 | up to 1180×664 | 1280×720 | Painted |
| Shelf hero | 16:9 | 640×360 | 960×540 (hub tile is a smaller downscaled copy) | Painted |
| Story scene | 4:3 | 640×480 | 960×720 | Painted |
| Historical vignette | 4:3 | 640×480 | 960×720 | Painted |
| Tall vignette (optional) | 3:4 | 420×560 | 630×840 | Painted |
| Assay tier and Finale banners | 16:9 | 640×360 | 960×540 | Painted |
| Portrait | 1:1 | up to 240×240 | 360×360 | Painted |
| Visual-fingerprint card | 4:3 | 640×480 | vector | **Coded SVG/Canvas** |
| Bench Demo, toys, diagrams, maps | any | slot | vector | **Coded SVG/Canvas** |

JPEG at quality about 82. Estimate (not measured at these sizes): 90–160 KB per image; the existing 576×432 panels average about 52 KB. The offline cache should load art shelf by shelf.

## 4. Painted or coded?

- **Painted:** people, places, moods, props, history, drama. The eye candy and the story memory.
- **Coded:** anything where a label, angle, length, count, tile or graph has to be exactly right. Every fingerprint below is coded, animates once, respects reduced-motion, and reappears as the thumbnail of its CODEX card, its Assay items and its Dependency Map node, so one picture is met four times.
- A painted scene never carries math; the math sits beside it or on a clean SVG overlay.

## 4a. Chapter framing, thumbnails, diagrams and pop-ups

*Owner directive, Alex, 2026-12-24.*

**Opening and closing art.** Every chapter (shelf) has both. Mapping for the ten shelves (0 and I to IX):

- **Opening plate** = the shelf hero already listed below (16:9, one per shelf). No extra image. It opens the chapter landing view.
- **Closing plate** = a new 16:9 Lab image, ID `sN-close`, shown when the shelf is certified. **+10 images.**
- The Finale opens on `f-hero` and closes on `f-smile`; no extra image.

| Shelf | Closing plate (working idea) |
|---|---|
| 0 | The nine instruments racked and true |
| I | The first shelf of the Vault lit, four plates in place |
| II | The giant tile floor completed, not one gap |
| III | Chalk line and circle meeting at one bright point, the room around them |
| IV | Construction hall at dusk, one clean auxiliary line left standing |
| V | The great wheel at rest, both shadows meeting |
| VI | The brass undo lever thrown, the rice back in one bowl |
| VII | The clock vault open, two keys side by side |
| VIII | The bridge city at night with its lamps lit |
| IX | The nested arches receding under a calm star dome |

Painted closers carry no math (rule 4); any math is a coded overlay. If an opener and a hero ever need to differ, that is +10 more, on Alex's say.

**Thumbnails.** The chapter landing view and every story list show a real thumbnail for each story and lesson: a whole, proportionally downscaled copy of one of that lesson's story scenes (4:3, never cropped, no extra generator call). Lessons whose art is not painted yet show no placeholder picture. The M2 hub does this for Shelf I.

**Precision diagrams only.** Math pictures are exact, coded Chalk & Brass geometry: points computed, angles and lengths true, labels at 16 px or more on screen. Never cartoonish icons or clip-art. **If we cannot get it right, we do not use it.**

**Interactive explanation pop-ups are the gold standard** (as in *Build the Suit*). Prefer a pop-up the student can drag over a still picture, for example:

- scrub a point along the log curve and watch its mirror point on the exponential, so the log is felt as the inverse;
- drag the sides or angle of a right triangle inside the unit circle and watch sine and cosine change.

Each lesson's coded fingerprint should be considered for this treatment first. Pop-ups follow the stage rules: no scrolling, 16 px floor, 44 px targets, exact at every drag position.

## 5. Manifest

Each new lesson gets **4 Lab scenes + 1 Historical-only image + 1 coded fingerprint**; each new shelf gets 1 hero. The Bench Demo reuses the lesson's scene art with its coded diagram. Archie is in Lab composites from III on where the scene names him.

### Title, shared and Shelf 0

| ID | Class | Ratio | Scene |
|---|---|---|---|
| title | Lab | 16:9 | The Foundry and its empty Vault at golden hour |
| assay-t1 to t4 | Lab | 16:9 | Sketch loft; Workbench floor; Theorem kiln; sealed Book vault with Uncle Paul (no Avram refs needed if empty of him) |
| s0-hero | Lab | 16:9 | Nine brass instruments on Iris's bench |
| s0-sign-balance | Lab | 4:3 | Avram mirroring a balance beam |
| s0-slope-angle | Lab | 4:3 | Avram sighting a brass level and angle square |
| s0-odds | Lab | 4:3 | Kit's dice spilling across the bench |

Shelf 0 also uses 9 coded instrument gauges. **Painted: 1 + 4 + 4 = 9.**

### Shelf I (built)

**Approved by Alex, 2026-12-24: regenerate all Chapter I art in M5.** All 40 story panels are painted again, one image per generator call, directly at **960×720** (4:3). The old 576×432 panels cut from 2×2 sheets are all replaced: zero 2×2 sheets, zero crops. Each new panel keeps its file slot (assets/art/ch1/f1 to f4, p1 to p10) and alt text, checked against the new picture. Until M5 the current panels stay in place. Plus **1 hero** and 4 coded fingerprints. **Painted: 41** (40 story panels, 1 hero).

### Shelf II · Algebra You Can See

**Hero (Lab, 16:9):** Foundry tile floor seen from the loft, giant brass algebra tiles, Kit short two pieces. **New references:** 4 historical model images; historical references only.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| II.1 | 1. Avram and Kit at a drum riser with two bare rectangles<br>2. Avram sliding brass tiles into a square, Iris watching<br>3. Rink crew laying synthetic ice sheets<br>4. Kit puzzling over a chalk-blank board, crumbling gold plate | House of Wisdom study hall, al-Khwarizmi with blank scroll | Square with two gold ab rectangles |
| II.2 | 1. Iris reading a riddle scroll aloud to Avram<br>2. Square and two strips on the workbench with a corner hole<br>3. Avram dropping in the last brass tile<br>4. Avram flipping a puck over the rink glass | Al-Khwarizmi laying square tiles by lamplight | Glowing missing corner |
| II.3 | 1. Kit proudly flipping a brass sign the wrong way<br>2. Iris at a mirrored number rail<br>3. Avram and Kit hauling portable rink boards to a wall<br>4. Avram pacing the finished pen with a measuring cord | Renaissance geometer proving with four tiles on a table | Four-rectangle pinwheel |
| II.4 | 1. Zero-Divider guarding a locked brass scoreboard<br>2. Avram turning three number wheels<br>3. Scoreboard springing open<br>4. Iris handing Avram a blank coefficient plate | Viète writing letters for unknowns (tablet blank) | Curve through three lit pins |
| II.5 | 1. Avram opening sealed envelopes on a timeline table<br>2. A plank bridge vanishing into indigo fog<br>3. Kit refusing to step, Avram stepping<br>4. Iris raising one eyebrow as the far side lights | Tartaglia and Ferrari at a crowded Milan hall, Cardano apart (two-figure drama) | Bridge through fog |

**Painted: 26** (20 Lab, 5 Historical-only, 1 hero). Coded fingerprints: 5.

### Shelf III · Line Meets Circle

**Hero (Lab, 16:9):** Archie arrives as a glitching hologram over a chalk coordinate floor. **New references:** 4 historical model images; Archie model sheet (first appearance).

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| III.1 | 1. Kit and Avram facing two boards, one covered in chalk scribbles and one with a drawing<br>2. Two skaters tracked by brass lenses<br>3. Avram overlaying the two views<br>4. Iris counting two lit points on her fingers | Descartes and Fermat at separate desks, one composition | Line piercing a circle |
| III.2 | 1. Archie pouring sand mid-sentence about levers<br>2. Avram shearing brass squares on a track<br>3. Camera being mounted on a rink rail<br>4. The Gougu four-triangle puzzle on the floor | Han-era scholar arranging four triangles | Sliding triangles, glowing leftover |
| III.3 | 1. Avram pushing a light beam toward a face-off circle<br>2. Two dots on the ice merging into one<br>3. Archie tapping the touching point<br>4. An inline-skate drill course in the courtyard with right-angle cones | LEGEND: Descartes in bed watching a fly | Two dots becoming one |
| III.4 | 1. Three puck light trails over a video wall<br>2. Avram cranking a brass graph press<br>3. Archie delighted by a matched arc<br>4. Kit riding the press the wrong direction | Fermat annotating a manuscript by candle | One parabola, three trails |

**Painted: 21** (16 Lab, 4 Historical-only, 1 hero). Coded fingerprints: 4.

### Shelf IV · One Clever Line

**Hero (Lab, 16:9):** Construction hall with giant compass and straightedge; Diagram-Faker lurking. **New references:** 4 historical model images; Diagram-Faker model sheet.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| IV.1 | 1. Diagram-Faker presenting a too-perfect triangle<br>2. Kit tearing paper corners<br>3. Avram snapping one chalk line through a vertex<br>4. The fake triangle collapsing when dragged | Euclid drawing in a colonnade | Three wedges on a line |
| IV.2 | 1. Avram pacing the long shadow of an arena light pole<br>2. Nested brass triangles sliding<br>3. Goalie practice seen from overhead with a light cone from the shooter<br>4. Avram as goalie skating out, cone closing | Thales beside a pyramid shadow with a staff | Telescoping triangles |
| IV.3 | 1. Kit hunting the centre of a face-off circle<br>2. Avram setting a carpenter square on the circle<br>3. Two diameters crossing in gold<br>4. Iris sliding a bead round a brass hoop | Thales at a circle drawn on a terrace | Sweeping point, frozen angle |
| IV.4 | 1. Avram banking a puck off the boards<br>2. A ghost rink reflected behind the boards<br>3. Kit aiming at the midpoint and missing<br>4. Iris drawing one gold line into the mirror | Heron with a polished bronze mirror | Ghost rink, one straight line |
| IV.5 | 1. Iris confiscating a protractor<br>2. Avram at the construction canvas with compass<br>3. Kit hiding a second protractor<br>4. A 17-point star lighting on the dome | Young Gauss waking with compass and paper, 1796 | 17-gon drawing itself |

**Painted: 26** (20 Lab, 5 Historical-only, 1 hero). Coded fingerprints: 5.

### Shelf V · The Spinning Circle

**Hero (Lab, 16:9):** A great brass wheel throwing two shadows on two walls. **New references:** 5 historical model images; none.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| V.1 | 1. Avram drumming, stick tip tracing a glowing circle<br>2. Kit singing with a triangle that will not close<br>3. Two lamps casting two shadows<br>4. Archie sketching a circle in sand | Hipparchus with an armillary and blank tablet | Arm with two shadows |
| V.2 | 1. Circle peeling into a ribbon of light<br>2. Rotating arena display seat with Kit aboard<br>3. Avram walking along a floor wave<br>4. Archie catching the end of the ribbon | Aryabhata beneath a night sky; beside it a translator at a lectern | Circle to wave |
| V.3 | 1. Avram with puck facing a goal from a sharp side angle<br>2. Goalie cutting the angle<br>3. Three brass rods on a hinge widening<br>4. Iris measuring the opening with a fan of light | Ptolemy with chord instruments | Square that grows with the angle |
| V.4 | 1. Iris drawing on a great globe<br>2. Kit inspecting a protractor<br>3. Avram stretching string along great circles<br>4. Flat map peeling badly off a sphere | Bolyai writing to his father; Gauss and Lobachevsky at separate desks | Gold octant |
| V.5 | 1. Brass dial stage with a puck marker<br>2. Avram quarter-turning the marker<br>3. Two turns facing backwards, Kit delighted<br>4. Iris allowing a small nod | Bombelli at his desk | Spinning marker |

**Painted: 26** (20 Lab, 5 Historical-only, 1 hero). Coded fingerprints: 5.

### Shelf VI · The Undo Machine

**Hero (Lab, 16:9):** A chessboard hall flooded with rice, a brass undo lever. **New references:** 5 historical model images; none.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| VI.1 | 1. Kit carrying one small rice sack<br>2. Grains doubling across squares<br>3. Rice avalanche through the doors<br>4. Avram counting on a crank counter | LEGEND: inventor and king over a chessboard | Board buried at the end |
| VI.2 | 1. A long brass domino run across the floor<br>2. Avram placing the first tile<br>3. One gap in the run, everything stops<br>4. Kit holding two differently coloured pucks, stumped | Maurolico and Pascal at desks with pebble squares | Chain with glowing link arrow |
| VI.3 | 1. Avram sliding two long brass rules<br>2. Kit multiplying on endless paper<br>3. Rules clicking into line<br>4. Archie admiring the scale | Napier and Briggs meeting in Edinburgh | Sliding rules |
| VI.4 | 1. Tall brass mirror across a diagonal floor line<br>2. Machine running forward with a token<br>3. Same machine running backward<br>4. A jammed lever with two tokens to one slot | Bürgi at a clockmaker bench | Curve and twin |
| VI.5 | 1. Two video-game style score towers, one steady<br>2. The doubling tower shooting past<br>3. Avram with a day-counter wheel<br>4. Iris pinning a chart-shaped blank plate | Merchant-house scholars comparing ledgers (tables of logarithms in use) | Two racing curves |

**Painted: 26** (20 Lab, 5 Historical-only, 1 hero). Coded fingerprints: 5.

### Shelf VII · Clock Codes

**Hero (Lab, 16:9):** Great clock dial vault with two keys, gold and indigo. **New references:** 4 historical model images; none.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| VII.1 | 1. Avram playing two drum loops<br>2. Hockey bench line change under a big dial<br>3. Kit reading a clock past twelve<br>4. Iris spinning the dial | Gauss with quill at Göttingen desk | Wrapping dial |
| VII.2 | 1. Kit performing a magic trick with number tiles<br>2. Digit tiles dropping into slots<br>3. A smudged arena ticket<br>4. Avram recovering the missing tile | Germain reading lecture notes at night; signing a letter | Powers of ten collapsing |
| VII.3 | 1. Dial with a lit star path<br>2. Avram pulling a crank many turns<br>3. Cycle closing on itself, Ouro watching jealously<br>4. Archie tracing the star | Fermat writing a letter; Euler completing it (diptych as two images if needed) | Hopping star |
| VII.4 | 1. Iris handing over an open lockbox<br>2. Avram snapping it shut with a public key<br>3. Troublemakers failing to open it<br>4. Iris opening it with an indigo key, half smile | 1970s British office desk with a blank pad; an anonymous adult of the period seen from behind | Two keys |

**Painted: 21** (16 Lab, 4 Historical-only, 1 hero). Coded fingerprints: 4.

### Shelf VIII · Networks & Chance

**Hero (Lab, 16:9):** Miniature city of bridges and a three-door stage. **New references:** 6 historical model images (including John Nash); Uncle Paul stays in the Book vault art only.

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| VIII.1 | 1. Kit exhausted crossing model bridges<br>2. Avram colouring landmasses<br>3. Rink resurfacing route on a floor map without markings<br>4. A new little bridge snapping in | Euler at his window over Königsberg bridges | Four red places |
| VIII.2 | 1. Coach board with blank magnet pucks<br>2. Kit buried in line-up slips<br>3. Six identical line-ups folding into one<br>4. Avram lighting a mirrored pyramid of lamps | Pascal with his triangle of pebbles | Mirrored triangle |
| VIII.3 | 1. Five brass solids on velvet<br>2. Avram stitching a panel ball<br>3. A seventh die falling apart<br>4. Solids unfolding flat | Classical workshop with five solids | Unfolding nets |
| VIII.4 | 1. Dark rink, broken ice plant, blank prize trophy<br>2. Avram drawing a branching tree on glass<br>3. Vintage 1942-style series drama with no logos<br>4. Long sixth-overtime players slumped, 1936 style | Pascal and Fermat exchanging letters | Gold and indigo leaves |
| VIII.5 | 1. Three brass doors and a gold puck<br>2. Host automaton opening an empty door<br>3. Kit insisting on switch, everyone doubtful<br>4. Hundred tiny doors swinging open | A 1990s computer on a desk, blank screen, hands only | Hundred doors |
| VIII.6 | 1. Two roads to the arena, orderly<br>2. Bright new free tunnel<br>3. Everything jammed<br>4. Iris pinning her own conjecture to the Scrap Heap | 1. 1960s road planners around a table, period adults<br>2. John Nash at a Princeton blackboard left blank, about 1950 | Jam after the tunnel |

**Painted: 32** (22 Lab, 9 Historical-only, 1 hero). Coded fingerprints: 6.

### Shelf IX · Taming Infinity

**Hero (Lab, 16:9):** Star dome opening to endless nested arches, Archie glowing. **New references:** 7 historical model images (including John von Neumann).

| Lesson | Lab scenes (4:3) | Historical-only (4:3) | Coded fingerprint |
|---|---|---|---|
| IX.1 | 1. Avram serving a volleyball toward the net<br>2. Puck stopping halfway again and again<br>3. Bouncing ball trails<br>4. Kit adding blocks that never stop | Zeno debating in a stoa | Halved line |
| IX.2 | 1. Archie framing a parabolic arch window<br>2. Avram placing the first triangle<br>3. Smaller triangles filling in<br>4. Archie peaking with joy | Archimedes drawing in sand; harbour of Syracuse behind | Fading gold triangles |
| IX.3 | 1. Polygon rings closing on a brass circle<br>2. Circle unrolled into wedges<br>3. Avram painting a dome<br>4. Sphere nested in a cylinder | Cicero clearing brambles from the tomb; scribe scraping a palimpsest | Sphere in cylinder |
| IX.4 | 1. Snowflake lamp growing edges<br>2. Avram holding it inside a small round case<br>3. Kit unspooling endless border ribbon<br>4. Triangle lamp full of holes | Von Koch at a Stockholm desk | Snowflake in a circle |
| IX.5 | 1. Hotel corridor with endless brass doors<br>2. Guests shifting one door along<br>3. Avram slashing a diagonal through a tile table<br>4. Iris and Avram under the open dome | 1. Cantor at his desk, Kronecker turned away<br>2. John von Neumann cameo: a lively Princeton gathering, nested empty boxes on the table, period adults | Gold diagonal |

**Painted: 27** (20 Lab, 6 Historical-only, 1 hero). Coded fingerprints: 5.

Scenes for 1936 and 1942 hockey drama (VIII.4, scenes 3 and 4) show period adults only, so they are generated as **Historical-only** despite sitting in the Lab column: VIII is 22 Lab plus hero and 9 Historical-only (including the Nash vignette).

### Finale

| ID | Class | Ratio | Scene |
|---|---|---|---|
| f-hero | Lab | 16:9 | The whole Vault lit, nine shelves |
| f-map | Lab | 16:9 | A wall of plates joined by gold threads (threads and labels coded on top) |
| f-forgeries | Lab | 4:3 | The four Troublemakers slipping forged plates into the wall |
| f-stamp | Lab | 16:9 | The Master Stamp press over a crucible |
| f-smile | Lab | 4:3 | Iris's one full smile |
| f-open | Lab | 16:9 | The Open Problems Shelf, lamps still dark |

**Painted: 6.** Coded: the Dependency Map itself and a live Collatz tracer.

## 6. Budget

| Shelf | Lessons | Lab + hero | Historical | Painted | With 30% rerolls | New figure refs |
|---|---|---|---|---|---|---|
| II | 5 | 21 | 5 | 26 | 34 | 4 |
| III | 4 | 17 | 4 | 21 | 28 | 4 |
| IV | 5 | 21 | 5 | 26 | 34 | 4 |
| V | 5 | 21 | 5 | 26 | 34 | 5 |
| VI | 5 | 21 | 5 | 26 | 34 | 5 |
| VII | 4 | 17 | 4 | 21 | 28 | 4 |
| VIII | 6 | 23 | 9 | 32 | 42 | 6 |
| IX | 5 | 21 | 6 | 27 | 36 | 7 |
| Title, shared, Shelf 0 | n/a | 9 | 0 | 9 | 12 | 0 |
| I (all 40 repainted in M5, plus hero) | 4 built | 41 | 0 | 41 | 54 | 0 |
| Finale | n/a | 6 | 0 | 6 | 8 | 0 |

**Plus 10 closing plates (section 4a), one per shelf.**

**Total painted images to generate: 271** (including the 40 repainted Chapter I panels and the 10 closing plates), plus about 39 historical model images and about 5 other references (Archie, Diagram-Faker, composites). With a 30% reroll allowance plan for roughly **405 generator calls** for the whole course. At 90–160 KB each the shipped art adds about 24–43 MB.

**Leaner option:** 3 Lab scenes per lesson instead of 4 saves 39 images. Recommended: keep 4; cut only if a shelf's screenshots feel crowded.

## 7. Working method per shelf milestone

1. Write the shelf's panel script (captions first, then one prompt per image).
2. Check usage allowance before the batch.
3. Make and approve the historical and new character references.
4. Generate one test Lab and one test Historical image at slot size; view them on the stage.
5. Batch the rest in the background, saving as they arrive; report progress inline.
6. View once, reroll real faults, downscale, back up twice.
7. Code the fingerprints and check labels at 16 px or more.

## 8. Decisions

Approved by Alex, 2026-12-24:

1. Shelf I: all art is regenerated at 960×720 in M5.
2. IX.5 cameo: John von Neumann. Shelf VIII gets a John Nash vignette at the Braess lesson.

Open:

3. Image count per lesson: 4 Lab plus 1 Historical (recommended).
