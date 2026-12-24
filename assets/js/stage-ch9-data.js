/* The Proof Foundry · Shelf IX stage data (M14a): Taming Infinity. Script: docs/CHAPTER-PLAN.md, Shelf IX.
   {{PLAYER}} is filled in at render time. M14b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch9-art.js.
   IX.5 cameo: John von Neumann (approved by Alex Bucur). */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch9/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch9/opening', img: 'assets/art/ch9/ch9-opening.jpg', alt: 'The bright Infinity Hall of the Foundry: a brass bar of shrinking segments on the table, a glowing snowflake under a glass dome, and a long corridor of brass doors; {{PLAYER}} traces the segments, Kit holds a volleyball, Iris stands with folded arms.', cup: false,
    kicker: 'Chapter IX opens', title: 'Taming Infinity', claim: 'Infinity can be tamed, and sized.',
    lines: [
      V('SHELF IX · TAMING INFINITY.'),
      K('Zeno says my serve never reaches the net. First it has to get halfway.'),
      Me('Then halfway from there. He has a point. Does he?'),
      I('Endless steps. Does that mean endless time? Let us add them up.')
    ]
  };
  var closing = {
    img: 'assets/art/ch9/ch9-closing.jpg', alt: 'A Foundry bench at the close of Shelf IX: a glowing snowflake in a round glass case, a brass disc inside a hexagonal frame, and a brass arch holding a large golden triangle with smaller triangles along its curve; Kit proudly holds up a brass medal, {{PLAYER}} stands with folded arms, Iris rests a hand on the arch.',
    kicker: 'Chapter IX closes', title: 'What is still endless?',
    lines: [
      V('SHELF IX · Sums, arches, circles, monsters and hotels.'),
      I('Every infinity here was tamed by naming exactly what it approaches.'),
      Me('And one of them turned out bigger than another.'),
      K('I am still counting the hotel rooms.'),
      I('Which infinity surprised you most, {{PLAYER}}, and why?')
    ]
  };

  function num(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer }; }
  function part(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, frac: true }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'IX.1', title: 'Zeno and the Endless Sum',
      plate: { title: 'Endless Sums and the Geometric Series', stmt: 'The sum of endlessly many terms is the number its partial sums get and stay as close to as you like. For ' + T('-1<r<1') + ', ' + T('1+r+r^2+\\cdots=\\tfrac{1}{1-r}') + '.',
        proof: 'From VI.2: ' + '(1 − r)(1 + r + … + rⁿ) = 1 − rⁿ⁺¹, so the partial sum is (1 − rⁿ⁺¹)/(1 − r). With |r| < 1, rⁿ shrinks to 0, so the partial sums approach 1/(1 − r). The harmonic series is the warning: its terms shrink too, yet each block 1/3 + 1/4, 1/5 + … + 1/8, … exceeds 1/2, so its partial sums pass every bound.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A long brass bar of shrinking segments on a Foundry bench, ending at a small brass net, with a volleyball and a puck; Kit gestures toward the net, {{PLAYER}} points along the segments, Iris watches with folded arms.', [
          K('Halfway. Then half of that. I will be serving forever.'),
          I('Each piece takes half the time of the one before. Add the times.'),
          Me('Half, a quarter, an eighth... the pieces shrink fast.')]), { img: 'assets/art/ch9/f1-thumb.jpg' }),
        panel(1, 'p2', 'A rink line with the puck stopping halfway again and again.', [
          Me('The puck crosses half the line, then half the rest.'),
          K('It never gets there.'),
          I('Watch the gap to the end: 1/2, 1/4, 1/8. What does the gap do?')]),
        panel(1, 'p3', 'A bouncing puck with each bounce half as high.', [
          V('Dropped from 2 m, a puck rebounds to half its height.'),
          Me('Down 2, up 1 and down 1, up a half and down a half...'),
          I('An endless path. Finite or not? Guess before you add.')]),
        panel(1, 'p4', 'The harmonic series in blocks, each block above one half.', [
          K('I add blocks: 1, then 1/2, then 1/3 + 1/4, then four more.'),
          Me('Each block is more than a half.'),
          I('Terms shrinking to zero. Sum climbing past every bound.')]),
        panel(1, 'h', 'A history card: Zeno of Elea and Nicole Oresme.', [
          V('About 450 BCE: Zeno of Elea argues that motion is impossible.'),
          I('About 1350: Nicole Oresme shows the harmonic series grows past every bound.'),
          K('So shrinking is not a promise.')])
      ],
      forge: {
        title: 'The Bouncing Puck', brief: 'A puck drops from 2 m and rebounds to half its height each time. How far does it travel before it rests?',
        hint: 'Count the first fall once, and every later height twice: once up, once down.',
        stars: [['path'], ['quart'], ['harm', 'why']],
        tasks: [
          { q: 'Commit the total path in metres.', parts: [num('path', 'total path (m)', 6)] },
          { q: '★★: commit ' + T('1+\\tfrac14+\\tfrac1{16}+\\cdots') + '.', parts: [part('quart', 'sum', 4 / 3)] },
          { q: '★★★: the harmonic series 1 + 1/2 + 1/3 + …. Its terms shrink to 0. Does it have a finite sum?', parts: [pickOne('harm', 'Pick one.', [['a', 'Yes, shrinking terms always add to a finite sum.'], ['b', 'No: blocks of terms each exceed 1/2, so the sum passes every bound.'], ['c', 'No, because its terms do not shrink.']], 'b'), pickOne('why', 'Which block first passes 2?', [['a', 'The terms up to 1/4.'], ['b', 'The terms up to 1/2.'], ['c', 'It never passes 2.']], 'a')] }
        ]
      }
    },
    2: {
      k: 2, code: 'IX.2', title: 'Archimedes and the Parabola',
      plate: { title: 'Parabola Segment', stmt: 'The segment cut from a parabola by a chord is exactly ' + T('\\tfrac43') + ' of the triangle with the same base whose top touches the parabola at the end of the axis.',
        proof: 'Put the big triangle in: area T. The two leftover pieces are smaller parabola segments. On each, the new triangle has total area T/4 for the pair (coordinates, III). The next layer adds T/16, then T/64. So the segment is T(1 + 1/4 + 1/16 + …) = T · 4/3, by the geometric series of IX.1.' },
      panels: [
        Object.assign(panel(2, 'p1', 'A brass parabolic arch on a Foundry bench holding a large golden triangle with smaller golden triangles along its curve; Kit laughs, {{PLAYER}} points at the top of the arch, Iris watches with folded arms.', [
          A('One triangle in my arch, my friend. The rest is exactly a third of this.'),
          K('A third? The leftovers look smaller than that.'),
          I('Exactly. So prove it.')]), { img: 'assets/art/ch9/f2-thumb.jpg' }),
        panel(2, 'p2', 'The triangle under the arch: base 2, height 1.', [
          Me('Base from −1 to 1, top at the peak. Area 1.'),
          I('Now two pieces remain, one on each side.'),
          Me('Each is a smaller parabola segment. Same problem again.')]),
        panel(2, 'p3', 'Smaller triangles filling the leftover pieces of the arch.', [
          V('Each new layer of triangles adds a quarter of the layer before.'),
          K('A quarter, a sixteenth, a sixty-fourth...'),
          Me('1 + 1/4 + 1/16 + … That is IX.1 again.')]),
        panel(2, 'p4', 'The arch filled with fading gold triangles.', [
          A('Four thirds of my triangle, my friend!'),
          Me('The segment is 4/3.'),
          I('An endless filling, and a finite answer.')]),
        panel(2, 'h', 'A history card: Archimedes of Syracuse.', [
          V('Archimedes of Syracuse found the area of the parabola segment.'),
          I('He used a balance of slices first, then proved it by exhaustion.'),
          K('Exhaustion. I feel that.')])
      ],
      forge: {
        title: 'The Arch Window', brief: 'An arch window follows y = 1 − x² from −1 to 1. The triangle joins (−1, 0), (0, 1) and (1, 0).',
        hint: 'Find the triangle first. The arch is 4/3 of it.',
        stars: [['tri'], ['seg'], ['tall', 'why']],
        tasks: [
          { q: 'Commit the area of the triangle.', parts: [num('tri', 'triangle area', 1)] },
          { q: '★★: commit the area of the arch segment.', parts: [part('seg', 'segment area', 4 / 3)] },
          { q: '★★★: a taller arch, y = 4 − x² from −2 to 2. Its triangle has area 8.', parts: [part('tall', 'taller segment area', 32 / 3), pickOne('why', 'Why is the ratio still 4/3?', [['a', 'Stretching sideways and up scales every triangle by the same factor.'], ['b', 'Because 32/3 is bigger than 4/3.'], ['c', 'It is not: taller arches have a different ratio.']], 'a')] }
        ]
      }
    },
    3: {
      k: 3, code: 'IX.3', title: 'Squeezing π',
      plate: { title: 'π, the Circle and the Sphere', stmt: T('3\\tfrac{10}{71}<\\pi<3\\tfrac17') + ' from the 96-gons. Circle area ' + T('\\pi r^2') + '; sphere volume ' + T('\\tfrac43\\pi r^3') + '; sphere area ' + T('4\\pi r^2') + '.',
        proof: 'Trap the circle between an inscribed and a circumscribed polygon and double the sides: the perimeters close in on the circumference, so π is squeezed. Thin wedges of the circle rearrange into a rectangle r by πr. For the sphere: at every height a hemisphere slice equals a cylinder-minus-cone slice (the Slice Principle, an IOU), so the hemisphere is πr³ − πr³/3. Thin pyramids from the centre give V = rS/3, hence S = 4πr².' },
      panels: [
        Object.assign(panel(3, 'p1', 'A round brass disc inside a square brass frame on a round Foundry table, with brass polygon rings beside it; Kit holds up a brass hexagon, {{PLAYER}} adjusts the disc, Iris watches with folded arms.', [
          I('Trap the circle between two polygons and tighten.'),
          K('A hexagon inside, a square outside. Done?'),
          Me('That gives 3 < π < 4. True, and sloppy.')]), { img: 'assets/art/ch9/f3-thumb.jpg' }),
        panel(3, 'p2', 'A circle cut into thin wedges.', [
          Me('Cut the circle into thin wedges and lay them out.'),
          I('What shape do they nearly make?'),
          Me('A rectangle: r tall and half the circumference wide.')]),
        panel(3, 'p3', 'A dome to be painted.', [
          V('A dome: half a sphere, radius 10 m.'),
          K('Paint is sold by the litre. How much dome is there?'),
          I('First find the sphere’s skin, then halve it.')]),
        panel(3, 'p4', 'A sphere nested inside a cylinder.', [
          A('Sphere in cylinder, my friend. Carve it on my tomb.'),
          Me('Volumes 2 to 3. The sphere is two thirds of the cylinder.'),
          I('Archimedes counted this his finest result.')]),
        panel(3, 'h', 'A history card: Cicero and the palimpsest.', [
          V('75 BCE: Cicero found Archimedes’s neglected tomb, sphere in cylinder.'),
          I('A copy of his work was scraped off and reused as a prayer book.'),
          V('Heiberg read much of it in 1906; imaging after 1998 recovered more.')])
      ],
      forge: {
        title: 'Paint the Dome', brief: 'A hemisphere dome of radius 10 m. Paint covers 10 m² per litre.',
        hint: 'The sphere’s skin is 4πr². A dome is half of it.',
        stars: [['area'], ['litres'], ['rink', 'why']],
        tasks: [
          { q: 'Commit the dome area in units of π (m²).', parts: [num('area', 'dome area / π', 200)] },
          { q: '★★: how many whole litres must be bought?', parts: [num('litres', 'litres', 63)] },
          { q: '★★★: the face-off circle has radius 15 ft. Commit its area in units of π (ft²), and the sphere fact.', parts: [num('rink', 'circle area / π', 225), pickOne('why', 'The sphere fills what part of its snug cylinder?', [['a', 'Half.'], ['b', 'Two thirds.'], ['c', 'Three quarters.']], 'b')] }
        ]
      }
    },
    4: {
      k: 4, code: 'IX.4', title: 'Monsters with Finite Area',
      plate: { title: 'The Koch Snowflake', stmt: 'Each step multiplies the perimeter by ' + T('\\tfrac43') + ', so it passes every bound; the area tends to ' + T('\\tfrac85') + ' of the starting triangle.',
        proof: 'Each edge becomes four edges of a third the length: perimeter × 4/3 per step. Step k adds 3 · 4ᵏ⁻¹ triangles, each of area A/9ᵏ, so it adds A/3 · (4/9)ᵏ⁻¹. The total is A[1 + (1/3)/(1 − 4/9)] = 8A/5, by IX.1.' },
      panels: [
        Object.assign(panel(4, 'p1', 'A glowing brass snowflake inside a round glass dome on a Foundry bench, with brass triangles beside it; Kit points at the snowflake, {{PLAYER}} holds a brass triangle, Iris watches with folded arms.', [
          I('Start with a triangle. On every edge, raise a smaller triangle.'),
          K('Pretty. And pointy.'),
          Me('Every step, each edge becomes four. The edge keeps growing.')]), { img: 'assets/art/ch9/f4-thumb.jpg' }),
        panel(4, 'p2', 'The snowflake held inside a small round case.', [
          Me('And yet it fits inside this small round case.'),
          K('Endless edge in a finite case?'),
          I('Edge and area are different measurements. Watch both.')]),
        panel(4, 'p3', 'An endless border ribbon unspooling.', [
          K('I unspool ribbon around the border. It never runs out.'),
          Me('Perimeter 3, 4, 16/3, 64/9... times 4/3 each step.'),
          I('Past every bound. The ribbon is endless.')]),
        panel(4, 'p4', 'A triangle lamp full of holes.', [
          V('Sierpiński, 1915: cut out the middle triangle, again and again.'),
          Me('Holes inside holes. The odd entries of Pascal’s triangle.'),
          I('Area shrinks to nothing; the outline grows without end.')]),
        panel(4, 'h', 'A history card: Koch and Sierpinski.', [
          V('1904: Helge von Koch describes the snowflake curve.'),
          V('1915: Wacław Sierpiński describes his triangle.'),
          I('Coastlines behave like this: smaller rulers find more length.')])
      ],
      forge: {
        title: 'Three Steps', brief: 'A snowflake starts as a triangle of side 1 and area 1 unit. Take three steps.',
        hint: 'Perimeter × 4/3 per step. Each step adds (1/3)(4/9)ᵏ⁻¹ of the start.',
        stars: [['per'], ['area'], ['klim', 'why']],
        tasks: [
          { q: 'Commit the perimeter after 3 steps.', parts: [part('per', 'perimeter', 64 / 9)] },
          { q: '★★: commit the area after 3 steps, as a multiple of the start.', parts: [part('area', 'area / start', 376 / 243)] },
          { q: '★★★: the area after endlessly many steps, and why it is finite.', parts: [part('klim', 'limit area / start', 8 / 5), pickOne('why', 'Why does the area stay finite while the edge does not?', [['a', 'Each step adds a quarter of the step before in area, and 4/9 < 1.'], ['b', 'Each step multiplies the area by 4/3.'], ['c', 'The area never changes.']], 'a')] }
        ]
      }
    },
    5: {
      k: 5, code: 'IX.5', title: 'Hilbert’s Hotel and Cantor’s Diagonal',
      plate: { title: 'Same Size, and the Diagonal', stmt: 'Two sets have the same size when there is a perfect pairing between them. The decimals between 0 and 1 cannot be listed.',
        proof: 'Evens match whole numbers: pair n with 2n. Hotel: move room n to n + 1 and room 1 is free; for a bus of endlessly many, move room n to 2n and newcomer k takes room 2k − 1. Diagonal: suppose a list held every decimal. Build a number whose n-th digit differs from the n-th digit of the n-th entry, using only 4s and 5s so no double spellings (like 0.4999… = 0.5000…) arise. It differs from every entry, so it is missing from the list.' },
      panels: [
        Object.assign(panel(5, 'p1', 'A long warm hotel corridor lined with brass-framed doors with blank plates, receding into golden light; Kit stands with arms crossed, {{PLAYER}} looks down the corridor, Iris holds the handle of an open door.', [
          V('The hotel is full. Every room has a guest. A new guest arrives.'),
          K('Full means full. Sorry.'),
          I('Full for a finite hotel. Count the rooms here.')]), { img: 'assets/art/ch9/f5-thumb.jpg' }),
        panel(5, 'p2', 'Guests shifting one door along the corridor.', [
          Me('Ask every guest to move one room up: room n to n + 1.'),
          K('Nobody is evicted?'),
          I('Where did the last guest go?'),
          Me('There is no last guest.')]),
        panel(5, 'p3', 'A diagonal slashed through a table of digits.', [
          V('Now a bus with endlessly many new guests. And then a list of all decimals.'),
          Me('I slash a diagonal: change the n-th digit of the n-th entry.'),
          I('The new number differs from every row. So is the list complete?')]),
        panel(5, 'p4', 'Nested empty boxes: numbers built from the empty set.', [
          V('John von Neumann, 1923: numbers built from nothing.'),
          Me('{} is 0. {0} is 1. {0, 1} is 2. Each next number is all the ones before it.'),
          I('Every room number in the hotel, built from the empty set.')]),
        panel(5, 'h', 'A history card: Cantor, Kronecker and Hilbert’s hotel.', [
          V('Cantor, 1874 and 1891: some infinities are bigger than others.'),
          I('Kronecker fiercely resisted this style of mathematics.'),
          V('Hilbert described his hotel in 1924; Gamow made it famous in 1947.')], true)
      ],
      forge: {
        title: 'Make Room', brief: 'Hilbert’s hotel is full. First one new guest arrives; later a bus with endlessly many.',
        hint: 'Nobody may be evicted, and every guest needs exactly one room.',
        stars: [['one'], ['bus', 'new'], ['diag', 'why']],
        tasks: [
          { q: 'One new guest. Room n moves to which room?', parts: [pickOne('one', 'Pick the rule.', [['a', 'n + 1'], ['b', '2n'], ['c', 'n − 1']], 'a')] },
          { q: '★★: a bus of endlessly many. Room n moves to which room, and newcomer k takes which room?', parts: [pickOne('bus', 'Old guest in room n moves to', [['a', '2n'], ['b', 'n + 1'], ['c', 'n²']], 'a'), pickOne('new', 'Newcomer k takes room', [['a', '2k'], ['b', '2k − 1'], ['c', 'k + 1']], 'b')] },
          { q: '★★★: the diagonal number. Why use only 4s and 5s?', parts: [pickOne('why', 'Pick the reason.', [['a', 'To avoid two spellings of one number, such as 0.4999… = 0.5000…'], ['b', 'Because 4 and 5 are lucky.'], ['c', 'Because other digits cannot be changed.']], 'a'), pickOne('diag', 'The new number is missing from the list because', [['a', 'it differs from row n in digit n, for every n.'], ['b', 'it is bigger than every row.'], ['c', 'lists cannot hold decimals.']], 'a')] }
        ]
      }
    }
  };

  /* ---------- CODEX ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch9-f' + k + '-' + id, shelf: '9', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Endless Sum', 'DEFINITION', 'The number the partial sums get and stay as close to as you like.', T('s=\\lim_{n\\to\\infty}s_n'), 'Where the running total settles.', 'If no such number exists, the series diverges.'),
    card(1, 'c2', 'Geometric Series', 'THEOREM VAULTED', 'Start at 1 and multiply by r each time: the sum is 1/(1 − r).', T('1+r+r^2+\\cdots=\\tfrac1{1-r}'), 'Only when r is between −1 and 1.', 'The partial sum is (1 − rⁿ)/(1 − r), and rⁿ shrinks to 0.', { limits: 'Needs −1 < r < 1.', who: 'Finite geometric sum: VI.2.' }),
    card(1, 'c3', 'Harmonic Series', 'THEOREM VAULTED', 'Terms shrink to 0, yet the sum passes every bound.', T('1+\\tfrac12+\\tfrac13+\\cdots=\\infty'), 'Blocks each beat one half.', 'Group 1/3 + 1/4, 1/5 + … + 1/8, …; each group exceeds 1/2.', { who: 'Nicole Oresme, about 1350.' }),
    card(1, 'c4', 'Zeno’s Paradox', 'HISTORY', 'To arrive you must first go halfway, endlessly often.', T('\\tfrac12+\\tfrac14+\\tfrac18+\\cdots=1'), 'Endless pieces, finite total.', 'The times shrink as fast as the distances.', { who: 'Zeno of Elea, about 450 BCE.' }),
    card(2, 'c1', 'Parabola Segment', 'THEOREM VAULTED', 'A parabola segment is 4/3 of its triangle.', T('\\text{segment}=\\tfrac43\\,T'), 'Fill it with triangles.', 'Each layer adds a quarter of the one before.', { who: 'Archimedes of Syracuse.' }),
    card(2, 'c2', 'Quarter Layers', 'THEOREM VAULTED', 'The new triangles on both sides add a quarter of the previous layer.', T('T+\\tfrac T4+\\tfrac T{16}+\\cdots'), 'Halve the base, quarter the area, twice.', 'Coordinates from III give the ratio exactly.'),
    card(2, 'c3', 'Exhaustion', 'DEFINITION', 'Prove an area by trapping it between shapes that close in.', T('\\text{inside}\\le\\text{area}\\le\\text{outside}'), 'Squeeze from both sides.', 'Archimedes’s method, also used for π.'),
    card(3, 'c1', 'π Bounds', 'THEOREM VAULTED', 'Archimedes squeezed π between 3 10/71 and 3 1/7.', T('3\\tfrac{10}{71}<\\pi<3\\tfrac17'), 'Polygons inside and outside, 96 sides.', 'An exact square-root recurrence doubles the sides each time.', { who: 'Archimedes.' }),
    card(3, 'c2', 'Circle Area', 'THEOREM VAULTED', 'Thin wedges rearrange into a rectangle r by πr.', T('A=\\pi r^2'), 'Unroll the circle.', 'The wedges approach a rectangle of height r and width πr.'),
    card(3, 'c3', 'Sphere Volume', 'THEOREM VAULTED', 'A sphere is two thirds of its snug cylinder.', T('V=\\tfrac43\\pi r^3'), 'Equal slices, equal volume.', 'At every height a hemisphere slice equals a cylinder-minus-cone slice.', { limits: 'Rests on the Slice Principle (IOU).' }),
    card(3, 'c4', 'Sphere Area', 'THEOREM VAULTED', 'The sphere’s skin is four great circles.', T('S=4\\pi r^2'), 'Thin pyramids fill the ball.', 'Thin pyramids give V = rS/3.', { stack: 'Girard (V.4) rests on this.' }),
    card(4, 'c1', 'Koch Snowflake', 'THEOREM VAULTED', 'Endless edge, finite area.', T('P_n=3\\left(\\tfrac43\\right)^n,\\quad A\\to\\tfrac85 A_0'), 'Times 4/3 each step.', 'Each step adds (1/3)(4/9)ᵏ⁻¹ of the start.', { who: 'Helge von Koch, 1904.' }),
    card(4, 'c2', 'Sierpinski Triangle', 'THEOREM VAULTED', 'Cut out the middle triangle, again and again; the area left tends to 0.', T('A_n=\\left(\\tfrac34\\right)^n A_0'), 'Three quarters remain each time.', 'The odd entries of Pascal’s triangle draw it.', { who: 'Wacław Sierpiński, 1915.' }),
    card(4, 'c3', 'Coastlines', 'BONUS', 'Smaller rulers find more coastline.', T('\\text{length grows as the ruler shrinks}'), 'A fractal in nature.', 'Stack link: Run the Planet.'),
    card(5, 'c1', 'Same Size', 'DEFINITION', 'Two sets have the same size when there is a perfect pairing between them.', T('n\\leftrightarrow 2n'), 'Pair them up, none left over.', 'The evens pair with all whole numbers.'),
    card(5, 'c2', 'Hilbert’s Hotel', 'THEOREM VAULTED', 'A full hotel with endlessly many rooms can take one more guest, or endlessly many.', T('n\\to n+1,\\qquad n\\to 2n'), 'Shift everyone along.', 'For a bus, old guests take even rooms; newcomers take odd rooms.', { who: 'David Hilbert, 1924 lecture; George Gamow, 1947.' }),
    card(5, 'c3', 'Cantor’s Diagonal', 'THEOREM VAULTED', 'The decimals between 0 and 1 cannot be put in a list.', T('d_n\\ne a_{nn}'), 'Defeat every row at its own digit.', 'Build a number differing from row n in digit n, using only 4s and 5s.', { who: 'Georg Cantor, 1891.' }),
    card(5, 'c4', 'Numbers from Nothing', 'BONUS', 'Each number is the set of all the numbers before it.', T('0=\\{\\},\\ 1=\\{0\\},\\ 2=\\{0,1\\}'), 'Nested empty boxes.', 'John von Neumann, 1923. He later shaped game theory and, with others, the stored-program computer.')
  ];

  /* ---------- Margin Notes ---------- */
  function note(id, k, tag, title, html, unlock, req, more) {
    var n = { id: id, shelf: '9', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    Object.keys(more || {}).forEach(function (key) { n[key] = more[key]; });
    return n;
  }
  var records = [
    note('ch9f1-mn1', 1, 'PARTY TRICK', '0.999… = 1', 'Nine tenths, plus nine hundredths, and so on: a geometric series with r = 1/10 summing to exactly 1.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch9f2-mn1', 2, 'HISTORY', 'A balance of slices', 'Archimedes first found the parabola area by weighing slices on a balance, then proved it rigorously.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch9f3-mn1', 3, 'HISTORY', 'The tomb', 'Cicero found Archimedes’s neglected tomb in 75 BCE by the sphere and cylinder carved on it.', 'After the lesson', { kind: 'lesson' }),
    note('ch9f4-mn1', 4, 'OPEN THREAD', 'How long is a coast?', 'Measure a coastline with smaller and smaller rulers and the length keeps growing. How long is it really?', 'After the Forge Job', { kind: 'field' }),
    note('ch9f5-mn1', 5, 'COLD CASE', 'More irrationals than fractions', 'The fractions can be listed; the decimals cannot. So there are more irrationals than fractions: the cold case from I.3, paid.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch9f5-mn2', 5, 'BONUS: HISTORY', 'Galois and Noether', 'Évariste Galois died at 20 in 1832. Emmy Noether, 1918: every symmetry of this kind has a conservation law.', 'After the lesson', { kind: 'lesson' }),
    note('ch9f5-mn3', 5, 'EASTER EGG', 'Coffee cup 9 of 9', 'Beside the history card, under the open dome. Nine cups: the Proof Log egg is ready.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch9/f5/h' })
  ];

  /* ---------- Scrap Heap ---------- */
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '9'); }; }
  function done(k) { return function (s) { return s.lessonDone(k, '9'); }; }
  var pins = [
    pin(57, 1, 'Shrinking terms always give a finite sum', 'the harmonic terms shrink to 0, yet the sum passes every bound', '1+\\tfrac12+\\tfrac13+\\cdots=\\infty', m(1, 'M3')),
    pin(58, 2, 'A curved area needs curved pieces', 'triangles alone fill the segment: exactly 4/3 of the first', '\\tfrac43', done(2)),
    pin(59, 3, 'A sphere fills three quarters of its snug cylinder', 'equal slices show two thirds', '\\tfrac23\\ne\\tfrac34', done(3)),
    pin(60, 4, 'A finite area means a finite edge', 'the snowflake fits in a small case, yet its edge passes every bound', '\\left(\\tfrac43\\right)^n\\to\\infty', done(4)),
    pin(61, 5, 'A full hotel cannot take another guest', 'room n moves to n + 1 and room 1 is free', 'n\\to n+1', m(5, 'M1'))
  ];

  var meta = [
    { k: 1, img: 'assets/art/ch9/f1-thumb.jpg', title: 'Zeno and the Endless Sum', toy: 'INFINITY SCRUBBER', job: 'The Bouncing Puck' },
    { k: 2, img: 'assets/art/ch9/f2-thumb.jpg', title: 'Archimedes and the Parabola', toy: 'TRIANGLE STACKER', job: 'The Arch Window' },
    { k: 3, img: 'assets/art/ch9/f3-thumb.jpg', title: 'Squeezing π', toy: 'POLYGON SQUEEZE', job: 'Paint the Dome' },
    { k: 4, img: 'assets/art/ch9/f4-thumb.jpg', title: 'Monsters with Finite Area', toy: 'KOCH STEPPER', job: 'Three Steps' },
    { k: 5, img: 'assets/art/ch9/f5-thumb.jpg', title: 'Hilbert’s Hotel and Cantor’s Diagonal', toy: 'HOTEL SHUFFLER', job: 'Make Room' }
  ];
  g.TPF_STAGE_CH9 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
