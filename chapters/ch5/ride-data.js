/* The Proof Foundry · Chapter V · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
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
  function d(n) { return T(n + '^\\circ'); }
  function num(v) { return T(String(v)); }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'What the circle says, and what it forbids.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One method from Chapter V, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Laws, waves, globes and turns combined across steps.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Build the triangle nobody drew.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }
  function o(t, v, why) { return { t: t, v: v, why: why }; }

  /* ================= Tier 1 ================= */
  item('A5c1', 'T1', 'mc', function (R) {
    var k = pick([1.2, 1.5, 2, -1.3, -2, 1.01], R);
    return mc({ spec: { kind: 'cosbound', k: k }, prompt: 'Why can no angle have ' + T('\\cos\\theta=' + k) + '?', hint: 'Where does the tip of the unit arm go?', explain: 'sin² would be ' + T('1-' + (k < 0 ? '(' + k + ')' : k) + '^2<0') + '. The tip never leaves the unit circle.' },
      [o('The tip stays on the unit circle, so its reach stays from −1 to 1.', 'bound'), o('Cosine only works up to 90°.', 'acute', 'Cosine works for every angle.'), o('Such an angle appears only after 360°.', 'beyond', 'After 360° the same points repeat.'), o('Such an angle lives in the third quarter.', 'third', 'Third quarter cosines are still from −1 to 0.')], R);
  });
  item('A5c2', 'T1', 'mc', function (R) {
    var th = pick([20, 70, 100, 150, 200, 250, 290, 340], R);
    var q = th < 90 ? 0 : th < 180 ? 1 : th < 270 ? 2 : 3, signs = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    var order = [q, (q + 1) % 4, (q + 2) % 4, (q + 3) % 4];
    return mc({ spec: { kind: 'signs', th: th }, prompt: 'At ' + d(th) + ', what are the signs of cosine and sine?', hint: 'Picture where the tip is.', explain: 'Cosine is the sideways reach, sine the height.' },
      order.map(function (i) { var s = signs[i]; return o('cos ' + (s[0] > 0 ? 'positive' : 'negative') + ', sin ' + (s[1] > 0 ? 'positive' : 'negative'), s, i === q ? undefined : 'That is another quarter of the circle.'); }), R);
  });
  item('A5c3', 'T1', 'mc', function (R) {
    var a = pick([20, 35, 50, 70, 80], R);
    return mc({ spec: { kind: 'samesine', a: a }, prompt: 'Which other angle has the same sine as ' + d(a) + '?', hint: 'Same height, other side.', explain: 'Reflect the tip left to right: ' + T('180^\\circ-' + a + '^\\circ=' + (180 - a) + '^\\circ') + '.' },
      [o(d(180 - a), 180 - a), o(d(360 - a), 360 - a, 'That has the same cosine.'), o(d(180 + a), 180 + a, 'That height is negative.'), o(d(90 - a), 90 - a, 'That swaps sine with cosine.')], R);
  });
  item('A5c4', 'T1', 'mc', function (R) {
    var r = int(2, 9, R);
    return mc({ spec: { kind: 'radian', r: r }, prompt: 'On a circle of radius ' + num(r) + ', how long is the arc cut by an angle of one radian?', hint: 'The name says it.', explain: 'One radian cuts one radius of arc.' },
      [o(T(String(r)), r), o(T(r + '\\pi'), r * Math.PI, 'That is a half turn.'), o(T(2 * r + '\\pi'), 2 * r * Math.PI, 'That is the whole rim.'), o(T(r + '/2'), r / 2, 'That is half a radian.')], R);
  });
  item('A5c5', 'T1', 'mc', function (R) {
    var c = pick([95, 100, 120, 135, 150, 25, 40, 60, 75, 80], R), big = c > 90;
    var right = o(big ? 'c² is larger than a² + b²' : 'c² is smaller than a² + b²', big ? 1 : -1), other = o(big ? 'c² is smaller than a² + b²' : 'c² is larger than a² + b²', big ? -1 : 1, 'Check the sign of the cosine.');
    return mc({ spec: { kind: 'sidecmp', c: c }, prompt: 'In a triangle, angle C is ' + d(c) + '. How does ' + T('c^2') + ' compare with ' + T('a^2+b^2') + '?', hint: 'Look at −2ab cos C.', explain: big ? 'Past 90° the cosine is negative, so the correction adds.' : 'Below 90° the cosine is positive, so the correction subtracts.' },
      [right, other, o('They are equal', 0, 'Only at 90°.'), o('It depends on which side is longer', 9, 'The angle alone decides the sign.')], R);
  });
  item('A5c6', 'T1', 'mc', function (R) {
    var w = pick([40, 60, 80, 90, 100, 120], R);
    function set(a, b, c, why) { return o([a, b, c].join('°, ') + '°', [a, b, c], why); }
    return mc({ spec: { kind: 'globeset' }, prompt: 'Which three angles can belong to a triangle on a globe?', hint: 'What must the sum exceed?', explain: 'A spherical triangle always totals more than 180°.' },
      [set(90, 90, w), set(60, 60, 60, 'Exactly 180°: flat only.'), set(90, 45, 45, 'Exactly 180°: flat only.'), set(50, 60, 60, 'Under 180°: not on a sphere.')], R);
  });
  item('A5c7', 'T1', 'bug', function (R) {
    var c = pick([[30, 30, 0.75], [60, 60, 0.75], [90, 90, 0], [45, 45, 1], [30, 60, 1]], R), a = c[0], b = c[1];
    return { spec: { kind: 'sinsum', a: a, b: b }, prompt: 'Someone “finds” ' + T('\\sin(' + a + '^\\circ+' + b + '^\\circ)') + '. Tap the false line, then commit the true value of its square.',
      lines: ['We want the sine of ' + d(a + b) + '.', 'The sine of a sum is the sum of the sines.', 'So we add ' + T('\\sin ' + a + '^\\circ') + ' and ' + T('\\sin ' + b + '^\\circ') + '.', 'That total is the answer.'],
      bad: 1, fields: [{ label: 'true sin² of ' + (a + b) + '°', answer: c[2] }], answer: { line: 1, values: [c[2]] }, hint: 'Where is the tip at the combined angle?', explain: 'Heights do not add when angles add: ' + T('\\sin^2 ' + (a + b) + '^\\circ=' + c[2]) + '.' };
  });
  item('A5c8', 'T1', 'bug', function (R) {
    var x = pick([30, 40, 60, 75, 90, 110], R);
    return { spec: { kind: 'globebug', x: x }, prompt: 'A globe triangle: the North Pole and two equator points ' + d(x) + ' apart. Tap the false line, then commit the true angle sum in degrees.',
      lines: ['Both meridians meet the equator at ' + d(90) + '.', 'The angle at the pole is ' + d(x) + '.', 'Every triangle has angle sum ' + d(180) + '.', 'So the two equator angles leave nothing for the pole.'],
      bad: 2, fields: [{ label: 'true angle sum, degrees', answer: 180 + x }], answer: { line: 2, values: [180 + x] }, hint: 'Which surface is this?', explain: T('90^\\circ+90^\\circ+' + x + '^\\circ=' + (180 + x) + '^\\circ') + '.' };
  });
  item('A5c9', 'T1', 'tools', function (R) {
    var list = shuffle([[pick(['0', '1/4'], R)], [pick(['1', '−1'], R)], [pick(['0.5', '−0.5'], R)], ['−0.7'], [pick(['1.4', '1.01'], R)], ['−2'], ['3/2']], R).map(function (x) { return x[0]; });
    var tools = list.map(function (s) { var p = s.replace('−', '-').split('/'), v = p.length === 2 ? p[0] / p[1] : +p[0], on = Math.abs(v) <= 1; return { t: s, p: v, ok: on, why: on ? undefined : 'The height of a unit arm stays from −1 to 1.' }; });
    return { spec: { kind: 'sinrange' }, prompt: 'Tap EVERY number that can be the sine of some angle.', tools: tools, answer: { set: tools.map(function (t, i) { return t.ok ? i : -1; }).filter(function (i) { return i >= 0; }) }, hint: 'How high can the tip of a unit arm go?', explain: 'Exactly the numbers from −1 to 1.' };
  });

  /* ================= Tier 2 ================= */
  item('A5a1', 'T2', 'commit', function (R) {
    var t = pick([[5, 8, 60, 7], [3, 8, 60, 7], [7, 15, 60, 13], [8, 15, 60, 13], [3, 5, 120, 7], [7, 8, 120, 13], [5, 16, 120, 19]], R);
    return commit({ spec: { kind: 'third', a: t[0], b: t[1], c: t[2] }, prompt: 'Two sides ' + num(t[0]) + ' and ' + num(t[1]) + ' enclose ' + d(t[2]) + '. Commit the third side.', hint: 'c² = a² + b² − 2ab cos C.', explain: T('c^2=' + t[3] * t[3]) + ', so ' + T('c=' + t[3]) + '.' }, [['third side', t[3]]]);
  });
  item('A5a2', 'T2', 'commit', function (R) {
    var r = 2 * int(5, 30, R), th = pick([30, 150, 210, 330], R), v = th < 180 ? r / 2 : -r / 2;
    return commit({ spec: { kind: 'height', r: r, th: th }, prompt: 'A stick of radius ' + num(r) + ' cm is at ' + d(th) + '. Commit the height of its tip above the pivot (negative if below).', hint: 'Height = r sin θ.', explain: T(r + '\\sin ' + th + '^\\circ=' + v) + ' cm.' }, [['height, cm', v]]);
  });
  item('A5a3', 'T2', 'commit', function (R) {
    var r = int(3, 15, R), th = int(2, 5, R);
    return commit({ spec: { kind: 'arc', r: r, th: th }, prompt: 'A skater rounds a circle of radius ' + num(r) + ' m through ' + num(th) + ' radians. Commit the path length.', hint: 'Radius times radians.', explain: T('s=' + r + '\\cdot' + th + '=' + r * th) + ' m.' }, [['path, m', r * th]]);
  });
  item('A5a4', 'T2', 'commit', function (R) {
    var f = pick([[1, 3], [2, 3], [1, 4], [3, 4], [1, 6], [5, 6], [3, 2], [5, 4], [4, 3], [7, 6]], R), deg = 180 * f[0] / f[1];
    return commit({ spec: { kind: 'todeg', p: f[0], q: f[1] }, prompt: 'Commit ' + T('\\dfrac{' + (f[0] > 1 ? f[0] : '') + '\\pi}{' + f[1] + '}') + ' radians in degrees.', hint: 'π radians is 180°.', explain: d(deg) + '.' }, [['degrees', deg]]);
  });
  item('A5a5', 'T2', 'commit', function (R) {
    var a = 2 * int(2, 10, R), b = 2 * int(2, 10, R), th = pick([30, 150], R);
    return commit({ spec: { kind: 'area', a: a, b: b, th: th }, prompt: 'Two sides ' + num(a) + ' and ' + num(b) + ' enclose ' + d(th) + '. Commit the area.', hint: 'Half of ab sin C.', explain: T('\\tfrac12\\cdot' + a + '\\cdot' + b + '\\cdot\\tfrac12=' + a * b / 4) + '.' }, [['area', a * b / 4]]);
  });
  item('A5a6', 'T2', 'commit', function (R) {
    var a = int(3, 25, R), A = pick([30, 150], R), B = A === 30 ? 90 : 0;
    if (B) return commit({ spec: { kind: 'sines', a: a, A: 30, B: 90 }, prompt: 'Angle A is ' + d(30) + ', the side facing it is ' + num(a) + ', and angle B is ' + d(90) + '. Commit the side facing B.', hint: 'a / sin A = b / sin B.', explain: T('b=' + a + '\\div\\tfrac12=' + 2 * a) + '.' }, [['side b', 2 * a]]);
    return commit({ spec: { kind: 'sines', a: 2 * a, A: 90, B: 30 }, prompt: 'Angle A is ' + d(90) + ', the side facing it is ' + num(2 * a) + ', and angle B is ' + d(30) + '. Commit the side facing B.', hint: 'a / sin A = b / sin B.', explain: T('b=' + 2 * a + '\\cdot\\tfrac12=' + a) + '.' }, [['side b', a]]);
  });
  item('A5a7', 'T2', 'commit', function (R) {
    var a = pick([70, 80, 90, 100], R), b = pick([60, 75, 90], R), c = pick([65, 75, 90, 110], R);
    return commit({ spec: { kind: 'excess', v: [a, b, c] }, prompt: 'A globe triangle has angles ' + d(a) + ', ' + d(b) + ' and ' + d(c) + '. Commit its excess in degrees.', hint: 'How far past 180°?', explain: T((a + b + c) + '^\\circ-180^\\circ=' + (a + b + c - 180) + '^\\circ') + '.' }, [['excess, degrees', a + b + c - 180]]);
  });
  item('A5a8', 'T2', 'commit', function (R) {
    var a = int(1, 9, R), b = int(1, 9, R);
    return commit({ spec: { kind: 'timesi', a: a, b: b }, prompt: 'Turn ' + T(a + '+' + b + 'i') + ' by multiplying by i. Commit the real part and the number of i.', hint: 'i² = −1.', explain: T('i(' + a + '+' + b + 'i)=-' + b + '+' + a + 'i') + '.' }, [['real part', -b], ['number of i', a]]);
  });
  item('A5a9', 'T2', 'commit', function (R) {
    var r = 2 * int(3, 10, R), c = r + int(1, 5, R), th = pick([0, 60, 90, 120, 180], R), h = c - r * ({ 0: 1, 60: 0.5, 90: 0, 120: -0.5, 180: -1 })[th];
    return commit({ spec: { kind: 'wheel', r: r, c: c, th: th }, prompt: 'A wheel of radius ' + num(r) + ' m has its centre ' + num(c) + ' m up. A seat starts at the bottom and turns ' + d(th) + '. Commit its height.', hint: 'Height = centre − r cos θ.', explain: T(h + '') + ' m.' }, [['height, m', h]]);
  });

  /* ================= Tier 3 ================= */
  item('A5m1', 'T3', 'commit', function (R) {
    var t = pick([[5, 7, 8, 60, 10], [3, 7, 8, 60, 6], [3, 7, 5, 120, 3.75], [7, 13, 8, 120, 14], [7, 13, 15, 60, 26.25], [8, 13, 15, 60, 30]], R);
    return commit({ spec: { kind: 'sss', a: t[0], opp: t[1], b: t[2] }, prompt: 'A triangle has sides ' + num(t[0]) + ', ' + num(t[1]) + ' and ' + num(t[2]) + '. Commit the angle opposite ' + num(t[1]) + ', then k where the area is ' + T('k\\sqrt3') + '.', hint: 'Cosine law for the angle, then half ab sin C.', explain: d(t[3]) + ' and area ' + T(t[4] + '\\sqrt3') + '.' }, [['angle, degrees', t[3]], ['k in k√3', t[4]]]);
  });
  item('A5m2', 'T3', 'commit', function (R) {
    var P = pick([30, 36, 48, 60, 90], R), lev = pick([['c + r/2', 3, '\\tfrac13'], ['c', 2, '\\tfrac12'], ['c - r/2', 1.5, '\\tfrac23']], R), r = 2 * int(3, 9, R), c = r + 2, h = lev[0] === 'c' ? c : lev[0] === 'c + r/2' ? c + r / 2 : c - r / 2;
    return commit({ spec: { kind: 'above', P: P, r: r, c: c, h: h }, prompt: 'A wheel of radius ' + num(r) + ' m, centre ' + num(c) + ' m up, turns once in ' + num(P) + ' s from the bottom. How many seconds of each turn is a seat above ' + num(h) + ' m?', hint: 'Find the two angles where the height is exactly that.', explain: T(lev[2] + '\\cdot' + P + '=' + P / lev[1]) + ' s.' }, [['seconds', P / lev[1]]]);
  });
  item('A5m3', 'T3', 'commit', function (R) {
    var Rr = pick([6, 12], R), t = pick([[90, 90, 90], [90, 90, 60], [90, 90, 120], [80, 80, 80], [100, 70, 55], [120, 90, 60]], R), ex = t[0] + t[1] + t[2] - 180, k = Rr * Rr * ex / 180;
    return commit({ spec: { kind: 'sarea', R: Rr, v: t }, prompt: 'On a globe of radius ' + num(Rr) + ' a triangle has angles ' + d(t[0]) + ', ' + d(t[1]) + ' and ' + d(t[2]) + '. Its area is ' + T('k\\pi') + '. Commit k.', hint: 'Excess in radians times R².', explain: T(Rr * Rr + '\\cdot\\tfrac{' + ex + '}{180}\\pi=' + k + '\\pi') + '.' }, [['k in kπ', k]]);
  });
  item('A5m4', 'T3', 'commit', function (R) {
    var r = 2 * int(2, 8, R), th = int(2, 5, R), s = r * th;
    return commit({ spec: { kind: 'sector', r: r, s: s }, prompt: 'A skate blade traces an arc ' + num(s) + ' m long on a circle of radius ' + num(r) + ' m. Commit the angle in radians and the area of the slice.', hint: 'Angle = arc ÷ radius. The slice is that share of the disc.', explain: T('\\theta=' + th) + '; area ' + T('\\tfrac12 r^2\\theta=' + r * r * th / 2) + '.' }, [['angle, radians', th], ['area, m²', r * r * th / 2]]);
  });
  item('A5m5', 'T3', 'commit', function (R) {
    var a = int(1, 4, R), b = int(1, 4, R), c = int(1, 3, R), e = int(1, 3, R), x = a * c - b * e, y = a * e + b * c;
    return commit({ spec: { kind: 'cmul', a: a, b: b, c: c, e: e }, prompt: 'Compute ' + T('(' + a + '+' + b + 'i)(' + c + '+' + e + 'i)') + '. Commit the real part, the number of i, and the squared length of the result.', hint: 'Expand, then Pythagoras.', explain: T(x + (y < 0 ? '' : '+') + y + 'i') + ', squared length ' + T(String(x * x + y * y)) + ', which is ' + T((a * a + b * b) + '\\cdot' + (c * c + e * e)) + '.' }, [['real part', x], ['number of i', y], ['squared length', x * x + y * y]]);
  });
  item('A5m6', 'T3', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'coslaw' }, prompt: 'Prove the Law of Cosines. Two strips are traps.', hint: 'Put C at the origin.', explain: 'Coordinates from the unit circle, then the distance formula.' },
      ['Put C at the origin and A at ' + T('(b,0)') + '.', 'Then B is ' + T('(a\\cos C,\\ a\\sin C)') + '.', 'So ' + T('c^2=(a\\cos C-b)^2+a^2\\sin^2 C') + '.', 'Expand and use ' + T('\\cos^2 C+\\sin^2 C=1') + '.', 'So ' + T('c^2=a^2+b^2-2ab\\cos C') + '.'],
      [['It holds for a 3, 4, 5 triangle, so it holds always.', 'Pattern-Jumper'], ['The drawing has a right angle at C, so use it.', 'Diagram-Faker']], R);
  });
  item('A5m7', 'T3', 'plan', function (R) {
    var x = pick([60, 90, 120], R);
    return plan({ spec: { kind: 'lunes', x: x }, prompt: 'Order the area of the globe triangle with pole angle ' + d(x) + ' and two right angles, radius R.' },
      ['Each meridian meets the equator at ' + d(90) + '.', 'So the angle sum is ' + d(180 + x) + '.', 'The excess is ' + d(x) + '.', 'In radians that is ' + T('\\tfrac{' + x + '}{180}\\pi') + '.', 'Multiply by ' + T('R^2') + ' to get the area.'], R);
  });

  /* ================= Tier 4 ================= */
  item('A5b1', 'T4', 'argue', function (R) {
    var L = int(1, 6, R);
    return argue({ spec: { kind: 'sin15', L: L }, prompt: 'An isosceles triangle has apex ' + d(30) + ' and both legs ' + num(L) + '. Use it to find ' + T('\\sin 15^\\circ') + ' exactly.', hint: 'Cut the apex in half.', explain: 'The dropped height halves the apex; the cosine law gives the base.' },
      ['The key move:', ['Drop the height from the apex: half the base over a leg is sin 15°', 'Drop the height to a leg: it equals sin 15° directly', 'Join the midpoints of the two legs']], ['So:', ['sin 15° = √(2 − √3) / 2', 'sin 15° = 1 / 4', 'sin 15° = √3 / 4']], R);
  });
  item('A5b2', 'T4', 'argue', function (R) {
    var a = int(3, 12, R);
    return argue({ spec: { kind: 'circum', a: a }, prompt: 'A side of length ' + num(a) + ' faces an angle of ' + d(30) + ' in a triangle drawn inside a circle. Find the circle’s radius.', hint: 'Slide the third corner until one side is a diameter.', explain: 'The inscribed angle stays 30° (Thales and the inscribed angle), and a diameter makes a right triangle.' },
      ['The key move:', ['Move the third corner so another side is a diameter', 'Drop a height onto the side of length ' + a, 'Draw the angle bisector at the 30° corner']], ['So the radius is:', [String(a), String(a / 2), String(2 * a)]], R);
  });
  item('A5b3', 'T4', 'commit', function (R) {
    var x = pick([30, 45, 60, 90, 120], R), Rr = pick([6, 12], R), k = 4 * Rr * Rr * x / 360;
    return commit({ spec: { kind: 'lune', x: x, R: Rr }, prompt: 'Two half great circles meet at ' + d(x) + ' on a globe of radius ' + num(Rr) + '. The slice between them has area ' + T('k\\pi') + '. Commit k.', hint: 'A lune is a share of the whole sphere.', explain: T('\\tfrac{' + x + '}{360}\\cdot4\\cdot' + Rr * Rr + '\\pi=' + k + '\\pi') + '.' }, [['k in kπ', k]]);
  });
  item('A5b4', 'T4', 'commit', function (R) {
    var w = 2 * int(5, 30, R);
    return commit({ spec: { kind: 'sight', d: w }, prompt: 'From a spot on the ice the top of a scoreboard is ' + d(30) + ' up. Walk ' + num(w) + ' ft straight toward it and it is ' + d(60) + ' up. Its height above your eye is ' + T('k\\sqrt3') + ' ft. Commit k.', hint: 'The two sight lines and your walk make an isosceles triangle.', explain: 'The second sight line also has length ' + w + ', and ' + T(w + '\\sin60^\\circ=' + w / 2 + '\\sqrt3') + '.' }, [['k in k√3', w / 2]]);
  });
  item('A5b5', 'T4', 'commit', function (R) {
    var r = int(2, 12, R);
    return commit({ spec: { kind: 'dodecagon', r: r }, prompt: 'Commit the area of a regular 12-gon whose corners lie on a circle of radius ' + num(r) + '.', hint: 'Twelve thin triangles from the centre.', explain: T('12\\cdot\\tfrac12\\cdot' + r + '^2\\sin30^\\circ=' + 3 * r * r) + '.' }, [['area', 3 * r * r]]);
  });
  item('A5b6', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'girard' }, prompt: 'Prove that a globe triangle has area ' + T('R^2(\\alpha+\\beta+\\gamma-\\pi)') + '. Two strips are traps.', hint: 'Count how often the lunes cover each part.', explain: 'Lunes cover the sphere once, except the triangle and its twin, three times.' },
      ['Extend the three sides to whole great circles.', 'At corner α the lune and its twin have area ' + T('4\\alpha R^2') + '.', 'The three pairs cover the sphere, with the triangle and its mirror copy covered three times.', 'So ' + T('4R^2(\\alpha+\\beta+\\gamma)=4\\pi R^2+4A') + '.', 'So ' + T('A=R^2(\\alpha+\\beta+\\gamma-\\pi)') + '.'],
      [['Flatten the triangle onto paper and measure it.', 'Diagram-Faker'], ['It works for three right angles, so it always works.', 'Pattern-Jumper']], R);
  });
  item('A5b7', 'T4', 'plan', function (R) {
    var a = pick([20, 35, 50, 65], R);
    return plan({ spec: { kind: 'phase', a: a }, prompt: 'Order a proof that ' + T('\\cos ' + a + '^\\circ=\\sin ' + (a + 90) + '^\\circ') + '.' },
      ['Place the tip at ' + d(a) + ': it is ' + T('(\\cos ' + a + '^\\circ,\\ \\sin ' + a + '^\\circ)') + '.', 'Turn the arm a further ' + d(90) + '.', 'The point (x, y) lands on (−y, x).', 'The new height equals the old sideways reach.', 'The new height is also ' + T('\\sin ' + (a + 90) + '^\\circ') + ', so the two are equal.'], R);
  });

  function inst(it, seed) {
    var o = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 5));
    o.id = it.id; o.tier = it.tier; o.fmt = it.fmt;
    return o;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['5'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
