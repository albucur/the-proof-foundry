/* The Proof Foundry · Shelf 0 · Bench Check · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from with SymPy. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function sg(n) { return n < 0 ? '(' + n + ')' : String(n); }
  /* options[0] is the right one; returns them shuffled with the matching answer index */
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  /* a multiple-choice option: text, machine-checkable value, and the Troublemaker who owns a wrong one */
  function op(t, v, who) { return who ? { t: t, v: v, why: who } : { t: t, v: v }; }
  var PJ = 'The Pattern-Jumper: a rule borrowed from a case where it happened to work.', DF = 'The Diagram-Faker: judged by the look, not the count.', ZD = 'The Zero-Divider: an illegal move on a fraction or a sign.', OU = 'Ouro: the reason assumes the thing to be shown.';

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'Which ruler is bent: what each symbol and measure really means.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One instrument, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Two instruments on one job.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Build the example, run it backwards, or order the reason.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('Z0c1', 'T1', 'mc', function (R) {
    var n = int(3, 9, R);
    return mc({ spec: { kind: 'negsq', n: n }, prompt: 'What is ' + T('-' + n + '^2') + '?', hint: 'Which binds first, the power or the minus?', explain: 'The power binds first, then the minus takes the opposite.' },
      [op(T('-' + n * n), -n * n), op(T(String(n * n)), n * n, ZD), op(T('-' + 2 * n), -2 * n, PJ)], R);
  });
  item('Z0c2', 'T1', 'mc', function (R) {
    var a = pick([4, 6, 8], R), b = pick([10, 12, 14], R), L = lcm(a, b);
    return mc({ spec: { kind: 'lcm', a: a, b: b }, prompt: 'Loops of ' + a + ' and ' + b + ' beats start together. When do they FIRST meet again?', hint: 'They share a factor of 2.', explain: 'The lowest common multiple is ' + L + '.' },
      [op(String(L), L), op(String(a * b), a * b, PJ), op(String(a + b), a + b, DF)], R);
  });
  item('Z0c3', 'T1', 'mc', function (R) {
    var a = pick([2, 3, 5, 7], R);
    return mc({ spec: { kind: 'zeroexp', a: a }, prompt: 'What is ' + T(a + '^0') + '?', hint: 'Step down the ladder: each step divides.', explain: T(a + '^1\\div ' + a + '=1') },
      [op('1', 1), op('0', 0, PJ), op(String(a), a, DF)], R);
  });
  item('Z0c4', 'T1', 'mc', function (R) {
    var c = int(2, 9, R);
    return mc({ spec: { kind: 'flip', c: c }, prompt: 'If ' + T('-x<' + c) + ', which is true?', hint: 'Test a large positive x.', explain: 'Multiplying by −1 mirrors the line: ' + T('x>-' + c) + '.' },
      [op(T('x>-' + c), 'x>' + (-c)), op(T('x<-' + c), 'x<' + (-c), ZD), op(T('x>' + c), 'x>' + c, PJ)], R);
  });
  item('Z0c5', 'T1', 'mc', function (R) {
    var k = pick([2, 3, 4, 5], R);
    return mc({ spec: { kind: 'cube', k: k }, prompt: 'A solid is scaled ' + k + '× in every length. Its volume multiplies by…', hint: 'Count directions.', explain: 'Three directions: ' + T(k + '^3=' + k * k * k) + '.' },
      [op(String(k * k * k), k * k * k), op(String(k), k, DF), op(String(3 * k), 3 * k, PJ)], R);
  });
  item('Z0c6', 'T1', 'mc', function (R) {
    var a = int(2, 5, R), b = a + int(1, 4, R);
    return mc({ spec: { kind: 'fracadd', a: a, b: b }, prompt: T('\\tfrac{1}{' + a + '}+\\tfrac{1}{' + b + '}') + ' equals…', hint: 'Same-size pieces first.', explain: 'Over ' + T(String(a * b)) + ': ' + T('\\tfrac{' + (a + b) + '}{' + a * b + '}') + '.' },
      [op(T('\\tfrac{' + (a + b) + '}{' + a * b + '}'), (a + b) + '/' + (a * b)), op(T('\\tfrac{2}{' + (a + b) + '}'), '2/' + (a + b), PJ), op(T('\\tfrac{1}{' + (a + b) + '}'), '1/' + (a + b), ZD)], R);
  });
  item('Z0c7', 'T1', 'mc', function (R) {
    var m = int(2, 7, R);
    return mc({ spec: { kind: 'perp', m: m }, prompt: 'A line has slope ' + m + '. A perpendicular line has slope…', hint: 'Turn the slope triangle.', explain: 'Swap rise and run, change one sign: the product is −1.' },
      [op(T('-\\tfrac{1}{' + m + '}'), '-1/' + m), op(T('-' + m), String(-m), PJ), op(T('\\tfrac{1}{' + m + '}'), '1/' + m, DF)], R);
  });
  item('Z0c8', 'T1', 'mc', function (R) {
    var a = int(2, 9, R);
    return mc({ spec: { kind: 'cancel', a: a }, prompt: 'For every ' + T('b') + ', ' + T('\\dfrac{' + a + '+b}{' + a + '}') + ' equals…', hint: 'The bar divides the whole top.', explain: 'Each term is divided: ' + T('1+\\tfrac{b}{' + a + '}') + '.' },
      [op(T('1+\\tfrac{b}{' + a + '}'), '1+b/' + a), op(T('1+b'), '1+b', ZD), op(T('b'), 'b', PJ)], R);
  });
  item('Z0c9', 'T1', 'mc', function (R) {
    var hi = pick([90, 120, 150], R);
    return mc({ spec: { kind: 'typical', data: [3, 4, 4, 5, hi] }, prompt: 'Practice minutes: 3, 4, 4, 5, ' + hi + '. Which number best shows a typical one?', hint: 'One value is far away.', explain: 'The median, 4. The mean is dragged by ' + hi + '.' },
      [op('the median, 4', 4), op('the mean', (16 + hi) / 5, DF), op('the largest, ' + hi, hi, OU)], R);
  });

  /* ================= Tier 2 ================= */
  item('Z0s1', 'T2', 'commit', function (R) {
    var a = int(2, 7, R), b = pick([2, 4], R), c = pick([2, 4], R), v = -a * a + (-b * -b * -b) / c;
    return commit({ spec: { kind: 'order', a: a, b: b, c: c }, prompt: 'Evaluate ' + T('-' + a + '^2+(-' + b + ')^3\\div ' + c) + '.', hint: 'Powers, then divide, then add.', explain: T('-' + a * a + '+(' + (-b * b * b) + ')\\div ' + c + '=' + v) }, [['value', v]]);
  });
  item('Z0s2', 'T2', 'commit', function (R) {
    var a = pick([9, 12, 15], R), b = pick([8, 10, 20], R), L = lcm(a, b);
    return commit({ spec: { kind: 'lcmgcd', a: a, b: b }, prompt: 'For ' + a + ' and ' + b + ', commit the lowest common multiple and the greatest common factor.', hint: 'Factor both into primes.', explain: 'lcm ' + L + ', gcd ' + gcd(a, b) + '.' }, [['lcm', L], ['gcd', gcd(a, b)]]);
  });
  item('Z0s3', 'T2', 'commit', function (R) {
    var m = int(2, 3, R), n = int(2, 4, R);
    return commit({ spec: { kind: 'tower', m: m, n: n }, prompt: 'Commit ' + T('(2^' + m + ')^' + n) + '.', hint: n + ' bundles of ' + m + ' doublings.', explain: T('2^{' + m * n + '}=' + Math.pow(2, m * n)) }, [['value', Math.pow(2, m * n)]]);
  });
  item('Z0s4', 'T2', 'commit', function (R) {
    var a = int(2, 9, R), x = int(-6, 6, R), b = int(1, 15, R), c = b - a * x;
    return commit({ spec: { kind: 'lineq', a: a, b: b, c: c }, prompt: 'Solve ' + T(b + '-' + a + 'x=' + c) + '.', hint: 'Undo the addition, then the multiplication.', explain: T('x=' + x) }, [['x', x]]);
  });
  item('Z0s5', 'T2', 'mc', function (R) {
    var k = int(2, 6, R), x = pick([-5, -4, -3, -2, 2, 3, 4, 5], R), c = int(2, 12, R), d = c - k * x;
    return mc({ spec: { kind: 'ineq', c: c, k: k, d: d }, prompt: 'Solve ' + T(c + '-' + k + 'x>' + d) + '.', hint: 'Dividing by a negative number flips the arrow.', explain: T('-' + k + 'x>' + (d - c)) + ', so ' + T('x<' + x) + '.' },
      [op(T('x<' + x), 'x<' + x), op(T('x>' + x), 'x>' + x, ZD), op(T('x<' + (-x)), 'x<' + (-x), PJ), op(T('x>' + (-x)), 'x>' + (-x), DF)], R);
  });
  item('Z0s6', 'T2', 'commit', function (R) {
    var x = int(-3, 4, R), y = int(-5, 5, R), dx = int(1, 5, R), m = pick([-4, -3, -2, 2, 3, 4], R);
    return commit({ spec: { kind: 'slope', p: [x, y], q: [x + dx, y + m * dx] }, prompt: 'Commit the slope of the line through ' + T('(' + x + ',' + y + ')') + ' and ' + T('(' + (x + dx) + ',' + (y + m * dx) + ')') + '.', hint: 'Rise over run, same order top and bottom.', explain: T('\\tfrac{' + (m * dx) + '}{' + dx + '}=' + m) }, [['slope', m]]);
  });
  item('Z0s7', 'T2', 'commit', function (R) {
    var a = int(30, 80, R), b = int(30, 80, R);
    return commit({ spec: { kind: 'third', a: a, b: b }, prompt: 'Two angles of a triangle are ' + a + '° and ' + b + '°. Commit the third.', hint: 'They make a straight line.', explain: T('180-' + a + '-' + b + '=' + (180 - a - b)) }, [['degrees', 180 - a - b]]);
  });
  item('Z0s8', 'T2', 'commit', function (R) {
    var w = int(8, 14, R), hh = int(5, 9, R), a = int(2, 4, R), b = int(2, 3, R);
    return commit({ spec: { kind: 'notch', w: w, h: hh, a: a, b: b }, prompt: 'A ' + w + ' cm by ' + hh + ' cm rectangle loses a ' + a + ' cm by ' + b + ' cm corner. Commit area and perimeter.', hint: 'Push the two new edges outward.', explain: T(w + '\\cdot ' + hh + '-' + a + '\\cdot ' + b + '=' + (w * hh - a * b)) + ' and ' + T('2(' + w + '+' + hh + ')=' + 2 * (w + hh)) }, [['area, cm²', w * hh - a * b], ['perimeter, cm', 2 * (w + hh)]]);
  });
  item('Z0s9', 'T2', 'commit', function (R) {
    var s = int(4, 10, R), n = 6 - Math.abs(s - 7);
    return commit({ spec: { kind: 'dice', s: s }, prompt: 'Two fair dice. Out of the 36 equal cases, how many total ' + s + '?', hint: 'Walk one diagonal of the grid.', explain: n + ' cases.' }, [['cases', n]]);
  });
  item('Z0s10', 'T2', 'commit', function (R) {
    var k = int(2, 5, R), A = int(3, 9, R);
    return commit({ spec: { kind: 'scaleA', k: k, A: A }, prompt: 'A sticker of area ' + A + ' cm² is enlarged ' + k + '× in every length. Commit the new area.', hint: 'Area goes with the square.', explain: T(A + '\\cdot ' + k + '^2=' + A * k * k) }, [['area, cm²', A * k * k]]);
  });
  item('Z0s11', 'T2', 'commit', function (R) {
    var base = pick([[1, 2, 2, 3, 7], [2, 2, 4, 5, 12], [1, 3, 5, 7, 9], [4, 4, 6, 8, 18], [3, 5, 5, 6, 11]], R), d = shuffle(base, R), sum = base.reduce(function (a, b) { return a + b; }, 0);
    return commit({ spec: { kind: 'medmean', data: d }, prompt: 'Goals in five games: ' + d.join(', ') + '. Commit the median and the mean.', hint: 'Sort first.', explain: 'Median ' + base[2] + ', mean ' + sum + ' ÷ 5 = ' + sum / 5 + '.' }, [['median', base[2]], ['mean', sum / 5]]);
  });

  /* ================= Tier 3 ================= */
  item('Z0m1', 'T3', 'commit', function (R) {
    var p = int(1, 3, R), q = int(1, 4, R), x = int(-5, 6, R), a = p + q + 1, c = a * x - p * q;
    return commit({ spec: { kind: 'dist', a: a, p: p, q: q, c: c }, prompt: 'Solve ' + T(a + 'x-' + p + '\\cdot ' + q + '=' + c) + ', then commit ' + T('x^2') + ' and ' + T('-x^2') + '.', hint: 'Find x first. Mind the last one.', explain: T('x=' + x) }, [['x²', x * x], ['−x²', x ? -x * x : 0]]);
  });
  item('Z0m2', 'T3', 'commit', function (R) {
    var p = pick([[1, 2, 3], [2, 3, 4], [3, 4, 5], [1, 4, 5], [2, 3, 5], [1, 1, 2], [2, 2, 5]], R), u = 180 / (p[0] + p[1] + p[2]);
    return commit({ spec: { kind: 'ratio', parts: p }, prompt: 'A triangle’s angles are in the ratio ' + p.join(' : ') + '. Commit the smallest and the largest.', hint: 'How many equal parts share 180?', explain: 'One part is ' + u + '°.' }, [['smallest', Math.min.apply(null, p) * u], ['largest', Math.max.apply(null, p) * u]]);
  });
  item('Z0m3', 'T3', 'commit', function (R) {
    var x = int(-2, 3, R), y = int(-3, 3, R), k = int(1, 3, R), m = pick([2, 4, 5], R);
    return commit({ spec: { kind: 'perpline', m: m, p: [m * k, y] }, prompt: 'A line has slope ' + m + '. The line perpendicular to it passes through ' + T('(' + m * k + ',' + y + ')') + '. Where does it cross the y-axis?', hint: 'Slope first, then walk back to x = 0.', explain: 'Slope ' + T('-\\tfrac1{' + m + '}') + ': walking left ' + m * k + ' raises it by ' + k + '.' }, [['y at x = 0', y + k]]);
  });
  item('Z0m4', 'T3', 'commit', function (R) {
    var k = pick([2, 3, 4], R), m = pick([50, 100, 200], R), A = pick([10, 20, 30], R);
    return commit({ spec: { kind: 'trophy', k: k, m: m, A: A }, prompt: 'A solid model weighs ' + m + ' g and takes ' + A + ' mL of paint. A copy is ' + k + '× as long, wide and tall. Commit its weight and paint.', hint: 'One goes with the cube, one with the square.', explain: T(m + '\\cdot ' + k + '^3') + ' and ' + T(A + '\\cdot ' + k + '^2') + '.' }, [['weight, g', m * k * k * k], ['paint, mL', A * k * k]]);
  });
  item('Z0m5', 'T3', 'commit', function (R) {
    var fee = pick([40, 60, 85], R), rate = pick([25, 35, 45], R), bud = int(6, 14, R) * 30, n = Math.floor((bud - fee) / rate);
    return commit({ spec: { kind: 'budget', fee: fee, rate: rate, bud: bud }, prompt: 'Ice costs $' + fee + ' flat plus $' + rate + ' per whole hour. With $' + bud + ', commit the most hours and the money left.', hint: 'An inequality, then round down.', explain: T(fee + '+' + rate + 'h\\le ' + bud) + ' gives ' + T('h\\le ' + n) + ' whole hours.' }, [['hours', n], ['left, $', bud - fee - rate * n]]);
  });
  item('Z0m6', 'T3', 'plan', function (R) {
    return plan({ spec: { kind: 'plan' }, prompt: 'Order the solution of ' + T('7-2(x-1)\\ge 1') + '.', hint: 'Open the bracket first.', explain: 'expand → collect → subtract → divide and flip' },
      [T('7-2x+2\\ge 1'), T('9-2x\\ge 1'), T('-2x\\ge -8'), T('x\\le 4')], R);
  });

  /* ================= Tier 4 ================= */
  item('Z0x1', 'T4', 'commit', function (R) {
    var S = pick([12, 14, 16, 20], R), h = S / 2;
    return commit({ spec: { kind: 'bestrect', per: 2 * S }, prompt: 'Build the rectangle with perimeter ' + 2 * S + ' and whole sides that holds the most area. Commit a side and the area.', hint: 'Try pairs that add to ' + S + '.', explain: 'The square: ' + T(h + '\\cdot ' + h + '=' + h * h) + '.' }, [['one side', h], ['area', h * h]]);
  });
  item('Z0x2', 'T4', 'commit', function (R) {
    var g = pick([2, 3, 4, 5], R), p = pick([[2, 3], [3, 4], [2, 5], [4, 5], [3, 5]], R), a = g * p[0], b = g * p[1];
    return commit({ spec: { kind: 'buildpair', g: g, l: lcm(a, b), lo: a }, prompt: 'Two numbers have greatest common factor ' + g + ' and lowest common multiple ' + lcm(a, b) + '. The smaller is ' + a + '. Commit the other.', hint: 'Product of the pair = gcd × lcm.', explain: T(g + '\\cdot ' + lcm(a, b) + '\\div ' + a + '=' + b) }, [['other number', b]]);
  });
  item('Z0x3', 'T4', 'commit', function (R) {
    var s = int(6, 8, R), lo = int(2, 3, R), d = 30 - 4 * lo - s;
    if (d < 1) d = 1;
    var data = [lo, lo, lo, lo, lo + d], mean = (5 * lo + d) / 5;
    return commit({ spec: { kind: 'design', med: lo, mean: mean }, prompt: 'Five games: four of them had exactly ' + lo + ' goals each, so the median is ' + lo + '. What must the fifth be to make the mean ' + mean + '?', hint: 'Total = mean × 5.', explain: T(mean + '\\cdot 5-4\\cdot ' + lo + '=' + data[4]) }, [['fifth game', data[4]]]);
  });
  item('Z0x4', 'T4', 'commit', function (R) {
    var c = int(2, 6, R), k = int(2, 5, R), x = int(2, 6, R), d = c + k * x;
    return commit({ spec: { kind: 'reverse', c: c, k: k, x: x }, prompt: 'Build an inequality: ' + T(c + '-' + k + 'x>N') + ' must have exactly the answer ' + T('x<-' + x) + '. Commit ' + T('N') + '.', hint: 'Put the boundary into the left side.', explain: T('N=' + c + '-' + k + '(-' + x + ')=' + d) }, [['N', d]]);
  });
  item('Z0x5', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'strip_angle' }, prompt: 'Build the proof that a triangle’s angles make 180°. Use only the strips that belong.', hint: 'Draw one extra line.', explain: 'parallel → alternate angles → straight line → substitute' },
      ['Draw the line through the top corner parallel to the base.', 'Alternate angles: each base angle reappears beside the top angle.', 'Those three angles fill a straight line, 180°.', 'So the three angles of the triangle add to 180°.'],
      [['A protractor gave 180° on the one I drew.', 'Pattern-Jumper'], ['Since the angles add to 180°, the line is parallel.', 'Ouro']], R);
  });
  item('Z0x6', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'strip_even' }, prompt: 'Build the reason that halving keeps going below 1: why ' + T('2^{-1}=\\tfrac12') + ' is the right choice.', hint: 'Start from a step you already trust.', explain: 'pattern of steps → apply it at 0 → apply once more → name it' },
      ['Each step down the dial divides by 2: 4, then 2.', 'One more step from 2 gives 1, so 2⁰ = 1.', 'One more step from 1 gives ½.', 'Choosing 2⁻¹ = ½ keeps every exponent rule true.'],
      [['2⁻¹ means two multiplied minus one times, so it is −2.', 'Pattern-Jumper'], ['Divide both sides by 0 to reach the next step.', 'Zero-Divider']], R);
  });

  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['0'] = { ITEMS: ITEMS, TIERS: TIERS, inst: function (it, seed) { var o = BASE.inst(it, seed); o.tierName = TIERS[Number(it.tier.slice(1)) - 1].name; return o; }, grade: BASE.grade, rng: BASE.rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
