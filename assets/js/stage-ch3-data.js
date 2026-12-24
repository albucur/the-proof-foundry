/* The Proof Foundry · Shelf III stage data (M8a): Line Meets Circle. Script: docs/CHAPTER-PLAN.md, Shelf III.
   {{PLAYER}} is filled in at render time. M8b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch3-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch3/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch3/opening', img: 'assets/art/ch3/ch3-opening.jpg', alt: 'The bright Coordinate bay of the Foundry: Kit holds a brass compass, {{PLAYER}} rests a hand on a brass rail that crosses an upright brass ring, Iris watches with folded arms.', cup: false,
    kicker: 'Chapter III opens', title: 'Line Meets Circle', claim: 'Every system is a picture.',
    lines: [
      V('SHELF III · LINE MEETS CIRCLE.'),
      K('I solved it with letters. Iris solved it with a drawing. We disagree.'),
      I('Do we? Read me your answer.'),
      K('x is 3.'),
      I('Mine says x is 4.'),
      Me('What if you are both right, and both unfinished?')
    ]
  };
  var closing = {
    img: 'assets/art/ch3/ch3-closing.jpg', alt: 'The Coordinate bay in warm light: Iris, {{PLAYER}} and Kit at the bench beside a brass ring crossed by a brass rail and a sand tray with a circle drawn in it.',
    kicker: 'Chapter III closes', title: 'Which one saw it first?',
    lines: [
      V('SHELF III · Four plates. One picture, two languages.'),
      I('Letters or pictures?'),
      Me('The picture tells me how many. The letters tell me exactly where.'),
      A('And where they meet, my young friend, I once drew in sand.'),
      K('Can a line cross a circle three times if I push really hard?'),
      I('Ask the discriminant, not your arm.'),
      V('Next shelf: one clever line. Which line would you add, {{PLAYER}}, and why that one?')
    ]
  };

  function num(id, label, answer, tol) { var p = { id: id, type: 'num', label: label, answer: answer }; if (tol) p.tol = tol; return p; }
  function frac(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, tol: 0.006, frac: true }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'III.1', title: 'Two Pictures, One Problem',
      plate: { title: 'Two Views Agree',
        stmt: 'A pair ' + T('(x,y)') + ' solves a system exactly when it lies on every graph of the system.',
        proof: 'A graph is by definition the set of pairs that satisfy its equation. For ' + T('x+y=7,\\;x^2+y^2=25') + ': ' + T('(x+y)^2=x^2+y^2+2xy') + ' gives ' + T('xy=12') + ', so x and y are the roots of ' + T('t^2-7t+12') + '. Only (3, 4) and (4, 3).' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'Two boards side by side, one chalk and one brass, each showing a circle crossed by a line; Kit points, {{PLAYER}} compares, Iris watches dryly.', [
          V('x + y = 7 and x² + y² = 25.'),
          K('I can see it. It’s 3 and 4!'),
          I('Seeing is one answer. How many are there?'),
          Me('Kit is right. I’m not sure he’s done.')]), { img: 'assets/art/ch3/f1-thumb.jpg' }),
        panel(1, 'p2', 'Two pucks marked (3, 4) and (4, 3) on a coordinate grid with dashed guide lines.', [
          V('Two skaters, tracked by two brass lenses. Each gets a pair of numbers.'),
          K('So a place is just… two numbers?'),
          Me('Across first, then up. Then the rink is algebra.'),
          I('And (3, 4) is not (4, 3). Ask either skater.')]),
        panel(1, 'p3', 'The line-and-circle drawing laid beside the letter working.', [
          Me('Draw both equations on one grid. Where they cross, both are true.'),
          I('And where they don’t cross?'),
          Me('Then at least one is false there.'),
          K('My letters and your picture are the same thing wearing two jerseys.')]),
        panel(1, 'p4', 'A gold line piercing a chalk circle at two glowing points.', [
          I('One. Two. Count with me.'),
          K('Two fingers. Fine. I found one finger.'),
          Me('A line can’t bend back for a third.'),
          I('Is that a proof, or a feeling?')]),
        panel(1, 'h', 'A history card: Descartes, Fermat and the legend of the fly.', [
          V('France, 1630s. René Descartes and Pierre de Fermat each find coordinate geometry, independently.'),
          K('And the fly! Descartes watched a fly on his ceiling.'),
          I('LEGEND. Charming, and late.'),
          Me('Keep the grid. Flag the fly.')])
      ],
      forge: {
        title: 'Two Skaters',
        brief: 'Kit’s tracker says two skaters’ coordinates (in metres) add to 17 and their squares add to 169.',
        hint: 'Square the sum first: 17² holds both squares and two copies of the product.',
        stars: [['prod'], ['lo', 'hi'], ['why']],
        tasks: [
          { q: 'Without solving first, commit the product of the two coordinates.', parts: [num('prod', 'product', 60)] },
          { q: 'Now the positions. Either order is a position; give the two numbers.', parts: [num('lo', 'smaller number, m', 5), num('hi', 'larger number, m', 12)] },
          { q: 'Why is there no third position?', parts: [tiles('why', 'Tap the reason in order.', [['a', 'the sum is 17 and the product is 60,'], ['b', 'so both are roots of t² − 17t + 60,'], ['c', 'and a quadratic has at most two roots.'], ['x', 'the tracker only has two lenses,'], ['y', 'so 5 and 12 is the only order.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    2: {
      k: 2, code: 'III.2', title: 'Squares That Slide',
      plate: { title: 'Pythagoras · Distance Formula',
        stmt: 'In a right triangle ' + T('a^2+b^2=c^2') + '. Between two points ' + T('d^2=(\\Delta x)^2+(\\Delta y)^2') + '.',
        proof: 'Four copies of the triangle in a square of side ' + T('a+b') + ' leave either ' + T('c^2') + ' or ' + T('a^2+b^2') + ': same frame, same triangles, same leftover. The tilted hole is a square because the two acute angles add to 90° (IOU: the angle sum, repaid in IV.1). BONUS: the converse also holds: if ' + T('a^2+b^2=c^2') + ', the angle opposite c is right.' },
      panels: [
        Object.assign(panel(2, 'p1', 'Brass square frames on a sliding track beside a brass triangle and a sand tray; Iris watches, {{PLAYER}} slides a square, Kit draws in the sand.', [
          A('…and so with a long enough lever one might… Ah. A guest. Hello, {{PLAYER}}.'),
          K('Who’s the man with the sandbox?'),
          I('Archie. He was mid-sentence before you were born.'),
          A('Three squares on a right triangle. Move two into one. No stretching.')]), { img: 'assets/art/ch3/f2-thumb.jpg' }),
        panel(2, 'p2', 'Two squares partway through a shear toward the big square below.', [
          Me('I push the top edge along its track. The shape leans.'),
          I('Did the area change?'),
          Me('Same base, same height. Like a deck of cards leaning.'),
          A('Shear, shear, slide. Euclid would nod.')]),
        panel(2, 'p3', 'A rail at y = 1 below two player positions A and B.', [
          V('A camera goes on a rink rail. Equal distance to two players.'),
          K('Put it in the middle. Obviously.'),
          I('The middle of what?'),
          Me('Of the distances. So I need a way to measure them.')]),
        panel(2, 'p4', 'Four right triangles in the corners of a square, leaving a tilted square hole.', [
          V('The Gougu puzzle: four equal triangles on the floor.'),
          K('The hole is crooked.'),
          Me('Slide the triangles. The hole changes shape, not size.'),
          I('Say why, and it goes on your shelf.')]),
        panel(2, 'h', 'A history card: Babylonian scribes, the Zhoubi Suanjing and Euclid.', [
          V('Babylonian scribes used the numbers more than a thousand years before Pythagoras was born.'),
          V('China proves the Gougu rule; Alexandria’s Euclid proves it by shearing.'),
          A('Many hands. I borrow from all of them.'),
          K('Whose cup is that up there?')], true)
      ],
      forge: {
        title: 'The Camera on the Rail',
        brief: 'Cameras see two players at A(2, 3) and B(10, 7), in metres. Mount one camera on the rail y = 1 at equal distance from both.',
        hint: 'Put the camera at (x, 1) and set the two squared distances equal. The x² terms cancel.',
        stars: [['cx'], ['d'], ['why']],
        tasks: [
          { q: 'Where on the rail? Commit x.', parts: [num('cx', 'camera x, m', 8)] },
          { q: 'How far is each player? Two decimals are enough.', parts: [num('d', 'distance, m', 6.32, 0.006)] },
          { q: '★★★: why does every equal-distance point satisfy 2x + y = 17?', parts: [tiles('why', 'Tap the reason in order.', [['a', '(x−2)² + (y−3)² = (x−10)² + (y−7)²'], ['b', 'x² and y² cancel on both sides,'], ['c', 'leaving 16x + 8y = 136,'], ['e', 'so 2x + y = 17.'], ['x', 'the camera must be halfway along the rail,'], ['z', 'x = 6 and y = 5, always.']], ['a', 'b', 'c', 'e'])] }
        ]
      }
    },
    3: {
      k: 3, code: 'III.3', title: 'The Kissing Point',
      plate: { title: 'Circle Equation · Tangency Is a Double Root',
        stmt: T('x^2+y^2=r^2') + ' is the circle of radius r. The line ' + T('x+y=s') + ' touches it exactly once exactly when ' + T('s=\\pm r\\sqrt2') + '.',
        proof: T('x^2+y^2=r^2') + ' is Pythagoras said about every point. Substituting ' + T('y=s-x') + ' gives ' + T('2x^2-2sx+s^2-r^2=0') + ' with discriminant ' + T('4(2r^2-s^2)') + ': zero means one double root.' },
      panels: [
        Object.assign(panel(3, 'p1', 'A brass lamp throws a beam of light across a face-off circle on the ice; {{PLAYER}} works the lamp, Kit looks on puzzled, Iris watches with folded arms.', [
          V('A beam of light slides toward the face-off circle.'),
          K('Two touches. Two. Two.'),
          V('Then none.'),
          Me('Is there a moment with exactly one?')]), { img: 'assets/art/ch3/f3-thumb.jpg' }),
        panel(3, 'p2', 'The two crossing points merged into one bright point.', [
          Me('The dots walk toward each other… and become one.'),
          K('One dot ate the other.'),
          I('What does the algebra call that?'),
          Me('A double root. The discriminant is exactly zero.')]),
        panel(3, 'p3', 'A radius drawn to the touching point, square to the tangent line.', [
          A('Here, my friend. Tap it. The radius arrives square to the line.'),
          K('How does it know?'),
          A('It is the shortest road from the centre. Shortest roads arrive square.'),
          I('Nice. Now count the roots anyway.')]),
        panel(3, 'p4', 'A grid of cones with an up-and-across route and a dashed straight line.', [
          V('Inline-skate drill in the courtyard: cones at right angles.'),
          K('I can only go up and across. My circle is broken.'),
          I('Not broken. A different distance.'),
          Me('Then say which distance before you say “circle”.')]),
        panel(3, 'h', 'A history card: Euclid, Minkowski and Menger.', [
          V('Euclid, Book III: a tangent meets the radius at a right angle.'),
          V('Minkowski studied the up-and-across distance around 1900. Menger popularised “taxicab” in the 1950s.'),
          K('So my broken circle has a pedigree.'),
          I('It has a BONUS label. Don’t get ideas.')])
      ],
      forge: {
        title: 'The Face-off Circle',
        brief: 'The circle has radius 15 ft, centre at the origin. A skater crosses on the line y = 9.',
        hint: 'On y = 9, x² = 15² − 9². The path runs from −x to +x.',
        stars: [['chord'], ['s'], ['why']],
        tasks: [
          { q: 'How long is the skater’s path inside the circle?', parts: [num('chord', 'length, ft', 24)] },
          { q: '★★: for the family x + y = s, commit the positive grazing value. Two decimals.', parts: [num('s', 'grazing s', 21.21, 0.006)] },
          { q: 'Why is that the only positive value?', parts: [tiles('why', 'Tap the reason in order.', [['a', 'substitute y = s − x,'], ['b', 'one contact means discriminant zero:'], ['c', '4(2·15² − s²) = 0,'], ['e', 'so s = 15√2.'], ['x', 'every line near the circle touches it,'], ['y', 'so s = 30.']], ['a', 'b', 'c', 'e'])] }
        ]
      }
    },
    4: {
      k: 4, code: 'III.4', title: 'The Graph Press',
      plate: { title: 'Every Parabola Is y = x² in Disguise',
        stmt: 'For ' + T('a\\ne 0') + ': ' + T('ax^2+bx+c=a(x-h)^2+k') + ' with ' + T('h=-\\dfrac{b}{2a}') + '.',
        proof: 'Fill the missing corner (II.2 again): ' + T('a(x-h)^2+c-ah^2') + '. And ' + T('y=f(x-h)+k') + ' moves the graph of f right h and up k, because the new machine does at x what f did at ' + T('x-h') + '.' },
      panels: [
        Object.assign(panel(4, 'p1', 'A brass graph press with a parabolic arch; {{PLAYER}} turns the crank, Kit gestures, Iris thinks, and a video wall behind shows three glowing parabolic puck trails.', [
          V('Three slap-shot arcs on the video wall.'),
          A('They are the same parabola wearing different coats.'),
          K('Different sizes. Different places. Different!'),
          I('Undress one, then argue.')]), { img: 'assets/art/ch3/f4-thumb.jpg' }),
        panel(4, 'p2', 'A function machine beside a parabola shifted right and down.', [
          Me('I crank h and the whole curve walks sideways.'),
          V('x goes in. Subtract h. Square. Stretch by a. Add k.'),
          I('What can go in?'),
          Me('Any x. What comes out has a floor, or a ceiling.')]),
        panel(4, 'p3', 'A parabola pressed exactly onto a peak at (4, 4).', [
          A('There! It lies on the trail. Not near. On.'),
          Me('Peak first, then one stretch to hit the start.'),
          K('Two numbers for the peak, one for the squash.'),
          I('Three numbers. Every parabola. Remember who told you.')]),
        panel(4, 'p4', 'A parabola moved to the right by three.', [
          K('f(x − 3). Minus three. So it goes left.'),
          Me('Its zero happens when x − 3 is zero.'),
          Me('That’s x = 3. It went right.'),
          I('Kit is riding the press backwards again.')]),
        panel(4, 'h', 'A history card: Apollonius and Galileo.', [
          V('Apollonius of Perga, about 200 BCE, gives the parabola its name.'),
          V('Galileo, 1638: with air ignored, a thrown body follows one.'),
          K('So every slap shot is ancient Greek.'),
          I('Every slap shot with no air in it.')])
      ],
      forge: {
        title: 'Match the Arcs',
        brief: 'Flight modelled as a parabola, air ignored. Distances in metres. All three arcs start at (0, 0). Write fractions like -1/3.',
        hint: 'Start from y = a(x − h)² + k with the peak. Then make (0, 0) work to find a.',
        stars: [['aa', 'ya'], ['ab', 'lb'], ['ac', 'lc']],
        tasks: [
          { q: 'Arc A, peak (6, 3): y = a(x − 6)² + 3. Commit a, then the height at x = 10.', parts: [frac('aa', 'a for arc A', -1 / 12), frac('ya', 'height at x = 10, m', 5 / 3)] },
          { q: 'Arc B, peak (4, 4). Commit a and where it lands.', parts: [frac('ab', 'a for arc B', -0.25), num('lb', 'lands at x =', 8)] },
          { q: 'Arc C, peak (5, 2.5). Commit a and where it lands.', parts: [frac('ac', 'a for arc C', -0.1), num('lc', 'lands at x =', 10)] }
        ]
      }
    }
  };

  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch3-f' + k + '-' + id, shelf: '3', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Two Views Agree', 'THEOREM VAULTED', 'A pair solves a system exactly when it lies on every graph.', T('x+y=7,\\;x^2+y^2=25'), 'Two lit points: (3, 4) and (4, 3).', 'A graph is the set of solutions of its equation, so common points and common solutions are the same set.'),
    card(1, 'c2', 'Sum and Product', 'THEOREM VAULTED', 'Two numbers with sum S and product P are the roots of one quadratic.', T('t^2-St+P=0'), 'Find the product first. Then the numbers.', 'Expand (t − x)(t − y) = t² − (x + y)t + xy. A quadratic has at most two roots, so no third pair hides.'),
    card(1, 'c3', 'LEGEND: The Fly on the Ceiling', 'LEGEND', 'Descartes is said to have invented coordinates while watching a fly.', '', 'A good story with weak evidence.', 'What is secure: Descartes published La Géométrie in 1637, and Fermat’s manuscript on the same idea circulated from about 1636.'),
    card(2, 'c1', 'Pythagoras', 'THEOREM VAULTED', 'The square on the hypotenuse equals the two squares on the legs.', T('a^2+b^2=c^2'), 'Same frame, same four triangles, same leftover.', 'Four triangles in a square of side a + b. One way leaves c², another leaves a² + b².', { limits: 'It is about right triangles only. The hypotenuse is not a + b.' }),
    card(2, 'c2', 'Distance Formula', 'THEOREM VAULTED', 'Distance on the grid is Pythagoras on the two differences.', T('d=\\sqrt{(\\Delta x)^2+(\\Delta y)^2}'), 'Across, up, then the slant.', 'The across and up moves are the legs of a right triangle whose hypotenuse joins the two points.'),
    card(2, 'c3', 'BONUS: The Converse', 'THEOREM VAULTED', 'If the squares add up, the angle is right.', T('a^2+b^2=c^2\\Rightarrow 90^\\circ'), 'Sides 3, 4, 5 make a square corner.', 'Build a right triangle with legs a and b. Its hypotenuse is c. Three equal sides make the two triangles congruent, so the angle is right. IOU: that congruence.'),
    card(2, 'c4', 'The Angle Sum', 'IOU', 'The two acute angles of a right triangle add to 90°.', T('\\alpha+\\beta=90^\\circ'), 'Used to show the tilted hole is a square.', 'We use it now and prove it on Shelf IV, lesson IV.1.'),
    card(3, 'c1', 'Circle Equation', 'THEOREM VAULTED', 'Every point at distance r from the origin satisfies one equation.', T('x^2+y^2=r^2'), 'Pythagoras, said about every point.', 'The point (x, y) has legs |x| and |y| to the origin, so its distance squared is x² + y².'),
    card(3, 'c2', 'Tangent', 'THEOREM VAULTED', 'A tangent line meets the circle at exactly one point.', T('\\Delta=0'), 'Two dots merged into one.', 'Substituting the line into the circle gives a quadratic. One contact means a double root: discriminant zero.'),
    card(3, 'c3', 'DEPRECATED: “No solution means you made a mistake”', 'THEOREM VAULTED', 'No real root can be the truth: the line misses the circle.', T('\\Delta<0'), 'Look at the picture before blaming your pencil.', 'For y = x + 10 and x² + y² = 25 the discriminant is −200. The line passes about 7.07 from the centre of a circle of radius 5.'),
    card(3, 'c4', 'BONUS: Taxicab Circle', 'THEOREM VAULTED', 'With distance |Δx| + |Δy|, the circle is a square on a corner, and around ÷ across is exactly 4.', T('|x|+|y|=r'), 'Same word, different distance, stated openly.', 'Each of the four sides has taxicab length 2r, so the way round is 8r, and the diameter is 2r.', { who: 'Hermann Minkowski, around 1900; named “taxicab” by Karl Menger in the 1950s.' }),
    card(4, 'c1', 'Shifting a Graph', 'THEOREM VAULTED', 'f(x − h) + k moves the graph right h and up k.', T('y=f(x-h)+k'), 'The minus sign moves it right.', 'The new graph does at x what f did at x − h, so every point (u, f(u)) lands at (u + h, f(u) + k).'),
    card(4, 'c2', 'Vertex Form', 'THEOREM VAULTED', 'Every parabola is y = x², stretched and slid.', T('ax^2+bx+c=a(x-h)^2+k'), 'The peak or valley sits at (h, k).', 'Complete the square: h = −b/2a and k = c − b²/4a.', { limits: 'It needs a ≠ 0.' }),
    card(4, 'c3', 'Domain and Range', 'THEOREM VAULTED', 'What may go in, and what can come out.', T('a>0\\Rightarrow y\\ge k'), 'Any x in. Outputs stop at the vertex.', 'A square is never negative, so a(x − h)² + k is at least k when a > 0 and at most k when a < 0.')
  ];
  function note(id, k, tag, title, html, unlock, req, more) {
    var r = { id: id, shelf: '3', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    return Object.assign(r, more || {});
  }
  var records = [
    note('ch3f1-mn1', 1, 'MYTH BUSTED', 'The fly on the ceiling', 'LEGEND. The story is late and thin. The mathematics is not: two people found it independently.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch3f2-mn1', 2, 'HISTORY', 'Gougu', 'In China the right-triangle rule is the Gougu rule: gou and gu are the two legs. Zhao Shuang’s commentary, around the 3rd century CE, proves it with a tilted square.', 'After the Forge Job', { kind: 'field' }),
    note('ch3f2-mn2', 2, 'EASTER EGG', 'Coffee cup 3 of 9', 'Archie’s. Cold, with sand in it.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch3/f2/h' }),
    note('ch3f3-mn1', 3, 'PARTY TRICK', 'The slant of √2', 'A line ' + T('x+y=s') + ' passes ' + T('s/\\sqrt2') + ' from the origin. So it grazes radius r exactly when ' + T('s=r\\sqrt2') + '.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch3f4-mn1', 4, 'OPEN THREAD', 'Why h = −b/2a', 'It is the missing corner from Shelf II wearing a new coat: ' + T('x^2-6x+5=(x-3)^2-4') + '.', 'After the Forge Job', { kind: 'field' })
  ];
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '3'); }; }
  var pins = [
    pin(22, 1, 'Two equations, one answer', 'x + y = 7 and x² + y² = 25 has two: (3, 4) and (4, 3)', '(3,4)\\ne(4,3)', m(1, 'M1')),
    pin(23, 2, 'The hypotenuse is a + b', 'legs 3 and 4: it is 5, not 7', '\\sqrt{3^2+4^2}=5\\ne 7', m(2, 'M2')),
    pin(24, 2, 'Shearing a square changes its area', 'same base, same height, same area', '1.8\\times 5=3^2', m(2, 'M2')),
    pin(25, 3, 'No solution means you made a mistake', 'y = x + 10 simply misses x² + y² = 25', '\\Delta=-200<0', m(3, 'M2')),
    pin(26, 4, 'f(x − 3) moves the graph left', 'its zero moved from 0 to 3', '(3-3)^2=0', m(4, 'M1')),
    pin(27, 4, 'Different arcs need different curves', 'one y = x², stretched and slid, fits all three', 'y=a(x-h)^2+k', function (s) { return s.lessonDone(4, '3'); })
  ];

  var meta = [
    { k: 1, title: 'Two Pictures, One Problem', img: 'assets/art/ch3/f1-thumb.jpg', toy: 'DUAL PANE · Letters and Picture', job: 'Two Skaters' },
    { k: 2, title: 'Squares That Slide', img: 'assets/art/ch3/f2-thumb.jpg', toy: 'SHEAR LAB', job: 'The Camera on the Rail' },
    { k: 3, title: 'The Kissing Point', img: 'assets/art/ch3/f3-thumb.jpg', toy: 'DUAL PANE · Slider and Root Counter', job: 'The Face-off Circle' },
    { k: 4, title: 'The Graph Press', img: 'assets/art/ch3/f4-thumb.jpg', toy: 'GRAPH PRESS', job: 'Match the Arcs' }
  ];
  g.TPF_STAGE_CH3 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
