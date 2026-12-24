/* The Proof Foundry · Shelf IV stage data (M9a): One Clever Line. Script: docs/CHAPTER-PLAN.md, Shelf IV.
   {{PLAYER}} is filled in at render time. M9b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch4-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; }, Fk = function (s) { return ['faker', 'Diagram-Faker', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch4/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch4/opening', img: 'assets/art/ch4/ch4-opening.jpg', alt: 'The bright Construction hall of the Foundry: Kit holds a folded paper triangle, {{PLAYER}} finishes one glowing line through the top corner of a brass triangle, parallel to its base, Iris watches with folded arms.', cup: false,
    kicker: 'Chapter IV opens', title: 'One Clever Line', claim: 'One auxiliary object cracks it.',
    lines: [
      V('SHELF IV · ONE CLEVER LINE.'),
      Fk('Behold. Every triangle has three sixty-degree corners. See for yourself.'),
      K('He is right. I looked very hard.'),
      I('You looked at one triangle. His.'),
      Me('Then let me drag a corner.')
    ]
  };
  var closing = {
    img: 'assets/art/ch4/ch4-closing.jpg', alt: 'The Construction hall in warm light: Iris, {{PLAYER}} and Kit at the bench beside a finished compass-and-straightedge drawing of a gold star inside a circle.',
    kicker: 'Chapter IV closes', title: 'Which line, and why that one?',
    lines: [
      V('SHELF IV · Five plates, each opened by something nobody drew at first.'),
      I('A parallel. A radius. A mirror. A circle. Who told you to draw them?'),
      Me('Nobody. I asked what was missing, then I added it.'),
      Fk('My triangles were very pretty.'),
      A('And very special, my young friend. That was the trouble.'),
      K('Next shelf: a triangle with a 200 degree angle. I volunteer to draw it.'),
      I('Hold that thought, {{PLAYER}}. It will not hold itself.')
    ]
  };

  function num(id, label, answer, tol) { var p = { id: id, type: 'num', label: label, answer: answer }; if (tol) p.tol = tol; return p; }
  function frac(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, tol: 0.006, frac: true }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'IV.1', title: 'One Parallel Line',
      plate: { title: 'Angle Sum', stmt: 'The three angles of a flat triangle add to ' + T('180^\\circ') + '. An exterior angle equals the two remote interior angles.',
        proof: 'Through the top vertex draw the line parallel to the base. Alternate angles copy the two base angles beside the top one, and the three lie along one straight line. This uses the parallel postulate (IOU: lesson V.4 shows what happens on a sphere). The exterior angle and the top angle also make a straight line, so it equals the other two.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A chalk triangle with one glowing line through its top corner, parallel to its base; Kit holds scissors and torn paper, {{PLAYER}} draws, Iris watches dryly.', [
          Fk('A perfectly ordinary triangle. Any triangle. Trust the drawing.'),
          K('Sixty, sixty, sixty. I have a new law!'),
          I('Ordinary triangles are never that tidy.')]), { img: 'assets/art/ch4/f1-thumb.jpg' }),
        panel(1, 'p2', 'Three torn paper corners laid side by side on a straight line.', [
          K('I tore off the corners. They make a straight line. So it’s proved.'),
          I('For that triangle. With those scissors.'),
          Me('A thousand triangles would still not be all of them.')]),
        panel(1, 'p3', 'A chalk line through the top vertex, parallel to the base, with matching wedges beside the top angle.', [
          Me('One line through the top, parallel to the base.'),
          V('The left base angle reappears on the left of the top corner. The right one on the right.'),
          I('Now the three sit on one straight line. Which triangle did you use?'),
          Me('None in particular.')]),
        panel(1, 'p4', 'The same figure with one corner dragged far, the angles no longer sixty.', [
          V('One corner dragged.'),
          Fk('Stop that. It was beautiful.'),
          Me('Sixty is gone. The straight line is still there.')]),
        panel(1, 'h', 'A history card: the angle sum in Greek geometry.', [
          V('Euclid, about 300 BCE, proves it as Proposition 32 of Book I.'),
          A('With a parallel line, my friend. The Pythagoreans are said to have had it first.'),
          K('So the parallel is older than hockey.'),
          I('Older than ice hockey by about two thousand years.')])
      ],
      forge: {
        title: 'The Stick Lie', brief: 'Triangles of tape on the ice. Angles in degrees. Measure nothing: reason.',
        hint: 'Three angles make a straight line. An exterior angle and its neighbour do too.',
        stars: [['third', 'ext'], ['other', 'last'], ['why']],
        tasks: [
          { q: 'The first tape triangle has angles 48° and 67°. Commit the third, and the exterior angle beside it.', parts: [num('third', 'third angle', 65), num('ext', 'exterior angle', 115)] },
          { q: 'A second triangle: one exterior angle is 130° and one remote angle is 72°. Commit the other remote angle and the angle beside the exterior.', parts: [num('other', 'other remote', 58), num('last', 'beside it', 50)] },
          { q: '★★★: why does the exterior angle equal the two remote ones?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'The three angles add to 180°.'], ['b', 'The exterior angle and its neighbour add to 180°.'], ['c', 'Take the neighbour from both totals.'], ['x', 'I measured many such triangles.'], ['y', 'The drawing looks that way.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    2: {
      k: 2, code: 'IV.2', title: 'Same Shape, New Size',
      plate: { title: 'Parallel Cut and Scaling', stmt: 'A line parallel to one side of a triangle divides the other two sides in the same ratio. Scale every length by ' + T('k') + ': areas scale by ' + T('k^2') + ', volumes by ' + T('k^3') + '.',
        proof: 'Let DE be parallel to BC. Triangles BDE and CDE stand on DE between the same parallels, so their areas are equal. Triangles ADE and BDE share a height from E, so their areas are as AD to DB; on the other side they are as AE to EC (Euclid VI.2). So AD/DB = AE/EC, and triangles with the same angles have proportional sides (AA similarity).' },
      panels: [
        Object.assign(panel(2, 'p1', 'A tall brass pole and a short brass staff cast shadows across a sunny courtyard; Kit holds a rod, {{PLAYER}} paces the long shadow, Iris watches the shadows.', [
          V('The arena light pole cannot be climbed. Its shadow can be paced.'),
          Me('My shadow and its shadow are cast by the same sun.'),
          K('I will climb it anyway.'),
          I('You will pace.')]), { img: 'assets/art/ch4/f2-thumb.jpg' }),
        panel(2, 'p2', 'Nested brass triangles, one inside another.', [
          A('Slide them like a telescope. Same corners every time.'),
          Me('Twice as long on every side.'),
          K('So twice the triangle.'),
          I('Count the small ones before you say that.')]),
        panel(2, 'p3', 'A goal mouth seen from above with a cone of light from the shooter.', [
          V('Goalie practice, seen from above. The shooter lights a cone across the net.'),
          Me('I am the goalie. On the line, I cover only my own width.'),
          I('And the cone at the line is six feet wide.')]),
        panel(2, 'p4', 'The goalie skates out from the net and the open part of the cone closes.', [
          Me('Skating out. The cone is narrower here.'),
          K('You did not grow!'),
          Me('The triangle shrank. Same shape, new size.'),
          I('Geometry that goalies learned with their knees.')]),
        panel(2, 'h', 'A history card: Thales and Euclid.', [
          V('Thales of Miletus, about 600 BCE, is said to have measured a pyramid from its shadow.'),
          I('Said by writers who lived centuries later.'),
          A('The method is sound either way, which is more than most stories manage.')])
      ],
      forge: {
        title: 'Cut the Angle', brief: 'Flat overhead model, shooter straight on. Open, not scored: why not skate all the way out? (A pass beats you.)',
        hint: 'Find two triangles of the same shape, then match side with side.',
        stars: [['pole'], ['stand', 'need'], ['why']],
        tasks: [
          { q: 'A 1.8 m player casts a 2.4 m shadow while the light pole casts 12 m. Commit the pole’s height.', parts: [num('pole', 'pole height, m', 9)] },
          { q: 'The shooter is 20 ft from the centre of a 6 ft goal mouth. How far out from the goal line must a 3 ft goalie stand to cover the cone? At 4 ft out, how wide must he be?', parts: [num('stand', 'stand out, ft', 10), num('need', 'width at 4 ft out, ft', 4.8, 0.001)] },
          { q: '★★★: why does the cone’s width shrink in step with the distance to the shooter?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'The goalie’s line is parallel to the goal line,'], ['b', 'so the small and large cone triangles have the same angles,'], ['c', 'so width matches distance from the shooter.'], ['x', 'because wider things are farther away,'], ['y', 'so width matches distance from the net.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    3: {
      k: 3, code: 'IV.3', title: 'Thales and the Inscribed Angle',
      plate: { title: 'Inscribed Angle and Thales', stmt: 'An angle at the circle is half the central angle on the same arc. So the angle in a semicircle is ' + T('90^\\circ') + ', and a right angle on the circle cuts off a diameter.',
        proof: 'Draw the radius to the vertex P. It makes two isosceles triangles, each with equal base angles, and each exterior angle at O is twice the angle at P on that side. Centre inside the angle: add. Outside: subtract. On a side: one triangle does it. A half circle has central angle 180°, so the angle is 90°. Converse: the central angle on the same arc is then 180°, so the chord passes through O.' },
      panels: [
        Object.assign(panel(3, 'p1', 'A face-off circle on the ice; Kit kneels guessing its centre, {{PLAYER}} sets a brass carpenter square on the circle, Iris watches from behind the boards.', [
          K('Centre ice. I will find it by eye.'),
          V('Two guesses. Two different centres.'),
          I('The circle knows where it is. Ask it properly.')]), { img: 'assets/art/ch4/f3-thumb.jpg' }),
        panel(3, 'p2', 'A carpenter square with its corner on the circle and both arms crossing it.', [
          Me('Carpenter’s square. Corner on the paint, arms across the circle.'),
          V('Mark where each arm crosses.'),
          K('Now you have two dots. Congratulations on your dots.'),
          Me('Join them, Kit.')]),
        panel(3, 'p3', 'Two diameters in gold crossing at the centre.', [
          V('Do it twice. Two diameters, crossing in gold.'),
          Me('Both pass through the middle, so the crossing is the middle.'),
          I('And why is each one a diameter?'),
          Me('That is the plate I want.')]),
        panel(3, 'p4', 'A point on a circle looking at a chord, with the angle reading held.', [
          I('A bead on a brass hoop. Slide it. Watch the angle.'),
          Me('It does not move.'),
          K('Broken instrument.'),
          I('Same chord. Stay on the same side and ask again.')]),
        panel(3, 'h', 'A history card: Thales and the ox.', [
          V('LEGEND: Thales sacrificed an ox after proving the angle in a semicircle is right.'),
          A('Told long afterwards, my friend. The ox declines to comment.'),
          I('Keep the proof. Return the ox.')], true)
      ],
      forge: {
        title: 'Centre Ice', brief: 'A square’s corner sits on a face-off circle. Its arms cross the circle 18 ft and 24 ft from the corner.',
        hint: 'A right angle on the circle cuts off a diameter.',
        stars: [['diam', 'rad'], ['insc'], ['why']],
        tasks: [
          { q: 'Commit the diameter and the radius of the circle.', parts: [num('diam', 'diameter, ft', 30), num('rad', 'radius, ft', 15)] },
          { q: '★★: a central angle of 80° stands on an arc. Commit the inscribed angle on the same arc.', parts: [num('insc', 'inscribed angle', 40)] },
          { q: '★★★: why does repeating the trick once find the centre?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'The square’s corner is a right angle on the circle,'], ['b', 'so the line joining its two marks is a diameter.'], ['c', 'Two different diameters cross only at the centre.'], ['x', 'The longer arm always points at the centre.'], ['y', 'Every chord passes through the centre.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    4: {
      k: 4, code: 'IV.4', title: 'Heron’s Mirror',
      plate: { title: 'Reflection Principle', stmt: 'The shortest path from A to the wall and on to B is found by reflecting B in the wall. At the best point both pieces make equal angles with the wall.',
        proof: 'A reflection keeps lengths, so the path A to H to B is as long as A to H to B′. Among all paths from A to B′ the straight segment is shortest (triangle inequality, IOU). It crosses the wall at the best H, where the vertical angles are equal, and the mirror carries one of them to the other side of B’s path.' },
      panels: [
        Object.assign(panel(4, 'p1', 'On the rink, {{PLAYER}} and Kit face each other across a puck with glowing lines between them, a brass mirror panel on the boards behind; Iris watches with folded arms.', [
          V('Bank a pass off the boards. Where must it hit for the shortest path?'),
          Me('Somewhere between us.'),
          K('Obviously the middle. It is the fairest.'),
          I('Ice is not interested in fairness.')]), { img: 'assets/art/ch4/f4-thumb.jpg' }),
        panel(4, 'p2', 'A second rink reflected behind the boards, with the target mirrored.', [
          A('Look through the boards, my friend. A ghost rink.'),
          Me('My teammate is in there, the same distance behind the wall.'),
          V('Every bank path has a twin of equal length that crosses the wall.')]),
        panel(4, 'p3', 'A path through the midpoint of the boards, visibly bent in the ghost rink.', [
          K('Aim at the midpoint. Done.'),
          Me('Look in the ghost rink. Your path has a bend.'),
          I('A bent path is a long path.'),
          V('Volleyball players know it: off a training wall, the nearer player takes the nearer bounce.')]),
        panel(4, 'p4', 'One straight gold line from the puck to the mirrored stick.', [
          I('One line. From the puck into the mirror.'),
          Me('Where it crosses the boards is where I aim.'),
          Me('And the two angles with the boards come out equal.')]),
        panel(4, 'h', 'A history card: Heron of Alexandria.', [
          V('Heron of Alexandria, 1st century CE, argues in his Catoptrics that reflected light takes the shortest path.'),
          K('So light plays off the boards.'),
          I('Better than you do.')])
      ],
      forge: {
        title: 'The Bank Pass', brief: 'Ideal bounce (a real puck loses speed). Passer 3 m from the boards, receiver 5 m, and 6 m apart along the boards.',
        hint: 'Reflect the receiver behind the boards, then use the straight line. Fractions like 4/3 are welcome.',
        stars: [['hit'], ['len'], ['tp', 'tr']],
        tasks: [
          { q: 'How far along the boards, from the point nearest the passer, should the puck hit?', parts: [num('hit', 'along the boards, m', 2.25, 0.001)] },
          { q: 'Commit the total length of the pass.', parts: [num('len', 'total length, m', 10)] },
          { q: '★★★: commit the tangent of the angle with the boards on each side.', parts: [frac('tp', 'tan, passer side', 4 / 3), frac('tr', 'tan, receiver side', 4 / 3)] }
        ]
      }
    },
    5: {
      k: 5, code: 'IV.5', title: 'Compass Only',
      plate: { title: 'Three Constructions', stmt: 'Two circles give an equilateral triangle. The points equidistant from A and B are the perpendicular bisector of AB. Bisecting the 60° angle gives 30°.',
        proof: 'Both circles have radius AB, so a crossing point is AB from A and from B: three equal sides (Euclid I.1). Each crossing is equidistant from A and B; if P is equidistant, the triangles PMA and PMB (M the midpoint) match by three sides (IOU: SSS), so the angle at M is right. The same three sides argument shows the angle bisector halves its angle.' },
      panels: [
        Object.assign(panel(5, 'p1', 'A drafting canvas with two pins and a segment; Iris holds up a protractor, {{PLAYER}} holds a brass drawing compass, Kit looks on sheepishly.', [
          V('Iris confiscates the protractor.'),
          I('Compass. Straightedge. Nothing with numbers on it.'),
          K('Cruel. Also illegal in several countries.'),
          Me('Then the circles will have to do the measuring.')]), { img: 'assets/art/ch4/f5-thumb.jpg' }),
        panel(5, 'p2', 'Two equal circles and the triangle joining the centres to a crossing.', [
          A('Two circles, each through the other’s centre.'),
          Me('The crossing is one radius from both. Three equal sides.'),
          I('So every angle is 60. Not measured: forced.')]),
        panel(5, 'p3', 'The line through both circle crossings, square to the segment.', [
          V('Kit produces a second protractor from his sleeve.'),
          K('Backup! For emergencies.'),
          Me('No need. The line through the two crossings is square and central.'),
          I('Confiscated anyway.')]),
        panel(5, 'p4', 'A seventeen-pointed star lighting inside a circle.', [
          V('A seventeen-point star lights on the dome.'),
          Me('Compass and straightedge did that?'),
          I('It can be done. We cite it. We have not vaulted it.')]),
        panel(5, 'h', 'A history card: Gauss and Wantzel.', [
          V('30 March 1796: Carl Friedrich Gauss, aged 18, finds that the regular 17-gon can be built.'),
          A('The first such advance in about two thousand years, and it settled his choice of mathematics.'),
          V('1837: Pierre Wantzel proves a general angle cannot be trisected with these tools.')])
      ],
      forge: {
        title: 'The Logo Template', brief: 'The team crest needs a 30° angle and a regular hexagon, built within par. No protractor exists.',
        hint: '60° comes free from an equilateral triangle. The radius steps round a circle exactly six times.',
        stars: [['c30'], ['hexa'], ['poly']],
        tasks: [
          { q: 'Build a 30° angle, par 4. Tap the moves in order.', parts: [tiles('c30', 'Tap four moves in order.', [['a', 'Draw a circle at A through B.'], ['b', 'Draw a circle at B through A.'], ['c', 'Join a crossing to A: 60° at A.'], ['d', 'Bisect the 60° angle.'], ['x', 'Mark 30° with a ruler.'], ['y', 'Halve the chord by eye.']], ['a', 'b', 'c', 'd'])] },
          { q: 'Build a regular hexagon, par 3.', parts: [tiles('hexa', 'Tap three moves in order.', [['a', 'Draw a circle at O.'], ['b', 'Step its radius round it, six marks.'], ['c', 'Join the six marks in order.'], ['x', 'Step its diameter round it.'], ['y', 'Measure 120° at each corner.']], ['a', 'b', 'c'])] },
          { q: '★★★: of the regular 5-, 7- and 17-gons, which can be built? Use the cited Gauss–Wantzel rule.', parts: [pickOne('poly', 'Constructible', [['all', '5, 7 and 17'], ['517', '5 and 17, not 7'], ['57', '5 and 7, not 17'], ['5', 'only 5']], '517')] }
        ]
      }
    }
  };

  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch4-f' + k + '-' + id, shelf: '4', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Angle Sum', 'THEOREM VAULTED', 'The angles of a flat triangle add to 180°.', T('\\alpha+\\beta+\\gamma=180^\\circ'), 'Three wedges on one chalk line.', 'A parallel through the top vertex copies both base angles beside the top one. This repays the IOU from Shelf III.', { limits: 'Flat geometry only. It rests on the parallel postulate.', who: 'Euclid I.32, about 300 BCE.' }),
    card(1, 'c2', 'Exterior Angle', 'THEOREM VAULTED', 'An exterior angle equals the two remote interior angles.', T('\\delta=\\alpha+\\beta'), 'The same leftover, seen twice.', 'Both the three angles and the pair on a straight line total 180°. Remove the shared angle.'),
    card(1, 'c3', 'The Parallel Postulate', 'IOU', 'Through a point off a line there is exactly one parallel.', '', 'The quiet assumption under the angle sum.', 'We assume it here. On a sphere it fails and triangles break 180° (lesson V.4).'),
    card(2, 'c1', 'Parallel Cut', 'THEOREM VAULTED', 'A parallel to one side divides the other two sides in the same ratio.', T('\\dfrac{AD}{DB}=\\dfrac{AE}{EC}'), 'One cut, two equal ratios.', 'Equal areas between parallels, and areas in the ratio of bases when heights agree (Euclid VI.2).'),
    card(2, 'c2', 'AA Similarity', 'THEOREM VAULTED', 'Two equal angles force the same shape.', T('\\dfrac{a}{a^{\\prime}}=\\dfrac{b}{b^{\\prime}}=\\dfrac{c}{c^{\\prime}}'), 'Same corners, same shape.', 'Lay one triangle on the other at an equal angle; the third sides are parallel, so the parallel cut applies. This is why slope is constant along a line.'),
    card(2, 'c3', 'Scaling Laws', 'THEOREM VAULTED', 'Lengths grow by k, areas by k², volumes by k³.', T('L\\to kL,\\;A\\to k^2A,\\;V\\to k^3V'), 'Double the sides, four times the area.', 'A square of side s becomes side ks, with area k²s². Every flat shape is filled by small squares, so the same factor holds.'),
    card(3, 'c1', 'Inscribed Angle', 'THEOREM VAULTED', 'The angle at the circle is half the central angle on the same arc.', T('\\angle APB=\\tfrac12\\angle AOB'), 'Move P on the long arc: nothing changes.', 'A radius to P makes two isosceles triangles; their exterior angles add (or subtract) to the central angle.', { limits: 'P on the short arc sees the other arc: 180° minus half the central angle.' }),
    card(3, 'c2', 'Thales’ Theorem', 'THEOREM VAULTED', 'An angle in a semicircle is a right angle, and a right angle on a circle cuts off a diameter.', T('90^\\circ=\\tfrac12\\cdot180^\\circ'), 'How to find centre ice with a square.', 'The diameter has central angle 180°. Conversely a 90° inscribed angle stands on a central angle of 180°.'),
    card(3, 'c3', 'LEGEND: The Ox of Thales', 'LEGEND', 'Thales is said to have sacrificed an ox after this proof.', '', 'A good story told much later.', 'No early witness records it. The theorem needs none.'),
    card(4, 'c1', 'Reflection Principle', 'THEOREM VAULTED', 'Mirror the target, then go straight.', T('AH+HB=AH+HB^{\\prime}\\ge AB^{\\prime}'), 'A ghost rink behind the boards.', 'Reflection keeps length, and the straight segment is shortest. Equal angles follow from vertical angles.', { who: 'Heron of Alexandria, 1st century CE.', limits: 'An ideal bounce. A real puck loses speed.' }),
    card(4, 'c2', 'Triangle Inequality', 'IOU', 'A straight segment is no longer than any detour.', T('AB^{\\prime}\\le AH+HB^{\\prime}'), 'The detour never wins.', 'We use it and have not proved it yet.'),
    card(5, 'c1', 'Euclid I.1', 'THEOREM VAULTED', 'Two circles give an equilateral triangle.', T('AB=BC=CA'), 'Three equal radii.', 'Both circles have radius AB, so the crossing is AB from each centre.'),
    card(5, 'c2', 'Perpendicular Bisector', 'THEOREM VAULTED', 'The points equally far from A and B form the line square to AB at its middle.', T('PA=PB'), 'The line through both circle crossings.', 'Triangles PMA and PMB match by three sides (IOU: SSS), so the two angles at M are equal and make a straight line.'),
    card(5, 'c3', 'Thirty Degrees at Par', 'THEOREM VAULTED', 'Bisect the 60° of an equilateral triangle.', T('60^\\circ/2=30^\\circ'), 'Four moves, no protractor.', 'Equal arcs make two triangles with three matching sides, so the two half angles are equal.'),
    card(5, 'c4', 'Gauss and Wantzel', 'CITED, NOT VAULTED', 'A regular n-gon is constructible exactly when n is a power of 2 times distinct Fermat primes.', T('n=2^k p_1p_2\\cdots'), '5 and 17 yes, 7 no.', 'Gauss showed the 17-gon can be built in 1796; Wantzel completed the other direction in 1837. We cite it and do not prove it here.'),
    card(5, 'c5', 'BONUS: No Trisection', 'CITED, NOT VAULTED', 'No compass and straightedge method trisects every angle.', '', 'Some angles can be cut in three. Not all.', 'Wantzel proved it in Paris in 1837. We cite it.')
  ];
  function note(id, k, tag, title, html, unlock, req, more) {
    var r = { id: id, shelf: '4', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    return Object.assign(r, more || {});
  }
  var records = [
    note('ch4f1-mn1', 1, 'MYTH BUSTED', 'The too-perfect triangle', 'A special drawing proves things about special triangles. Drag a corner before you believe it.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch4f2-mn1', 2, 'HISTORY', 'Who says Thales did it', 'The pyramid story comes from Diogenes Laertius and Plutarch, centuries after Thales lived.', 'After the Forge Job', { kind: 'field' }),
    note('ch4f3-mn1', 3, 'EASTER EGG', 'Coffee cup 4 of 9', 'On a ledge over the face-off circle. Lukewarm. Perfectly round rim, naturally.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch4/f3/h' }),
    note('ch4f4-mn1', 4, 'PARTY TRICK', 'The same wall in volleyball', 'Practising off a wall: aim at where your partner’s mirror image would stand.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch4f5-mn1', 5, 'HISTORY', 'A star for a choice', 'Gauss was 18. The 17-gon helped decide that he would be a mathematician and not a philologist.', 'After the Forge Job', { kind: 'field' })
  ];
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '4'); }; }
  var pins = [
    pin(28, 1, 'Every triangle looks like this one', 'drag one corner: 100°, 35°, 45°', '100+35+45=180', m(1, 'M2')),
    pin(29, 1, 'I measured 1,000 triangles', 'measurement is not proof; one parallel covers them all', '\\alpha+\\beta+\\gamma=180^\\circ', function (s) { return s.lessonDone(1, '4'); }),
    pin(30, 2, 'Double the sides, double the area', 'it is four times', '2^2=4\\ne 2', m(2, 'M2')),
    pin(31, 3, 'A chord looks the same from anywhere on the circle', 'cross the chord: 65° becomes 115°', '65^\\circ\\ne115^\\circ', m(3, 'M3')),
    pin(32, 4, 'Aim at the midpoint', 'from (0, 2) to (8, 6) it is longer', '\\sqrt{20}+\\sqrt{52}>8\\sqrt2', m(4, 'M3')),
    pin(33, 5, 'What can be drawn can be built', 'a regular 7-gon cannot (cited)', '7\\ne 2^k\\cdot3\\cdot5\\cdot17', function (s) { return s.lessonDone(5, '4'); })
  ];

  var meta = [
    { k: 1, title: 'One Parallel Line', img: 'assets/art/ch4/f1-thumb.jpg', toy: 'CANVAS · One Line', job: 'The Stick Lie' },
    { k: 2, title: 'Same Shape, New Size', img: 'assets/art/ch4/f2-thumb.jpg', toy: 'SHADOW and CONE', job: 'Cut the Angle' },
    { k: 3, title: 'Thales and the Inscribed Angle', img: 'assets/art/ch4/f3-thumb.jpg', toy: 'BRASS HOOP', job: 'Centre Ice' },
    { k: 4, title: 'Heron’s Mirror', img: 'assets/art/ch4/f4-thumb.jpg', toy: 'MIRROR RINK', job: 'The Bank Pass' },
    { k: 5, title: 'Compass Only', img: 'assets/art/ch4/f5-thumb.jpg', toy: 'CANVAS · Compass', job: 'The Logo Template' }
  ];
  g.TPF_STAGE_CH4 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
