/* The Proof Foundry · Shelf VIII stage data (M13a): Networks & Chance. Script: docs/CHAPTER-PLAN.md, Shelf VIII.
   {{PLAYER}} is filled in at render time. M13b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch8-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch8/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch8/opening', img: 'assets/art/ch8/ch8-opening.jpg', alt: 'The bright Network Hall of the Foundry: a river-city bridge model on the table, brass regular solids on the shelves, three tall brass doors at the back; {{PLAYER}} leans over the bridge model, Kit throws up his arms, Iris stands with folded arms beside the doors.', cup: false,
    kicker: 'Chapter VIII opens', title: 'Networks & Chance', claim: 'Intuition is not evidence.',
    lines: [
      V('SHELF VIII · NETWORKS & CHANCE.'),
      I('Today your instinct gets a coach. It will not enjoy practice.'),
      K('My gut has never been wrong.'),
      Me('Your gut ordered three lunches.'),
      I('Then we count. Every time, before we believe.')
    ]
  };
  var closing = {
    img: 'assets/art/ch8/ch8-closing.jpg', alt: 'A Foundry bench at the close of Shelf VIII: a glowing golden triangular pegboard, polished brass regular solids, and a brass traffic model with gears; {{PLAYER}} stands with folded arms, thoughtful, Kit proudly holds up a brass medal, Iris rests a hand on the pegboard.',
    kicker: 'Chapter VIII closes', title: 'What else is fooling you?',
    lines: [
      V('SHELF VIII · Walks, choices, solids, wagers, doors and a jam.'),
      I('Every one of those fooled a clever adult.'),
      Me('Because the obvious answer arrived before the counting.'),
      K('I was right about the doors. I want that in brass.'),
      I('Name one thing you are sure of that you never counted, {{PLAYER}}.')
    ]
  };

  function num(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer }; }
  function part(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, frac: true }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'VIII.1', title: 'Seven Bridges',
      plate: { title: 'Handshake Lemma and Euler Walks', stmt: 'The degrees of a network add to twice its edges. A connected network has a walk using every edge exactly once when it has ' + T('0') + ' or ' + T('2') + ' odd places, and only then.',
        proof: 'Each edge has two ends, so it adds 2 to the sum of degrees. Only then: a walk enters and leaves every place it passes through, using edges in pairs, so only its start and finish can be odd. When: with no odd place, walk on unused edges until stuck; you can only be stuck where you began. If edges remain, one touches your loop (the network is connected); walk a second loop from there and splice it in. Repeat. With two odd places, add one imaginary edge between them, take the round trip, then cut it out.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'The bright bridge model on a Foundry bench: an old river city of four pieces of land joined by seven arched stone bridges; {{PLAYER}} counts the bridges by pointing, Kit scratches his head, exasperated, Iris watches with folded arms.', [
          K('I have been walking since breakfast. One bridge always sneaks away.'),
          Me('Or you always need one bridge twice.'),
          I('Unlucky, or impossible? Decide which you can prove.')]), { img: 'assets/art/ch8/f1-thumb.jpg' }),
        panel(1, 'p2', 'The same network with each land labelled by its number of bridges.', [
          Me('Stop drawing the river. Only who joins whom matters.'),
          I('Then what does a walker need each time he passes through?'),
          Me('A way in and a different way out. Bridges in pairs.')]),
        panel(1, 'p3', 'A rink floor map with eight lanes and no markings.', [
          K('Coach wants the ice resurfaced with no lane twice.'),
          I('Same question, colder.'),
          Me('Count the lanes at each corner before starting the machine.')]),
        panel(1, 'p4', 'The network with one new dashed bridge added.', [
          A('A new little bridge, my friend. Snap! Two lands turn even.'),
          K('So we cheat by building.'),
          I('We change the network and say so. Then we count again.')]),
        panel(1, 'h', 'A history card: Euler and the Königsberg bridges, 1736.', [
          V('1736: Euler settles the seven-bridge walk and founds graph theory.'),
          I('He later lost most of his sight and kept producing mathematics.'),
          K('With his eyes shut. I walk with mine open and get lost.')])
      ],
      forge: {
        title: 'One More Bridge', brief: 'Königsberg’s four lands touch 5, 3, 3 and 3 bridges. The city will pay for as few new bridges as possible.',
        hint: 'A new bridge changes exactly two degrees. Watch which become even.',
        stars: [['odd'], ['walk'], ['round', 'why']],
        tasks: [
          { q: 'Warm-up: commit the number of odd places today.', parts: [num('odd', 'odd places', 4)] },
          { q: '★★: fewest new bridges so that a walk can cross every bridge once.', parts: [num('walk', 'new bridges for a walk', 1)] },
          { q: '★★★: and for a round trip ending where it began?', parts: [num('round', 'new bridges for a round trip', 2), pickOne('why', 'Why must a round trip have no odd place?', [['a', 'Round trips are longer.'], ['b', 'Every arrival, the start included, pairs with a departure.'], ['c', 'Odd places are too small to revisit.']], 'b')] }
        ]
      }
    },
    2: {
      k: 2, code: 'VIII.2', title: 'Count Without Counting',
      plate: { title: 'Choosing: ' + 'C(n, k)', stmt: T('C(n,k)=\\dfrac{n!}{k!\\,(n-k)!}') + ', ' + T('C(n,k)=C(n,n-k)') + ' and ' + T('C(n,k)=C(n-1,k-1)+C(n-1,k)') + '.',
        proof: 'Multiplication principle: independent choices multiply, so picking k in order gives n(n − 1)…(n − k + 1) = n!/(n − k)! lists. Each group of k appears once for each of its k! orders, so divide. Symmetry: naming who plays also names who sits. Pascal’s rule: fix one skater, the captain; a group either includes the captain (choose k − 1 more from n − 1) or does not (choose k from n − 1).' },
      panels: [
        Object.assign(panel(2, 'p1', 'The bright pick board on a Foundry bench: eight small hockey-player tokens in plain coloured jerseys; {{PLAYER}} holds one token over three chosen skaters, Kit leans over a long blank scroll, Iris watches with folded arms.', [
          I('How many different forward lines can a coach send out?'),
          K('1, 2, 3. 1, 2, 4. 1, 2, 5. Ask me on Saturday.'),
          Me('Do not list them. Count how lists are made.')]), { img: 'assets/art/ch8/f2-thumb.jpg' }),
        panel(2, 'p2', 'One line of three skaters written in six different orders.', [
          Me('Pick in order: 6, then 5, then 4.'),
          K('Then Ana, Ben, Cy and Cy, Ben, Ana are two lines?'),
          I('Same three, same shift. You counted each six times.')]),
        panel(2, 'p3', 'Five skaters, two highlighted to play and three left to sit.', [
          Me('Choosing who plays is choosing who sits.'),
          K('The bench feels very chosen right now.'),
          I('So two counts agree without a single multiplication.')]),
        panel(2, 'p4', 'Pascal’s triangle with one number and the two above it lit.', [
          V('Lay the counts in rows. A triangle appears.'),
          Me('Each number is the two above it added.'),
          I('Prove it with a captain. Is the captain in, or out?')]),
        panel(2, 'h', 'A history card: the triangle in India, Persia and China.', [
          V('The triangle was known centuries before Pascal.'),
          I('India, Persia and China had it. Europe put his name on it.'),
          K('I am naming the next one after me early.')])
      ],
      forge: {
        title: 'Roll the Lines', brief: 'The roster has 12 forwards and 6 defenders. A line is 3 forwards; a pair is 2 defenders.',
        hint: 'Count ordered picks, then divide by the orders of one group.',
        stars: [['lines'], ['rest', 'pairs'], ['unit', 'why']],
        tasks: [
          { q: 'Commit the number of forward lines.', parts: [num('lines', 'lines of 3 from 12', 220)] },
          { q: '★★: the benched nine, and the pairs.', parts: [num('rest', 'ways to choose the 9 who sit', 220), num('pairs', 'pairs from 6 defenders', 15)] },
          { q: '★★★: one line together with one pair.', parts: [num('unit', 'line-and-pair choices', 3300), pickOne('why', 'Why multiply?', [['a', 'Every line can go out with every pair.'], ['b', 'Hockey has two groups, so double it.'], ['c', 'Adding would give the same number.']], 'a')] }
        ]
      }
    },
    3: {
      k: 3, code: 'VIII.3', title: 'Only Five Perfect Dice',
      plate: { title: 'Euler’s Formula and the Five Solids', stmt: 'A connected drawing with no crossings has ' + T('V-E+F=2') + ' (outside face counted). Hence only five regular solids exist.',
        proof: 'Induction on edges. One point: 1 − 0 + 1 = 2. Add an edge to a new point: V and E both rise by 1. Add an edge between old points: it splits a face, so E and F both rise by 1. Neither changes V − E + F. A convex solid flattens to such a drawing. Now let faces have p sides, q at each corner: pF = 2E = qV. Substituting gives 1/p + 1/q = 1/2 + 1/E, so 1/p + 1/q > 1/2 with p, q ≥ 3: only (3,3), (4,3), (3,4), (5,3), (3,5).' },
      panels: [
        Object.assign(panel(3, 'p1', 'A brass display shelf of polished regular solids with blank faces; {{PLAYER}} examines a brass solid, Iris gestures toward the shelf, Kit holds up a lopsided lump of brass.', [
          I('Why can nobody forge a fair seven-faced regular die?'),
          K('Because nobody has tried hard enough.'),
          Me('There are five solids here. Where is the sixth?')]), { img: 'assets/art/ch8/f3-thumb.jpg' }),
        panel(3, 'p2', 'Hexagon panels sharing a seam.', [
          Me('I am stitching a panel ball: 12 pentagons, 20 hexagons.'),
          I('How many seams?'),
          Me('Count panel sides, then halve. Each seam has two.')]),
        panel(3, 'p3', 'Six triangles round one point, lying flat.', [
          K('My seventh die: six triangles at every corner.'),
          I('Fold it.'),
          K('...It is a placemat.')]),
        panel(3, 'p4', 'A cube beside its flat drawing with the same corners, edges and faces.', [
          A('Peel off one face, my friend, and stretch the rest flat.'),
          Me('The peeled face becomes the outside.'),
          I('Bent edges, same count. The count is what survives.')]),
        panel(3, 'h', 'A history card: Euler’s formula in the 1750s and Descartes before him.', [
          V('1750s: Euler publishes V − E + F = 2.'),
          I('Descartes had a closely related result over a century earlier.'),
          K('He should have posted it sooner.')])
      ],
      forge: {
        title: 'The Stitched Ball', brief: 'A ball is stitched from 12 pentagons and 20 hexagons, three panels at every corner.',
        hint: 'Add up all panel sides. Each seam was counted twice and each corner three times.',
        stars: [['faces'], ['verts', 'edges'], ['check', 'pins']],
        tasks: [
          { q: 'Commit the number of faces.', parts: [num('faces', 'faces F', 32)] },
          { q: '★★: corners and seams.', parts: [num('verts', 'corners V', 60), num('edges', 'seams E', 90)] },
          { q: '★★★: check the formula, then pay an old debt: six pins on a circle, all chords, no three through one point.', parts: [num('check', 'V − E + F', 2), num('pins', 'regions inside the circle', 31)] }
        ]
      }
    },
    4: {
      k: 4, code: 'VIII.4', title: 'The Interrupted Series',
      plate: { title: 'Fair Split', stmt: 'Share the prize in proportion to each side’s chance of winning had play continued, ' + T('assuming') + ' independent games with equal chances.',
        proof: 'If the leader needs a wins and the trailer b, at most n = a + b − 1 more games settle it. Play all n on paper, even the dead ones: 2ⁿ equally likely records. The trailer takes the series in exactly those with at least b trailer wins, so the share is the sum of C(n, j) for j from b to n, over 2ⁿ. Real teams are not coins: the split is only as fair as that assumption.' },
      panels: [
        Object.assign(panel(4, 'p1', 'A brass pegboard on a Foundry bench with glowing branching paths of light and a heap of glowing brass dust at its foot, a hockey stick beside it; {{PLAYER}} watches, chin on hand, Kit holds a small prize chest, Iris watches with folded arms.', [
          V('Best of 7. The ice plant dies at 3–2.'),
          K('Leader takes it all. Or split 3 to 2. Easy.'),
          I('Paid for games won, or for games still to come?')]), { img: 'assets/art/ch8/f4-thumb.jpg' }),
        panel(4, 'p2', 'A branching tree of two unplayed games with gold and indigo leaves.', [
          Me('I will draw the games that never happened, on the glass.'),
          I('Even the one nobody would need?'),
          Me('Yes. Then every branch weighs the same.')]),
        panel(4, 'p3', 'Seven result tiles: three losses followed by four wins.', [
          V('1942 final: Toronto loses three to Detroit, then wins four.'),
          K('So 0–3 means relax.'),
          I('In a coin model it is one chance in sixteen. Do not relax.')]),
        panel(4, 'p4', 'A row of periods ending in a lit sixth overtime.', [
          V('March 1936: Detroit beats the Maroons 1–0 in the sixth overtime.'),
          K('I would have asked for a fair split and a sandwich.'),
          I('State your assumption first. Then the sandwich.')]),
        panel(4, 'h', 'A history card: Pascal and Fermat’s letters of 1654.', [
          V('1654: a gambler’s question starts letters between Pascal and Fermat.'),
          I('They counted the future, not the past.'),
          Me('That is the whole trick of probability.')])
      ],
      forge: {
        title: 'Split the Pot', brief: 'A best-of-7 (first to 4) with coin-flip games. Commit fair shares as fractions.',
        hint: 'How many more games could still matter? Play them all on paper.',
        stars: [['lead', 'trail'], ['lead2', 'trail2'], ['down', 'seven']],
        tasks: [
          { q: 'Stopped at 3–2: the two shares.', parts: [part('lead', 'leader’s share', 0.75), part('trail', 'trailer’s share', 0.25)] },
          { q: '★★: stopped at 2–0: the two shares.', parts: [part('lead2', 'leader’s share', 13 / 16), part('trail2', 'trailer’s share', 3 / 16)] },
          { q: '★★★: two odds from the start of play.', parts: [part('down', 'a team down 0–3 wins the series', 1 / 16), part('seven', 'the series goes to game 7', 5 / 16)] }
        ]
      }
    },
    5: {
      k: 5, code: 'VIII.5', title: 'The Door That Fooled Erdős',
      plate: { title: 'Switch Wins Two Thirds', stmt: 'Given that the host knows, always opens an empty unchosen door and always offers the switch, switching wins with chance ' + T('\\tfrac{2}{3}') + '.',
        proof: 'Your first pick holds the puck in 1 case of 3, and then switching loses. In the other 2 cases the puck is behind one of the two doors you did not pick; the host must open the empty one, so the door left is the winner. Switching wins exactly when the first pick was wrong. With n doors and n − 2 opened, that is (n − 1)/n. Change what the host knows and the answer changes.' },
      panels: [
        Object.assign(panel(5, 'p1', 'Three tall brass doors in the Foundry wall, the middle one swung open onto an empty alcove; {{PLAYER}} rests a hand on the left door, Kit points at the open middle door, Iris stands with folded arms, one eyebrow raised.', [
          I('Three doors, one gold puck. Pick.'),
          Me('Door 1.'),
          V('The host knows where the puck is.')]), { img: 'assets/art/ch8/f5-thumb.jpg' }),
        panel(5, 'p2', 'Door three swung open and empty; doors one and two still shut.', [
          V('He opens door 3. Empty. Stay or switch?'),
          Me('Two doors. Feels like a coin.'),
          I('Feelings are on the Scrap Heap list. Count.')]),
        panel(5, 'p3', 'The puck revealed behind the door that was offered.', [
          K('Switch.'),
          Me('Kit, you once voted for door 7.'),
          K('Switch. He had to step around the puck.'),
          I('...Annoyingly, he is right.')]),
        panel(5, 'p4', 'One hundred tiny doors, ninety-eight open.', [
          A('A hundred doors, my friend. He opens ninety-eight.'),
          Me('My door was one guess in a hundred. That has not changed.'),
          I('And all the rest piled onto one suspicious survivor.')]),
        panel(5, 'h', 'A history card: Selvin in 1975, vos Savant in 1990, and Erdős.', [
          V('1990: Marilyn vos Savant says switch. Thousands write that she is wrong.'),
          I('Paul Erdős doubted it until a computer simulation. So Vázsonyi tells it.'),
          Me('Being brilliant does not count the cases for you.')])
      ],
      forge: {
        title: 'The Hundred Doors', brief: 'One puck, 100 doors. You pick one; the host, who knows, opens 98 empty ones.',
        hint: 'When does staying win? Exactly when the first pick was right.',
        stars: [['sw'], ['st', 'why'], ['blind']],
        tasks: [
          { q: 'Commit the chance that switching wins.', parts: [part('sw', 'switching wins', 0.99)] },
          { q: '★★: and staying, with the reason.', parts: [part('st', 'staying wins', 0.01), pickOne('why', 'Why does the other door hold so much?', [['a', 'Two doors left, so they share equally.'], ['b', 'The host never opens the puck, so every wrong first pick leaves it in the survivor.'], ['c', 'The puck moves when doors open.']], 'b')] },
          { q: '★★★: now three doors, and a host who opens one at random and happens to reveal nothing.', parts: [part('blind', 'switching wins now', 0.5)] }
        ]
      }
    },
    6: {
      k: 6, code: 'VIII.6', title: 'BONUS: The Road That Slowed Everyone',
      plate: { title: 'The Braess Example', stmt: '4,000 drivers, two roads of ' + T('x/100') + ' minutes and two of 45. Without the tunnel each drive takes 65 minutes; add a free tunnel and it takes 80.',
        proof: 'Shut: the two routes are alike, so they balance at 2,000 cars each: 20 + 45 = 65. Open: a jammed road never costs more than 40, which beats 45, so every driver takes road, tunnel, road: 40 + 0 + 40 = 80. Leaving alone would cost 40 + 45 = 85, so nobody moves. That is a Nash equilibrium: each choice is a best reply to the others, yet all would gain if the tunnel closed.' },
      panels: [
        Object.assign(panel(6, 'p1', 'A brass traffic-planning model between a small town and a model rink, with tiny brass cars on curving roads and turning brass gears; {{PLAYER}} leans over the map, puzzled, Kit spreads his hands, baffled, Iris holds a small brass lever.', [
          V('4,000 cars, two routes to the arena. Each takes 65 minutes.'),
          Me('2,000 each way. Nobody gains by swapping.'),
          I('Orderly. Suspiciously orderly.')]), { img: 'assets/art/ch8/f6-thumb.jpg' }),
        panel(6, 'p2', 'The same map with a free tunnel between the two routes.', [
          K('A free tunnel! Zero minutes! We will arrive yesterday.'),
          I('Predict first, {{PLAYER}}. Faster for everyone?'),
          Me('A new choice cannot hurt. Can it?')]),
        panel(6, 'p3', 'Every car on both narrow roads through the tunnel.', [
          Me('Each narrow road is at most 40 minutes. That beats 45.'),
          K('So everyone takes both narrow roads.'),
          Me('40 plus 40. We all got 15 minutes worse.')]),
        panel(6, 'p4', 'A pinned card holding Iris’s broken conjecture.', [
          I('I believed a new road could never make anyone slower.'),
          I('I am pinning it up myself.'),
          K('Iris was wrong! Mark the calendar!'),
          I('Mark it. Wrong and counted beats sure and uncounted.')]),
        panel(6, 'h', 'A history card: John Nash and the equilibrium, 1950.', [
          V('1950: John Nash, a student at Princeton, proves such balance points exist.'),
          Me('Each driver gives the best reply to everyone else.'),
          I('Best reply for one. Not best result for all.'),
          V('Braess found the road paradox in 1968.')], true)
      ],
      forge: {
        title: 'Close the Tunnel', brief: 'The mayor can close the tunnel. 4,000 drivers, the same roads as before. Is it worth it?',
        hint: 'Find the drive time with the tunnel open, then shut.',
        stars: [['open'], ['shut', 'saved'], ['alone', 'why']],
        tasks: [
          { q: 'Commit the drive time with the tunnel open.', parts: [num('open', 'minutes, open', 80)] },
          { q: '★★: shut it.', parts: [num('shut', 'minutes, shut', 65), num('saved', 'minutes saved per driver', 15)] },
          { q: '★★★: John Nash’s question. With the tunnel open, why does everyone still take it?', parts: [num('alone', 'minutes for one driver who leaves alone', 85), pickOne('why', 'Pick the reason.', [['a', 'The drivers enjoy tunnels.'], ['b', 'The tunnel route is best for the group.'], ['c', 'No single driver gains by switching: a Nash equilibrium.']], 'c')] }
        ]
      }
    }
  };

  /* ---------- CODEX ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch8-f' + k + '-' + id, shelf: '8', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Degree', 'DEFINITION', 'The number of edge ends that meet at a place.', T('\\deg(v)'), 'Count the ways in.', 'A network is places (vertices) joined by edges. An edge from a place to itself counts twice.'),
    card(1, 'c2', 'Handshake Lemma', 'THEOREM VAULTED', 'All the degrees together make twice the number of edges.', T('\\sum \\deg(v)=2E'), 'Every edge has two ends.', 'Counting ends edge by edge gives 2E. So the number of odd places is even.'),
    card(1, 'c3', 'Euler Walks', 'THEOREM VAULTED', 'Every edge once: possible for a connected network with 0 or 2 odd places.', T('\\#\\text{odd}\\in\\{0,2\\}'), 'Pairs in, pairs out.', 'Passing through uses two edges, so only the ends of a walk may be odd. Loops can always be spliced to finish the job.', { who: 'Euler, 1736; the splicing proof was completed by Hierholzer, 1873.' }),
    card(2, 'c1', 'Multiplication Principle', 'THEOREM VAULTED', 'Choices made one after another multiply.', T('5\\times 4=20'), 'Branch, then branch.', 'Each of the first choices carries the same number of second choices, so add that number that many times.'),
    card(2, 'c2', 'Choosing', 'THEOREM VAULTED', 'The number of groups of k from n, order ignored.', T('C(n,k)=\\dfrac{n!}{k!\\,(n-k)!}'), 'Count in order, divide out the order.', 'Ordered picks count every group k! times.'),
    card(2, 'c3', 'Play or Sit', 'THEOREM VAULTED', 'Choosing k to play equals choosing n − k to sit.', T('C(n,k)=C(n,n-k)'), 'Two names for one choice.', 'Each group of players matches exactly one group on the bench.'),
    card(2, 'c4', 'Pascal’s Rule', 'THEOREM VAULTED', 'The captain is in or out.', T('C(n,k)=C(n-1,k-1)+C(n-1,k)'), 'Add the two above.', 'Split the groups by whether they contain one fixed skater.', { who: 'Known in India, Persia and China long before Pascal.' }),
    card(3, 'c1', 'Flat Drawing', 'DEFINITION', 'A network drawn so that no edges cross. The regions, outside included, are faces.', T('V,\\ E,\\ F'), 'Count three things.', 'A convex solid gives one: open a face and stretch the rest flat.'),
    card(3, 'c2', 'Euler’s Formula', 'THEOREM VAULTED', 'Corners minus edges plus faces is always two.', T('V-E+F=2'), 'Each new edge pays for itself.', 'Induction on edges: a new edge brings either a new point or a new face.', { who: 'Euler, 1750s; Descartes had a related result earlier.', limits: 'Connected, no crossings. A solid with a hole through it gives a different number.' }),
    card(3, 'c3', 'Only Five', 'THEOREM VAULTED', 'There are exactly five regular solids.', T('\\tfrac1p+\\tfrac1q=\\tfrac12+\\tfrac1E'), 'Corners must have room to fold.', '1/p + 1/q must exceed 1/2 with p and q at least 3: five pairs, and each is built.', { who: 'Euclid, Elements, Book XIII.' }),
    card(4, 'c1', 'Fair Split', 'THEOREM VAULTED', 'Pay each side its chance of winning the games still unplayed.', T('P=\\sum_{j\\ge b}C(n,j)\\,/\\,2^{n}'), 'Count the future.', 'n = a + b − 1 games on paper, all records equally likely.', { who: 'Pascal and Fermat, 1654.', limits: 'Assumes independent games with equal chances.' }),
    card(4, 'c2', 'Game Seven', 'THEOREM VAULTED', 'In a coin series, how often best-of-7 goes the distance.', T('C(6,3)/2^{6}=\\tfrac{5}{16}'), 'Three and three after six.', 'Game 7 happens exactly when the first six games split 3 and 3: 20 records of 64.'),
    card(4, 'c3', 'Birthday Surprise', 'THEOREM VAULTED', 'With 23 people, a shared birthday is slightly more likely than not: about 50.7%.', T('1-\\tfrac{365}{365}\\cdot\\tfrac{364}{365}\\cdots\\tfrac{343}{365}'), 'Count 253 pairs, not 23 people.', 'Multiply the chances that each new person misses all earlier birthdays, then subtract from 1.', { limits: 'Assumes 365 equally likely days.' }),
    card(5, 'c1', 'Conditional Chance', 'DEFINITION', 'The chance of something, counted only among the cases that match what you saw.', T('P(A\\mid B)=\\dfrac{P(A\\text{ and }B)}{P(B)}'), 'Shrink the list to what happened.', 'How you came to see B matters: a host who knows and a host who guesses leave different lists.'),
    card(5, 'c2', 'Switch Wins', 'THEOREM VAULTED', 'With a knowing host, switching wins two times in three.', T('P(\\text{switch})=\\tfrac{2}{3}'), 'Switch wins when you were wrong.', 'The first pick is wrong 2 times in 3, and then the survivor holds the puck.', { who: 'Posed by Steve Selvin, 1975.', limits: 'Host knows, always opens an empty unchosen door, always offers.' }),
    card(5, 'c3', 'The Guessing Host', 'THEOREM VAULTED', 'If the host opens at random and happens to show nothing, the two doors are even.', T('P(\\text{switch})=\\tfrac{1}{2}'), 'Luck teaches less than knowledge.', 'Of 6 equally likely (puck, opened door) cases after your pick, 4 show an empty door: 2 favour staying, 2 switching.'),
    card(6, 'c1', 'Nash Equilibrium', 'DEFINITION', 'A set of choices where nobody can do better by changing alone.', T('\\text{best reply to the others}'), 'Stable is not the same as good.', 'It need not be the best outcome for the group.', { who: 'John Nash, 1950.' }),
    card(6, 'c2', 'Braess Example', 'THEOREM VAULTED', 'Adding a free road can slow every driver.', T('80>65'), 'More road, more jam.', 'In the 4,000-car network every driver takes the tunnel route and none gains by leaving it.', { who: 'Dietrich Braess, 1968.', limits: 'This network. Many new roads do help.' }),
    card(6, 'c3', 'Nash’s Theorem', 'CITED', 'Every game with finitely many players and choices has an equilibrium, if players may randomise.', T('\\text{equilibrium exists}'), 'There is always a balance point.', 'The proof uses a fixed-point theorem beyond this course.', { who: 'John Nash, 1950.' })
  ];

  /* ---------- Margin Notes ---------- */
  function note(id, k, tag, title, html, unlock, req, more) {
    var n = { id: id, shelf: '8', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    Object.keys(more || {}).forEach(function (key) { n[key] = more[key]; });
    return n;
  }
  var records = [
    note('ch8f1-mn1', 1, 'HISTORY', 'The city today', 'Königsberg is now Kaliningrad. War and rebuilding changed the bridges, so the old puzzle lives on paper better than on the river.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch8f2-mn1', 2, 'PARTY TRICK', 'Add a whole row', 'Add any row of Pascal’s triangle and you get a power of 2: each skater is either in or out.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch8f3-mn1', 3, 'PARTY TRICK', 'Twelve pentagons', 'Stitch a ball from pentagons and hexagons, three at a corner, and there are always exactly 12 pentagons. Euler’s formula insists.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch8f4-mn1', 4, 'HISTORY', 'Down 0–3 and back', 'The 1942 Toronto team lost three to Detroit and then won four. The coin model gives such a comeback one chance in sixteen from 0–3.', 'After the lesson', { kind: 'lesson' }),
    note('ch8f5-mn1', 5, 'OPEN THREAD', 'Make your own host', 'Change one rule: the host offers the switch only when your first pick is right. Should you ever switch?', 'After the Forge Job', { kind: 'field' }),
    note('ch8f6-mn1', 6, 'HISTORY', 'Nash’s other game', 'John Nash also invented the board game Hex for himself; Piet Hein had found it a few years earlier. A full Hex board always has a winner.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch8f6-mn2', 6, 'EASTER EGG', 'Coffee cup 8 of 9', 'Beside the history card, going cold in the traffic. The free tunnel did not bring it any sooner.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch8/f6/h' })
  ];

  /* ---------- Scrap Heap ---------- */
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '8'); }; }
  function done(k) { return function (s) { return s.lessonDone(k, '8'); }; }
  var pins = [
    pin(51, 1, 'A patient walker can cross all seven bridges once', 'four lands are odd; a walk allows at most two', '4>2', m(1, 'M1')),
    pin(52, 2, 'Order never matters', 'captain and alternate: 20 ways; a pair with no titles: 10', '5\\times 4=20\\ne 10', m(2, 'M2')),
    pin(53, 3, 'Somewhere there is a fair seven-faced regular die', 'only five kinds of corner have room to fold', '\\tfrac1p+\\tfrac1q>\\tfrac12', done(3)),
    pin(54, 4, 'A series stopped at 3–2 splits 3 to 2', 'the fair split counts games still to come: 3 to 1', '\\tfrac34\\ne\\tfrac35', done(4)),
    pin(55, 5, 'Two doors left means 50/50', 'with a knowing host, switching wins two times in three', '\\tfrac23\\ne\\tfrac12', m(5, 'M1')),
    pin(56, 6, 'A new road can never make anyone slower', 'Iris’s own conjecture: the free tunnel turns 65 minutes into 80', '80>65', m(6, 'M2'))
  ];

  var meta = [
    { k: 1, img: 'assets/art/ch8/f1-thumb.jpg', title: 'Seven Bridges', toy: 'BRIDGE WALKER', job: 'One More Bridge' },
    { k: 2, img: 'assets/art/ch8/f2-thumb.jpg', title: 'Count Without Counting', toy: 'PICK BOARD', job: 'Roll the Lines' },
    { k: 3, img: 'assets/art/ch8/f3-thumb.jpg', title: 'Only Five Perfect Dice', toy: 'POLYHEDRON PRESS', job: 'The Stitched Ball' },
    { k: 4, img: 'assets/art/ch8/f4-thumb.jpg', title: 'The Interrupted Series', toy: 'PASCAL TREE', job: 'Split the Pot' },
    { k: 5, img: 'assets/art/ch8/f5-thumb.jpg', title: 'The Door That Fooled Erdős', toy: 'DOOR SIM', job: 'The Hundred Doors' },
    { k: 6, img: 'assets/art/ch8/f6-thumb.jpg', title: 'BONUS: The Road That Slowed Everyone', toy: 'TRAFFIC NETWORK', job: 'Close the Tunnel' }
  ];
  g.TPF_STAGE_CH8 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
