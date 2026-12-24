/* The Proof Foundry · Shelf 0 stage data (M7a): Bench Check, the optional warm-up. Script: docs/CHAPTER-PLAN.md, Shelf 0,
   and docs/CHAPTER-0-BENCH-CHECK.md. {{PLAYER}} is filled in at render time. M7b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch0-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; }, V = function (s) { return ['console', '', s]; };
  function panel(k, tag, svg, alt, lines) { return { id: 'ch0/f' + k + '/' + tag, svg: svg, alt: alt, lines: lines }; }
  var opening = { id: 'ch0/opening', img: 'assets/art/ch0/ch0-opening.jpg', alt: 'The bright calibration bench of the Foundry: Iris checks a brass balance, {{PLAYER}} sights along a brass ruler, Kit holds dividers.', kicker: 'Shelf 0 · optional warm-up', title: 'Bench Check', claim: 'Are your instruments true?',
    lines: [V('SHELF 0 · BENCH CHECK. Optional. Nothing here gates anything.'), I('Not a test. A test can fail you. This only tells you which ruler is bent.'), K('Mine’s bent. I bent it myself. Custom.'), Me('So we find the bent ones before we build on them?'), I('Unless you prefer to find them on the roof.')] };
  var closing = { img: 'assets/art/ch0/ch0-closing.jpg', alt: 'A warm workbench: Iris, {{PLAYER}} and Kit beside a brass rack of nine blank gauges, neatly racked and ready.', kicker: 'Bench Check closes', title: 'Which ruler was bent?',
    lines: [V('NINE INSTRUMENTS READ.'), I('Which one surprised you?'), Me('The ones I was sure about.'), K('Mine’s still bent.'), I('Good. Now you know which way.'), V('Next: a machine that tells the truth forty times, {{PLAYER}}. Then what?')] };

  function lesson(k, o) {
    var n = 'f' + k;
    return {
      k: k, code: '0.' + k, title: o.title, plate: o.plate,
      panels: (k === 1 ? [opening] : []).concat([
        Object.assign(panel(k, 'p1', n + 'p1', P1ALT[k], o.hook), { img: P1IMG[k] }),
        panel(k, 'p2', n + 'p2', o.picture, o.story),
        panel(k, 'h', 'h' + k, 'A history plate: ' + o.title + '.', o.history)
      ]),
      forge: o.forge
    };
  }
  function num(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer }; }
  function pick(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }
  function forge(title, brief, hint, stars, tasks) { return { title: title, brief: brief, hint: hint, stars: stars, tasks: tasks.map(function (t) { return { q: t[0], parts: t[1] }; }) }; }

  /* M7b: alt text for each lesson's painted first-story plate (p1) */
  var P1ALT = {
    1: 'Two small brass tabletop machines side by side; Kit holds a ball between them, {{PLAYER}} crouches at the chutes, Iris watches.',
    2: '{{PLAYER}} at the drum kit beside a brass clockwork drum machine; Iris watches the loop wheels, Kit sorts brass discs on a tray.',
    3: '{{PLAYER}} turns a large brass dial beside a staircase of blocks that doubles at every step; Kit amazed, Iris watching.',
    4: 'A brass balance beam and a long brass rod on the bench; {{PLAYER}} slides a test token, Iris watches the beam, Kit holds a weight.',
    5: 'A brass-grid board with a slope triangle and brass straightedges; {{PLAYER}} sights along a brass level, Iris and Kit beside him.',
    6: 'A small clay puck beside a much larger one, a brass cube and a block of small brass cubes; {{PLAYER}} with a brush, Kit holding clay, Iris watching.',
    7: 'A card triangle with its three corners torn off and laid along a brass ruler; {{PLAYER}} arranges them, Iris watching, Kit sheepish.',
    8: 'A rectangular card template with a corner notch and brass edging around its outline; {{PLAYER}} traces it, Iris watching, Kit holds the cut piece.',
    9: 'Kit tips two dice over a square grid tray beside a brass seesaw; {{PLAYER}} counts the compartments, Iris watching.'
  };
  var P1IMG = { 1: 'assets/art/ch0/f1-thumb.jpg', 2: 'assets/art/ch0/f2-thumb.jpg', 3: 'assets/art/ch0/f3-thumb.jpg', 4: 'assets/art/ch0/f4-thumb.jpg', 5: 'assets/art/ch0/f5-thumb.jpg',
    6: 'assets/art/ch0/f6-thumb.jpg', 7: 'assets/art/ch0/f7-thumb.jpg', 8: 'assets/art/ch0/f8-thumb.jpg', 9: 'assets/art/ch0/f9-thumb.jpg' };
  var lessons = {
    1: lesson(1, {
      title: 'Sign Gauge', picture: 'Parabolas above and below the axis: (−x) squared and minus x squared.',
      plate: { title: 'What the minus sign grips', stmt: T('-x^2') + ' means the opposite of ' + T('x^2') + ', while ' + T('(-x)^2=x^2') + '. So ' + T('-3^2=-9') + ' and ' + T('(-3)^2=9') + '.', proof: 'By agreement a power binds before a minus sign. Brackets are the only way to hand the minus to the power as well.' },
      hook: [K('−3² + (−2)³ ÷ 4 = 7. Checked it twice.'), I('The same way, twice?'), V('Commit a value before you go on.'), Me('Something in there grabbed the wrong sign.')],
      story: [Me('Two machines. One squares, then flips. One flips, then squares.'), I('Same input. Same answer?'), Me('Only for zero.'), K('So the brackets are… load-bearing?')],
      history: [V('China, before 100 CE: The Nine Chapters calculates with rods in two colours, gains and debts.'), V('India, 628: Brahmagupta writes rules for “fortunes” and “debts”.'), K('Europe was on board right away, obviously.'), I('Europe argued about it for another thousand years.')],
      forge: forge('The Plus–Minus Sheet', 'A winger’s plus–minus over four games reads +2, −3, +1, −4. The rink ice sits at −6 °C and the lobby at 18 °C.', 'Powers first, then the sign. A difference is top minus bottom.', [['total', 'gap'], ['neg', 'br'], ['why']], [
        ['Read the sheet and the thermometers.', [num('total', 'four-game total', -4), num('gap', 'lobby minus ice, °C', 24)]],
        ['Two look-alikes. Commit both.', [num('neg', '−5² =', -25), num('br', '(−5)² =', 25)]],
        ['Why is −3² negative?', [tiles('why', 'Tap the reason in order.', [['a', 'the power binds first: 3² = 9,'], ['b', 'then the minus takes the opposite,'], ['c', 'so −3² = −9.'], ['x', 'the minus is glued to the 3,'], ['y', 'because negatives never square.']], ['a', 'b', 'c'])]]
      ])
    }),
    2: lesson(2, {
      title: 'Prime Sieve', picture: 'Two rows of beats, every 12 and every 18, meeting at 36 and 72.',
      plate: { title: 'Lowest common multiple', stmt: 'The first beat two loops share is the lowest common multiple: take every prime at its highest power. ' + T('12=2^2\\cdot 3,\\;18=2\\cdot 3^2') + ', so ' + T('\\operatorname{lcm}=2^2\\cdot 3^2=36') + '.', proof: 'A common multiple of 12 must hold two 2s and one 3; of 18, one 2 and two 3s. The smallest number holding both holds two of each. IOU: every whole number above 1 splits into primes in one way only.' },
      hook: [V('Two drum loops start together: 12 beats and 18 beats.'), K('12 × 18 = 216. Long wait.'), I('Is that the first time, or merely a time?'), Me('First time. There may be an earlier one.')],
      story: [Me('12 is 2·2·3. 18 is 2·3·3.'), I('What must a shared beat contain?'), Me('Everything either one needs. Not everything twice.'), K('So 36. My 216 was… the encore.')],
      history: [V('Eratosthenes of Cyrene, about 240 BCE, ran the library at Alexandria.'), V('His sieve: list the numbers, strike the multiples, keep the survivors.'), K('He invented crossing things out?'), I('He made it a method. There is a difference.')],
      forge: forge('Sharpen and Tape', 'Skates get sharpened every 6 practices and sticks re-taped every 4. Both happened today.', 'List the multiples of each, or compare their prime factors.', [['next'], ['count'], ['gcd', 'why']], [
        ['When do both jobs next land on the same practice?', [num('next', 'practices from today', 12)]],
        ['A season is 60 practices after today. How many of them need both jobs?', [num('count', 'double-job practices', 5)]],
        ['6 × 4 is 24, not 12. What did the product count twice?', [num('gcd', 'largest shared factor of 6 and 4', 2), pick('why', 'So the first meeting is', [['a', '6 × 4 ÷ 2'], ['b', '6 × 4'], ['c', '6 + 4 + 2']], 'a')]]
      ])
    }),
    3: lesson(3, {
      title: 'Power Dial', picture: 'A staircase of doublings from two to the minus three up to two to the ninth.',
      plate: { title: 'Exponent rules, including zero and below', stmt: T('(a^m)^n=a^{mn}') + ', but a tower a^(mⁿ), read from the top, is usually a different number. For ' + T('a\\ne 0') + ': ' + T('a^0=1') + ' and ' + T('a^{-n}=\\dfrac{1}{a^n}') + '.', proof: 'Each step down the dial divides by a. Keep that pattern past 1: it lands on 1, then on 1/a. The values for 0 and below are chosen so the rules never break.' },
      hook: [V('Which is bigger: (2³)² or 2^(3²)? By what factor?'), K('Same digits, same size. Obviously.'), I('Count the doublings.'), Me('Six in one. Nine in the other.')],
      story: [Me('(2³)² is two bundles of three doublings: 2⁶.'), Me('2^(3²) is nine doublings: 2⁹.'), I('And what is zero doublings?'), K('Nothing! …One? It’s one, isn’t it.')],
      history: [V('Syracuse, 3rd century BCE. Archimedes sets out to count the sand grains that would fill the universe.'), V('Ordinary Greek numerals run out. So he builds powers, and multiplies them by adding their ranks.'), K('He counted the sand?'), I('He bounded it. That is better.')],
      forge: forge('The Replay Clip', 'A highlight clip has 5 views. The view count doubles every hour.', 'Each hour is one more factor of 2. Going back an hour halves.', [['six', 'times'], ['pow'], ['neg']], [
        ['Six hours later.', [num('six', 'views after 6 hours', 320), num('times', 'how many times the 3-hour count?', 8)]],
        ['Commit the tower.', [num('pow', '(2²)⁴ =', 256)]],
        ['Turn the dial below zero. A decimal is fine.', [num('neg', '2⁻² =', 0.25)]]
      ])
    }),
    4: lesson(4, {
      title: 'Balance Beam', picture: 'A test point on a number line showing where five minus two x exceeds eleven.',
      plate: { title: 'The flip', stmt: 'Multiplying or dividing an inequality by a negative number reverses it. ' + T('5-2x>11\\iff -2x>6\\iff x<-3') + '.', proof: 'Multiplying by −1 mirrors the whole number line about 0, so the point that was to the left is now to the right. Adding or subtracting only slides the line, which keeps the order.' },
      hook: [V('Solve 5 − 2x > 11.'), K('Subtract 5, divide by −2. x > −3. Done.'), I('Test x = 0.'), Me('5 > 11. Kit’s answer includes a false one.')],
      story: [Me('A test point is cheap. Slide it and watch which side holds.'), I('Why did the side change?'), Me('Times a negative mirrors the line. Left becomes right.'), K('The arrow didn’t break. The room turned round.')],
      history: [V('1557: Robert Recorde draws two parallel lines for “equals”, to stop writing the words again and again.'), V('1631: the signs < and > appear in print in a book of Thomas Harriot’s algebra, ten years after his death.'), K('Before that?'), I('Sentences. Long ones.')],
      forge: forge('The Ice-Time Budget', 'The team has $400. A booking costs a $85 flat fee plus $45 for each whole hour of ice.', 'Write 85 + 45h ≤ 400, then solve for h and keep whole hours.', [['hours', 'left'], ['eq'], ['dir', 'edge']], [
        ['How long can they skate?', [num('hours', 'most whole hours', 7), num('left', 'dollars left over', 0)]],
        ['Solve 4(x − 3) = 2x + 10.', [num('eq', 'x =', 11)]],
        ['Solve 12 − 3x > 0.', [num('edge', 'the boundary', 4), pick('dir', 'Which side?', [['a', 'x > the boundary'], ['b', 'x < the boundary']], 'b')]]
      ])
    }),
    5: lesson(5, {
      title: 'Slope Level', picture: 'A slope triangle on a grid from the point (1, 2) to the point (4, 11).',
      plate: { title: 'Slope and the quarter turn', stmt: 'Slope is rise over run. A line of slope ' + T('m\\ne 0') + ' has perpendiculars of slope ' + T('-\\dfrac1m') + '.', proof: 'Turn the triangle 90°. The run (3) now points up and the rise (9) now points left: rise 3, run −9, slope −1/3. The same turn does this for every triangle.' },
      hook: [V('A line runs through (1, 2) and (4, 11). Its slope? A perpendicular’s slope?'), K('3, and −3. Just flip the sign!'), I('Draw both. Is that a right angle?'), Me('Not even close.')],
      story: [Me('Rise 9 over run 3. Slope 3.'), I('Now turn the whole triangle a quarter turn.'), Me('Rise and run swap, and one points backwards.'), K('So flip AND turn upside down. Two crimes.')],
      history: [V('Egypt, about 1550 BCE: the Rhind papyrus asks for the seked of a pyramid face.'), V('Seked: how far the face moves in for each cubit it climbs. Run over rise.'), K('Upside-down slope!'), I('Slope is a choice of which way to divide. Say which.')],
      forge: forge('The Practice Ramp', 'A shooting ramp climbs in a straight line from (2, 1) to (8, 4), measured in decimetres.', 'Rise over run. A perpendicular turns the triangle: swap and change one sign. A decimal is fine.', [['m'], ['perp'], ['b', 'prod']], [
        ['The ramp itself.', [num('m', 'slope', 0.5)]],
        ['A support meets the ramp at a right angle.', [num('perp', 'support’s slope', -2)]],
        ['Write the ramp as y = mx + b.', [num('b', 'b =', 0), num('prod', 'ramp slope × support slope', -1)]]
      ])
    }),
    6: lesson(6, {
      title: 'Scale Press', picture: 'A square and a cube with every length tripled: nine squares and twenty-seven cubes.',
      plate: { title: 'Square and cube of the scale', stmt: 'Scale every length by ' + T('k') + ': areas multiply by ' + T('k^2') + ' and volumes by ' + T('k^3') + '.', proof: 'A unit square becomes a k by k grid; a unit cube becomes a k by k by k block. Any shape is built from tiny ones, each scaled the same way. IOU: that curved shapes obey the limit of the tiny ones.' },
      hook: [V('A clay puck is scaled 3× in every length. Paint needed? Clay needed?'), K('Three times the paint, three times the clay.'), I('Three times in which direction?'), Me('All of them. That is the trap.')],
      story: [Me('One face becomes a 3 by 3. Nine squares.'), Me('One cube becomes 3 by 3 by 3.'), I('Count, don’t guess.'), K('Twenty-seven. My clay budget just died.')],
      history: [V('1638: Galileo’s Two New Sciences asks why giants could not simply be large men.'), V('Triple the height and the weight goes up 27 times; the bone’s cross-section only 9.'), K('So Build the Suit needs thick legs.'), I('Or a different bone.')],
      forge: forge('The Team Trophy', 'A solid trophy weighs 150 g and takes 40 mL of lacquer. The club orders one twice as large in every length, same material.', 'Lacquer covers area. Weight fills volume.', [['lac', 'mass'], ['len'], ['vol']], [
        ['The doubled trophy.', [num('lac', 'lacquer, mL', 160), num('mass', 'weight, g', 1200)]],
        ['A banner’s area grew 25 times, shape unchanged.', [num('len', 'each length grew by', 5)]],
        ['Fill that same factor-5 idea in three dimensions.', [num('vol', 'a cube’s volume grows by', 125)]]
      ])
    }),
    7: lesson(7, {
      title: 'Angle Square', picture: 'A triangle whose torn corners sit side by side on a parallel line.',
      plate: { title: 'The angle sum', stmt: 'The angles of a triangle on a flat plane add to ' + T('180^\\circ') + '.', proof: 'Through the top corner draw the line parallel to the base. The base angles reappear beside the top angle as alternate angles, and the three fill a straight line. IOU: the parallel line and its equal alternate angles.' },
      hook: [V('A triangle’s angles are in the ratio 2 : 3 : 4. The largest?'), K('4 parts… 40 degrees? 400?'), I('What do the three share?'), Me('A total. 180. But why 180?')],
      story: [Me('One line through the top, parallel to the base.'), I('Where did the left corner go?'), Me('Up beside the top one. Same size.'), K('Three corners, one straight line. No scissors harmed.')],
      history: [V('Alexandria, about 300 BCE: Euclid’s Elements, Book I, proposition 32.'), V('One parallel line, and the three angles stand in a row. Later writers credit the Pythagoreans.'), K('On a globe too?'), I('No. Hold that thought until Shelf V.')],
      forge: forge('The Passing Triangle', 'Three skaters form a passing triangle. The angle at the first is 35° and at the second 65°.', 'All three make 180. An outside angle sits on a straight line with its inside one.', [['third'], ['ext'], ['base', 'why']], [
        ['The third skater.', [num('third', 'angle, degrees', 80)]],
        ['Extend one side past the third skater.', [num('ext', 'outside angle there, degrees', 100)]],
        ['A new triangle has two equal sides with 40° between them.', [num('base', 'each other angle, degrees', 70), pick('why', 'They are equal because', [['a', 'equal sides face equal angles'], ['b', 'all triangles have two equal angles'], ['c', 'the drawing looks even']], 'a')]]
      ])
    }),
    8: lesson(8, {
      title: 'Cutting Template', picture: 'An eight by six rectangle with a two by three corner notch, its inner edges pushed back out.',
      plate: { title: 'Notches: area falls, outline may not', stmt: 'A rectangular corner notch removes its area but leaves the perimeter unchanged. A notch in the middle of a side adds twice its depth.', proof: 'Slide the two inner edges outward: they rebuild exactly the two missing pieces of the rectangle’s outline. In a mid-side notch the floor of the notch rebuilds the gap, and the two walls are extra.' },
      hook: [V('An 8 × 6 cm template loses a 2 × 3 cm corner. New area? New perimeter?'), K('Less area, so less edge. Both shrink.'), I('Walk the outline.'), Me('I turn corners, but I walk just as far.')],
      story: [Me('Area: 48 minus 6.'), I('And the two new edges?'), Me('Push them out. They are the old edges, moved.'), K('So I can lose floor and keep all the skirting.')],
      history: [V('LEGEND: Queen Dido may have all the land an oxhide can enclose.'), V('She cuts the hide into a thin strip and rings a whole hill: the site of Carthage.'), I('Who checked?'), K('Nobody. But the question is excellent.')],
      forge: forge('The Drum Riser', 'A 10 m × 7 m stage has a 3 m × 2 m corner cut away for the drum riser.', 'Subtract for area. Walk the outline for perimeter.', [['area'], ['per'], ['mid']], [
        ['Floor left to paint.', [num('area', 'area, m²', 64)]],
        ['Edge strip for the outline.', [num('per', 'perimeter, m', 34)]],
        ['Instead, cut a slot 2 m wide and 1 m deep into the middle of a side of the full stage.', [num('mid', 'perimeter, m', 36)]]
      ])
    }),
    9: lesson(9, {
      title: 'Odds Meter', picture: 'A six by six grid of dice sums with the diagonal of sevens lit.',
      plate: { title: 'Count equal cases; know your “typical”', stmt: 'With equally likely outcomes, ' + T('P=\\dfrac{\\text{good}}{\\text{all}}') + ', so two fair dice give ' + T('P(7)=\\tfrac{6}{36}=\\tfrac16') + '. One far-off value drags the mean; the median barely moves.', proof: 'The 36 ordered pairs are equally likely (assumed: fair, independent dice). Six of them sum to 7. For 2, 3, 3, 4, 100 the middle value is 3 while the mean is 112 ÷ 5 = 22.4.' },
      hook: [V('Two fair dice. Chance of a total of 7?'), K('Totals go 2 to 12. Eleven totals. One in eleven!'), I('Are they equally likely?'), Me('There is one way to make 2 and more ways to make 7.')],
      story: [Me('Six by six: 36 boxes, each one equally likely.'), I('Now: practice hours 2, 3, 3, 4, 100. Typical?'), K('The average! 22.4.'), Me('Nobody on that list is near 22. The middle one is 3.')],
      history: [V('1654: Blaise Pascal and Pierre de Fermat trade letters about a game stopped early.'), V('How should the stake be split? Count the ways it could have finished.'), K('Couldn’t they just… finish the game?'), I('And miss inventing probability?')],
      forge: forge('The Season Book', 'You roll two fair dice for the line order. A forward’s goals in five games read 1, 2, 2, 3, 12.', 'Count boxes in the 6 by 6 grid. Sort the games and take the middle one.', [['nine'], ['six'], ['med', 'mean']], [
        ['Out of 36 equal cases, how many total 9?', [num('nine', 'ways, out of 36', 4)]],
        ['How many of the 36 show at least one 6?', [num('six', 'ways, out of 36', 11)]],
        ['The goals.', [num('med', 'median', 2), num('mean', 'mean', 4)]]
      ])
    })
  };

  /* ---------- CODEX ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch0-f' + k + '-' + id, shelf: '0', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Order of operations', 'AGREEMENT', 'Brackets, then powers, then × and ÷ from the left, then + and − from the left.', T('-3^2=-9,\\quad (-3)^2=9'), 'A minus waits its turn.', 'These are agreements about reading, not theorems. Without them one line of symbols would have two values.'),
    card(1, 'c2', 'Signs under powers', 'PLATE', 'An even power of a negative is positive; an odd power stays negative.', T('(-2)^3=-8'), 'Count the minus signs in pairs.', 'Each pair of negative factors multiplies to a positive. An odd count leaves one over.'),
    card(2, 'c1', 'Lowest common multiple', 'METHOD', 'Every prime, at its highest power.', T('\\operatorname{lcm}(12,18)=2^2\\cdot 3^2=36'), 'Where the loops first meet.', T('\\operatorname{lcm}(a,b)\\cdot\\gcd(a,b)=ab') + ' for positive whole numbers.', { limits: 'The product ab is the lcm only when a and b share no factor.' }),
    card(2, 'c2', 'Prime factors', 'IOU', 'Every whole number above 1 is a product of primes in exactly one way, order aside.', T('360=2^3\\cdot 3^2\\cdot 5'), 'The atoms of multiplying.', 'We use it now. It is listed on The Dependency Map as a starting fact.'),
    card(3, 'c1', 'Power of a power', 'PLATE', 'Stacked brackets multiply the exponents.', T('(a^m)^n=a^{mn}'), 'n bundles of m factors.', 'A tower without brackets is read from the top down: in 2^(3²), first 3² = 9, then 2⁹.'),
    card(3, 'c2', 'Zero and negative powers', 'AGREEMENT', 'Chosen so that dividing by a still steps the exponent down by one.', T('a^0=1,\\quad a^{-n}=\\dfrac{1}{a^n}'), 'Keep halving.', 'These need a ≠ 0.', { limits: 'Nothing is said here about ' + T('0^0') + '.' }),
    card(4, 'c1', 'The flip', 'PLATE', 'Times a negative mirrors the line, so order reverses.', T('a<b\\;\\Rightarrow\\;-a>-b'), 'Flip because the line flipped.', 'Proved again, for every negative factor, on Shelf II.'),
    card(4, 'c2', 'The test point', 'METHOD', 'Try one number on each side of your boundary.', '', 'Ten seconds. Catches most slips.', 'It checks an answer. It does not prove one: that is the job of the legal moves.'),
    card(5, 'c1', 'Slope', 'DEFINITION', 'Rise divided by run between any two points of the line.', T('m=\\dfrac{y_2-y_1}{x_2-x_1}'), 'Steepness as a number.', 'A vertical line has run 0, so it has no slope.'),
    card(5, 'c2', 'Perpendicular slopes', 'PLATE', 'A quarter turn swaps rise and run and flips one sign.', T('m_1m_2=-1'), 'Flip it and negate it.', 'Flat and vertical lines are perpendicular too, but the product rule cannot speak of the vertical one.'),
    card(6, 'c1', 'Square-cube law', 'PLATE', 'Scale every length by k: area by k², volume by k³.', T('A\\propto k^2,\\quad V\\propto k^3'), 'Big things are not just small things enlarged.', 'Paint follows area, clay follows volume, and a leg’s strength follows its cross-section.', { stack: '<i>Build the Suit</i>: square-cube law.' }),
    card(6, 'c2', 'Lengths stay honest', 'DEFINITION', 'Scaling by k multiplies every length by the same k and keeps every angle.', '', 'Same shape, new size.', 'Shelf IV builds similar triangles on this.'),
    card(7, 'c1', 'Angle sum', 'PLATE', 'Three angles of a flat triangle make a straight line.', T('\\alpha+\\beta+\\gamma=180^\\circ'), 'One parallel line shows why.', 'On a sphere the sum is bigger than 180°. The parallel line is where flatness is used.'),
    card(7, 'c2', 'Polygons by triangles', 'METHOD', 'Cut from one corner: a convex n-sided shape makes n − 2 triangles.', T('(n-2)\\cdot 180^\\circ'), 'Four sides, two triangles, 360°.', 'Each diagonal from one corner adds one more triangle.'),
    card(8, 'c1', 'Area is not perimeter', 'PLATE', 'Cutting can shrink one and keep, or even grow, the other.', '', 'Walk the edge; count the squares.', 'A corner notch keeps the perimeter; a mid-side notch of depth d adds 2d.'),
    card(8, 'c2', 'Area by cutting', 'METHOD', 'Whole minus hole, or split into rectangles.', T('A=A_{\\text{whole}}-A_{\\text{notch}}'), '48 − 6 = 42.', 'IOU: area is unchanged by moving a piece and adds up over pieces that do not overlap.'),
    card(9, 'c1', 'Chance with equal cases', 'DEFINITION', 'Good cases over all cases, when the cases are equally likely.', T('P(\\text{sum }7)=\\tfrac{6}{36}'), 'List them before you divide.', 'Totals 2 to 12 are not equally likely. Ordered pairs of fair dice are.', { limits: 'Needs equally likely cases.' }),
    card(9, 'c2', 'Mean, median, mode', 'DEFINITION', 'Mean: share equally. Median: the middle. Mode: the most frequent.', '', 'One giant value drags the mean.', 'For 2, 3, 3, 4, 100: mean 22.4, median 3, mode 3.', { who: '', when: '' })
  ];

  /* ---------- Margin Notes ---------- */
  function note(k, tag, title, html, unlock, req) { return { id: 'ch0f' + k + '-mn1', shelf: '0', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) }; }
  var records = [
    note(1, 'DID YOU KNOW', 'Rods in two colours', 'The Chinese commentator Liu Hui (263 CE) explains: red rods for gains, black for losses. Our bank statements later chose the opposite.', 'After the Forge Job', { kind: 'field' }),
    note(2, 'IN THE WILD', 'Cicadas', 'Some North American cicadas emerge every 13 or 17 years. One theory: prime cycles meet predators’ cycles less often. It is a theory, not a proof.', 'After toy M3', { kind: 'toy', mission: 'M3' }),
    note(3, 'PARTY TRICK', 'Ten doublings', T('2^{10}=1024') + ', just over a thousand. So twenty doublings is a bit more than a million.', 'After the Forge Job', { kind: 'field' }),
    note(4, 'HISTORY', 'No two things more equal', 'Recorde chose his twin lines because “noe 2 thynges can be moare equalle”.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note(5, 'WHY “m”?', 'Nobody knows', 'Stories about why slope is called m are told with confidence. None is well supported.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note(6, 'IN THE WILD', 'The elephant’s legs', 'Big animals need thicker legs for their height than small ones: weight outruns cross-section.', 'After the Forge Job', { kind: 'field' }),
    note(7, 'COMING LATER', 'A triangle with three right angles', 'On a globe: from the north pole down to the equator, a quarter of the way round, and back up. 270°.', 'After toy M3', { kind: 'toy', mission: 'M3' }),
    note(8, 'PUZZLE', 'Dido’s real question', 'With a fixed edge, which shape holds the most land? The circle. Proving it well took until the 19th century.', 'After the Forge Job', { kind: 'field' }),
    note(9, 'MYTH BUSTED', 'The die has no memory', 'Five sevens in a row do not make the next seven less likely. Fair dice are independent.', 'After toy M3', { kind: 'toy', mission: 'M3' })
  ];

  /* ---------- Scrap Heap ---------- */
  function pin(k, claim, killer, tex, got) { return { n: 12 + k, lesson: k, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '0'); }; }
  var pins = [
    pin(1, '−3² and (−3)² are the same', '−9 is not 9', '-9\\ne 9', m(1, 'M1')),
    pin(2, 'Add fractions top and bottom: 1/2 + 1/3 = 2/5', '2/5 is smaller than the 1/2 you started with', '\\tfrac12+\\tfrac13=\\tfrac56', m(2, 'M2')),
    pin(3, 'a⁰ = 0, because there is nothing to multiply', 'halving 2 gives 1, not 0', '2^1\\div 2=2^0=1', m(3, 'M2')),
    pin(4, 'Solving never changes the direction of >', 'x = 0 passes x > −3 and fails 5 − 2x > 11', '5-2\\cdot 0\\not>11', m(4, 'M2')),
    pin(5, 'A perpendicular just flips the sign of the slope', 'slopes 3 and −3 multiply to −9, not −1', '3\\cdot(-3)\\ne -1', m(5, 'M3')),
    pin(6, 'Triple the length, triple everything', '27 small cubes, not 3', '3^3=27', m(6, 'M2')),
    pin(8, 'Less area always means less edge', 'the corner notch keeps 28 cm', '28=2(8+6)', m(8, 'M2')),
    pin(9, 'Eleven totals, so each has chance 1/11', 'a 7 has six ways, a 2 has one', '\\tfrac{6}{36}\\ne\\tfrac{1}{36}', m(9, 'M2')),
    { n: 19, lesson: 1, claim: 'Cancel across a sum: (a + b)/a = 1 + b', killer: 'a = 2, b = 4 gives 3, not 5', tex_killer: '\\tfrac{2+4}{2}=3\\ne 1+4', got: m(1, 'M2') }
  ];

  var NAMES = ['Sign Gauge', 'Prime Sieve', 'Power Dial', 'Balance Beam', 'Slope Level', 'Scale Press', 'Angle Square', 'Cutting Template', 'Odds Meter'];
  var TOYNAMES = ['TWO MACHINES', 'BEAT SIEVE', 'DOUBLING DIAL', 'MIRROR BEAM', 'SLOPE TRIANGLE', 'SCALE PRESS', 'TORN CORNERS', 'NOTCH PUSHER', 'ODDS GRID & SEESAW'];
  var meta = NAMES.map(function (t, i) { return { k: i + 1, title: t, img: P1IMG[i + 1], toy: TOYNAMES[i], job: lessons[i + 1].forge.title }; });
  g.TPF_STAGE_CH0 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
