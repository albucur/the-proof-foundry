/* The Proof Foundry · Shelf V stage data (M10a): The Spinning Circle. Script: docs/CHAPTER-PLAN.md, Shelf V.
   {{PLAYER}} is filled in at render time. M10b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch5-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch5/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch5/opening', img: 'assets/art/ch5/ch5-opening.jpg', alt: 'The bright Hall of Wheels of the Foundry: Kit holds a paper triangle, puzzled, {{PLAYER}} turns the brass arm of a glowing brass wheel, Iris watches with folded arms.', cup: false,
    kicker: 'Chapter V opens', title: 'The Spinning Circle', claim: 'Trig is a spinning vector.',
    lines: [
      V('SHELF V · THE SPINNING CIRCLE.'),
      K('I volunteered. Here is a triangle with a 200° angle.'),
      I('That is a pretzel.'),
      Me('A flat triangle only has 180° to share.'),
      I('So where does 200° live?')
    ]
  };
  var closing = {
    img: 'assets/art/ch5/ch5-closing.jpg', alt: 'The Hall of Wheels in warm light: Iris, {{PLAYER}} and a delighted Kit beside a brass wheel that unrolls into a glowing ribbon of light rising and falling like a wave, a brass armillary globe on the bench.',
    kicker: 'Chapter V closes', title: 'What else goes round?',
    lines: [
      V('SHELF V · One circle: shadows, waves, corners, globes and turns.'),
      I('You began with a triangle. Where did it go?'),
      Me('It was only the first quarter of the circle.'),
      A('And the circle was only the first surface, my young friend.'),
      K('I turned four times and ended where I began. Very efficient.'),
      I('Next shelf: rice on a chessboard. Something has to undo doubling, {{PLAYER}}.')
    ]
  };

  function num(id, label, answer, tol) { var p = { id: id, type: 'num', label: label, answer: answer }; if (tol) p.tol = tol; return p; }
  function frac(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, tol: 0.006, frac: true }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'V.1', title: 'Shadows of a Spinning Stick',
      plate: { title: 'The Unit Circle', stmt: 'For any angle, the tip of a radius 1 arm sits at ' + T('(\\cos\\theta,\\ \\sin\\theta)') + ', and ' + T('\\sin^2\\theta+\\cos^2\\theta=1') + '.',
        proof: 'This is how we define cos and sin for every angle. From 0° to 90° it agrees with opposite over hypotenuse, because similar triangles make those ratios free of size (lesson IV.2). The two shadows are the legs of a right triangle whose hypotenuse is the radius 1, so Pythagoras gives the identity. When a shadow is zero the identity reads 1 = 1.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A drumstick pivoted on a practice pad swings round, leaving a glowing circle; Kit raises a finger, {{PLAYER}} holds the other stick, Iris watches sceptically.', [
          V('A drumstick tip circles a practice pad.'),
          K('Sine is opposite over hypotenuse.'),
          I('Opposite what? The angle is 200.')]), { img: 'assets/art/ch5/f1-thumb.jpg' }),
        panel(1, 'p2', 'The arm past 90 degrees, at 130 degrees.', [
          Me('Past 90° the right triangle cannot hold the angle.'),
          K('Then sine retires at 90.'),
          I('The stick did not.')]),
        panel(1, 'p3', 'Two shadows of the stick tip, one on a wall and one on a floor.', [
          V('Two lamps. One shadow on the wall, one on the floor.'),
          Me('Wall shadow is the height. Floor shadow is the sideways reach.'),
          I('Name them.'),
          Me('Sine and cosine.')]),
        panel(1, 'p4', 'The arm at 200 degrees, both shadows below zero.', [
          K('At 200° the height is below the pivot. Broken.'),
          Me('No. It is negative. Below counts as minus.'),
          I('A thermometer manages it. So can you, Kit.')]),
        panel(1, 'h', 'A history card: how sine got its name.', [
          V('Aryabhata tabulates half-chords in 499 CE and calls them jya.'),
          A('Carried into Arabic, read as a pocket, put into Latin as sinus, my friend.'),
          K('So sine means pocket?'),
          I('It means two thousand years of telephone.')])
      ],
      forge: {
        title: 'Stick Height', brief: 'A stick of radius 40 cm turns about its pivot. Height is positive above the pivot, negative below.',
        hint: 'Height = 40 × sin of the angle. Which side of the pivot is the tip on?',
        stars: [['h30', 'h150'], ['h210', 'h200'], ['why']],
        tasks: [
          { q: 'Commit the height at 30° and at 150°.', parts: [num('h30', 'at 30°, cm', 20), num('h150', 'at 150°, cm', 20)] },
          { q: '★★: commit the height at 210° and at 200° (2 decimals).', parts: [num('h210', 'at 210°, cm', -20), num('h200', 'at 200°, cm', -13.68, 0.01)] },
          { q: '★★★: why does sin² + cos² = 1 hold at 200°?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'The two shadows are as long as the legs of a right triangle,'], ['b', 'its hypotenuse is the radius, which is 1,'], ['c', 'and squaring removes the minus signs.'], ['x', 'The angle 200° fits inside a right triangle.'], ['y', 'Sine and cosine are always positive.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    2: {
      k: 2, code: 'V.2', title: 'Unrolling the Wave',
      plate: { title: 'Radians and Phase', stmt: 'One radian is the angle that cuts an arc one radius long, so arc length is ' + T('r\\theta') + '. A full turn is ' + T('2\\pi') + ' radians, and ' + T('\\cos\\theta=\\sin(\\theta+90^\\circ)') + '.',
        proof: 'Arc length grows in step with the angle, and one radian gives one radius, so θ radians give r θ. The whole circumference is 2πr (IOU: π is circumference over diameter, the same for all circles; revisited in IX.3). Phase: turning the arm a further 90° sends the point (cos θ, sin θ) to (−sin θ, cos θ), so the new height is cos θ.' },
      panels: [
        Object.assign(panel(2, 'p1', 'A brass wheel unrolls into a glowing ribbon of light across the floor; Kit points at the wheel, {{PLAYER}} walks along the ribbon, Iris watches with folded arms.', [
          V('Unroll the circle into a ribbon. What does the shadow draw?'),
          K('A circle.'),
          I('Watch the wall, not your wishes.'),
          Me('A wave. It climbs, falls, and comes back.')]), { img: 'assets/art/ch5/f2-thumb.jpg' }),
        panel(2, 'p2', 'A rotating arena display seat rising on its wheel.', [
          K('I am aboard the rotating display seat. Strictly for science.'),
          Me('Your height is a wave too: it starts at the bottom.'),
          I('Wave to the science.')]),
        panel(2, 'p3', 'A rink circle with an arc one radius long.', [
          I('Lay the radius along the rim. What angle did it cost?'),
          Me('About 57 degrees.'),
          V('That angle is one radian. A skater’s path is radius times radians.')]),
        panel(2, 'p4', 'A sine wave slid 90 degrees so it lands on cosine.', [
          Me('Slide sine 90° to the left.'),
          K('It landed on cosine. Who moved cosine?'),
          I('Nobody. It was sine all along, arriving early.')]),
        panel(2, 'h', 'A history card: how the word travelled.', [
          V('Indian tables, Arabic scholars, Latin translators: one idea, three languages.'),
          A('A wave of its own, my friend.'),
          I('Do not encourage him, {{PLAYER}}.')])
      ],
      forge: {
        title: 'The Scoreboard Wheel', brief: 'A seat on a rotating display. Centre 12 m up, radius 10 m, one turn in 40 s, starting at the bottom: h(t) = 12 − 10 cos(9t°).',
        hint: '9t is the angle in degrees. Above 17 m means cos(9t°) is below −1/2.',
        stars: [['h5', 'h10'], ['h20'], ['above']],
        tasks: [
          { q: 'Commit the height after 5 s (2 decimals) and after 10 s.', parts: [num('h5', 'h(5), m', 4.93, 0.01), num('h10', 'h(10), m', 12)] },
          { q: '★★: commit the height after 20 s.', parts: [num('h20', 'h(20), m', 22)] },
          { q: '★★★: how many seconds of each turn is the seat above 17 m? A fraction is welcome.', parts: [frac('above', 'seconds above 17 m', 40 / 3)] }
        ]
      }
    },
    3: {
      k: 3, code: 'V.3', title: 'The Bent Pythagoras',
      plate: { title: 'Laws of Cosines and Sines', stmt: T('c^2=a^2+b^2-2ab\\cos C') + ' and ' + T('\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}') + '.',
        proof: 'Put C at the origin and A on the axis at (b, 0). By V.1, B = (a cos C, a sin C). The distance formula gives c² = (a cos C − b)² + a² sin² C = a² + b² − 2ab cos C. Sines: the height on side b is a sin C, so the area is ½ab sin C. The same area is ½bc sin A and ½ca sin B. Divide by ½abc.' },
      panels: [
        Object.assign(panel(3, 'p1', 'On the rink, {{PLAYER}} faces the empty goal from a sharp side angle, glowing lines running from the puck to both posts; Kit holds a set square, Iris watches with folded arms.', [
          V('A shooter wants the widest look at the net.'),
          Me('The angle at him is not 90°.'),
          K('Pythagoras will handle it.'),
          I('Pythagoras is sulking. He only does right angles.')]), { img: 'assets/art/ch5/f3-thumb.jpg' }),
        panel(3, 'p2', 'The same net seen from straight ahead.', [
          Me('Straight on, the net looks wider.'),
          V('A goalie cuts the angle by coming out along your line.'),
          I('So measure the opening. Do not guess it.')]),
        panel(3, 'p3', 'Two brass rods hinged past 90 degrees with a third rod across the ends.', [
          Me('Open the hinge past 90° and the third side outgrows Pythagoras.'),
          K('So there is a fee.'),
          I('A correction. It has a sign. Which one?'),
          Me('Plus, because cos C is negative there.')]),
        panel(3, 'p4', 'A right triangle where the correction term is zero.', [
          Me('At 90° the cosine is zero, so the correction vanishes.'),
          K('Pythagoras is back!'),
          I('He never left. He was the quiet case.')]),
        panel(3, 'h', 'A history card: chord tables before cosines.', [
          V('Euclid states this law with rectangles, long before anyone writes cos.'),
          A('Ptolemy did his triangles with chords, my friend.'),
          K('There is a coffee cup on the chord table.')], true)
      ],
      forge: {
        title: 'The Shooting Angle', brief: 'Posts 6 ft apart, seen from above. The opening is the angle at the puck between the two posts. Answers in degrees, 2 decimals.',
        hint: 'Find each post’s direction from the puck, then subtract. Or use the law of cosines.',
        stars: [['straight'], ['side', 'same'], ['why']],
        tasks: [
          { q: 'Straight on, 20 ft out: commit the opening.', parts: [num('straight', 'straight on, degrees', 17.06, 0.01)] },
          { q: '★★: 20 ft out and 10 ft to the side; then straight on at that same distance, √500 ft.', parts: [num('side', 'side spot, degrees', 13.73, 0.01), num('same', 'same distance, degrees', 15.28, 0.01)] },
          { q: '★★★: what does the comparison show?', parts: [pickOne('why', 'Pick the fair conclusion.', [['a', 'Only distance matters.'], ['b', 'Distance matters, and the side angle costs you too.'], ['c', 'Shooting from the side widens the net.']], 'b')] }
        ]
      }
    },
    4: {
      k: 4, code: 'V.4', title: 'Triangles That Break 180°',
      plate: { title: 'Girard’s Theorem', stmt: 'On a sphere of radius R, a spherical triangle has area ' + T('R^2\\,(\\alpha+\\beta+\\gamma-\\pi)') + ', angles in radians. So its angle sum always exceeds ' + T('180^\\circ') + '.',
        proof: 'Two great circles bound a lune and its twin; with angle α they cover the share α/π of the sphere. The three pairs of lunes at the three corners cover the whole sphere once, except that the triangle and its mirror copy are each covered three times. So 4R²(α+β+γ) = 4πR² + 4·area. Divide by 4. (IOU: the sphere’s area 4πR², repaid in IX.3.) The area is positive, so the sum exceeds π. The rules did not change: the surface did, and straight now means a great-circle arc.' },
      panels: [
        Object.assign(panel(4, 'p1', 'A glowing brass armillary globe with a curved spherical triangle drawn in light; Iris finishes the last arc, Kit peers at a protractor, {{PLAYER}} looks on amazed.', [
          V('Iris draws on a great globe: three right angles.'),
          K('Impossible. That is 270.'),
          I('And yet, there it is.')]), { img: 'assets/art/ch5/f4-thumb.jpg' }),
        panel(4, 'p2', 'The same globe turned.', [
          K('I checked my protractor for faults. It is innocent.'),
          Me('The protractor is fine. The surface is curved.'),
          I('So what counts as straight here?')]),
        panel(4, 'p3', 'A narrower triangle traced on a globe with a tight string.', [
          Me('Pull a string tight on the globe. It follows a great circle.'),
          V('That is the shortest road: a plane through the centre cuts it.'),
          A('Sailors knew this road well, my friend.')]),
        panel(4, 'p4', 'A lune on a sphere seen from the pole.', [
          I('A flat map of this peels badly. Why?'),
          Me('Its straight lines would force 180°. The globe refuses.'),
          V('Count lunes, and the excess turns into area.')]),
        panel(4, 'h', 'A history card: new geometries of the early 1800s.', [
          V('Bolyai, Gauss and Lobachevsky find a geometry where the parallel rule fails.'),
          I('Paraphrasing Bolyai: a new world out of nothing.'),
          K('I made one too. It is mostly pretzel.')])
      ],
      forge: {
        title: 'Two Meridians', brief: 'One corner at the North Pole, two on the equator 60° of longitude apart, on a sphere of radius R.',
        hint: 'Meridians meet the equator at 90°. The excess over 180°, in radians, times R² is the area.',
        stars: [['sum'], ['kk', 'share'], ['why']],
        tasks: [
          { q: 'Commit the angle sum in degrees.', parts: [num('sum', 'angle sum, degrees', 240)] },
          { q: '★★: the area is πR²/k. Commit k, then the share of the whole sphere as a fraction.', parts: [num('kk', 'k in πR²/k', 3), frac('share', 'share of the sphere', 1 / 12)] },
          { q: '★★★: why must every flat map of a globe distort something?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'A map true to all distances would keep great circles straight and keep angles.'], ['b', 'A globe triangle would then be a flat triangle with the same angles.'], ['c', 'Its sum would be over 180° and also exactly 180°, which cannot be.'], ['x', 'Paper is too thin to hold a whole world.'], ['y', 'Map makers have not tried hard enough.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    5: {
      k: 5, code: 'V.5', title: 'BONUS: Numbers That Turn',
      plate: { title: 'Multiplying by i Is a Quarter Turn', stmt: T('i(a+bi)=-b+ai') + ', which is the point (a, b) turned 90° about the origin.',
        proof: 'Multiply out and use i² = −1: i(a + bi) = ai + bi² = −b + ai. The point (a, b) goes to (−b, a): the two legs of its right triangle swap places and one changes sign, which is exactly a quarter turn anticlockwise. Four turns return home.' },
      panels: [
        Object.assign(panel(5, 'p1', 'A round brass dial with crossed axes and a puck marker; {{PLAYER}} turns the puck, Kit dances with delight, Iris stands with folded arms.', [
          V('Bombelli’s impossible numbers are back.'),
          K('They want a dance floor.'),
          I('Give them one. Right is 1. Up is i.')]), { img: 'assets/art/ch5/f5-thumb.jpg' }),
        panel(5, 'p2', 'The marker turned a quarter turn to 3i.', [
          Me('Multiply 3 by i and I get 3i.'),
          V('The puck moves from the right to the top: a quarter turn, like a pivot on skates.')]),
        panel(5, 'p3', 'Two quarter turns, the marker at minus 3.', [
          Me('Turn again: i times i is −1.'),
          K('Two turns facing backwards! The minus sign is a spin!'),
          I('Calm down. Correct, but calm down.')]),
        panel(5, 'p4', 'The point 3 plus i turned to minus 1 plus 3i.', [
          I('Show me a point that is not on an axis.'),
          Me('3 + i goes to −1 + 3i. Same length, a quarter turn on.'),
          V('Iris allows a small nod.')]),
        panel(5, 'h', 'A history card: from Bombelli to the plane.', [
          V('Bombelli calculates with these numbers in 1572, long before anyone draws them.'),
          A('The picture took two more centuries, my friend.'),
          I('Some things are worth the wait. Kit’s jokes are not.')])
      ],
      forge: {
        title: 'The Dial', brief: 'A brass dial on the number plane: right is 1, up is i.',
        hint: 'Multiply out and replace i² by −1. Each ×i is a quarter turn.',
        stars: [['re', 'im'], ['four'], ['three']],
        tasks: [
          { q: 'Commit (2 + i)(1 + i) as real part and i part.', parts: [num('re', 'real part', 1), num('im', 'number of i', 3)] },
          { q: '★★: after ×i four times, where is a marker that started at 2 + i?', parts: [pickOne('four', 'Pick one.', [['a', '2 + i, home again'], ['b', '−2 − i'], ['c', '−1 + 2i']], 'a')] },
          { q: '★★★: ×i three times is the same as multiplying once by what?', parts: [pickOne('three', 'Pick one.', [['i', 'i'], ['m', '−1'], ['n', '−i'], ['o', '1']], 'n')] }
        ]
      }
    }
  };

  /* ---------- CODEX ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch5-f' + k + '-' + id, shelf: '5', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Unit Circle', 'DEFINITION', 'The tip of a radius 1 arm is at (cos θ, sin θ).', T('P=(\\cos\\theta,\\ \\sin\\theta)'), 'Two shadows of one tip.', 'From 0° to 90° this matches the triangle ratios, since similar triangles make ratios free of size.', { who: 'Half-chord tables: Aryabhata, 499 CE.' }),
    card(1, 'c2', 'The Circle Identity', 'THEOREM VAULTED', 'sin squared plus cos squared is always 1.', T('\\sin^2\\theta+\\cos^2\\theta=1'), 'Pythagoras on the radius.', 'The shadows are the legs of a right triangle with hypotenuse 1. Squares ignore the signs.'),
    card(1, 'c3', 'Signs by Quarter', 'THEOREM VAULTED', 'Height is negative below the pivot; reach is negative left of it.', T('\\sin 210^\\circ=-\\tfrac12'), 'A shadow can point the other way.', 'Read the signs from where the tip is: they are its coordinates.'),
    card(2, 'c1', 'Radian', 'DEFINITION', 'One radian cuts an arc one radius long.', T('s=r\\theta'), 'Measure turns in radii.', 'Arc length grows in step with the angle, so θ radians give θ radii of arc.'),
    card(2, 'c2', 'Pi', 'IOU', 'Circumference over diameter is the same for every circle.', T('C=2\\pi r'), 'A full turn is 2π radians.', 'We use it here and revisit it in lesson IX.3.'),
    card(2, 'c3', 'Phase', 'THEOREM VAULTED', 'Cosine is sine arriving 90° early.', T('\\cos\\theta=\\sin(\\theta+90^\\circ)'), 'Slide one wave onto the other.', 'A quarter turn sends (cos θ, sin θ) to (−sin θ, cos θ), so the new height is cos θ.', { stack: 'STACK LINK: waves (Build the Suit).' }),
    card(3, 'c1', 'Law of Cosines', 'THEOREM VAULTED', 'Pythagoras with a correction for the angle.', T('c^2=a^2+b^2-2ab\\cos C'), 'Zero correction at 90°.', 'Place C at the origin, A on the axis and B at (a cos C, a sin C); then use the distance formula.', { stack: 'STACK LINK: adding forces (Build the Suit).' }),
    card(3, 'c2', 'Law of Sines', 'THEOREM VAULTED', 'Each side over the sine of the opposite angle gives one number.', T('\\dfrac{a}{\\sin A}=\\dfrac{b}{\\sin B}=\\dfrac{c}{\\sin C}'), 'One area, three ways.', 'Write the area as ½ab sin C, ½bc sin A and ½ca sin B, then divide by ½abc.', { stack: 'STACK LINK: adding forces (Build the Suit).' }),
    card(3, 'c3', 'Area from Two Sides', 'THEOREM VAULTED', 'Half the product of two sides times the sine between them.', T('\\text{area}=\\tfrac12ab\\sin C'), 'Base times height, with the height named.', 'The height on side b is a sin C.'),
    card(4, 'c1', 'Great Circle', 'DEFINITION', 'On a sphere, straight means an arc of a great circle.', '', 'The path of a tight string.', 'A plane through the centre cuts the sphere in a great circle.'),
    card(4, 'c2', 'Girard’s Theorem', 'THEOREM VAULTED', 'The excess over 180° measures the area.', T('\\text{area}=R^2(\\alpha+\\beta+\\gamma-\\pi)'), 'Big triangles break 180° more.', 'Three pairs of lunes cover the sphere, counting the triangle and its mirror copy twice extra. Uses the sphere area, an IOU.', { who: 'Albert Girard, 1629.', limits: 'Spheres. Flat triangles still total 180°.' }),
    card(4, 'c3', 'Sphere Area', 'IOU', 'A sphere of radius R has area 4πR².', T('4\\pi R^2'), 'Used for lunes.', 'Repaid in lesson IX.3.'),
    card(4, 'c4', 'Other Geometries', 'CITED', 'A consistent geometry exists where the parallel postulate fails.', '', 'A new world, in paraphrase.', 'Found in the early 1800s by Gauss, Bolyai and Lobachevsky. Cited here, not proved.'),
    card(5, 'c1', 'Quarter Turn', 'THEOREM VAULTED', 'Multiplying by i turns a point by 90°.', T('i(a+bi)=-b+ai'), 'Two turns make −1.', 'Expand with i² = −1; the point (a, b) goes to (−b, a).'),
    card(5, 'c2', 'Turning by Any Angle', 'THEOREM VAULTED', 'Multiplying by cos θ + i sin θ turns by θ.', T('(\\cos\\theta+i\\sin\\theta)(\\cos\\varphi+i\\sin\\varphi)=\\cos(\\theta+\\varphi)+i\\sin(\\theta+\\varphi)'), 'Heavy: angles add when numbers multiply.', 'Turning is linear: it turns 1 into cos θ + i sin θ, and i into i times that (a quarter turn further). So a + bi goes to (a + bi)(cos θ + i sin θ). Apply this to a = cos φ, b = sin φ: that point turns to angle θ + φ, which is also the angle-addition formulas.', { bonus: 'DEEP: heavy and advanced.' }),
    card(5, 'c3', 'Euler’s Teaser', 'CITED', 'The turning number has a short name.', T('e^{i\\theta}=\\cos\\theta+i\\sin\\theta'), 'A teaser for much later.', 'Euler’s formula. Its proof needs infinite sums, beyond this shelf.')
  ];

  /* ---------- Margin Notes ---------- */
  function note(id, k, tag, title, html, unlock, req, more) {
    var n = { id: id, shelf: '5', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    Object.keys(more || {}).forEach(function (key) { n[key] = more[key]; });
    return n;
  }
  var records = [
    note('ch5f1-mn1', 1, 'HISTORY', 'jya to sinus', 'Jya became jiba in Arabic, was read as jaib, a pocket, and reached Latin as sinus.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch5f2-mn1', 2, 'PARTY TRICK', 'The radian hand', 'Lay a string one radius long round a plate’s rim. The angle it covers is one radian, on any plate.', 'After the Forge Job', { kind: 'field' }),
    note('ch5f3-mn1', 3, 'EASTER EGG', 'Coffee cup 5 of 9', 'On the old chord table. Its rim is a fine unit circle, if your cup has radius 1.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch5/f3/h' }),
    note('ch5f4-mn1', 4, 'HISTORY', 'Why flights look bent', 'A shortest route on a globe is a great-circle arc. Flattened onto many maps it looks curved.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch5f5-mn1', 5, 'OPEN THREAD', 'Turning in space', 'In a plane one number i turns things. In space Hamilton needed three such units: the quaternions.', 'After the lesson', { kind: 'lesson' })
  ];
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '5'); }; }
  var pins = [
    pin(34, 1, 'Sine only exists inside a right triangle', 'at 210° the height is −1/2', '\\sin210^\\circ=-\\tfrac12', m(1, 'M3')),
    pin(35, 2, 'Sine of a sum is the sum of the sines', 'at 30° and 30° it gives 1, not the true value', '\\sin60^\\circ=\\tfrac{\\sqrt3}{2}\\ne\\sin30^\\circ+\\sin30^\\circ', function (s) { return s.lessonDone(2, '5'); }),
    pin(36, 3, 'Pythagoras works for every triangle', 'at 60°, sides 3 and 8 give 7, not √73', '49\\ne73', m(3, 'M2')),
    pin(37, 4, 'Angles always sum to 180°', 'true in the plane; on a globe, 270°', '90^\\circ+90^\\circ+90^\\circ=270^\\circ', m(4, 'M1')),
    pin(38, 4, 'A careful map can keep everything', 'a flat triangle cannot total 270°', '270^\\circ\\ne180^\\circ', function (s) { return s.lessonDone(4, '5'); }),
    pin(39, 5, 'i is not anywhere', 'it is one step up: a quarter turn from 1', 'i\\cdot i=-1', m(5, 'M2'))
  ];

  var meta = [
    { k: 1, title: 'Shadows of a Spinning Stick', img: 'assets/art/ch5/f1-thumb.jpg', toy: 'WAVE SPINNER', job: 'Stick Height' },
    { k: 2, title: 'Unrolling the Wave', img: 'assets/art/ch5/f2-thumb.jpg', toy: 'UNROLL and GRAPH PRESS', job: 'The Scoreboard Wheel' },
    { k: 3, title: 'The Bent Pythagoras', img: 'assets/art/ch5/f3-thumb.jpg', toy: 'HINGE BRIDGE', job: 'The Shooting Angle' },
    { k: 4, title: 'Triangles That Break 180°', img: 'assets/art/ch5/f4-thumb.jpg', toy: 'GLOBE DRAFTER', job: 'Two Meridians' },
    { k: 5, title: 'BONUS: Numbers That Turn', img: 'assets/art/ch5/f5-thumb.jpg', toy: 'QUARTER-TURN DIAL', job: 'The Dial' }
  ];
  g.TPF_STAGE_CH5 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
