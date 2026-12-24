/* The Proof Foundry · Chapter II stage data (M6a): Algebra You Can See. Script: docs/CHAPTER-PLAN.md, Shelf II.
   {{PLAYER}} is filled in at render time. M6b: painted 960x720 plates for the chapter opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch2-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, Z = function (s) { return ['zero', 'Zero-Divider', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch2/f' + k + '/' + tag, svg: 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch2/opening', img: 'assets/art/ch2/ch2-opening.jpg', alt: 'The bright Algebra bay of the Foundry: {{PLAYER}} sets a brass tile into the inlaid workbench beside a brass balance, Kit puzzled, Iris watching.', cup: false,
    kicker: 'Chapter II opens', title: 'Algebra You Can See', claim: 'Formulas are pictures, not spells.',
    lines: [
      V('SHELF II · ALGEBRA YOU CAN SEE. Deprecated: chants.'),
      K('I know this one! First, outer, inner, last.'),
      I('Why?'),
      K('Because… first. Then outer.'),
      V('The plate Kit vaulted turns to sand.'),
      Me('So a rule you can’t see is a rule you can’t keep.')
    ]
  };
  var closing = {
    img: 'assets/art/ch2/ch2-closing.jpg', alt: 'The Algebra bay in warm light: Iris, {{PLAYER}} and Kit at the bench beside completed brass tile frames and a blank stamped brass shelf plate.',
    kicker: 'Chapter II closes', title: 'Spells, or pictures?',
    lines: [
      V('SHELF II · Five pictures shelved. Zero chants.'),
      I('Spells, or pictures?'),
      Me('Pictures. And when the picture runs out, the rules that drew it.'),
      K('Even the square root of minus one hundred and twenty-one?'),
      I('Especially that one. It has a picture too. Not yet.'),
      V('Next shelf: a line meets a circle. How many times, {{PLAYER}}, and how would you know?')
    ]
  };

  var lessons = {
    1: {
      k: 1, code: 'II.1', title: 'Tiles That Multiply',
      plate: { title: 'Square of a Sum · Difference of Squares',
        stmt: T('(a+b)^2=a^2+2ab+b^2') + ' and ' + T('a^2-b^2=(a-b)(a+b)') + ' for all numbers a and b.',
        proof: 'Cut and slide shows it for a > b > 0. The distributive law carries it to every number: ' + T('(a+b)(a+b)=a^2+ab+ba+b^2') + '.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A square drum riser extended on two sides with bare strips of floor; {{PLAYER}} and Kit on the riser, Iris watching from below.', [
          V('The drum riser grows by b on each side.'),
          K('Old floor a², new bit b². Ordering a² + b² of flooring!'),
          I('Lay it. I’ll wait.'),
          Me('Kit… there are two bald rectangles up here.')]), { img: 'assets/art/ch2/f1-thumb.jpg' }),
        panel(1, 'p2', 'Brass tiles a squared, ab, ab and b squared fill the big square.', [
          Me('One a-square, one b-square, and two a-by-b strips. No gaps.'),
          V('(a + b)² = a² + 2ab + b²'),
          I('Kit lost 2ab. Where does it live?'),
          Me('In the two gold rectangles. You can point at it.')]),
        panel(1, 'p3', 'A strip is cut from a square of ice and slid to make an a minus b by a plus b rectangle.', [
          V('Rink crew, synthetic ice: cut a b-square from an a-square, slide the strip.'),
          Me('It becomes a rectangle, (a − b) by (a + b). So 49 × 51 is 2,500 minus 1.'),
          K('Party trick!'),
          I('Now invent your own.')]),
        panel(1, 'p4', 'A gold plate lettered first, outer, inner, last cracks apart.', [
          K('But my chant gets the same answer. Sometimes.'),
          I('Why does it get it?'),
          Me('Because every piece of one side meets every piece of the other. Four tiles.'),
          I('Keep the tiles. Scrap the chant.')]),
        panel(1, 'h', 'Arches of the House of Wisdom in Baghdad with a blank scroll.', [
          V('Baghdad, about 820 CE. Muhammad ibn Musa al-Khwarizmi writes at the House of Wisdom.'),
          V('His title gives us algebra (al-jabr, restoring a broken part). His name gives us algorithm.'),
          I('He had no x. No negative numbers. He had squares.'),
          Me('Then squares must be enough to start.')])
      ],
      forge: {
        title: 'The Practice Sheet',
        brief: 'A square sheet of synthetic ice has 30 m sides. The club widens one side by 2 m and shortens the other by 2 m.',
        hint: 'Draw the 30 by 30 square. What did you add, and what did you cut?',
        stars: [['area', 'lost'], ['m49', 'm98'], ['why']],
        tasks: [
          { q: 'Kit says “same area”. Commit the new area and how much was lost.', parts: [{ id: 'area', type: 'num', label: 'new area, m²', answer: 896 }, { id: 'lost', type: 'num', label: 'area lost, m²', answer: 4 }] },
          { q: 'Without a calculator.', parts: [{ id: 'm49', type: 'num', label: '49 × 51 =', answer: 2499 }, { id: 'm98', type: 'num', label: '98 × 102 =', answer: 9996 }] },
          { q: 'Widen by d and shorten by d on an n-metre square. Explain why the loss is always d².', parts: [{ id: 'why', type: 'tiles', label: 'Tap the reason in order.',
            bank: [['a', 'new area = (n + d)(n − d)'], ['b', '= n² − nd + nd − d²'], ['c', '= n² − d²'], ['e', 'so the loss is d²'], ['x', '= n² + d²'], ['y', 'because two extra metres cancel out']], answer: ['a', 'b', 'c', 'e'] }] }
        ]
      }
    },
    2: {
      k: 2, code: 'II.2', title: 'Al-Khwarizmi’s Missing Corner',
      plate: { title: 'The Quadratic Formula',
        stmt: 'For ' + T('a\\ne 0') + ' and ' + T('b^2-4ac\\ge 0') + ': ' + T('x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}') + '. The sign of ' + T('b^2-4ac') + ' counts real roots: 2, 1 or 0.',
        proof: 'Divide by a, then fill the missing corner: ' + T('\\left(x+\\dfrac{b}{2a}\\right)^2=\\dfrac{b^2-4ac}{4a^2}') + '. Take both square roots. Derived first, named second.' },
      panels: [
        Object.assign(panel(2, 'p1', 'Iris reads a blank parchment scroll to {{PLAYER}} beside brass tiles: a square with strips along two sides and an open corner.', [
          I('“A square and ten of its roots make thirty-nine.”'),
          Me('A square… and ten of its sides?'),
          K('Where’s the x? You can’t have algebra without an x!'),
          I('He did. Solve it anyway.')]), { img: 'assets/art/ch2/f2-thumb.jpg' }),
        panel(2, 'p2', 'A square of side x with two strips of width 5 and a missing corner.', [
          Me('Square x². Ten roots are a strip, so split it: 5x on two sides.'),
          V('x² + 5x + 5x = 39. One corner is missing.'),
          I('A shape with a bite out of it. What would you like to do to it?'),
          Me('Finish it.')]),
        panel(2, 'p3', 'A five by five tile drops into the missing corner.', [
          Me('The hole is 5 × 5. Add 25 to the picture, and 25 to the other side.'),
          V('(x + 5)² = 64, so the side is 8 and x = 3.'),
          K('You added a tile out of nowhere!'),
          Me('To both sides. The balance never noticed.')]),
        panel(2, 'p4', 'The height of a flipped puck, a parabola crossing the line of the glass.', [
          V('A clearing flip: h = 8t − 5t² metres after t seconds. The glass is 2.4 m.'),
          K('A puck isn’t a tile.'),
          I('The equation can’t tell the difference.'),
          Me('Same corner, new costume: ax² + bx + c.')]),
        panel(2, 'h', 'His second picture: four strips around a square with four corners to fill.', [
          V('He proved it twice. Second picture: ten roots as four strips, then four little corners.'),
          V('Four corners of 2½ by 2½ make 25. Same 64, same 3.'),
          I('He found 3. Did he find everything?'),
          Me('A length can’t be negative. A number can.')])
      ],
      forge: {
        title: 'Over the Glass',
        brief: 'A clearing flip has height h = 8t − 5t² metres after t seconds (air ignored). The glass top is 2.4 m up.',
        hint: 'Set 8t − 5t² = 2.4, move everything to one side, then fill the corner or use the formula.',
        stars: [['t1', 't2'], ['tp'], ['peak', 'form']],
        tasks: [
          { q: 'The puck is above the glass between two times. Commit both.', parts: [{ id: 't1', type: 'num', label: 'first time, s', answer: 0.4 }, { id: 't2', type: 'num', label: 'second time, s', answer: 1.2 }] },
          { q: 'When is it highest?', parts: [{ id: 'tp', type: 'num', label: 'time of the peak, s', answer: 0.8 }] },
          { q: 'Complete the square and commit the peak height.', parts: [{ id: 'form', type: 'pick', label: 'Which completed square equals 8t − 5t²?',
            options: [['a', '3.2 − 5(t − 0.8)²'], ['b', '3.2 + 5(t − 0.8)²'], ['c', '0.64 − 5(t − 0.8)²']], answer: 'a' }, { id: 'peak', type: 'num', label: 'peak height, m', answer: 3.2 }] }
        ]
      }
    },
    3: {
      k: 3, code: 'II.3', title: 'The Flip and the Fence',
      plate: { title: 'The Flip Rule · AM-GM for Two',
        stmt: 'If ' + T('a<b') + ' then ' + T('-a>-b') + '. For ' + T('a,b\\ge 0') + ': ' + T('\\dfrac{a+b}{2}\\ge\\sqrt{ab}') + ', with equality only when ' + T('a=b') + '.',
        proof: T('(-a)-(-b)=b-a>0') + '. And ' + T('(a+b)^2-4ab=(a-b)^2\\ge 0') + ': a square is never negative.' },
      panels: [
        Object.assign(panel(3, 'p1', 'Kit proudly holds up a flipped brass arrow tile beside a long mirrored brass rail; Iris unimpressed, {{PLAYER}} sceptical.', [
          V('3 < 5. Multiply both sides by −1.'),
          K('Easy. −3 < −5. The arrow stays. I like that arrow.'),
          I('Is it colder at minus three, or minus five?'),
          Me('Minus five. Kit’s arrow is pointing at the wrong kid.')]), { img: 'assets/art/ch2/f3-thumb.jpg' }),
        panel(3, 'p2', 'A number line reflected at zero; the order of two points reverses.', [
          Me('Times −1 is a mirror at zero. Left and right swap places.'),
          V('If a < b then b − a > 0, so (−a) − (−b) > 0, so −a > −b.'),
          K('So flip it because the rule says!'),
          I('Flip it because the line did.')]),
        panel(3, 'p3', 'Three sides of a rectangular pen of rink boards against a wall.', [
          V('40 m of portable rink boards. A wall for the fourth side.'),
          K('A square! Squares always win.'),
          I('Do they? Which competition?'),
          Me('Let me try a few before I trust the word “always”.')]),
        panel(3, 'p4', 'A measuring cord along the sides of a pen.', [
          Me('Depth x, so the long side is 40 − 2x. Area: x(40 − 2x).'),
          V('A quadratic. You already own a tool that finds its top.'),
          K('The missing corner again?'),
          I('It does get around.')]),
        panel(3, 'h', 'Four a by b tiles make a pinwheel with a small square hole.', [
          V('Four a × b tiles in a square of side a + b. In the middle, a hole of side a − b.'),
          Me('The tiles can never cover more than the whole square. 4ab ≤ (a + b)².'),
          I('And when exactly does the hole vanish?'),
          Me('When a = b. That is the only time.')])
      ],
      forge: {
        title: 'The Boards',
        brief: '40 m of portable rink boards fence three sides of a practice pen against a wall.',
        hint: 'Depth x, length 40 − 2x. Complete the square on the area.',
        stars: [['depth', 'len', 'area'], ['proof'], ['side', 'area4']],
        tasks: [
          { q: 'Find the best pen against the wall.', parts: [{ id: 'depth', type: 'num', label: 'depth, m', answer: 10 }, { id: 'len', type: 'num', label: 'along the wall, m', answer: 20 }, { id: 'area', type: 'num', label: 'area, m²', answer: 200 }] },
          { q: 'Now prove that nothing beats it.', parts: [{ id: 'proof', type: 'tap', label: 'Tap the line that proves it.',
            lines: ['x(40 − 2x) = 200 − 2(x − 10)²', 'x = 9 and x = 11 both give less than 200', '40 ÷ 4 = 10, so 10 is the middle'], answer: 0 }] },
          { q: 'No wall now: all four sides from the same 40 m.', parts: [{ id: 'side', type: 'num', label: 'best side, m', answer: 10 }, { id: 'area4', type: 'num', label: 'best area, m²', answer: 100 }] }
        ]
      }
    },
    4: {
      k: 4, code: 'II.4', title: 'Roots Are Factors',
      plate: { title: 'Remainder, Factor and Vieta',
        stmt: 'Dividing ' + T('p(x)') + ' by ' + T('x-r') + ' leaves ' + T('p(r)') + '. So ' + T('p(r)=0') + ' exactly when ' + T('x-r') + ' is a factor, and a nonzero polynomial of degree n has at most n roots.',
        proof: 'Write ' + T('p(x)=(x-r)q(x)+c') + ' with c a constant, and put ' + T('x=r') + '. Expanding ' + T('(x-r)(x-s)') + ' gives Vieta: ' + T('r+s=-B,\\;rs=C') + '. IOU: division always works (shown on examples).' },
      panels: [
        Object.assign(panel(4, 'p1', 'The brass ring gremlin Zero-Divider guards a locked brass scoreboard cabinet beside three brass wheels; Iris and Kit look on.', [
          Z('My scoreboard reads zero at three secret numbers. Guess all three.'),
          K('I’ll try every number!'),
          I('All of them?'),
          Me('No. Find one, and see what it leaves behind.')]), { img: 'assets/art/ch2/f4-thumb.jpg' }),
        panel(4, 'p2', 'Three number wheels.', [
          Me('x = 1: 1 − 4 − 7 + 10 = 0. One wheel clicks.'),
          V('p(1) = 0. So (x − 1) comes out as a factor.'),
          K('How do you know it comes out clean?'),
          Me('The leftover when you divide by (x − r) is p(r). Here it is zero.')]),
        panel(4, 'p3', 'The scoreboard curve crossing zero at three pins.', [
          V('What is left is a quadratic. You have met those.'),
          Me('Factor it, and the other two numbers fall out.'),
          Z('Lucky. Next lock has a fourth number.'),
          I('A cubic with four? Show me the fourth factor.')]),
        panel(4, 'p4', 'A blank plate comparing x squared plus Bx plus C with x minus r times x minus s.', [
          I('Before you solved anything, the coefficients were talking.'),
          Me('Expand (x − r)(x − s): x² − (r + s)x + rs.'),
          V('So the roots add to −B and multiply to C.'),
          K('The answers were written on the front?'),
          I('Their sum was.')]),
        panel(4, 'h', 'Viete’s convention: vowels for unknowns, consonants for knowns.', [
          V('1590s. François Viète uses letters for the knowns as well as the unknowns.'),
          V('Vowels for what you seek, consonants for what you are given.'),
          Me('So one line covers every scoreboard at once.'),
          I('That is what a letter is for.')])
      ],
      forge: {
        title: 'The Scoreboard Code',
        brief: 'p(x) = x³ − 4x² − 7x + 10. Crack the lock, then check it against the coefficients.',
        hint: 'Try small whole numbers that divide 10. One root opens the other two.',
        stars: [['r1', 'r2', 'r3'], ['rem'], ['sum', 'prod']],
        tasks: [
          { q: 'The three numbers, smallest first.', parts: [{ id: 'r1', type: 'num', label: 'smallest root', answer: -2 }, { id: 'r2', type: 'num', label: 'middle root', answer: 1 }, { id: 'r3', type: 'num', label: 'largest root', answer: 5 }] },
          { q: 'What remainder does p(x) leave on division by (x − 3)?', parts: [{ id: 'rem', type: 'num', label: 'remainder', answer: -20 }] },
          { q: 'Check the roots against the coefficients.', parts: [{ id: 'sum', type: 'num', label: 'sum of the roots', answer: 4 }, { id: 'prod', type: 'num', label: 'product of the roots', answer: -10 }] }
        ]
      }
    },
    5: {
      k: 5, code: 'II.5', title: 'The Cubic Duel',
      plate: { title: 'Bombelli’s Passage',
        stmt: T('(2\\pm\\sqrt{-1})^3=2\\pm\\sqrt{-121}') + ', so the formula’s two cube-root terms add to 4. And ' + T('4^3=64=15\\cdot 4+4') + ' checks without any of it.',
        proof: 'With the rule ' + T('i^2=-1') + ': ' + T('(2+i)^2=3+4i') + ', then ' + T('(3+4i)(2+i)=2+11i') + '. Note ' + T('11i=\\sqrt{-121}') + '. The general cubic formula is in DEEP CODEX.' },
      panels: [
        Object.assign(panel(5, 'p1', 'Venice, 1535: Tartaglia and Fior face each other across a table with two stacks of blank papers, scholars watching.', [
          V('Venice, 1535. Antonio Fior challenges Niccolò Tartaglia: thirty problems each.'),
          V('Fior holds a secret method from Scipione del Ferro. Tartaglia, “the stammerer”, holds his nerve.'),
          V('Days before the deadline Tartaglia finds the method. He solves all of Fior’s. Fior solves none of his.'),
          Me('Thirty-nothing. That’s not a game, that’s a shutout.')]), { img: 'assets/art/ch2/f5-thumb.jpg' }),
        panel(5, 'p2', 'A plank bridge vanishing into indigo fog.', [
          V('1539. Cardano coaxes the secret out, as a poem, under oath not to publish.'),
          V('1545. He finds del Ferro had it earlier, decides the oath no longer binds, prints it, credits both.'),
          Me('x³ = 15x + 4. I can see the answer is 4.'),
          I('Good. Now ask the formula.')]),
        panel(5, 'p3', 'A bridge with the square root of minus one hundred and twenty-one hanging in the fog.', [
          V('The formula asks for √(−121) on the way.'),
          K('No such number. Bridge closed. I’m going home.'),
          I('Nothing squares to it on your number line. Correct.'),
          Me('But what if I keep the old rules, add one, i² = −1, and walk?')]),
        panel(5, 'p4', 'The bridge lands on solid ground at x equals four.', [
          V('1572. Rafael Bombelli calculates with those roots and gets the right answer out.'),
          Me('2 + i and 2 − i. The fog cancels and leaves 4.'),
          I('Check it without the fog.'),
          Me('64 = 60 + 4. It holds.')]),
        panel(5, 'h', 'Two podiums in a columned hall in Milan, labelled T and F.', [
          V('Milan, 1548. Tartaglia meets Lodovico Ferrari, Cardano’s student, in public.'),
          V('Tartaglia leaves before it ends. Ferrari had already cracked the quartic.'),
          K('So who won the secret?'),
          I('Whoever proved it where others could check.')], true)
      ],
      forge: {
        title: 'The Other Two',
        brief: 'x³ − 15x − 4 = 0. You know 4. The formula walked through √(−121). Who else is hiding?',
        hint: 'Take out (x − 4). Then fill the corner on what is left.',
        stars: [['fac'], ['disc'], ['roots', 'truth']],
        tasks: [
          { q: 'Factor the cubic.', parts: [{ id: 'fac', type: 'pick', label: 'x³ − 15x − 4 =', options: [['a', '(x − 4)(x² − 4x + 1)'], ['b', '(x − 4)(x² + 4x + 1)'], ['c', '(x − 4)(x² + 4x − 1)']], answer: 'b' }] },
          { q: 'For the quadratic left over, how many real roots? Compute b² − 4ac.', parts: [{ id: 'disc', type: 'num', label: 'b² − 4ac =', answer: 12 }] },
          { q: 'Name the other two roots, and say what they are.', parts: [{ id: 'roots', type: 'pick', label: 'The other roots are', options: [['a', '−2 ± √3'], ['b', '2 ± √3'], ['c', '−4 ± √3']], answer: 'a' },
            { id: 'truth', type: 'pick', label: 'So all three roots are', options: [['a', 'real, though the formula went through √(−121)'], ['b', 'imaginary, because the formula used √(−121)'], ['c', 'whole numbers']], answer: 'a' }] }
        ]
      }
    }
  };

  /* ---------- CODEX cards (opened by vaulting the lesson) ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch2-f' + k + '-' + id, shelf: '2', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Square of a Sum', 'THEOREM VAULTED', 'A square of side a + b holds two squares and two rectangles.', T('(a+b)^2=a^2+2ab+b^2'), 'Point at the 2ab: two gold rectangles.', 'The picture needs a, b > 0. The distributive law proves it for every pair of numbers, negatives included.', { limits: 'It does not say ' + T('(a+b)^2=a^2+b^2') + ' unless ab = 0.' }),
    card(1, 'c2', 'Difference of Squares', 'THEOREM VAULTED', 'Cut a b-square from an a-square; the rest slides into one rectangle.', T('a^2-b^2=(a-b)(a+b)'), '49 × 51 = 2,500 − 1.', 'Cut and slide is drawn for a > b > 0. Expanding the right side proves it for all numbers: the middle terms cancel.'),
    card(1, 'c3', 'Distributive law as area', 'PLATE', 'One rectangle, cut into strips, has the same area.', T('a(b+c)=ab+ac'), 'Every expansion is this law used again.', 'For positive numbers it is a picture of area. As a law for all numbers it is a starting fact, listed on The Dependency Map.'),
    card(1, 'c4', 'DEPRECATED: letter-order chants', 'DEPRECATED', 'A chant names an order, never a reason. It stops at two brackets of two.', '', 'Every piece meets every piece. That works for any size.', 'Try a chant on (a + b + c)(d + e): six products, and no rhyme. The area grid still works.'),
    card(2, 'c1', 'Completing the square', 'METHOD', 'Split the x-strip in half, wrap it round the square, fill the corner.', T('x^2+bx=\\left(x+\\tfrac{b}{2}\\right)^2-\\left(\\tfrac{b}{2}\\right)^2'), 'Add the corner to both sides.', 'With a leading coefficient, divide by it first (it must not be zero).'),
    card(2, 'c2', 'The Discriminant', 'THEOREM VAULTED', 'The number under the root counts the real answers.', T('\\Delta=b^2-4ac'), 'Positive: two. Zero: one. Negative: none on the real line.', 'With ' + T('\\Delta<0') + ' the square would have to be negative, and no real square is.'),
    card(2, 'c3', 'The Quadratic Formula', 'THEOREM VAULTED', 'Completing the square once, for every quadratic.', T('x=\\dfrac{-b\\pm\\sqrt{b^2-4ac}}{2a}'), 'Derived first, named second.', T('\\left(x+\\dfrac{b}{2a}\\right)^2=\\dfrac{b^2-4ac}{4a^2}') + ' and then both square roots.', { limits: 'a must not be 0. Real roots need ' + T('b^2-4ac\\ge 0') + '.' }),
    card(2, 'c4', 'Al-jabr', 'HISTORY', 'Restoring a broken part: moving a taken-away term to the other side as an added one.', '', 'Al-Khwarizmi, Baghdad, about 820 CE.', 'His equations are sentences and his proofs are squares. He has no negative numbers, so he keeps separate cases.', { who: 'Muhammad ibn Musa al-Khwarizmi', when: 'about 820 CE' }),
    card(3, 'c1', 'The Flip Rule', 'THEOREM VAULTED', 'Multiplying by a negative number mirrors the line, so order reverses.', T('a<b\\;\\Rightarrow\\;-a>-b'), 'Flip because the line flipped.', 'For c < 0: ' + T('cb-ca=c(b-a)<0') + ', so ' + T('ca>cb') + '.'),
    card(3, 'c2', 'AM-GM for two', 'THEOREM VAULTED', 'The average of two non-negative numbers is at least their geometric mean.', T('\\dfrac{a+b}{2}\\ge\\sqrt{ab}'), 'Equal only when a = b.', T('(a+b)^2-4ab=(a-b)^2\\ge 0') + ', then take the non-negative square root.', { limits: 'Needs ' + T('a,b\\ge 0') + '.' }),
    card(3, 'c3', 'Inequality moves', 'METHOD', 'Safe: add or subtract anything; multiply by a positive. Flip: multiply or divide by a negative.', '', 'Illegal: multiplying by a letter whose sign you don’t know.', 'Zero is its own trap: multiplying by 0 destroys a strict inequality altogether.'),
    card(3, 'c4', 'DEPRECATED: flip because the rule says', 'DEPRECATED', 'A rule with no picture gets forgotten at the worst moment.', '', 'Draw the mirror.', 'Test one number on each side of your answer. It costs ten seconds.'),
    card(4, 'c1', 'Remainder Theorem', 'THEOREM VAULTED', 'The leftover on division by x − r is just the value at r.', T('p(x)=(x-r)q(x)+p(r)'), 'No long division needed for the remainder.', 'The remainder has degree below 1, so it is a constant c. Put x = r: the first term vanishes and c = p(r).', { limits: 'IOU: that polynomial division always works.' }),
    card(4, 'c2', 'Factor Theorem', 'THEOREM VAULTED', 'r is a root exactly when x − r is a factor.', T('p(r)=0\\iff (x-r)\\mid p(x)'), 'Find one, peel it off.', 'Each root peels one degree off, so a nonzero polynomial of degree n has at most n roots.'),
    card(4, 'c3', 'Vieta', 'THEOREM VAULTED', 'The coefficients know the sum and product of the roots.', T('r+s=-B,\\qquad rs=C'), 'For x² + Bx + C.', 'For ' + T('x^3+Ax^2+Bx+C') + ': sum ' + T('-A') + ', pairs ' + T('B') + ', product ' + T('-C') + '.', { who: 'François Viète', when: '1590s' }),
    card(4, 'c4', 'STACK LINK: square-cube law', 'STACK LINK', 'Scale every length by k: areas grow by k², volumes by k³.', T('A\\propto k^2,\\quad V\\propto k^3'), 'Powers of a length tell you how a thing grows.', 'The same law decides how thick a giant suit’s legs would need to be.', { stack: '<i>Build the Suit</i>: square-cube law.' }),
    card(5, 'c1', 'Bombelli’s Passage', 'THEOREM VAULTED', 'Two expressions with i in them add to an ordinary 4.', T('(2\\pm i)^3=2\\pm 11i'), 'The fog cancels.', 'DEEP CODEX, the general cubic: for ' + T('x^3=px+q') + ', ' + T('x=\\sqrt[\\scriptstyle 3]{\\tfrac q2+\\sqrt D}+\\sqrt[\\scriptstyle 3]{\\tfrac q2-\\sqrt D}') + ' with ' + T('D=\\left(\\tfrac q2\\right)^2-\\left(\\tfrac p3\\right)^3') + '. The two cube roots must be chosen so that their product is ' + T('p/3') + '.', { who: 'Rafael Bombelli', when: '1572' }),
    card(5, 'c2', 'Impossible numbers, preview', 'PREVIEW', 'A declared rule of the game: i² = −1. All the other rules stay.', T('i^2=-1'), 'Its picture arrives in Shelf V.', 'No real number squares to −1. We are building a bigger set of numbers, and it has to keep the distributive law.')
  ];

  /* ---------- Margin Notes ---------- */
  function note(id, k, tag, title, html, unlock, req, more) {
    var r = { id: id, shelf: '2', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    return Object.assign(r, more || {});
  }
  var records = [
    note('ch2f1-mn1', 1, 'PARTY TRICK', 'Squares near 50', 'For small d, ' + T('(50+d)^2=2500+100d+d^2') + '. So 53² is 2,809 before the whistle.', 'After the Forge Job', { kind: 'field' }),
    note('ch2f2-mn1', 2, 'COLD CASE', 'The root with no name', T('x^2+10x=39') + ' gives x = 3 for al-Khwarizmi. We also find ' + T('x=-13') + ', a root he had no language for.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch2f3-mn1', 3, 'MYTH BUSTED', 'The square is not always best', 'Against a wall a 13⅓ m square uses all 40 m and gives about 177.8 m². The 10 by 20 pen gives 200.', 'After the Forge Job', { kind: 'field' }),
    note('ch2f4-mn1', 4, 'OPEN THREAD', 'Past the cubic', 'Degrees 2, 3 and 4 have general root formulas with radicals. From degree 5 on, no such general formula exists (CITED: Abel and Ruffini).', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch2f5-mn1', 5, 'HISTORY', 'Tartaglia’s poem', 'He hid the method in verse, beginning “Quando che ’l cubo con le cose appresso”: when the cube and the things together… Ferrari later solved the quartic.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch2f5-mn2', 5, 'EASTER EGG', 'Coffee cup 2 of 9', 'Found it in the Milan hall. Somebody had to stay up for that contest.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch2/f5/h' })
  ];

  /* ---------- Scrap Heap: broken claims pinned with their killers ---------- */
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '2'); }; }
  var pins = [
    pin(7, 1, '(a + b)² = a² + b²', 'a = b = 1: 4 is not 2', 'a=b=1:\\;4\\ne 2', m(1, 'M1')),
    pin(8, 1, '1 = 2, proved by cancelling (a − b)', 'with a = b that divides by zero', 'a=b\\Rightarrow a-b=0', function (s) { return s.lessonDone(1, '2'); }),
    pin(9, 3, '3 < 5, so −3 < −5', '−3 lies to the right of −5', '-3>-5', m(3, 'M1')),
    pin(10, 3, 'The best pen against a wall is a square', 'a 13⅓ square gives 177.8; 10 × 20 gives 200', '\\left(\\tfrac{40}{3}\\right)^2<200', m(3, 'M3')),
    pin(11, 4, 'A cubic can have four roots if you look hard enough', 'four roots would need four factors, so degree at least 4', '\\deg\\ge 4', m(4, 'M2')),
    pin(12, 5, 'A square root of a negative means no answer anywhere', 'x³ = 15x + 4 runs through √(−121) and ends at 4', '4^3=15\\cdot 4+4', m(5, 'M3'))
  ];

  var meta = [
    { k: 1, title: 'Tiles That Multiply', img: 'assets/art/ch2/f1-thumb.jpg', toy: 'TILE SLIDER · Square and Difference', job: 'The Practice Sheet' },
    { k: 2, title: 'Al-Khwarizmi’s Missing Corner', img: 'assets/art/ch2/f2-thumb.jpg', toy: 'TILE SLIDER · Complete the Square', job: 'Over the Glass' },
    { k: 3, title: 'The Flip and the Fence', img: 'assets/art/ch2/f3-thumb.jpg', toy: 'BALANCE FLIP · Mirror and Pinwheel', job: 'The Boards' },
    { k: 4, title: 'Roots Are Factors', img: 'assets/art/ch2/f4-thumb.jpg', toy: 'ROOT FINDER', job: 'The Scoreboard Code' },
    { k: 5, title: 'The Cubic Duel', img: 'assets/art/ch2/f5-thumb.jpg', toy: 'DUEL CLOCK', job: 'The Other Two' }
  ];
  g.TPF_STAGE_CH2 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
