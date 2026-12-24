/* The Proof Foundry · Shelf VI stage data (M11a): The Undo Machine. Script: docs/CHAPTER-PLAN.md, Shelf VI.
   {{PLAYER}} is filled in at render time. M11b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch6-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch6/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch6/opening', img: 'assets/art/ch6/ch6-opening.jpg', alt: 'The bright Chessboard Hall of the Foundry: Kit hugs a small rice sack, alarmed, {{PLAYER}} kneels at a brass-framed chessboard where heaps of rice double from square to square, Iris rests a hand on a brass undo lever.', cup: false,
    kicker: 'Chapter VI opens', title: 'The Undo Machine', claim: 'Doubling gets out of hand. Something has to undo it.',
    lines: [
      V('SHELF VI · THE UNDO MACHINE.'),
      K('I ordered rice for the chessboard. One sack should do.'),
      I('One grain on the first square. And then?'),
      Me('Two, then four. It doubles every square.'),
      I('So how do you run a doubling backwards?')
    ]
  };
  var closing = {
    img: 'assets/art/ch6/ch6-closing.jpg', alt: 'A gridded chalk wall with a tall brass-framed glass pane: a glowing curve climbs steeply above a glowing horizontal line and a twin curve falls away below it; Iris and {{PLAYER}} watch, Kit shakes out an empty rice sack.',
    kicker: 'Chapter VI closes', title: 'What cannot be undone?',
    lines: [
      V('SHELF VI · Doubling, dominoes, logs, mirrors and races.'),
      I('You built a machine and then its undo button.'),
      Me('Only when no two inputs share an output.'),
      K('My rice order shares an output with my allowance. Both are gone.'),
      I('Next shelf: clocks, where 13 is 1. What can be undone there, {{PLAYER}}?')
    ]
  };

  function num(id, label, answer, tol) { var p = { id: id, type: 'num', label: label, answer: answer }; if (tol) p.tol = tol; return p; }
  /* numbers too long for floating point are compared digit for digit */
  function digits(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer, exact: true }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'VI.1', title: 'Doubling Gets Out of Hand',
      plate: { title: 'Exponent Laws', stmt: T('a^m\\cdot a^n=a^{m+n}') + ' and ' + T('(a^m)^n=a^{mn}') + '. For ' + T('a\\ne0') + ': ' + T('a^0=1') + ' and ' + T('a^{-n}=1/a^n') + '.',
        proof: 'For positive whole exponents, count the factors: m factors followed by n factors make m + n, and n groups of m factors make mn. To keep the first law true with exponent 0, we need aᵐ·a⁰ = aᵐ, so a⁰ = 1. Then aⁿ·a⁻ⁿ = a⁰ = 1, so a⁻ⁿ = 1/aⁿ. These are the only choices that keep the law.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A brass-framed chessboard on a bench with a few rice grains on the near squares and a huge mound of rice spilling over the far side; Kit peers into a rice sack, {{PLAYER}} shapes the mound, Iris watches with folded arms.', [
          K('One sack. I carried it myself.'),
          I('How many squares?'),
          K('Only 64. I counted them twice.')]), { img: 'assets/art/ch6/f1-thumb.jpg' }),
        panel(1, 'p2', 'A chessboard filled up to square 12, with the grain counts.', [
          V('1, 2, 4, 8. Each square doubles the last.'),
          Me('Square 11 already holds 1,024.'),
          I('And the sack?'),
          K('The sack is thinking about it.')]),
        panel(1, 'p3', 'Columns for squares 57 to 64, each twice as tall as the one before.', [
          K('The doors! There is rice coming through the doors!'),
          Me('Square 64 alone holds about 9 quintillion grains.'),
          I('Which square broke the Foundry?')]),
        panel(1, 'p4', 'A brass crank counter reading 1024.', [
          Me('I will count doublings, not grains. Ten turns: 1,024.'),
          I('And ten more?'),
          Me('Times 1,024 again. A bit over a million.'),
          V('Count the factors. That is what an exponent does.')]),
        panel(1, 'h', 'A history card: the legend of the chess inventor and the king.', [
          V('LEGEND: an inventor asks a king for one grain, then two, doubling.'),
          I('A king who did not check the arithmetic.'),
          K('A man after my own heart.')])
      ],
      forge: {
        title: 'The Halfway Square', brief: 'One grain on square 1, doubling on every square after it. Square 33 is the first square of the second half.',
        hint: 'Square n holds 2 to the power n − 1. Add one grain to the first 32 squares and watch.',
        stars: [['s33'], ['first32'], ['why']],
        tasks: [
          { q: 'Commit the grains on square 33 alone.', parts: [num('s33', 'grains on square 33', 4294967296)] },
          { q: '★★: commit the grains on the first 32 squares together.', parts: [num('first32', 'squares 1 to 32', 4294967295)] },
          { q: '★★★: why does square 33 beat the whole first half by exactly one grain?', parts: [tiles('why', 'Tap the reasons in order.', [['a', 'Add one spare grain to square 1, making 2.'], ['b', 'Each running total plus the spare equals the next square,'], ['c', 'so 32 squares plus the spare equal square 33.'], ['x', 'Every square adds the same number of grains.'], ['y', 'It is only true for the first ten squares.']], ['a', 'b', 'c'])] }
        ]
      }
    },
    2: {
      k: 2, code: 'VI.2', title: 'Dominoes That Actually Knock Each Other Down',
      plate: { title: 'Principle of Induction', stmt: 'If a claim holds for ' + T('n=1') + ', and truth at ' + T('k') + ' forces truth at ' + T('k+1') + ', it holds for every ' + T('n\\ge1') + '.',
        proof: 'IOU: induction is a starting assumption about the whole numbers, equivalent to the well-ordering used in I.3. With it: 1 + 2 + 4 + … + 2ⁿ⁻¹ = 2ⁿ − 1. Base: 1 = 2¹ − 1. Step: if true for k, adding 2ᵏ gives 2ᵏ − 1 + 2ᵏ = 2ᵏ⁺¹ − 1. The same two moves give 1 + r + … + rⁿ⁻¹ = (rⁿ − 1)/(r − 1) for r ≠ 1. From here on, INDUCTION is a named proof weapon.' },
      panels: [
        Object.assign(panel(2, 'p1', 'A long curving run of brass dominoes with glowing arrows linking each to the next; {{PLAYER}} crouches at the first domino, Kit raises a finger, Iris watches with folded arms.', [
          K('I checked the chessboard total on ten squares. Done.'),
          I('And square 64? And square one million?'),
          Me('We cannot check them one at a time.')]), { img: 'assets/art/ch6/f2-thumb.jpg' }),
        panel(2, 'p2', 'The first domino glows and tips.', [
          Me('First one must fall. Show the claim is true at 1.'),
          I('One fallen domino. Impressive.'),
          Me('Then each one must knock the next.')]),
        panel(2, 'p3', 'A domino run that stops at a broken link after domino 7.', [
          V('One broken link, and everything after it stands.'),
          K('But the first seven were magnificent.'),
          I('Seven is not all.')]),
        panel(2, 'p4', 'Two pucks of different colours in two groups that share nothing.', [
          K('Proof: all pucks are one colour. My step is flawless.'),
          I('Is it? Go from one puck to two.'),
          Me('The two groups share no puck. Domino 2 is never touched.')]),
        panel(2, 'h', 'A history card: Maurolico, Pascal and De Morgan.', [
          V('Maurolico proves the odd-number staircase in 1575.'),
          V('Pascal spells out base and step around 1654. De Morgan names it in 1838.'),
          I('Both moves, {{PLAYER}}, or nothing.')])
      ],
      forge: {
        title: 'Load the Board', brief: 'All 64 squares are loaded, doubling from one grain. Then a 16-team knockout hockey bracket has to be played down to one champion.',
        hint: 'The sum of the first n doublings is 2 to the n, minus 1. Each game removes exactly one team.',
        stars: [['all64'], ['games'], ['why']],
        tasks: [
          { q: 'Commit the grains on all 64 squares together, every digit. Commas are welcome.', parts: [digits('all64', 'all 64 squares', '18446744073709551615')] },
          { q: '★★: commit the games in a 16-team knockout (no third-place game).', parts: [num('games', 'games played', 15)] },
          { q: '★★★: where does “all pucks are one colour” break?', parts: [pickOne('why', 'Pick the broken step.', [['a', 'The base case: one puck can have two colours.'], ['b', 'From 1 puck to 2: the two groups do not overlap.'], ['c', 'From 63 pucks to 64: the board runs out.']], 'b')] }
        ]
      }
    },
    3: {
      k: 3, code: 'VI.3', title: 'Napier’s Machine',
      plate: { title: 'Log of a Product', stmt: T('\\log_b(xy)=\\log_b x+\\log_b y') + ' for ' + T('x,y>0') + ', ' + T('b>0') + ', ' + T('b\\ne1') + '.',
        proof: 'log_b x means the exponent that turns b into x. IOU: every positive number is b to exactly one real power, and the exponent law holds for real powers. Write x = bᵐ and y = bⁿ. Then xy = bᵐ·bⁿ = bᵐ⁺ⁿ, so the exponent for xy is m + n.' },
      panels: [
        Object.assign(panel(3, 'p1', 'Two long brass slide rules with blank tick scales on a bench; {{PLAYER}} and Iris line them up, Kit holds a long roll of blank paper.', [
          I('Multiply 2,048 by 4,096. Without multiplying.'),
          Me('2,048 is 2¹¹ and 4,096 is 2¹².'),
          I('Go on.')]), { img: 'assets/art/ch6/f3-thumb.jpg' }),
        panel(3, 'p2', 'Exponent bars of lengths 3 and 4 laid end to end.', [
          K('I am on page nine of the long way.'),
          Me('Just add the exponents, Kit. Lengths add.'),
          K('Page nine will be very disappointed.')]),
        panel(3, 'p3', 'The two log scales slid so that 2 and 3 line up over 6.', [
          V('Put the top 1 over 2. Look under the top 3.'),
          Me('It says 6. The rule added two lengths.'),
          I('And lengths were secretly what?'),
          Me('Exponents.')]),
        panel(3, 'p4', 'A log scale whose gaps shrink toward 100.', [
          A('See how the marks crowd together, my friend.'),
          A('Each tenfold step takes the same length of brass.'),
          I('Loudness is counted that way too. Ask any drummer.')]),
        panel(3, 'h', 'A history card: Napier, Briggs and Bürgi.', [
          V('Napier publishes his tables in Edinburgh in 1614, after about twenty years.'),
          V('Briggs rides to meet him in 1615. They move to base 10.'),
          K('Twenty years of sums. I respect the nap he must have had after.')])
      ],
      forge: {
        title: 'Add to Multiply', brief: 'First exact powers of two. Then estimate 3,217 × 4,689 from base-10 logs: log 3,217 ≈ 3.5075 and log 4,689 ≈ 3.6711.',
        hint: 'Add the exponents. For the estimate, add the logs: the whole part is the power of ten, and 10 to the 0.1786 is about 1.509.',
        stars: [['exact'], ['est'], ['why']],
        tasks: [
          { q: 'Commit 2,048 × 4,096 by adding exponents.', parts: [num('exact', '2 to the 11, times 2 to the 12', 8388608)] },
          { q: '★★: estimate 3,217 × 4,689 in millions, to one decimal.', parts: [num('est', 'millions', 15.1, 0.03)] },
          { q: '★★★: why quote only about three figures?', parts: [pickOne('why', 'Pick the honest reason.', [['a', 'Logs only work for round numbers.'], ['b', 'The logs and the scale are read to a few figures, so the product is too.'], ['c', 'Multiplication is never exact.']], 'b')] }
        ]
      }
    },
    4: {
      k: 4, code: 'VI.4', title: 'Mirror Across y = x',
      plate: { title: 'Inverse Is Reflection', stmt: T('(a,b)') + ' is on ' + T('f') + ' exactly when ' + T('(b,a)') + ' is on ' + T('f^{-1}') + ': the two graphs mirror across ' + T('y=x') + '.',
        proof: 'b = f(a) says the same as a = f⁻¹(b). The midpoint of (a, b) and (b, a) lies on y = x, and the step between them, (b − a, a − b), is at right angles to the line. So swapping coordinates is reflecting. An inverse exists exactly when f is one-to-one: each output must send you back to a single input.' },
      panels: [
        Object.assign(panel(4, 'p1', 'A gridded chalk wall with a glowing curve that climbs steeply on the left and a twin curve that flattens on the right, a leaning brass-framed glass pane between them; {{PLAYER}} points, Kit scratches his head, Iris holds a chalk stylus.', [
          I('Every machine has an undo button. True?'),
          K('Obviously. Ctrl-Z.'),
          Me('Only if the machine remembers which input it had.')]), { img: 'assets/art/ch6/f4-thumb.jpg' }),
        panel(4, 'p2', 'A point at 2, 4 on the doubling curve and its twin at 4, 2.', [
          V('The doubling machine: put in 2, get 4.'),
          Me('The point (2, 4).'),
          I('And the machine that runs backwards?')]),
        panel(4, 'p3', 'A point at 3, 8 and its mirrored twin at 8, 3 on the logarithm curve.', [
          Me('Put in 8, get 3. The point (8, 3).'),
          V('The undo of 2 to the x is log base 2.'),
          I('Same picture, {{PLAYER}}, seen in a mirror.')]),
        panel(4, 'p4', 'The squaring curve, where 2 and minus 2 both give 4.', [
          K('I jammed it. 2 and −2 both went to 4.'),
          Me('Then the undo cannot know which to return.'),
          I('Cut the domain, or keep the jam.')]),
        panel(4, 'h', 'A history card: Bürgi the clockmaker.', [
          V('Jost Bürgi, a Swiss clockmaker, publishes his own progress tables in 1620.'),
          A('Read one way they multiply, read back they undo, my friend.'),
          I('Two men, one mirror.')])
      ],
      forge: {
        title: 'Three Undo Buttons', brief: 'Three machines: 2x + 6, then x² with x ≥ 0, then 10 to the x. Build the undo button for each.',
        hint: 'Undo in reverse order: last thing done, first thing undone.',
        stars: [['lin', 'ten6'], ['sq', 'ten'], ['why']],
        tasks: [
          { q: 'Undo 2x + 6.', parts: [pickOne('lin', 'The inverse of 2x + 6 is', [['a', 'x / 2 − 6'], ['b', '(x − 6) / 2'], ['c', '2x − 6']], 'b'), num('ten6', 'the input that gave 10', 2)] },
          { q: '★★: undo the square (x ≥ 0) and the power of ten.', parts: [pickOne('sq', 'The inverse of x², x ≥ 0, is', [['a', '√x, for x ≥ 0'], ['b', 'x / 2'], ['c', '±√x']], 'a'), pickOne('ten', 'The inverse of 10 to the x is', [['a', 'x / 10'], ['b', 'the tenth root of x'], ['c', 'log base 10 of x, for x > 0']], 'c')] },
          { q: '★★★: why does base 1 have no logarithm?', parts: [pickOne('why', 'Pick the reason.', [['a', '1 is too small to have powers.'], ['b', 'Every power of 1 is 1, so the machine is not one-to-one.'], ['c', 'Logs only allow base 2 and base 10.']], 'b')] }
        ]
      }
    },
    5: {
      k: 5, code: 'VI.5', title: 'When Viral Overtakes Steady',
      plate: { title: 'Doubling Eventually Wins', stmt: 'A doubling count ' + T('s\\cdot 2^d') + ' with ' + T('s>0') + ' passes any steady count ' + T('c+g\\,d') + ', however large its head start.',
        proof: 'From day d to day d + 1 the doubling clip gains s·2ᵈ and the steady one gains g. By induction (VI.2) 2ᵈ ≥ d + 1, so from some day on s·2ᵈ is more than g. After that day the lead changes hands by s·2ᵈ − g each day: a positive amount that only grows. A finite gap, shrinking by at least that first amount every day, runs out.' },
      panels: [
        Object.assign(panel(5, 'p1', 'Two glowing score towers, a blue steady one and a gold one; Kit waves in surprise, {{PLAYER}} turns a brass gauge wheel, Iris watches with folded arms.', [
          K('My clip has 100 views. The other has 50,000.'),
          I('Yours doubles daily. Theirs adds 1,000.'),
          K('So I retire gracefully.')]), { img: 'assets/art/ch6/f5-thumb.jpg' }),
        panel(5, 'p2', 'Two score towers on day 12, the doubling tower far above.', [
          V('Day 12: the doubling tower is past 400,000.'),
          Me('The steady one has 62,000.'),
          I('When did the lead change hands?')]),
        panel(5, 'p3', 'A graph of both clips with the day set to 8.', [
          Me('Day 8: still behind. But the gap is closing faster every day.'),
          V('Each day the doubling clip adds as much as it already has.'),
          I('Like a sudden comeback in the third period, only guaranteed.')]),
        panel(5, 'p4', 'A blank chart waiting for a claim.', [
          I('Pin it. Which claim do you stamp?'),
          Me('Doubling beats any fixed daily gain, eventually.'),
          I('“Eventually.” Prove it, then find the day.')]),
        panel(5, 'h', 'A history card: logarithm tables at work; a coffee cup sits on the shelf.', [
          V('Traders and astronomers put the new tables to work.'),
          A('Kepler leaned on logarithms for his great tables of 1627, my friend.'),
          K('There is a coffee cup on the ledger.')], true)
      ],
      forge: {
        title: 'Overtake Day', brief: 'After d days the steady clip has 50,000 + 1,000d views. The doubling clip has 100 × 2 to the d.',
        hint: 'Work out both on day 9, then on day 10.',
        stars: [['d9s', 'd9v'], ['d10s', 'd10v'], ['day']],
        tasks: [
          { q: 'Commit both counts on day 9.', parts: [num('d9s', 'steady, day 9', 59000), num('d9v', 'doubling, day 9', 51200)] },
          { q: '★★: commit both counts on day 10.', parts: [num('d10s', 'steady, day 10', 60000), num('d10v', 'doubling, day 10', 102400)] },
          { q: '★★★: on which day does the doubling clip first lead?', parts: [num('day', 'first day ahead', 10)] }
        ]
      }
    }
  };

  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch6-f' + k + '-' + id, shelf: '6', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Exponent Laws', 'THEOREM VAULTED', 'Multiply powers by adding exponents.', T('a^m\\cdot a^n=a^{m+n}'), 'Count the factors.', 'm factors followed by n factors are m + n factors.'),
    card(1, 'c2', 'Zero and Negative Powers', 'DEFINITION', 'The choices that keep the laws true.', T('a^0=1,\\quad a^{-n}=\\dfrac1{a^n}'), 'A minus sign undoes a factor.', 'aᵐ·a⁰ must equal aᵐ, and aⁿ·a⁻ⁿ must equal a⁰. There is no other choice.', { limits: 'a ≠ 0.' }),
    card(1, 'c3', 'The Halfway Square', 'THEOREM VAULTED', 'A square holds one more grain than all before it together.', T('2^{32}=(2^{32}-1)+1'), 'The last square outweighs the rest.', 'Squares 1 to 32 hold 2³² − 1 grains (the Chessboard Sum, lesson VI.2); square 33 holds 2³².', { stack: 'STACK LINK: populations (Keep It Alive), carbon dating (Run the Planet).' }),
    card(2, 'c1', 'Principle of Induction', 'IOU', 'A first fall plus a sure step reaches every whole number.', T('P(1),\\ P(k)\\Rightarrow P(k+1)'), 'Both, or nothing.', 'A starting assumption about the whole numbers, equivalent to well-ordering (I.3).', { who: 'Spelled out by Pascal about 1654; named by De Morgan in 1838.' }),
    card(2, 'c2', 'The Chessboard Sum', 'THEOREM VAULTED', 'n doublings add to one less than the next.', T('1+2+\\dots+2^{n-1}=2^n-1'), 'Load n squares, fall one short.', 'Base: 1 = 2¹ − 1. Step: 2ᵏ − 1 + 2ᵏ = 2ᵏ⁺¹ − 1.'),
    card(2, 'c3', 'Geometric Sum', 'THEOREM VAULTED', 'The same pattern for any ratio but 1.', T('1+r+\\dots+r^{n-1}=\\dfrac{r^n-1}{r-1}'), 'Multiply, subtract, done.', 'Base n = 1 gives 1. Step: add rᵏ to (rᵏ − 1)/(r − 1) and get (rᵏ⁺¹ − 1)/(r − 1).', { limits: 'r ≠ 1.' }),
    card(2, 'c4', 'The Odd Staircase', 'THEOREM VAULTED', 'The first n odd numbers make a square.', T('1+3+\\dots+(2n-1)=n^2'), 'Each L-shape is the next odd number.', 'Base: 1 = 1². Step: k² + (2k + 1) = (k + 1)².', { who: 'Maurolico, 1575.' }),
    card(3, 'c1', 'Logarithm', 'DEFINITION', 'The exponent that turns the base into the number.', T('\\log_2 8=3'), 'A log answers “how many factors?”', 'log_b x = m means bᵐ = x, for b > 0, b ≠ 1 and x > 0.', { limits: 'No logs of zero or negatives here; no base 1.' }),
    card(3, 'c2', 'Log of a Product', 'THEOREM VAULTED', 'Multiplying numbers adds their logs.', T('\\log_b(xy)=\\log_b x+\\log_b y'), 'Slide two rules, add two lengths.', 'Write x = bᵐ and y = bⁿ; then xy = bᵐ⁺ⁿ.'),
    card(3, 'c3', 'Briggs’s Base 10', 'DEFINITION', 'With base 10 the whole part of a log counts the digits.', T('\\log_{10}1000=3'), 'The comma moves, the decimals stay.', 'Multiplying by 10 adds exactly 1 to the log.', { who: 'Napier and Briggs, 1615.', stack: 'STACK LINK: decibels (Build the Suit), pH (Matter Kitchen).' }),
    card(4, 'c1', 'Inverse Function', 'DEFINITION', 'The machine that sends each output back to its input.', T('f^{-1}(f(x))=x'), 'An undo button.', 'f⁻¹ is not 1 over f. It reverses the steps, last one first.'),
    card(4, 'c2', 'One-to-One', 'THEOREM VAULTED', 'An undo exists exactly when no two inputs share an output.', T('f(a)=f(b)\\Rightarrow a=b'), 'No shared slots.', 'If two inputs share an output the undo cannot choose. If none do, send each output back to its only input.'),
    card(4, 'c3', 'Inverse Is Reflection', 'THEOREM VAULTED', 'Swap coordinates and you reflect in y = x.', T('(a,b)\\leftrightarrow(b,a)'), 'A curve and its twin.', 'The midpoint lies on y = x and the joining segment meets it at right angles.'),
    card(5, 'c1', 'Doubling Eventually Wins', 'THEOREM VAULTED', 'Any doubling passes any fixed daily gain.', T('s\\cdot 2^d>c+g\\,d\\ \\text{eventually}'), 'Head starts run out.', 'Once the doubling gain exceeds g, the gap shrinks by more each day.'),
    card(5, 'c2', 'Linear and Exponential', 'DEFINITION', 'One adds the same amount; the other multiplies by the same factor.', T('c+g\\,d\\quad\\text{and}\\quad s\\cdot r^d'), 'Add, or multiply.', 'Constant differences make a line; constant ratios make an exponential.'),
    card(5, 'c3', 'Half-Life', 'DEFINITION', 'The time for an amount to halve: doubling run backwards.', T('N=N_0\\left(\\tfrac12\\right)^{t/h}'), 'Negative doublings.', 'After k half-lives the share left is 2⁻ᵏ.', { stack: 'STACK LINK: caffeine and half-life (Matter Kitchen).' })
  ];

  function note(id, k, tag, title, html, unlock, req, more) {
    var n = { id: id, shelf: '6', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    Object.keys(more || {}).forEach(function (key) { n[key] = more[key]; });
    return n;
  }
  var records = [
    note('ch6f1-mn1', 1, 'PARTY TRICK', 'Fold the paper', 'Each fold doubles the thickness. A 0.1 mm sheet folded 42 times, if it could be done, would be thicker than the distance to the Moon.', 'After the Forge Job', { kind: 'field' }),
    note('ch6f2-mn1', 2, 'HISTORY', 'LEGEND: the schoolboy Gauss', 'The story that young Gauss summed 1 to 100 in moments was told by a friend after his death, and its details grew with retelling. Flagged as LEGEND.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch6f3-mn1', 3, 'HISTORY', 'Where the slide rule came from', 'Within about ten years of Napier’s tables, William Oughtred was sliding two logarithmic scales against each other.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch6f4-mn1', 4, 'OPEN THREAD', 'Some doors are one way', 'Multiplying two large primes is quick. Undoing it, by factoring, is hard as far as anyone knows. Shelf VII uses that.', 'After the lesson', { kind: 'lesson' }),
    note('ch6f5-mn1', 5, 'EASTER EGG', 'Coffee cup 6 of 9', 'On the ledger. Coffee cools, and caffeine halves: half-life is doubling run backwards.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch6/f5/h' })
  ];
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '6'); }; }
  var pins = [
    pin(40, 1, 'Doubling is just adding a lot', 'the steps themselves double', '2^{11}-2^{10}=2^{10}', m(1, 'M3')),
    pin(41, 2, 'All pucks are the same colour', 'from 1 to 2 the groups do not overlap', '\\{1\\}\\cap\\{2\\}=\\varnothing', function (s) { return s.lessonDone(2, '6'); }),
    pin(42, 2, 'A good step is proof enough', 'with no first push, nothing falls', 'P(1)\\text{ is needed}', m(2, 'M2')),
    pin(43, 3, 'The log of a sum is the sum of the logs', 'at 8 and 8 the true value is 4, not 6', '\\log_2 16=4\\ne\\log_2 8+\\log_2 8', function (s) { return s.lessonDone(3, '6'); }),
    pin(44, 4, 'Every function can be undone', 'x² sends 2 and −2 to the same 4', '2^2=(-2)^2', m(4, 'M2')),
    pin(45, 5, 'A big head start cannot be caught', 'day 10 catches a 500-fold lead', '100\\cdot 2^{10}>60000', function (s) { return s.lessonDone(5, '6'); })
  ];

  var meta = [
    { k: 1, title: 'Doubling Gets Out of Hand', img: 'assets/art/ch6/f1-thumb.jpg', toy: 'GRAPH PRESS with a chessboard', job: 'The Halfway Square' },
    { k: 2, title: 'Dominoes That Actually Knock Each Other Down', img: 'assets/art/ch6/f2-thumb.jpg', toy: 'DOMINO RUN', job: 'Load the Board' },
    { k: 3, title: 'Napier’s Machine', img: 'assets/art/ch6/f3-thumb.jpg', toy: 'SLIDE RULE FORGE', job: 'Add to Multiply' },
    { k: 4, title: 'Mirror Across y = x', img: 'assets/art/ch6/f4-thumb.jpg', toy: 'GRAPH PRESS MIRROR', job: 'Three Undo Buttons' },
    { k: 5, title: 'When Viral Overtakes Steady', img: 'assets/art/ch6/f5-thumb.jpg', toy: 'GRAPH PRESS overlay', job: 'Overtake Day' }
  ];
  g.TPF_STAGE_CH6 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
