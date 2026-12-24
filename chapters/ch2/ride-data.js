/* The Proof Foundry · Chapter II · The Assay item bank (30+ items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from with SymPy. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, rng = BASE.rng, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  /* polynomial TeX from coefficients, highest first: [1,-6,5] -> x^2-6x+5 */
  function poly(cs, v) {
    var n = cs.length - 1, out = '';
    cs.forEach(function (c, i) {
      var d = n - i; if (!c) return;
      var sign = c < 0 ? '-' : out ? '+' : '', a = Math.abs(c), head = a === 1 && d ? '' : String(a);
      out += sign + head + (d ? (v || 'x') + (d > 1 ? '^' + d : '') : '');
    });
    return out || '0';
  }
  function factor(r) { return r < 0 ? '(x+' + (-r) + ')' : '(x-' + r + ')'; }
  function paren(n) { return n < 0 ? '(' + n + ')' : String(n); }
  /* options[0] is the right one; returns them shuffled with the matching answer index */
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  function twoRoots(R, lo, hi) { var r = int(lo, hi, R), s; do { s = int(lo, hi, R); } while (s === r || s === -r); return r < s ? [r, s] : [s, r]; }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'Why an identity or a move holds, and when it breaks.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One method from Chapter II, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Vieta, factors, squares and inequalities combined across steps.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Choose what to add, substitute or build.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A2c1', 'T1', 'mc', function (R) {
    var k = int(1, 4, R);
    return mc({ spec: { k: k }, prompt: 'Kit says ' + T('x+\\tfrac1x\\ge 2') + ' for every non-zero ' + T('x') + '. Which hypothesis of AM-GM did he drop?', hint: 'Try a negative number.', explain: 'AM-GM needs non-negative numbers. ' + T('x=-' + k) + ' gives a negative total.' },
      [{ t: 'Both numbers must be non-negative: ' + T('x=-' + k) + ' breaks it', chk: 'neg' }, { t: 'x must be a whole number', chk: 'int', why: 'x = 1/2 gives 2.5: fine without being whole.' }, { t: 'x must be at least 1', chk: 'ge1', why: 'x = 1/2 still obeys it.' }, { t: 'Nothing: the claim is true', chk: 'none', why: 'Test a negative x.' }], R);
  });
  item('A2c2', 'T1', 'mc', function (R) {
    var v = pick([['a', 'b'], ['m', 'n'], ['p', 'q']], R), a = v[0], b = v[1];
    return mc({ spec: { a: a, b: b }, prompt: 'Which equals ' + T('(' + a + '+' + b + ')^2') + ' for ALL numbers?', hint: 'Draw the square and count the tiles.', explain: 'Two squares and two rectangles: ' + T(a + '^2+2' + a + b + '+' + b + '^2') + '.' },
      [{ t: T(a + '^2+2' + a + b + '+' + b + '^2'), chk: a + '**2+2*' + a + '*' + b + '+' + b + '**2' }, { t: T(a + '^2+' + b + '^2'), chk: a + '**2+' + b + '**2', why: 'The Freshman’s Dream: two rectangles are missing.' }, { t: T(a + '^2+' + a + b + '+' + b + '^2'), chk: a + '**2+' + a + '*' + b + '+' + b + '**2', why: 'There are two rectangles, not one.' }, { t: T('2' + a + '+2' + b), chk: '2*' + a + '+2*' + b, why: 'That doubles; it does not square.' }], R);
  });
  item('A2c3', 'T1', 'mc', function (R) {
    var kind = int(0, 2, R), h = int(1, 5, R), b = 2 * h, c = kind === 0 ? h * h - int(1, 6, R) : kind === 1 ? h * h : h * h + int(1, 6, R);
    var right = ['two', 'one', 'none'][kind], all = { two: 'Two', one: 'Exactly one', none: 'None', inf: 'Infinitely many' };
    var order = [right].concat(['two', 'one', 'none', 'inf'].filter(function (x) { return x !== right; }));
    return mc({ spec: { b: b, c: c }, prompt: 'How many real solutions has ' + T(poly([1, b, c]) + '=0') + '?', hint: 'Fill the corner, then look at the right-hand side.', explain: T('(x+' + h + ')^2=' + (h * h - c)) + ': the sign of the right side decides.' },
      order.map(function (x) { return { t: all[x], chk: x }; }), R);
  });
  item('A2c4', 'T1', 'mc', function (R) {
    var c = pick(['c', 'k', 't'], R);
    return mc({ spec: { c: c }, prompt: 'You know ' + T('a<b') + '. The sign of ' + T(c) + ' is unknown. Which conclusion is safe?', hint: 'Which move never cares about the sign?', explain: 'Adding the same number slides both points together. Order survives.' },
      [{ t: T('a+' + c + '<b+' + c), chk: 'add' }, { t: T(c + 'a<' + c + 'b'), chk: 'mul', why: 'A negative multiplier flips it.' }, { t: T('\\tfrac{a}{' + c + '}<\\tfrac{b}{' + c + '}'), chk: 'div', why: 'Negative flips, and zero is illegal.' }, { t: T(c + '-a<' + c + '-b'), chk: 'rsub', why: 'Subtracting a and b mirrors them: the order flips.' }], R);
  });
  item('A2c5', 'T1', 'mc', function (R) {
    var r = pick([-5, -4, -3, -2, 2, 3, 4, 5], R);
    return mc({ spec: { r: r }, prompt: 'A polynomial has ' + T('p(' + r + ')=0') + '. Which must be a factor of ' + T('p(x)') + '?', hint: 'Which bracket is zero at that number?', explain: 'The Factor Theorem: ' + T(factor(r)) + '.' },
      [{ t: T(factor(r)), chk: 'x-(' + r + ')' }, { t: T(factor(-r)), chk: 'x-(' + (-r) + ')', why: 'That bracket is zero at the opposite number.' }, { t: T('x'), chk: 'x', why: 'Only if p(0) = 0.' }, { t: T('x^2+' + (r * r)), chk: 'x**2+' + (r * r), why: 'Never zero for real x.' }], R);
  });
  item('A2c6', 'T1', 'mc', function (R) {
    var r = pick([2, 3, -2, -3], R);
    return mc({ spec: { r: r }, prompt: 'Dividing any polynomial ' + T('p(x)') + ' by ' + T(factor(r).slice(1, -1)) + ' leaves which remainder?', hint: 'Write p(x) = (x − r)q(x) + c and choose a clever x.', explain: 'Put ' + T('x=' + r) + ': the product vanishes and the constant is ' + T('p(' + r + ')') + '.' },
      [{ t: T('p(' + r + ')'), chk: r }, { t: T('p(' + (-r) + ')'), chk: -r, why: 'Sign slip: the bracket vanishes at the other number.' }, { t: T('p(0)'), chk: 0, why: 'That is only the constant term.' }, { t: T(String(r)), chk: 'r', why: 'The remainder depends on p.' }], R);
  });
  item('A2c7', 'T1', 'tools', function (R) {
    var n = int(2, 6, R);
    var tools = shuffle([{ t: 'Add ' + n + ' to both sides', ok: true, chk: 'add' }, { t: 'Subtract ' + n + ' from both sides', ok: true, chk: 'sub' }, { t: 'Multiply both sides by ' + n, ok: true, chk: 'mul' },
      { t: 'Multiply both sides by −' + n, ok: false, chk: 'neg', why: 'A negative multiplier mirrors the line.' }, { t: 'Square both sides', ok: false, chk: 'sq', why: '−3 < 2, but 9 > 4.' }, { t: 'Multiply both sides by c², c unknown', ok: false, chk: 'csq', why: 'c could be 0, and then the sides are equal.' }], R);
    return { spec: { n: n }, prompt: 'Tap EVERY move that keeps ' + T('a<b') + ' true for every such pair.', tools: tools, answer: { set: tools.map(function (t, i) { return t.ok ? i : -1; }).filter(function (i) { return i >= 0; }) }, hint: 'Test with a negative number, and with zero.', explain: 'Adding, subtracting and multiplying by a positive number keep the order.' };
  });
  item('A2c8', 'T1', 'bug', function (R) {
    var a = int(2, 5, R), b = int(2, 5, R);
    return { spec: { a: a, b: b }, prompt: 'Kit “proves” ' + T('(' + a + '+' + b + ')^2=' + (a * a + b * b)) + '. Tap the false line, then commit how much floor he lost.',
      lines: ['The floor is a square of side ' + T(a + '+' + b) + '.', 'Its area is ' + T('(' + a + '+' + b + ')^2') + '.', 'Squaring goes into the bracket: ' + T(a + '^2+' + b + '^2') + '.', 'So the area is ' + T(String(a * a + b * b)) + '.'],
      bad: 2, fields: [{ label: 'area lost', answer: 2 * a * b }], answer: { line: 2, values: [2 * a * b] }, hint: 'Draw it. Count the rectangles.', explain: 'Two ' + T(a + '\\times ' + b) + ' rectangles are missing: ' + T(String(2 * a * b)) + '.' };
  });
  item('A2c9', 'T1', 'illegal', function (R) {
    var k = pick([3, 4, 6, 7], R);
    return { spec: { k: k }, prompt: 'The Zero-Divider “proves” ' + T('1=2') + ' with ' + T('a=b=' + k) + '. Tap the illegal step and enter the value it divides by.',
      lines: ['Let ' + T('a=b=' + k) + '.', T('a^2=ab'), T('a^2-b^2=ab-b^2'), T('(a+b)(a-b)=b(a-b)'), T('a+b=b'), 'So ' + T(2 * k + '=' + k) + ', and ' + T('2=1') + '.'], bad: 4, fields: [{ label: 'divided by', answer: 0 }], answer: { line: 4, values: [0] }, hint: 'What is a − b?', explain: 'Cancelling ' + T('(a-b)') + ' divides by zero.' };
  });

  /* ================= Tier 2 ================= */
  item('A2s1', 'T2', 'commit', function (R) {
    var p = twoRoots(R, -3, 8), r = p[0], s = p[1];
    return commit({ spec: { r: r, s: s }, prompt: 'Solve ' + T(poly([1, -(r + s), r * s]) + '\\le 0') + '. The solutions fill one interval. Commit its ends.', hint: 'Find the two roots. Where is the parabola below the axis?', explain: T(factor(r) + factor(s) + '\\le 0') + ' between the roots: ' + T(r + '\\le x\\le ' + s) + '.' }, [['from x =', r], ['to x =', s]]);
  });
  item('A2s2', 'T2', 'commit', function (R) {
    var p = twoRoots(R, -9, 9), r = p[0], s = p[1];
    return commit({ spec: { r: r, s: s }, prompt: 'Solve ' + T(poly([1, -(r + s), r * s]) + '=0') + '.', hint: 'Two numbers with that sum and that product.', explain: T(factor(r) + factor(s) + '=0') }, [['smaller root', r], ['larger root', s]]);
  });
  item('A2s3', 'T2', 'commit', function (R) {
    var h = int(2, 6, R), x = int(1, 7, R), k = x * x + 2 * h * x;
    return commit({ spec: { b: 2 * h, k: k }, prompt: 'Al-Khwarizmi asks: a square and ' + (2 * h) + ' of its roots make ' + k + '. Commit the number you add to fill the corner, and the positive root.', hint: 'Split the roots into two strips.', explain: T('(x+' + h + ')^2=' + (k + h * h)) + ', so ' + T('x=' + x) + '.' }, [['corner', h * h], ['positive root', x]]);
  });
  item('A2s4', 'T2', 'mc', function (R) {
    var k = int(2, 6, R), x = pick([-6, -5, -4, -3, -2, 2, 3, 4, 5], R), c = int(2, 12, R), d = c - k * x;
    var B = String(x), N = String(-x);
    return mc({ spec: { c: c, k: k, d: d }, prompt: 'Solve ' + T(c + '-' + k + 'x\\ge ' + d) + '.', hint: 'Dividing by a negative number flips the arrow.', explain: T('-' + k + 'x\\ge ' + (d - c)) + ', so ' + T('x\\le ' + B) + '.' },
      [{ t: T('x\\le ' + B), chk: 'x<=' + x }, { t: T('x\\ge ' + B), chk: 'x>=' + x, why: 'The arrow was not flipped.' }, { t: T('x\\le ' + N), chk: 'x<=' + (-x), why: 'Check the sign of the boundary.' }, { t: T('x\\ge ' + N), chk: 'x>=' + (-x), why: 'Test a number on each side.' }], R);
  });
  item('A2s5', 'T2', 'commit', function (R) {
    var n = pick([30, 40, 50, 60, 70, 80], R), d = int(1, 4, R);
    return commit({ spec: { n: n, d: d }, prompt: 'No calculator: commit ' + T((n - d) + '\\times ' + (n + d)) + '.', hint: 'Both numbers sit the same distance from a round one.', explain: T(n + '^2-' + d + '^2=' + (n * n - d * d)) }, [['product', n * n - d * d]]);
  });
  item('A2s6', 'T2', 'commit', function (R) {
    var a = int(-4, 4, R), b = int(-6, 6, R), c = int(-9, 9, R), r = pick([-3, -2, 2, 3], R);
    return commit({ spec: { cs: [1, a, b, c], r: r }, prompt: 'Commit the remainder when ' + T(poly([1, a, b, c])) + ' is divided by ' + T(factor(r).slice(1, -1)) + '.', hint: 'No long division: evaluate.', explain: 'The remainder is ' + T('p(' + r + ')=' + (r * r * r + a * r * r + b * r + c)) + '.' }, [['remainder', r * r * r + a * r * r + b * r + c]]);
  });
  item('A2s7', 'T2', 'commit', function (R) {
    var a = int(1, 3, R), b = int(-7, 7, R) || 3, c = int(-4, 4, R) || -2, D = b * b - 4 * a * c;
    return commit({ spec: { cs: [a, b, c] }, prompt: 'For ' + T(poly([a, b, c]) + '=0') + ', commit ' + T('b^2-4ac') + ' and the number of real roots.', hint: 'Watch the sign of c.', explain: T('b^2-4ac=' + D) + (D > 0 ? ': two roots.' : D === 0 ? ': one root.' : ': none.') }, [['b² − 4ac', D], ['real roots', D > 0 ? 2 : D === 0 ? 1 : 0]]);
  });
  item('A2s8', 'T2', 'commit', function (R) {
    var v = pick([8, 10, 12, 14, 20], R);
    return commit({ spec: { v: v }, prompt: 'A puck is flipped with height ' + T('h=' + v + 't-5t^2') + ' metres. Commit the time of the peak and the peak height.', hint: 'Complete the square in t.', explain: T('h=' + (v * v / 20) + '-5\\,(t-' + (v / 10) + ')^2') }, [['time, s', v / 10], ['height, m', v * v / 20]]);
  });
  item('A2s9', 'T2', 'commit', function (R) {
    var len = pick([24, 32, 48, 56, 64, 80], R);
    return commit({ spec: { len: len }, prompt: len + ' m of rink boards fence three sides of a pen against a wall. Commit the best depth and the best area.', hint: 'Depth x, length ' + len + ' − 2x.', explain: T('x(' + len + '-2x)=' + (len * len / 8) + '-2\\,(x-' + (len / 4) + ')^2') }, [['depth, m', len / 4], ['area, m²', len * len / 8]]);
  });

  /* ================= Tier 3 ================= */
  item('A2m1', 'T3', 'commit', function (R) {
    var S = pick([5, 6, 7, 8, 9], R), P = pick([1, 2, 3, 5], R);
    return commit({ spec: { S: S, P: P, pow: 2 }, prompt: T('r') + ' and ' + T('s') + ' are the roots of ' + T(poly([1, -S, P])) + '. Commit ' + T('r^2+s^2') + ' without solving.', hint: 'Square the sum.', explain: T('(r+s)^2-2rs=' + S + '^2-2\\cdot ' + P + '=' + (S * S - 2 * P)) }, [['r² + s²', S * S - 2 * P]]);
  });
  item('A2m2', 'T3', 'commit', function (R) {
    var S = pick([3, 4, 5, 6], R), P = pick([1, 2], R);
    return commit({ spec: { S: S, P: P, pow: 3 }, prompt: T('r') + ' and ' + T('s') + ' are the roots of ' + T(poly([1, -S, P])) + '. Commit ' + T('r^3+s^3') + ' without solving.', hint: 'Expand (r + s)³ and see what is extra.', explain: T('(r+s)^3-3rs(r+s)=' + (S * S * S - 3 * P * S)) }, [['r³ + s³', S * S * S - 3 * P * S]]);
  });
  item('A2m3', 'T3', 'commit', function (R) {
    var pool = [-5, -4, -3, -2, -1, 1, 2, 3, 4, 5], rs = shuffle(pool, R).slice(0, 3), a = rs[0], b = Math.min(rs[1], rs[2]), c = Math.max(rs[1], rs[2]);
    var cs = [1, -(a + b + c), a * b + a * c + b * c, -a * b * c];
    return commit({ spec: { cs: cs, given: a }, prompt: T('x=' + a) + ' is a root of ' + T(poly(cs)) + '. Commit the other two roots.', hint: 'Peel off the factor, then solve the quadratic.', explain: T(factor(a) + factor(b) + factor(c)) }, [['smaller', b], ['larger', c]]);
  });
  item('A2m4', 'T3', 'commit', function (R) {
    var r = int(1, 5, R), o; do { o = pick([-4, -3, -2, -1, 1, 2, 3, 4], R); } while (o === r);
    var k = int(-5, 5, R), c = -(r * r * r + k * r * r + o * r);
    return commit({ spec: { r: r, o: o, c: c }, prompt: 'Find ' + T('k') + ' so that ' + T(factor(r)) + ' is a factor of ' + T('x^3+kx^2' + (o < 0 ? '-' + (o === -1 ? '' : -o) : '+' + (o === 1 ? '' : o)) + 'x' + (c < 0 ? '-' + (-c) : c ? '+' + c : '')) + '.', hint: 'Factor means the value there is zero.', explain: 'Set ' + T('p(' + r + ')=0') + ' and solve: ' + T('k=' + k) + '.' }, [['k', k]]);
  });
  item('A2m5', 'T3', 'plan', function (R) {
    return plan({ spec: {}, prompt: 'Order the proof that ' + T('\\tfrac{a+b}{2}\\ge\\sqrt{ab}') + ' for ' + T('a,b\\ge 0') + '.', hint: 'Start from the thing that cannot be negative.', explain: 'square → rearrange → add 4ab → root → halve' },
      [T('(a-b)^2\\ge 0') + ': a square is never negative', 'Expand: ' + T('a^2-2ab+b^2\\ge 0'), 'Add ' + T('4ab') + ': ' + T('(a+b)^2\\ge 4ab'), 'Root: ' + T('a+b\\ge 2\\sqrt{ab}') + '.', 'Halve both sides'], R);
  });
  item('A2m6', 'T3', 'proof_strip', function (R) {
    return strip({ spec: {}, prompt: 'Build the proof: if ' + T('p(r)=0') + ' then ' + T('x-r') + ' is a factor of ' + T('p(x)') + '. Two strips are traps.', hint: 'Divide first. Then substitute.', explain: 'Divide, name the constant remainder, put x = r, conclude.' },
      ['Divide: ' + T('p(x)=(x-r)q(x)+c') + '.', 'The remainder ' + T('c') + ' is a constant.', 'Put ' + T('x=r') + ': ' + T('p(r)=0\\cdot q(r)+c=c') + '.', 'We are given ' + T('p(r)=0') + ', so ' + T('c=0') + '.', 'Therefore ' + T('p(x)=(x-r)q(x)') + '.'],
      [['Since ' + T('x-r') + ' is a factor, ' + T('p(r)=0') + '.', 'Ouro'], ['It worked for ' + T('r=1,2,3') + ', so it always works.', 'Pattern-Jumper']], R);
  });
  item('A2m7', 'T3', 'commit', function (R) {
    var m = int(2, 9, R);
    return commit({ spec: { c: m * m }, prompt: T('x^2-kx+' + (m * m) + '=0') + ' has exactly one real root, and ' + T('k>0') + '. Commit ' + T('k') + ' and the root.', hint: 'One root means the square is already complete.', explain: T('(x-' + m + ')^2=0') + ', so ' + T('k=' + (2 * m)) + '.' }, [['k', 2 * m], ['root', m]]);
  });

  /* ================= Tier 4 ================= */
  item('A2b1', 'T4', 'argue', function (R) {
    var m = int(1, 3, R), q = 4 * m * m * m * m, b = 2 * m, c = 2 * m * m, mid = 4 * m * m;
    var s1 = shuffle(['Add and subtract ' + T(mid + 'x^2'), 'Take the fourth root of both terms', 'Factor out ' + T('x^2')], R), s2 = shuffle([T('(x^2-' + b + 'x+' + c + ')(x^2+' + b + 'x+' + c + ')'), T('(x^2+' + c + ')^2'), T('(x^2-' + c + ')(x^2+' + c + ')')], R);
    return { spec: { m: m }, prompt: 'Factor ' + T('x^4+' + q) + ' into two quadratics. No real number makes it zero, so no linear factor will help.', stages: [{ q: 'The key construction:', options: s1 }, { q: 'So the factorization is:', options: s2 }],
      answer: { picks: [s1.indexOf('Add and subtract ' + T(mid + 'x^2')), s2.indexOf(T('(x^2-' + b + 'x+' + c + ')(x^2+' + b + 'x+' + c + ')'))] }, hint: 'Make a perfect square that is not there yet, then repair it.', explain: T('(x^2+' + c + ')^2-(' + b + 'x)^2') + ' is a difference of squares.' };
  });
  item('A2b2', 'T4', 'commit', function (R) {
    var m = int(2, 9, R);
    return commit({ spec: { k: m * m }, prompt: 'For ' + T('x>0') + ', find the smallest value of ' + T('x+\\tfrac{' + (m * m) + '}{x}') + ' and the ' + T('x') + ' that reaches it.', hint: 'Two positive numbers whose product never changes.', explain: T('x+\\tfrac{' + (m * m) + '}{x}\\ge 2\\sqrt{' + (m * m) + '}=' + (2 * m)) + ', reached at ' + T('x=' + m) + '.' }, [['smallest value', 2 * m], ['at x =', m]]);
  });
  item('A2b3', 'T4', 'commit', function (R) {
    var S = pick([3, 5, 7, 8], R), P = pick([-2, 1, 3, 4], R);
    return commit({ spec: { S: S, P: P }, prompt: 'The roots of ' + T(poly([1, -S, P])) + ' are ' + T('r') + ' and ' + T('s') + '. Without solving, build ' + T('x^2+Bx+C') + ' whose roots are ' + T('r+1') + ' and ' + T('s+1') + '.', hint: 'Find the new sum and the new product.', explain: 'Sum ' + T(String(S + 2)) + ', product ' + T('rs+r+s+1=' + (P + S + 1)) + '.' }, [['B', -(S + 2)], ['C', P + S + 1]]);
  });
  item('A2b4', 'T4', 'commit', function (R) {
    var a = int(2, 5, R), p = 3 * (a * a + 1), q = 2 * (a * a * a - 3 * a);
    return commit({ spec: { a: a, p: p, q: q }, prompt: 'Bombelli’s passage for ' + T('x^3=' + p + 'x+' + q) + ': commit ' + T('(' + a + '+i)^3') + ' using ' + T('i^2=-1') + ', then the real root the two mirror terms give.', hint: 'Square first, then multiply once more. Add the mirror pair.', explain: T('(' + a + '\\pm i)^3=' + (a * a * a - 3 * a) + '\\pm ' + (3 * a * a - 1) + 'i') + ', so ' + T('x=' + (2 * a)) + '.' }, [['plain part', a * a * a - 3 * a], ['i part', 3 * a * a - 1], ['root x', 2 * a]]);
  });
  item('A2b5', 'T4', 'proof_strip', function (R) {
    return strip({ spec: {}, prompt: 'Among rectangles with perimeter ' + T('P') + ', prove the square has the largest area. Build it; two strips are traps.', hint: 'Name the sides by their distance from the average.', explain: 'Sides P/4 ± d give area (P/4)² − d².' },
      ['The two different sides add to ' + T('P/2') + '.', 'Let them be ' + T('P/4+d') + ' and ' + T('P/4-d') + '.', 'The area is ' + T('(P/4)^2-d^2') + '.', T('d^2\\ge 0') + ', so the area is at most ' + T('(P/4)^2') + '.', 'Equality only when ' + T('d=0') + ': the square.'],
      [['A square looks the most balanced, so it wins.', 'Diagram-Faker'], ['We tried ten rectangles and the square won.', 'Pattern-Jumper']], R);
  });
  item('A2b6', 'T4', 'commit', function (R) {
    var len = pick([36, 48, 60, 72, 84], R);
    return commit({ spec: { len: len }, prompt: len + ' m of boards build TWO side-by-side pens against a wall: three boards run out from the wall and one side closes the front. Commit the best depth and the best total area.', hint: 'Count the boards first: three depths and one length.', explain: T('x(' + len + '-3x)') + ' peaks at ' + T('x=' + (len / 6)) + ', area ' + T(String(len * len / 12)) + '.' }, [['depth, m', len / 6], ['total area, m²', len * len / 12]]);
  });
  item('A2b7', 'T4', 'break', function (R) {
    var m = int(4, 9, R);
    return { spec: { m: m }, prompt: 'Kit claims ' + T('2^n>n^2+' + (m * m)) + ' can never happen. Enter the smallest whole number ' + T('n\\ge 1') + ' that breaks his claim.', answer: { n: (function () { var n = 1; while (!(Math.pow(2, n) > n * n + m * m)) n++; return n; })() }, hint: 'Doubling starts slowly. Keep a table.', explain: 'Test n one at a time: the powers of two overtake.' };
  });

  function inst(it, seed) {
    var R = rng((seed >>> 0) * 2654435761 + it.id.charCodeAt(2) * 131 + it.id.charCodeAt(3));
    var o = it.gen(R); o.id = it.id; o.tier = it.tier; o.fmt = it.fmt; o.seed = seed;
    o.tierName = TIERS[Number(it.tier.slice(1)) - 1].name;
    return o;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['2'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : this);
