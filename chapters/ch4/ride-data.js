/* The Proof Foundry · Chapter IV · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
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
  function d(n) { return T(n + '^\\circ'); }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'What a picture proves, and what it only suggests.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One method from Chapter IV, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Parallels, similarity, circles and mirrors combined across steps.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Choose the line nobody drew.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A4c1', 'T1', 'mc', function (R) {
    var w = pick([105, 110, 120, 130, 140], R), side = pick(['B', 'C'], R), o = 15 + 5 * int(0, 2, R), other = 180 - w - o;
    function t(a, b, c, why) { return { t: 'angles A ' + a + '°, B ' + b + '°, C ' + c + '°', v: [a, b, c], why: why }; }
    return mc({ spec: { kind: 'foot' }, prompt: 'A proof drops a perpendicular from A and assumes it lands between B and C. Which triangle breaks it?', hint: 'Draw a wide angle at one end of BC.', explain: 'With an obtuse angle at ' + side + ', the foot falls outside the side.' },
      [side === 'B' ? t(o, w, other) : t(o, other, w), t(60, 60, 60, 'The foot is the middle of BC.'), t(90, 45, 45, 'The foot still lands between B and C.'), t(50, 60, 70, 'All acute: the foot lands inside.')], R);
  });
  item('A4c2', 'T1', 'mc', function (R) {
    var a = 30 + 5 * int(0, 6, R), b = 65 + 5 * int(0, 4, R);
    if (180 - a - b === a) b += 5;
    var c = 180 - a - b;
    function o(v, why) { return { t: d(v), v: v, why: why }; }
    var opts = [o(a + b), o(c, 'That is the interior angle beside it.'), o(180 - a, 'That removes only one remote angle.'), o(360 - a - b, 'An exterior angle is less than a straight angle.')];
    return mc({ spec: { kind: 'exterior', a: a, b: b }, prompt: 'A triangle has angles ' + d(a) + ' and ' + d(b) + '. What is the exterior angle at the third vertex?', hint: 'It shares a straight line with the third angle.', explain: T(a + '^\\circ+' + b + '^\\circ=' + (a + b) + '^\\circ') + '.' }, opts, R);
  });
  item('A4c3', 'T1', 'bug', function (R) {
    var s = int(2, 9, R), k = pick([2, 3, 4, 5], R);
    return { spec: { kind: 'scalebug', area: s, k: k }, prompt: 'A triangle of area ' + T(String(s)) + ' has every side multiplied by ' + T(String(k)) + '. Tap the false line, then commit the true area.',
      lines: ['Every side is ' + T(String(k)) + ' times as long.', 'Every angle stays the same.', 'So the area is ' + T(String(k)) + ' times as big.', 'The new area is ' + T(String(k * s)) + '.'],
      bad: 2, fields: [{ label: 'true area', answer: k * k * s }], answer: { line: 2, values: [k * k * s] }, hint: 'Base and height both grow.', explain: 'Areas scale by ' + T('k^2') + ': ' + T(k * k + '\\cdot' + s + '=' + k * k * s) + '.' };
  });
  item('A4c4', 'T1', 'mc', function (R) {
    var c = pick([60, 80, 100, 110, 130, 140, 160], R);
    function o(v, why) { return { t: d(v), v: v, why: why }; }
    return mc({ spec: { kind: 'minor', c: c }, prompt: 'Chord AB has central angle ' + d(c) + '. P lies on the SHORT arc AB. What is angle APB?', hint: 'Which arc does P look at?', explain: 'P sees the other arc, ' + T((360 - c) + '^\\circ') + ', and takes half.' },
      [o(180 - c / 2), o(c / 2, 'That is the view from the long arc.'), o(c, 'That is the angle at the centre.'), o(360 - c, 'Halve it: the angle is at the circle.')], R);
  });
  item('A4c5', 'T1', 'tools', function (R) {
    var a = 5 * int(6, 14, R), b = 5 * int(6, 14, R);
    var list = shuffle([[a, b, 180 - a - b], [60, 60, 60], [90, 45, 45], [a, b, 190 - a - b], [90, 90, 10], [100, 50, 40], [30, 30, 130]], R);
    var tools = list.map(function (p) { var on = p[0] + p[1] + p[2] === 180 && p[2] > 0; return { t: p.join('°, ') + '°', p: p, ok: on, why: on ? undefined : 'These total ' + (p[0] + p[1] + p[2]) + '°.' }; });
    return { spec: { kind: 'angles' }, prompt: 'Tap EVERY set of three angles that can be a flat triangle.', tools: tools, answer: { set: tools.map(function (t, i) { return t.ok ? i : -1; }).filter(function (i) { return i >= 0; }) }, hint: 'Add each set.', explain: 'A flat triangle totals exactly 180°.' };
  });
  item('A4c6', 'T1', 'mc', function (R) {
    var a = 30 + 5 * int(0, 5, R), b = 70 + 5 * int(0, 5, R);
    function o(t, v, why) { return { t: t, v: v, why: why }; }
    return mc({ spec: { kind: 'similar', a: a, b: b }, prompt: 'Which fact alone guarantees that two triangles have the same shape?', hint: 'Which one pins down all three angles?', explain: 'Two equal angles force the third: AA similarity.' },
      [o('both have angles ' + a + '° and ' + b + '°', 'aa'), o('both have an angle of ' + a + '°', 'a', 'The other two angles can differ.'), o('both have the same perimeter', 'p', 'Many shapes share a perimeter.'), o('both have one side of length ' + int(3, 9, R), 's', 'One side says nothing about shape.')], R);
  });
  item('A4c7', 'T1', 'bug', function (R) {
    var a = 30 + 5 * int(0, 4, R), b = 40 + 5 * int(0, 4, R), c = 180 - a - b; if (c === b) { b += 5; c -= 5; }
    return { spec: { kind: 'eye', a: a, b: b }, prompt: 'The Diagram-Faker reasons about a triangle with ' + d(a) + ' at A and ' + d(b) + ' at B. Tap the false line, then commit the true angle C.',
      lines: ['Angle A is ' + d(a) + ' and angle B is ' + d(b) + ', as given.', 'The picture looks isosceles, so angle C equals angle B.', 'So angle C is ' + d(b) + '.'],
      bad: 1, fields: [{ label: 'angle C', answer: c }], answer: { line: 1, values: [c] }, hint: 'Which line rests on the drawing and nothing else?', explain: T('180^\\circ-' + a + '^\\circ-' + b + '^\\circ=' + c + '^\\circ') + '.' };
  });
  item('A4c8', 'T1', 'mc', function (R) {
    var p = int(1, 4, R), q = p + int(1, 4, R), sw = R() < 0.5, pa = sw ? q : p, rc = sw ? p : q, D = 2 * int(2, 6, R);
    function o(t, v, why) { return { t: t, v: v, why: why }; }
    var near = [o('nearer the passer than the midpoint', 'passer'), o('nearer the receiver than the midpoint', 'receiver')];
    var right = sw ? near[1] : near[0], wrong = sw ? near[0] : near[1]; wrong.why = 'The hit point leans to the player closer to the boards.';
    return mc({ spec: { kind: 'lean', a: pa, b: rc, d: D }, prompt: 'Passer ' + pa + ' m from the boards, receiver ' + rc + ' m from the boards, ' + D + ' m apart along them. Where is the shortest bank?', hint: 'Reflect the receiver and draw the straight line.', explain: 'The straight line to the mirror image crosses nearer whoever is closer to the boards.' },
      [right, wrong, o('exactly at the midpoint', 'mid', 'Only when both are equally far from the boards.'), o('level with the receiver', 'end', 'That makes a needlessly bent path.')], R);
  });
  item('A4c9', 'T1', 'mc', function (R) {
    var bad = pick([7, 9, 11, 13, 14, 18], R), good = shuffle([3, 4, 5, 6, 8, 10, 12, 15, 16, 17], R).slice(0, 3);
    function o(n, why) { return { t: 'the regular ' + n + '-gon', v: n, why: why }; }
    return mc({ spec: { kind: 'gon' }, prompt: 'By the cited Gauss–Wantzel rule, which of these cannot be built with compass and straightedge?', hint: 'Remove the factors of 2. What is left must be different Fermat primes: 3, 5, 17.', explain: T(String(bad)) + ' breaks the pattern (cited, not vaulted).' },
      [o(bad)].concat(good.map(function (n) { return o(n, 'It fits the pattern, so it can be built.'); })), R);
  });

  /* ================= Tier 2 ================= */
  item('A4s1', 'T2', 'commit', function (R) {
    var p = int(2, 4, R), q = p + int(1, 4, R), m = int(1, 4, R), small = p * p * m;
    return commit({ spec: { kind: 'areas', p: p, q: q, small: small }, prompt: 'Similar triangles have sides in the ratio ' + T(p + ':' + q) + '. The smaller has area ' + T(String(small)) + '. Commit the area of the larger.', hint: 'Areas go by the square of the ratio.', explain: T(small + '\\cdot\\left(\\tfrac{' + q + '}{' + p + '}\\right)^2=' + q * q * m) + '.' }, [['larger area', q * q * m]]);
  });
  item('A4s2', 'T2', 'commit', function (R) {
    var a = int(25, 80, R), b = int(25, 80, R);
    return commit({ spec: { kind: 'third', a: a, b: b }, prompt: 'Two angles of a triangle are ' + d(a) + ' and ' + d(b) + '. Commit the third angle and the exterior angle beside it.', hint: 'Straight lines and triangles both total 180°.', explain: T((180 - a - b) + '^\\circ') + ' and ' + T((a + b) + '^\\circ') + '.' }, [['third angle', 180 - a - b], ['exterior', a + b]]);
  });
  item('A4s3', 'T2', 'commit', function (R) {
    var sh = int(2, 5, R), k = int(3, 9, R);
    return commit({ spec: { kind: 'shadow', person: 2, ps: sh, pole: sh * k }, prompt: 'A 2 m mannequin casts a ' + sh + ' m shadow while a floodlight pole casts ' + sh * k + ' m. Commit the pole’s height in metres.', hint: 'Same sun, same shape.', explain: T('2\\cdot\\tfrac{' + sh * k + '}{' + sh + '}=' + 2 * k) + '.' }, [['pole height', 2 * k]]);
  });
  item('A4s4', 'T2', 'commit', function (R) {
    var m = int(1, 4, R), n = int(1, 4, R), p = int(3, 5, R), r = int(3, 5, R), w = int(3, 5, R);
    return commit({ spec: { kind: 'cut', ad: m * p, db: n * p, ae: m * r, bc: (m + n) * w }, prompt: 'DE is parallel to BC, with D on AB and E on AC. ' + T('AD=' + m * p + ',\\;DB=' + n * p + ',\\;AE=' + m * r + ',\\;BC=' + (m + n) * w) + '. Commit EC and DE.', hint: 'Sides split in one ratio; DE compares with BC as AD with AB.', explain: T('EC=' + n * r + ',\\;DE=' + m * w) + '.' }, [['EC', n * r], ['DE', m * w]]);
  });
  item('A4s5', 'T2', 'commit', function (R) {
    var c = 2 * int(20, 85, R);
    return commit({ spec: { kind: 'inscribed', c: c }, prompt: 'Chord AB has central angle ' + d(c) + '. Commit angle APB with P on the long arc, then with P on the short arc.', hint: 'Half the arc each point can see.', explain: T(c / 2 + '^\\circ') + ' and ' + T((180 - c / 2) + '^\\circ') + '.' }, [['long arc', c / 2], ['short arc', 180 - c / 2]]);
  });
  item('A4s6', 'T2', 'commit', function (R) {
    var t = pick(TRIPLES, R), k = 2 * int(1, 3, R), a = t[0] * k, b = t[1] * k, c = t[2] * k;
    return commit({ spec: { kind: 'thales', a: a, b: b }, prompt: 'A square’s right corner sits on a circle and its arms cross the circle ' + a + ' cm and ' + b + ' cm from the corner. Commit the diameter and radius.', hint: 'The right angle cuts off a diameter.', explain: 'Diameter ' + T('\\sqrt{' + a + '^2+' + b + '^2}=' + c) + '.' }, [['diameter', c], ['radius', c / 2]]);
  });
  item('A4s7', 'T2', 'commit', function (R) {
    var a = int(70, 110, R), b = int(70, 110, R), c = int(70, 110, R);
    return commit({ spec: { kind: 'quad', a: a, b: b, c: c }, prompt: 'A convex quadrilateral has angles ' + d(a) + ', ' + d(b) + ' and ' + d(c) + '. Commit the fourth.', hint: 'Draw one diagonal.', explain: T('360^\\circ-' + (a + b + c) + '^\\circ=' + (360 - a - b - c) + '^\\circ') + '.' }, [['fourth angle', 360 - a - b - c]]);
  });
  item('A4s8', 'T2', 'commit', function (R) {
    var a = int(1, 5, R), b = int(1, 5, R), m = int(1, 4, R);
    return commit({ spec: { kind: 'bank', a: a, b: b, d: (a + b) * m }, prompt: 'A passer is ' + a + ' m from the boards, a receiver ' + b + ' m, and they are ' + (a + b) * m + ' m apart along the boards. For the shortest ideal bank, how far along from the passer’s nearest point should the puck hit?', hint: 'Reflect the receiver, then use similar triangles.', explain: T('\\dfrac{x}{' + a + '}=\\dfrac{' + (a + b) * m + '-x}{' + b + '}') + ' gives ' + T('x=' + a * m) + '.' }, [['metres along', a * m]]);
  });
  item('A4s9', 'T2', 'commit', function (R) {
    var t = pick([[20, 3], [24, 3], [30, 3], [24, 4], [30, 4], [36, 4], [30, 2], [36, 2], [24, 2]], R), Lh = t[0], w = t[1], out = Lh - Lh * w / 6;
    return commit({ spec: { kind: 'cone', L: Lh, w: w }, prompt: 'Flat model: a shooter ' + Lh + ' ft straight out from the middle of a 6 ft goal mouth. How far out from the goal line must a ' + w + ' ft goalie stand to cover the whole cone?', hint: 'The cone narrows in step with the distance to the shooter.', explain: T('6\\cdot\\dfrac{' + Lh + '-x}{' + Lh + '}=' + w) + ' gives ' + T('x=' + out) + '.' }, [['feet out', out]]);
  });

  /* ================= Tier 3 ================= */
  item('A4m1', 'T3', 'proof_strip', function (R) {
    var a = pick([70, 80, 95, 100, 115], R);
    return strip({ spec: { kind: 'cyclic', a: a }, prompt: 'ABCD is inscribed in a circle with angle A equal to ' + d(a) + '. Prove that angle C is ' + d(180 - a) + '. Two strips are traps.', hint: 'Look at the two arcs from B to D.', explain: 'The two central angles fill 360°, and each inscribed angle is half of one.' },
      ['Angle A is half the central angle on arc BCD.', 'So arc BCD has central angle ' + d(2 * a) + '.', 'The other central angle is what is left of ' + d(360) + ', namely ' + d(360 - 2 * a) + '.', 'Angle C is half of that: ' + d(180 - a) + '.'],
      [['In the drawing C looks like the supplement, so it is.', 'Diagram-Faker'], ['It worked for a rectangle, so it always works.', 'Pattern-Jumper']], R);
  });
  item('A4m2', 'T3', 'commit', function (R) {
    var a = int(55, 125, R), b = int(55, 125, R);
    return commit({ spec: { kind: 'cyclic2', a: a, b: b }, prompt: 'A quadrilateral ABCD sits in a circle with angle A ' + d(a) + ' and angle B ' + d(b) + '. Commit angles C and D.', hint: 'Use the inscribed angle twice.', explain: 'Opposite angles total 180°.' }, [['angle C', 180 - a], ['angle D', 180 - b]]);
  });
  item('A4m3', 'T3', 'commit', function (R) {
    var a = int(50, 75, R), b = int(50, 75, R), c = 180 - a - b;
    return commit({ spec: { kind: 'central', a: a, b: b }, prompt: 'Triangle ABC, inscribed in a circle with centre O, has angle A ' + d(a) + ' and angle B ' + d(b) + '. Commit angle C and the central angle AOB.', hint: 'Angle sum first, then the centre angle is double.', explain: T('C=' + c + '^\\circ,\\;\\angle AOB=' + 2 * c + '^\\circ') + '.' }, [['angle C', c], ['angle AOB', 2 * c]]);
  });
  item('A4m4', 'T3', 'commit', function (R) {
    var p = int(1, 3, R), q = p + int(1, 3, R), v = int(1, 4, R);
    return commit({ spec: { kind: 'trapezoid', p: p, q: q, top: p * p * v }, prompt: 'A trapezoid has parallel sides in the ratio ' + T(p + ':' + q) + '. Its diagonals make four triangles. The one on the shorter side has area ' + T(String(p * p * v)) + '. Commit the area on the longer side, and the area of one side triangle.', hint: 'The top and bottom triangles are similar. Side and top share a height.', explain: T('[\\text{long}]=' + q * q * v + ',\\;[\\text{side}]=' + p * q * v) + '.' }, [['long side', q * q * v], ['side triangle', p * q * v]]);
  });
  item('A4m5', 'T3', 'plan', function (R) {
    var x = int(15, 35, R), y = int(15, 40, R);
    return plan({ spec: { kind: 'planins', x: x, y: y }, prompt: 'Order the proof that the angle at the centre is double (centre inside angle APB). The base angles at P are ' + d(x) + ' and ' + d(y) + '.' },
      ['Draw the radius PO and extend it to Q across the circle.', 'OA = OP, so angle OAP is also ' + d(x) + '.', 'The exterior angle AOQ is ' + d(2 * x) + '.', 'On the other side, angle BOQ is likewise ' + d(2 * y) + '.', 'Add: angle AOB is ' + d(2 * (x + y)) + ', twice angle APB.'], R);
  });
  item('A4m6', 'T3', 'commit', function (R) {
    var t = pick([[3, 4, 5], [4, 3, 5], [8, 15, 17]], R), u = int(1, 3, R), w = int(1, 3, R), a = u * t[0], b = w * t[0], D = (u + w) * t[1];
    return commit({ spec: { kind: 'banklen', a: a, b: b, d: D }, prompt: 'A passer is ' + a + ' m from the boards, a receiver ' + b + ' m, and they are ' + D + ' m apart along them. Commit where the shortest bank hits (along from the passer) and its total length.', hint: 'Straight to the mirror image.', explain: T('x=' + u * t[1] + ',\\;\\sqrt{' + D + '^2+' + (a + b) + '^2}=' + (u + w) * t[2]) + '.' }, [['hit point', u * t[1]], ['length', (u + w) * t[2]]]);
  });
  item('A4m7', 'T3', 'commit', function (R) {
    var m = int(1, 4, R), n = m + int(1, 4, R), p = int(2, 4, R), q = p + int(1, 3, R);
    var c = p * n, b = q * n, a = (p + q) * m;
    if (a <= b - c) { m = n - 1; a = (p + q) * m; }
    return commit({ spec: { kind: 'bisect', c: c, b: b, a: a }, prompt: T('AB=' + c + ',\\;AC=' + b + ',\\;BC=' + a) + ' and AD halves angle A, with D on BC. Commit BD and DC.', hint: 'Draw through C the parallel to AD, and extend BA to meet it.', explain: T('\\dfrac{BD}{DC}=\\dfrac{AB}{AC}') + ': ' + T('BD=' + p * m + ',\\;DC=' + q * m) + '.' }, [['BD', p * m], ['DC', q * m]]);
  });

  /* ================= Tier 4 ================= */
  item('A4b1', 'T4', 'argue', function (R) {
    var k = int(1, 4, R), c = 6 * k, b = 4 * k, a = 5 * k;
    return argue({ spec: { kind: 'bisargue', c: c, b: b, a: a }, prompt: T('AB=' + c + ',\\;AC=' + b + ',\\;BC=' + a) + ' and AD bisects angle A. Find BD and prove it.', hint: 'One new line makes an isosceles triangle.', explain: 'The parallel through C meets line BA at E with AE = AC, then the parallel cut applies.' },
      ['The key construction:', ['Through C draw the parallel to AD, meeting line BA at E', 'Drop a perpendicular from A to BC', 'Join A to the midpoint of BC']], ['So the split is:', ['BD = ' + 3 * a / 5 + ', DC = ' + 2 * a / 5, 'BD = ' + a / 2 + ', DC = ' + a / 2, 'BD = ' + 2 * a / 5 + ', DC = ' + 3 * a / 5]], R);
  });
  item('A4b2', 'T4', 'commit', function (R) {
    var p = int(1, 4, R), q = int(1, 4, R), k = int(1, 3, R), bs = (p + q) * p * k, ht = (p + q) * q * k;
    return commit({ spec: { kind: 'square', base: bs, height: ht }, prompt: 'A triangle has base ' + bs + ' and height ' + ht + '. A square stands on the base with its two upper corners on the other sides. Commit the square’s side.', hint: 'The small triangle above the square has the same shape as the whole.', explain: T('\\dfrac{s}{' + bs + '}=\\dfrac{' + ht + '-s}{' + ht + '}') + ' gives ' + T('s=' + p * q * k) + '.' }, [['side', p * q * k]]);
  });
  item('A4b3', 'T4', 'commit', function (R) {
    var a = int(1, 4, R), b = a + int(1, 4, R), k = int(1, 3, R), p = a * a * k, q = b * b * k;
    return commit({ spec: { kind: 'altitude', p: p, q: q }, prompt: 'A right angle sits on a semicircle. The height to the diameter splits it into pieces ' + p + ' and ' + q + '. Commit the height and the radius.', hint: 'The two small triangles share the shape of the big one.', explain: T('h^2=' + p + '\\cdot' + q) + ', so ' + T('h=' + a * b * k) + '.' }, [['height', a * b * k], ['radius', (p + q) / 2]]);
  });
  item('A4b4', 'T4', 'argue', function (R) {
    var r = int(2, 12, R);
    return argue({ spec: { kind: 'locus', r: r }, prompt: 'A and B are ' + 2 * r + ' apart. Where can P stand so that angle APB is ' + d(90) + '? Make the argument.', hint: 'Where is the centre of the circle through A, P and B?', explain: 'A right angle stands on a diameter, so P is ' + T(String(r)) + ' from the midpoint of AB.' },
      ['The key object:', ['The midpoint M of AB, and the radius MP', 'A protractor held at P', 'The assumption that PA equals PB']], ['So P lies on:', ['the circle with diameter AB, without A and B', 'only the two points above and below M', 'a line parallel to AB']], R);
  });
  item('A4b5', 'T4', 'proof_strip', function (R) {
    var a = int(1, 5, R), b = a + int(1, 4, R);
    return strip({ spec: { kind: 'heron', a: a, b: b }, prompt: 'Points A and B are ' + a + ' and ' + b + ' from a wall, on the same side. Prove which touching point H gives the shortest A → H → B. Two strips are traps.', hint: 'Use the mirror.', explain: 'Equal lengths in the mirror turn a bent path into a straight one.' },
      ['Reflect B in the wall to get B′.', 'Every H on the wall has HB = HB′.', 'So AH + HB = AH + HB′.', 'AH + HB′ is least when A, H, B′ are in line.'],
      [['So H is halfway between A and B along the wall.', 'Diagram-Faker'], ['I tried three points and the second was best, so it is best.', 'Pattern-Jumper']], R);
  });
  item('A4b6', 'T4', 'commit', function (R) {
    var n = int(3, 7, R), m = int(1, 4, R), A = n * n * m;
    return commit({ spec: { kind: 'strips', n: n, area: A }, prompt: 'A triangle of area ' + A + ' is cut by ' + (n - 1) + ' lines parallel to its base that divide each other side into ' + n + ' equal parts. Commit the area of the top piece and of the bottom strip.', hint: 'Every line cuts off a smaller copy of the triangle.', explain: 'Top ' + T(String(m)) + '; bottom ' + T(A + '-' + (n - 1) * (n - 1) * m + '=' + (2 * n - 1) * m) + '.' }, [['top piece', m], ['bottom strip', (2 * n - 1) * m]]);
  });
  item('A4b7', 'T4', 'plan', function (R) {
    var s = int(4, 12, R);
    return plan({ spec: { kind: 'plan15', s: s }, prompt: 'Order a compass plan for a 15° angle, starting from a segment AB of length ' + s + '.' },
      ['Draw circles at A and B, each with radius AB.', 'Join a crossing C to A: angle CAB is ' + d(60) + '.', 'Bisect angle CAB to get ' + d(30) + '.', 'Call the bisector AD.', 'Bisect angle DAB to get ' + d(15) + '.'], R);
  });

  function inst(it, seed) {
    var o = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 5));
    o.id = it.id; o.tier = it.tier; o.fmt = it.fmt;
    return o;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['4'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
