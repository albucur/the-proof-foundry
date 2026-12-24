/* The Proof Foundry · Chapter III · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from with SymPy. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, rng = BASE.rng, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  function sg(n) { return n < 0 ? String(n) : '+' + n; }
  /* (x-a) with the sign tidied */
  function br(v, a) { return a ? '(' + v + sg(-a) + ')' : v; }
  function pt(x, y) { return '(' + x + ',\\,' + y + ')'; }
  /* options[0] is the right one; returns them shuffled with the matching answer index */
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  /* two staged choices; each list's first entry is the right one */
  function argue(o, a, b, R) { var s1 = shuffle(a[1], R), s2 = shuffle(b[1], R); o.stages = [{ q: a[0], options: s1 }, { q: b[0], options: s2 }]; o.answer = { picks: [s1.indexOf(a[1][0]), s2.indexOf(b[1][0])] }; return o; }
  var TRIPLES = [[3, 4, 5], [6, 8, 10], [5, 12, 13], [8, 15, 17], [9, 12, 15], [7, 24, 25]];

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'What a picture says about a system, and when it breaks.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One method from Chapter III, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Lines, circles, distances and parabolas combined across steps.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Choose what to name, square or build.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A3c1', 'T1', 'mc', function (R) {
    var r = pick([3, 4, 5, 6], R), d = int(2 * r, 2 * r + 3, R);
    return mc({ spec: { kind: 'miss', r: r, d: d }, prompt: 'Substituting ' + T('y=x+' + d) + ' into ' + T('x^2+y^2=' + r * r) + ' gives no real root. Kit says he made a slip. Did he?', hint: 'Sketch both. How far out does the line pass?', explain: 'No slip: the line passes outside the circle.' },
      [{ t: 'No: the line misses the circle', v: 0 }, { t: 'Yes: every line meets a circle twice', v: 2, why: 'Many lines never reach the circle.' }, { t: 'Yes: it touches at one point', v: 1, why: 'One contact needs a discriminant of exactly zero.' }, { t: 'No: the circle is not a real graph', v: -1, why: 'The circle is perfectly real. It just is not met.' }], R);
  });
  item('A3c2', 'T1', 'mc', function (R) {
    var s = pick([0, 5, 7, 8, 9, 10, -7, -9], R);
    return mc({ spec: { kind: 'count', s: s, r2: 25 }, prompt: 'How many points solve both ' + T('x+y=' + s) + ' and ' + T('x^2+y^2=25') + '?', hint: 'Compare s² with 2 · 25.', explain: 'The discriminant ' + T('50-s^2=' + (50 - s * s)) + ' decides.' },
      (50 - s * s > 0 ? [2, 0, 1, 4] : [0, 2, 1, 4]).map(function (n, i) { return { t: n + (n === 1 ? ' point' : ' points'), v: n, why: i ? 'Check the sign of the discriminant; a line meets a circle at most twice.' : undefined }; }), R);
  });
  item('A3c3', 'T1', 'mc', function (R) {
    var t = pick(TRIPLES, R), a = t[0], b = t[1], c = t[2];
    function o(x, y, z, why) { return { t: 'sides ' + x + ', ' + y + ', ' + z, v: [x, y, z], why: why }; }
    return mc({ spec: { kind: 'right' }, prompt: 'Which triangle certainly has a right angle?', hint: 'Test the converse: do the two smaller squares add to the largest?', explain: T(a + '^2+' + b + '^2=' + c + '^2') + '.' },
      [o(a, b, c), o(a, b, c + 1, 'The squares do not add up.'), o(a + 1, b + 1, c + 1, 'Adding 1 to every side breaks the squares.'), o(a, b, c - 1, 'One short of the right length: the squares no longer balance.')], R);
  });
  item('A3c4', 'T1', 'bug', function (R) {
    var t = pick(TRIPLES.slice(0, 4), R), a = t[0], b = t[1], c = t[2];
    return { spec: { kind: 'sqsum', a: a, b: b }, prompt: 'Kit measures from ' + T(pt(0, 0)) + ' to ' + T(pt(a, b)) + '. Tap the false line, then commit the true distance.',
      lines: ['The legs are ' + T(String(a)) + ' and ' + T(String(b)) + '.', T('d^2=' + a + '^2+' + b + '^2'), 'A root splits over a sum: ' + T('d=' + a + '+' + b) + '.', 'So the distance is ' + T(String(a + b)) + '.'],
      bad: 2, fields: [{ label: 'true distance', answer: c }], answer: { line: 2, values: [c] }, hint: 'Add the squares first, then take one root.', explain: T('d=\\sqrt{' + c * c + '}=' + c) + '.' };
  });
  item('A3c5', 'T1', 'mc', function (R) {
    var h = int(2, 9, R);
    return mc({ spec: { kind: 'shift', h: h }, prompt: 'The graph of ' + T('y=(x-' + h + ')^2') + ' is ' + T('y=x^2') + ' moved how?', hint: 'Where is the output zero now?', explain: 'The zero moved to ' + T('x=' + h) + '.' },
      [{ t: 'right ' + h, v: [h, 0] }, { t: 'left ' + h, v: [-h, 0], why: 'Put x = −' + h + ' in: the output is not zero there.' }, { t: 'up ' + h, v: [0, h], why: 'A number inside the bracket moves sideways.' }, { t: 'down ' + h, v: [0, -h], why: 'A number inside the bracket moves sideways.' }], R);
  });
  item('A3c6', 'T1', 'mc', function (R) {
    var a = int(1, 6, R), b = a + int(1, 3, R), r = int(2, 7, R);
    function o(x, y, why) { return { t: T(pt(x, y)), v: [x, y], why: why }; }
    return mc({ spec: { kind: 'centre', a: a, b: -b, r: r }, prompt: 'Where is the centre of ' + T(br('x', a) + '^2+' + br('y', -b) + '^2=' + r * r) + '?', hint: 'Which point makes both brackets zero?', explain: 'Both brackets vanish at ' + T(pt(a, -b)) + '.' },
      [o(a, -b), o(-a, b, 'Sign slip: the brackets vanish at the opposite numbers.'), o(a, b, 'Check the sign in the y bracket.'), o(-b, a, 'The coordinates are swapped.')], R);
  });
  item('A3c7', 'T1', 'tools', function (R) {
    var k = int(1, 4, R);
    var list = shuffle([[3 * k, 4 * k], [-4 * k, 3 * k], [0, -5 * k], [5 * k, 5 * k], [k, 4 * k], [-3 * k, -3 * k]], R);
    var tools = list.map(function (p) { var on = p[0] * p[0] + p[1] * p[1] === 25 * k * k; return { t: '(' + p[0] + ', ' + p[1] + ')', p: p, ok: on, why: on ? undefined : 'Its squared distance is not ' + 25 * k * k + '.' }; });
    return { spec: { kind: 'oncircle', r2: 25 * k * k }, prompt: 'Tap EVERY point on the circle ' + T('x^2+y^2=' + 25 * k * k) + '.', tools: tools, answer: { set: tools.map(function (t, i) { return t.ok ? i : -1; }).filter(function (i) { return i >= 0; }) }, hint: 'Square both coordinates and add.', explain: 'A point is on the circle exactly when it satisfies the equation.' };
  });
  item('A3c8', 'T1', 'illegal', function (R) {
    var k = int(2, 9, R);
    return { spec: { kind: 'lostroot', k: k }, prompt: 'The Zero-Divider finds where ' + T('y=x^2') + ' meets ' + T('y=' + k + 'x') + '. Tap the illegal step and enter the value it may be dividing by.',
      lines: ['Both at once: ' + T('x^2=' + k + 'x') + '.', 'Divide both sides by ' + T('x') + '.', T('x=' + k), 'So there is one meeting point.'], bad: 1, fields: [{ label: 'divided by', answer: 0 }], answer: { line: 1, values: [0] }, hint: 'Which x did he throw away?', explain: 'At ' + T('x=0') + ' both graphs pass through the origin. Factor instead: ' + T('x(x-' + k + ')=0') + '.' };
  });
  item('A3c9', 'T1', 'mc', function (R) {
    var r = int(2, 9, R);
    function o(t, v, why) { return { t: t, v: v, why: why }; }
    return mc({ spec: { kind: 'howmany', r: r }, prompt: 'How many points can a straight line share with a circle of radius ' + T(String(r)) + '?', hint: 'Slide the line across the circle.', explain: 'Substitution gives a quadratic: at most two real roots, possibly none.' },
      [o('0, 1 or 2', [0, 1, 2]), o('always 2', [2], 'A far line shares none.'), o('1 or 2', [1, 2], 'It can miss altogether.'), o('0, 1, 2 or 3', [0, 1, 2, 3], 'A quadratic cannot have three roots.')], R);
  });

  /* ================= Tier 2 ================= */
  item('A3s1', 'T2', 'commit', function (R) {
    var t = pick(TRIPLES, R), x = int(-6, 4, R), y = int(-4, 5, R);
    return commit({ spec: { kind: 'dist', p: [x, y], q: [x + t[0], y + t[1]] }, prompt: 'Find the distance from ' + T(pt(x, y)) + ' to ' + T(pt(x + t[0], y + t[1])) + '.', hint: 'Across, up, then Pythagoras.', explain: T('\\sqrt{' + t[0] + '^2+' + t[1] + '^2}=' + t[2]) + '.' }, [['distance', t[2]]]);
  });
  item('A3s2', 'T2', 'commit', function (R) {
    var m = int(-3, 9, R), k = int(0, 3, R), p = int(1, 4, R), q = p + int(1, 4, R);
    var A = [m - p, k + q], B = [m + q, k + p];
    return commit({ spec: { kind: 'rail', A: A, B: B, rail: k }, prompt: 'A camera sits on the rail ' + T('y=' + k) + ', equally far from ' + T(pt(A[0], A[1])) + ' and ' + T(pt(B[0], B[1])) + '. Commit its x.', hint: 'Set the two squared distances equal. The x² terms cancel.', explain: 'Both squared distances are ' + T(String(p * p + q * q)) + ' at ' + T('x=' + m) + '.' }, [['camera x', m]]);
  });
  item('A3s3', 'T2', 'commit', function (R) {
    var a = int(1, 8, R), b = int(1, 8, R), r = int(2, 9, R);
    return commit({ spec: { kind: 'circle', a: a, b: -b, r: r }, prompt: 'Commit the centre and radius of ' + T('(x-' + a + ')^2+(y+' + b + ')^2=' + r * r) + '.', hint: 'Which point empties both brackets?', explain: 'Centre ' + T(pt(a, -b)) + ', radius ' + T(String(r)) + '.' }, [['centre x', a], ['centre y', -b], ['radius', r]]);
  });
  item('A3s4', 'T2', 'commit', function (R) {
    var t = pick(TRIPLES, R), p = t[1], q = t[0], r = t[2];
    return commit({ spec: { kind: 'linecircle', d: p - q, r2: r * r }, prompt: 'Solve ' + T('x-y=' + (p - q)) + ' with ' + T('x^2+y^2=' + r * r) + '. Commit both x values.', hint: 'Put x = y + something.', explain: 'The points are ' + T(pt(p, q)) + ' and ' + T(pt(-q, -p)) + '.' }, [['smaller x', -q], ['larger x', p]]);
  });
  item('A3s5', 'T2', 'commit', function (R) {
    var t = pick([[5, 3, 4], [13, 5, 12], [15, 9, 12], [10, 6, 8], [17, 8, 15], [25, 7, 24], [10, 8, 6]], R);
    return commit({ spec: { kind: 'chord', r: t[0], d: t[1] }, prompt: 'A circle of radius ' + T(String(t[0])) + ' is centred at the origin. How long is the part of the line ' + T('y=' + t[1]) + ' inside it?', hint: 'Find where x² = r² − y², then both sides.', explain: 'From ' + T('x=-' + t[2]) + ' to ' + T('x=' + t[2]) + ': length ' + T(String(2 * t[2])) + '.' }, [['length', 2 * t[2]]]);
  });
  item('A3s6', 'T2', 'commit', function (R) {
    var u = int(2, 9, R), v = u + int(1, 6, R);
    return commit({ spec: { kind: 'product', s: u + v, q: u * u + v * v }, prompt: 'Two coordinates add to ' + T(String(u + v)) + ' and their squares add to ' + T(String(u * u + v * v)) + '. Without solving, commit their product.', hint: 'Square the sum.', explain: T('xy=\\dfrac{' + (u + v) + '^2-' + (u * u + v * v) + '}{2}=' + u * v) + '.' }, [['product', u * v]]);
  });
  item('A3s7', 'T2', 'commit', function (R) {
    var h = pick([-5, -4, -3, -2, 2, 3, 4, 5], R), k = int(-9, 9, R), b = -2 * h, c = h * h + k;
    return commit({ spec: { kind: 'vertex', b: b, c: c }, prompt: 'Commit the vertex ' + T('(h,k)') + ' of ' + T('y=x^2' + sg(b) + 'x' + (c ? sg(c) : '')) + '.', hint: 'Fill the missing corner.', explain: T('y=' + br('x', h) + '^2' + (k ? sg(k) : '')) + '.' }, [['h', h], ['k', k]]);
  });
  item('A3s8', 'T2', 'commit', function (R) {
    var h = int(-4, 6, R), m = int(1, 7, R);
    return commit({ spec: { kind: 'zeros', h: h, m: m }, prompt: 'Where does ' + T('y=' + br('x', h) + '^2-' + m * m) + ' cross the x-axis?', hint: 'The bracket squared must equal the number.', explain: T(br('x', h) + '=\\pm ' + m) + '.' }, [['smaller x', h - m], ['larger x', h + m]]);
  });
  item('A3s9', 'T2', 'commit', function (R) {
    var r = int(2, 6, R), c = int(1, 9, R), D = 8 * r * r - 4 * c * c;
    return commit({ spec: { kind: 'disc', r: r, c: c }, prompt: 'Put ' + T('y=x+' + c) + ' into ' + T('x^2+y^2=' + r * r) + ' and write it as ' + T('2x^2+' + 2 * c + 'x' + (c * c - r * r ? sg(c * c - r * r) : '') + '=0') + '. Commit the discriminant and the number of points.', hint: 'b² − 4ac. Keep the sign.', explain: T('\\Delta=' + D) + '.' }, [['discriminant', D], ['points', D > 0 ? 2 : D < 0 ? 0 : 1]]);
  });

  /* ================= Tier 3 ================= */
  item('A3m1', 'T3', 'commit', function (R) {
    var t = pick([[2, 5, 5], [3, 10, 10], [1, 8, 4], [1, 18, 6], [4, 17, 17], [2, 20, 10], [1, 50, 10]], R);
    return commit({ spec: { kind: 'tangentk', m: t[0], r2: t[1] }, prompt: 'For which ' + T('k') + ' does ' + T('y=' + (t[0] === 1 ? '' : t[0]) + 'x+k') + ' touch ' + T('x^2+y^2=' + t[1]) + ' exactly once?', hint: 'Substitute, then ask the discriminant to be zero.', explain: 'Discriminant zero gives ' + T('k=\\pm ' + t[2]) + '.' }, [['smaller k', -t[2]], ['larger k', t[2]]]);
  });
  item('A3m2', 'T3', 'commit', function (R) {
    var p = int(1, 5, R), q = int(1, 5, R), t = pick([2, 4], R), B = [p, q], Cc = [p - q * t, q + p * t];
    return commit({ spec: { kind: 'area', A: [0, 0], B: B, C: Cc }, prompt: 'Corners ' + T(pt(0, 0)) + ', ' + T(pt(B[0], B[1])) + ' and ' + T(pt(Cc[0], Cc[1])) + '. Find the right angle, then commit the area.', hint: 'Compare the three squared sides.', explain: 'The angle at ' + T(pt(B[0], B[1])) + ' is right; area is half the product of the legs.' }, [['area', t * (p * p + q * q) / 2]]);
  });
  item('A3m3', 'T3', 'commit', function (R) {
    var n = int(2, 6, R), j = int(1, 4, R);
    return commit({ spec: { kind: 'arc', h: 2 * n, k: 4 * j, x: n }, prompt: 'A parabolic arc starts at ' + T(pt(0, 0)) + ' and peaks at ' + T(pt(2 * n, 4 * j)) + '. Commit its height at ' + T('x=' + n) + ' and where it lands.', hint: 'y = a(x − h)² + k. Let (0, 0) find a.', explain: T('a=-\\dfrac{' + 4 * j + '}{' + 4 * n * n + '}') + ': height ' + T(String(3 * j)) + ', landing at ' + T('x=' + 4 * n) + '.' }, [['height', 3 * j], ['lands at x', 4 * n]]);
  });
  item('A3m4', 'T3', 'plan', function (R) {
    var u = int(2, 6, R), v = u + int(1, 5, R), s = u + v, q = u * u + v * v;
    return plan({ spec: { kind: 'plan', s: s, q: q, p: u * v }, prompt: 'Order the steps that solve ' + T('x+y=' + s) + ', ' + T('x^2+y^2=' + q) + '.' },
      ['Square the sum: ' + T('x^2+2xy+y^2=' + s * s) + '.', 'Take away the squares: ' + T('2xy=' + (s * s - q)) + '.', 'So ' + T('xy=' + u * v) + '.', 'x and y are the roots of ' + T('t^2-' + s + 't+' + u * v + '=0') + '.', 'The points: ' + T(pt(u, v)) + ' and ' + T(pt(v, u)) + '.'], R);
  });
  item('A3m5', 'T3', 'proof_strip', function (R) {
    var a = int(1, 4, R), b = a + int(2, 5, R), c = int(1, 5, R);
    return strip({ spec: { kind: 'bisector', a: a, b: b, c: c }, prompt: 'Build the proof: points equally far from ' + T(pt(a, 0)) + ' and ' + T(pt(b, c)) + ' lie on one line. Two strips are traps.', hint: 'Square both distances before anything else.', explain: 'The squared terms cancel, so what is left is linear.' },
      ['Let ' + T('P=(x,y)') + ' be equally far from both.', T('(x-' + a + ')^2+y^2=(x-' + b + ')^2+(y-' + c + ')^2'), 'Expand: ' + T('x^2') + ' and ' + T('y^2') + ' appear on both sides and cancel.', 'So ' + T(2 * (b - a) + 'x+' + 2 * c + 'y=' + (b * b + c * c - a * a)) + ', a line.'],
      [['So ' + T('P') + ' is the midpoint.', 'Diagram-Faker'], ['It holds for three points I tried, so for all.', 'Pattern-Jumper']], R);
  });
  item('A3m6', 'T3', 'commit', function (R) {
    var a = pick([-4, -3, -2, 2, 3, 4], R), b = pick([-5, -3, -1, 1, 3, 5], R), r = int(2, 8, R), F = a * a + b * b - r * r;
    return commit({ spec: { kind: 'general', D: -2 * a, E: -2 * b, F: F }, prompt: 'Complete both squares: ' + T('x^2+y^2' + sg(-2 * a) + 'x' + sg(-2 * b) + 'y' + (F ? sg(F) : '') + '=0') + '. Commit centre and radius.', hint: 'Fill the missing corner twice.', explain: T(br('x', a) + '^2+' + br('y', b) + '^2=' + r * r) + '.' }, [['centre x', a], ['centre y', b], ['radius', r]]);
  });
  item('A3m7', 'T3', 'commit', function (R) {
    var m = int(2, 12, R);
    return commit({ spec: { kind: 'graze', r2: 2 * m * m }, prompt: 'Which positive ' + T('s') + ' makes ' + T('x+y=s') + ' touch ' + T('x^2+y^2=' + 2 * m * m) + ', and at what ' + T('x') + '?', hint: 'One contact: a double root.', explain: T('s=r\\sqrt2=' + 2 * m) + ', touching at ' + T(pt(m, m)) + '.' }, [['s', 2 * m], ['x', m]]);
  });

  /* ================= Tier 4 ================= */
  item('A3b1', 'T4', 'commit', function (R) {
    var k = int(1, 6, R);
    return commit({ spec: { kind: 'apollonius', d: 3 * k }, prompt: T('A=' + pt(0, 0)) + ', ' + T('B=' + pt(3 * k, 0)) + '. The points twice as far from A as from B form a circle. Commit its centre and radius.', hint: 'Let P = (x, y) and write PA² = 4 PB².', explain: T('(x-' + 4 * k + ')^2+y^2=' + 4 * k * k) + '.' }, [['centre x', 4 * k], ['centre y', 0], ['radius', 2 * k]]);
  });
  item('A3b2', 'T4', 'commit', function (R) {
    var h = int(2, 9, R), s = 2 * h;
    return commit({ spec: { kind: 'closest', s: s }, prompt: 'On the line ' + T('x+y=' + s) + ', which point is nearest the origin? Commit its x and its squared distance.', hint: 'Which circle about the origin only just touches the line?', explain: 'The grazing circle meets it at ' + T(pt(h, h)) + '.' }, [['x', h], ['d squared', 2 * h * h]]);
  });
  item('A3b3', 'T4', 'commit', function (R) {
    var k = int(1, 8, R);
    return commit({ spec: { kind: 'leastsq', c: 25 * k }, prompt: 'Among all points with ' + T('3x+4y=' + 25 * k) + ', find the smallest value of ' + T('x^2+y^2') + ' and the point that gives it.', hint: 'The smallest circle that reaches the line touches it.', explain: 'At ' + T(pt(3 * k, 4 * k)) + ', giving ' + T(String(25 * k * k)) + '.' }, [['smallest value', 25 * k * k], ['x', 3 * k], ['y', 4 * k]]);
  });
  item('A3b4', 'T4', 'argue', function (R) {
    var a = int(2, 9, R);
    return argue({ spec: { kind: 'mirrorline', a: a }, prompt: 'What shape is the set of points equally far from ' + T(pt(0, 0)) + ' and ' + T(pt(2 * a, 0)) + '? Make the argument.', hint: 'Name the point. Square both distances.', explain: T('x^2+y^2=(x-' + 2 * a + ')^2+y^2') + ' collapses to ' + T('x=' + a) + '.' },
      ['The key construction:', ['Let ' + T('P=(x,y)') + ' and set the squared distances equal', 'Measure one point with a ruler', 'Assume P is on the x-axis']], ['So the shape is:', ['the whole line ' + T('x=' + a), 'only the point ' + T(pt(a, 0)), 'a circle of radius ' + T(String(a))]], R);
  });
  item('A3b5', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'gougu' }, prompt: 'Four copies of a right triangle sit in a square of side ' + T('a+b') + '. Prove ' + T('a^2+b^2=c^2') + '. Two strips are traps.', hint: 'Count the empty floor in two ways.', explain: 'Same frame, same triangles, so the same leftover.' },
      ['Arranged one way, the empty floor is a tilted square of side ' + T('c') + '.', 'Its corners are right because the two acute angles add to ' + T('90^\\circ') + '.', 'Slide the triangles: now the empty floor is two squares, ' + T('a^2') + ' and ' + T('b^2') + '.', 'Frame and triangles are unchanged, so ' + T('c^2=a^2+b^2') + '.'],
      [['It is true for 3, 4, 5, so it is true always.', 'Pattern-Jumper'], ['Since ' + T('c^2=a^2+b^2') + ', the floors match.', 'Ouro']], R);
  });
  item('A3b6', 'T4', 'commit', function (R) {
    var p = int(1, 9, R), q = int(1, 9, R);
    return commit({ spec: { kind: 'through', p: p, q: q }, prompt: 'One circle passes through ' + T(pt(0, 0)) + ', ' + T(pt(2 * p, 0)) + ' and ' + T(pt(0, 2 * q)) + '. Commit its centre and its radius squared.', hint: 'The centre is equally far from each pair.', explain: 'Centre ' + T(pt(p, q)) + ', ' + T('r^2=' + (p * p + q * q)) + '.' }, [['centre x', p], ['centre y', q], ['radius squared', p * p + q * q]]);
  });
  item('A3b7', 'T4', 'commit', function (R) {
    var m = int(2, 9, R);
    return commit({ spec: { kind: 'paratangent', m: m }, prompt: 'For which ' + T('c') + ' does the line ' + T('y=' + 2 * m + 'x+c') + ' touch ' + T('y=x^2') + ' exactly once, and at what ' + T('x') + '?', hint: 'Set them equal and ask for a double root.', explain: T('(x-' + m + ')^2=0') + ', so ' + T('c=-' + m * m) + '.' }, [['c', -m * m], ['x', m]]);
  });

  function inst(it, seed) {
    var o = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 5));
    o.id = it.id; o.tier = it.tier; o.fmt = it.fmt;
    return o;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['3'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
