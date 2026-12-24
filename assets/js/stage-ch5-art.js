/* The Proof Foundry · Shelf V coded plates and figures (M10a): The Spinning Circle. Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   Every point is computed, so shadows, waves, arcs and spherical triangles on screen are the true ones. TPF_CH5_ART.fig holds the pure builders
   (shared by plates, toys, pop-ups, Bench Demos and Forge figures). M10b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var F = g.TPF_CH3_ART.fig, el = F.el, R = F.R, L = F.L, C = F.C, P = F.P, Tx = F.Tx, poly = F.poly, svg = F.svg, fx = F.fx;
  var D2R = Math.PI / 180;
  function at(V, deg, r) { return [V[0] + r * Math.cos(deg * D2R), V[1] - r * Math.sin(deg * D2R)]; }
  function seg(a, b, c) { return L(a[0], a[1], b[0], b[1], c || 'chalk'); }
  function dot(p, r, c) { return C(p[0], p[1], r || 7, c || 'pin'); }
  function line(pts, c) { return P('M' + pts.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L'), c); }
  function arc(O, r, a0, a1, c) { var pts = [], i, n = 60; for (i = 0; i <= n; i++) pts.push(at(O, a0 + (a1 - a0) * i / n, r)); return line(pts, c || 'glassline'); }
  function f2(v) { var s = (Math.round(v * 100) / 100).toFixed(2); return (s === '-0.00' ? '0.00' : s).replace('-', '−'); }

  /* ---------- V.1 · the spinning stick and its two shadows ---------- */
  function unit(th, opt) {
    var o = opt || {}, O = o.O || [220, 200], r = o.r || 138, T = at(O, th, r), c = Math.cos(th * D2R), s = Math.sin(th * D2R), out = '';
    var wall = O[0] - r - 34, floor = O[1] + r + 34;
    out += L(O[0] - r - 12, O[1], O[0] + r + 12, O[1], 'axis') + L(O[0], O[1] - r - 12, O[0], O[1] + r + 12, 'axis') + C(O[0], O[1], r, 'chalk');
    out += L(wall, O[1] - r - 12, wall, O[1] + r + 12, 'axis') + L(O[0] - r - 12, floor, O[0] + r + 12, floor, 'axis');
    out += seg(T, [wall, T[1]], 'glassline') + seg(T, [T[0], floor], 'glassline');
    out += L(wall, O[1], wall, T[1], 'gold') + L(O[0], floor, T[0], floor, 'floor');
    if (o.tri !== false) out += seg(T, [T[0], O[1]], 'gold') + seg(O, [T[0], O[1]], 'floor');
    if (th > 0) out += arc(O, 30, 0, th, 'glassline');
    out += seg(O, T, 'chalk') + dot(O, 5, 'pin2') + dot(T, 10) + C(T[0], T[1], 26, 'grab handle');
    if (!o.bare) {
      var x = o.x || 424;
      out += R(x, 56, 242, 288, 'plate', 12) + Tx(x + 121, 96, 'angle ' + Math.round(th) + '°', 'big') +
        Tx(x + 121, 146, 'wall (gold): sin', 'dim') + Tx(x + 121, 184, f2(s), 'big') +
        Tx(x + 121, 234, 'floor (cyan): cos', 'dim') + Tx(x + 121, 272, f2(c), 'big') + Tx(x + 121, 322, o.note || 'radius 1', 'dim');
    }
    return out;
  }
  /* ---------- V.2 · the circle unrolled: sine wave, a slid copy and cosine ---------- */
  function wave(th, slide, opt) {
    var o = opt || {}, O = [120, 200], r = 88, x0 = 258, w = 396, pts = [], cs = [], i, out = '';
    var X = function (d) { return x0 + w * d / 360; }, Y = function (v) { return O[1] - r * v; };
    var T = at(O, th, r), sh = slide || 0;
    out += C(O[0], O[1], r, 'chalk') + L(O[0] - r - 8, O[1], O[0] + r + 8, O[1], 'axis') + seg(O, T) + L(T[0], O[1], T[0], T[1], 'gold') + dot(T, 8);
    out += L(x0, O[1], x0 + w, O[1], 'axis') + L(x0, Y(1.15), x0, Y(-1.15), 'axis');
    for (i = 0; i <= 360; i += 5) { pts.push([X(i), Y(Math.sin((i + sh) * D2R))]); cs.push([X(i), Y(Math.cos(i * D2R))]); }
    if (o.cos) out += line(cs, 'glassline');
    out += line(pts.filter(function (p, n) { return o.all || n * 5 <= th; }).concat(o.all || th ? [] : [pts[0]]), 'curve');
    if (!o.all) out += seg(T, [X(th), Y(Math.sin(th * D2R))], 'glassline') + dot([X(th), Y(Math.sin((th + sh) * D2R))], 7);
    [90, 180, 270, 360].forEach(function (d) { out += L(X(d), O[1] - 6, X(d), O[1] + 6, 'axis') + Tx(X(d), 340, d + '°', 'dim'); });
    out += C(T[0], T[1], 24, 'grab handle');
    if (!o.bare) out += Tx(456, 44, o.title || 'height of the tip, unrolled', 'dim') + Tx(120, 340, 'angle ' + Math.round(th) + '°', 'big');
    if (o.cos) out += Tx(456, 380, 'dashed: cos. solid: sine slid ' + sh + '°', 'dim');
    return out;
  }
  /* an arc of th radians on a circle of radius rad metres */
  function rink(th, rad, opt) {
    var o = opt || {}, O = [220, 210], r = 140, deg = th / D2R, out = R(40, 36, 360, 348, 'plate', 60) + C(O[0], O[1], r, 'chalk');
    out += seg(O, at(O, 0, r)) + seg(O, at(O, deg, r)) + (th > 0 ? arc(O, r, 0, deg, 'gold') + arc(O, 30, 0, deg, 'glassline') : '') + dot(O, 5, 'pin2') + dot(at(O, deg, r), 9, 'puck') + dot(at(O, 0, r), 6);
    out += Tx(O[0] + 70, O[1] + 26, rad + ' m') + R(424, 80, 242, 240, 'plate', 12) + Tx(545, 124, 'turn', 'dim') + Tx(545, 162, f2(th) + ' rad', 'big') +
      Tx(545, 214, 'skated arc', 'dim') + Tx(545, 252, o.ask ? '?' : f2(rad * th) + ' m', 'big') + Tx(545, 298, o.ask ? 'r θ' : f2(deg) + '°', 'dim');
    return out;
  }
  /* the scoreboard wheel: seat on a circle, centre c metres up, radius r, t seconds after the bottom */
  function wheel(t, opt) {
    var o = opt || {}, u = 11, ground = 372, O = [220, ground - 12 * u], r = 10 * u, deg = -90 + 9 * t, S = at(O, deg, r), h = 12 - 10 * Math.cos(9 * t * D2R), out = '';
    out += L(40, ground, 640, ground, 'axis') + seg([O[0] - 46, ground], O, 'axis') + seg([O[0] + 46, ground], O, 'axis') + C(O[0], O[1], r, 'chalk') + seg(O, S) + dot(O, 5, 'pin2');
    out += L(S[0], S[1], S[0], ground, 'gold') + R(S[0] - 13, S[1] - 10, 26, 20, 'a2', 4) + dot(S, 6);
    if (o.level) out += L(70, ground - o.level * u, 390, ground - o.level * u, 'glassline') + Tx(410, ground - o.level * u + 6, o.level + ' m', 'dim', 'start');
    out += R(470, 60, 196, 228, 'plate', 12) + Tx(568, 102, 'radius 10 m', 'dim') + Tx(568, 140, 'centre 12 m', 'dim') + Tx(568, 180, '40 s a turn', 'dim') +
      Tx(568, 224, 't = ' + f2(t) + ' s', 'big') + Tx(568, 266, o.ask ? 'h = ?' : 'h = ' + f2(h) + ' m', 'big');
    return out;
  }

  /* ---------- V.3 · two sides and the angle between them ---------- */
  function cosine(a, b, ang, opt) {
    var o = opt || {}, u = o.u || Math.min(30, 210 / Math.max(a, b)), c = Math.sqrt(a * a + b * b - 2 * a * b * Math.cos(ang * D2R));
    var Cc = [o.x || 240, o.y || 300], A = [Cc[0] + b * u, Cc[1]], B = at(Cc, ang, a * u), out = poly([Cc, A, B], 'plate');
    out += seg(Cc, A, 'chalk') + seg(Cc, B, 'chalk') + seg(A, B, 'gold') + arc(Cc, 30, 0, ang, 'glassline') + dot(A, 7) + dot(B, 7) + dot(Cc, 7, 'pin2') + C(B[0], B[1], 26, 'grab handle');
    if (!o.bare) {
      var corr = -2 * a * b * Math.cos(ang * D2R);
      out += Tx(Cc[0], Cc[1] + 34, 'C = ' + ang + '°') + Tx((Cc[0] + A[0]) / 2 + 20, Cc[1] + 34, 'b = ' + b);
      out += R(450, 50, 216, 300, 'plate', 12) + Tx(558, 90, 'a = ' + a + ', b = ' + b, 'big') + Tx(558, 136, 'a² + b²', 'dim') + Tx(558, 168, String(a * a + b * b), 'big') +
        Tx(558, 208, '−2ab cos C', 'dim') + Tx(558, 240, f2(corr), 'big') + Tx(558, 282, 'c', 'dim') + Tx(558, 320, o.ask ? '?' : f2(c), 'big');
    }
    return out;
  }
  /* the net seen from above: posts 6 ft apart, shooter d ft out and s ft to the side */
  function shoot(d, s, opt) {
    var o = opt || {}, u = 13, G = [280, 60], p1 = [G[0] - 3 * u, G[1]], p2 = [G[0] + 3 * u, G[1]], Q = [G[0] + s * u, G[1] + d * u], out = '';
    var ang = Math.abs(Math.atan2(3 - s, d) - Math.atan2(-3 - s, d)) / D2R;
    out += L(70, G[1], 500, G[1], 'axis') + poly([p1, p2, Q], 'a1') + seg(Q, p1) + seg(Q, p2) + L(p1[0], p1[1], p2[0], p2[1], 'gold') + L(G[0], G[1], G[0], G[1] + d * u, 'glassline') + dot(p1, 8, 'pin2') + dot(p2, 8, 'pin2') + dot(Q, 10, 'puck') + C(Q[0], Q[1], 26, 'grab handle');
    out += Tx(G[0], G[1] - 22, 'posts 6 ft apart') + R(470, 100, 196, 210, 'plate', 12) + Tx(568, 142, d + ' ft out', 'big') + Tx(568, 184, s + ' ft aside', 'big') + Tx(568, 232, 'opening', 'dim') + Tx(568, 274, o.ask ? '?' : f2(ang) + '°', 'big');
    return out;
  }

  /* ---------- V.4 · an exact globe (orthographic), North Pole plus two equator points gap degrees apart ---------- */
  function globe(gap, spin, opt) {
    var o = opt || {}, O = o.O || [220, 204], r = o.r || 164, tilt = (o.tilt === undefined ? 24 : o.tilt) * D2R, l0 = (spin || 0) * D2R;
    function proj(lat, lon) {
      var a = lat * D2R, d = lon * D2R - l0, x = Math.cos(a) * Math.sin(d), y = Math.cos(tilt) * Math.sin(a) - Math.sin(tilt) * Math.cos(a) * Math.cos(d), z = Math.sin(tilt) * Math.sin(a) + Math.cos(tilt) * Math.cos(a) * Math.cos(d);
      return { p: [O[0] + r * x, O[1] - r * y], z: z, x: x, y: y };
    }
    function run(list, cls) {
      var front = [], back = [], out = '', was = null, cur = [];
      list.forEach(function (q) { var f = q.z >= -1e-6; if (was !== null && f !== was) { (was ? front : back).push(cur); cur = [cur[cur.length - 1]]; } cur.push(q.p); was = f; });
      (was ? front : back).push(cur);
      back.forEach(function (c) { if (c.length > 1) out += line(c, 'glassline'); });
      front.forEach(function (c) { if (c.length > 1) out += line(c, cls); });
      return out;
    }
    function sample(f) { var a = [], i; for (i = 0; i <= 48; i++) a.push(f(i / 48)); return a; }
    var h = gap / 2, m1 = sample(function (t) { return proj(90 * (1 - t), -h); }), eq = sample(function (t) { return proj(0, -h + gap * t); }), m2 = sample(function (t) { return proj(90 * t, h); });
    var fill = m1.concat(eq, m2).map(function (q) { if (q.z >= 0) return q.p; var n = Math.hypot(q.x, q.y) || 1; return [O[0] + r * q.x / n, O[1] - r * q.y / n]; });
    var out = C(O[0], O[1], r, 'plate') + poly(fill, o.fill || 'a4');
    [-135, -90, -45, 0, 45, 90, 135, 180].forEach(function (lon) { out += line(sample(function (t) { return proj(-90 + 180 * t, lon); }).filter(function (q) { return q.z >= 0; }).map(function (q) { return q.p; }).concat([proj(90, 0).p]).slice(0, -1), 'grid'); });
    out += run(sample(function (t) { return proj(0, -180 + 360 * t); }), 'axis') + run(m1, 'gold') + run(eq, 'gold') + run(m2, 'gold');
    [proj(90, 0), proj(0, -h), proj(0, h)].forEach(function (q) { if (q.z >= -1e-6) out += dot(q.p, 8); });
    var e = proj(0, h); if (e.z >= -1e-6) out += C(e.p[0], e.p[1], 26, 'grab handle');
    out += C(O[0], O[1], r, 'frame');
    if (!o.bare) out += R(424, 50, 242, 300, 'plate', 12) + Tx(545, 90, 'pole angle ' + gap + '°', 'big') + Tx(545, 136, 'equator angles', 'dim') + Tx(545, 172, '90° + 90°', 'big') +
      Tx(545, 222, 'angle sum', 'dim') + Tx(545, 262, o.ask ? '?' : (180 + gap) + '°', 'big') + Tx(545, 322, o.ask ? '' : 'excess ' + gap + '°', 'dim');
    return out;
  }
  /* a lune of angle deg on a sphere seen from above its pole */
  function lune(deg, opt) {
    var o = opt || {}, O = [220, 200], r = 160, a = at(O, 0, r), b = at(O, deg, r), pts = [O], i;
    for (i = 0; i <= 48; i++) pts.push(at(O, deg * i / 48, r));
    var back = pts.map(function (p) { return [2 * O[0] - p[0], 2 * O[1] - p[1]]; });
    return C(O[0], O[1], r, 'plate') + poly(pts, 'a4') + poly(back, 'a2') + seg(at(O, 180, r), a, 'gold') + seg(at(O, deg + 180, r), b, 'gold') + dot(O, 8) + C(O[0], O[1], r, 'frame') +
      R(424, 80, 242, 240, 'plate', 12) + Tx(545, 124, 'seen from the pole', 'dim') + Tx(545, 174, 'angle ' + deg + '°', 'big') + Tx(545, 224, 'lune and twin', 'dim') + Tx(545, 266, o.ask ? '?' : deg + '/180', 'big') + Tx(545, 302, 'of the sphere', 'dim');
  }

  /* ---------- V.5 · the quarter-turn dial on a grid ---------- */
  function dial(z, opt) {
    var o = opt || {}, O = [220, 200], u = o.u || 40, out = R(40, 20, 360, 360, 'plate', 12), i, M = function (p) { return [O[0] + p[0] * u, O[1] - p[1] * u]; };
    for (i = -4; i <= 4; i++) out += L(O[0] + i * u, 40, O[0] + i * u, 360, 'grid') + L(60, O[1] - i * u, 380, O[1] - i * u, 'grid');
    out += L(60, O[1], 380, O[1], 'axis') + L(O[0], 40, O[0], 360, 'axis') + C(O[0], O[1], Math.hypot(z[0], z[1]) * u, 'glassline');
    (o.trail || []).forEach(function (w) { out += seg(O, M(w), 'glassline') + dot(M(w), 6, 'pin2'); });
    out += seg(O, M(z), 'gold') + dot(M(z), 11, 'puck') + dot(O, 5, 'pin2');
    var txt = function (w) { var a = w[0], b = w[1], im = Math.abs(b) === 1 ? 'i' : Math.abs(b) + 'i'; return ((a ? a : '') + (b ? (b < 0 ? '−' : a ? '+' : '') + im : a ? '' : '0')).toString().replace(/^-/, '−'); };
    out += R(424, 80, 242, 240, 'plate', 12) + Tx(545, 126, o.head || 'the marker', 'dim') + Tx(545, 176, o.ask ? '?' : txt(z), 'huge') + Tx(545, 236, o.mid || 'up: i  right: 1', 'dim') + Tx(545, 288, o.foot || '', 'big');
    return out;
  }

  /* ---------- story plates: 680 x 510 ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function shift(y, s) { return '<g transform="translate(0 ' + y + ')">' + s.replace(/<circle[^>]*class="grab handle"[^>]*\/>/g, '') + '</g>'; }
  function card(y, big, small) { return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, big, 'big') + Tx(340, y + 74, small, 'dim'); }
  function plate(t, b, fig) { return function () { return cap(t, b) + shift(62, fig()); }; }
  function cards(t, b, list) { return function () { return cap(t, b) + list.map(function (c, i) { return card(78 + i * 126, c[0], c[1]); }).join(''); }; }
  var PLATES = {
    opening: plate('The Spinning Circle', 'Trig is a spinning vector', function () { return unit(200, {}); }),
    closing: plate('One circle, many shadows', 'Next shelf: the undo machine', function () { return wave(360, 0, { all: true, title: 'one full turn, unrolled' }); }),
    f1p1: plate('A stick tip on a practice pad', 'Round and round it goes', function () { return unit(35, { tri: true }); }),
    f1p2: plate('Past a right angle', 'No right triangle holds 200°', function () { return unit(130, { note: 'no triangle' }); }),
    f1p3: plate('Two lamps, two shadows', 'One on the wall, one on the floor', function () { return unit(55, { tri: false }); }),
    f1p4: plate('A negative height is fine', 'Below the pivot counts as minus', function () { return unit(200, {}); }),
    h1: cards('A two-thousand-year game of telephone', 'Sine began as half a chord', [['Hipparchus, about 140 BCE', 'credited later with a chord table, now lost'], ['Aryabhata, India, 499 CE', 'tabulates half-chords: jya'], ['jiba → jaib → sinus', 'misread as “pocket”, then put into Latin']]),
    f2p1: plate('Unroll the circle', 'The shadow draws as it goes', function () { return wave(135, 0, {}); }),
    f2p2: plate('The rotating seat', 'Height rises, falls, rises', function () { return wheel(10, {}); }),
    f2p3: plate('One radian', 'The arc is one radius long', function () { return rink(1, 3, {}); }),
    f2p4: plate('Slide the wave', '90° to the left lands on cosine', function () { return wave(360, 90, { all: true, cos: true, title: 'sine, slid' }); }),
    h2: cards('Words that travelled', 'Table, translator, lecture hall', [['India', 'tables of half-chords for the night sky'], ['Arabic scholars', 'carry the word jiba, written jb'], ['12th century Latin', 'the translators write sinus']]),
    f3p1: plate('A sharp side angle', 'How much net can he see?', function () { return shoot(20, 10, { ask: true }); }),
    f3p2: plate('Straight on', 'The same net looks wider', function () { return shoot(20, 0, {}); }),
    f3p3: plate('Three brass rods on a hinge', 'Open past 90° and c grows', function () { return cosine(5, 6, 130, { x: 220 }); }),
    f3p4: plate('A right angle is the quiet case', 'The correction is zero', function () { return cosine(3, 4, 90, { x: 220 }); }),
    h3: cards('Before there were cosines', 'Old tables, new notation', [['Euclid II.12 and II.13', 'the law in squares and rectangles'], ['Ptolemy, 2nd century CE', 'a great chord table in the Almagest'], ['The sky first', 'astronomers solved triangles from chords']]),
    f4p1: plate('Three right angles', 'On a globe', function () { return globe(90, 0, {}); }),
    f4p2: plate('The protractor is innocent', 'The surface changed', function () { return globe(90, 30, {}); }),
    f4p3: plate('Stretch a string', 'A tight string follows a great circle', function () { return globe(60, -20, {}); }),
    f4p4: plate('A lune: the slice between two half circles', 'Three pairs of these prove the area', function () { return lune(60); }),
    h4: cards('A new world (paraphrased)', 'Early 1800s', [['János Bolyai', 'writes home that he has made a new world from nothing'], ['Gauss and Lobachevsky', 'find that another geometry holds together'], ['Sphere geometry is older', 'sailors and astronomers needed it']]),
    f5p1: plate('A brass dial and a puck', 'Right is 1, up is i', function () { return dial([3, 0], {}); }),
    f5p2: plate('One quarter turn', 'Multiply by i', function () { return dial([0, 3], { trail: [[3, 0]] }); }),
    f5p3: plate('Two turns face backwards', 'i × i = −1', function () { return dial([-3, 0], { trail: [[3, 0], [0, 3]] }); }),
    f5p4: plate('Iris allows a small nod', 'Numbers that turn', function () { return dial([-1, 3], { trail: [[3, 1]] }); }),
    h5: cards('The impossible numbers return', 'Algebra first, picture later', [['Rafael Bombelli, 1572', 'calculates with square roots of negatives'], ['Wessel and Argand, about 1800', 'draw them as points in a plane'], ['Gauss', 'makes the picture respectable']])
  };

  /* ---------- fingerprints: 200 x 150 ---------- */
  function inner(k) {
    if (k === 1) { var O = [112, 66], T = at(O, 52, 50); return C(112, 66, 50, 'chalk') + seg(O, T) + L(34, 66, 34, T[1], 'gold') + L(112, 136, T[0], 136, 'floor') + seg(T, [34, T[1]], 'glassline') + seg(T, [T[0], 136], 'glassline') + dot(T, 8); }
    if (k === 2) { var pts = [], i; for (i = 0; i <= 120; i += 4) pts.push([74 + i, 75 - 38 * Math.sin(i * 3 * D2R)]); return C(36, 75, 34, 'chalk') + line(pts, 'curve') + L(70, 75, 196, 75, 'axis') + dot([70, 75], 7); }
    if (k === 3) { var Cc = [92, 112], A = [176, 112], B = at(Cc, 120, 74); return poly([Cc, A, B], 'plate') + seg(Cc, A) + seg(Cc, B) + seg(A, B, 'gold') + arc(Cc, 22, 0, 120, 'glassline') + dot(Cc, 7); }
    if (k === 4) return globe(90, 0, { O: [100, 75], r: 66, bare: true }).replace(/<circle[^>]*class="grab handle"[^>]*\/>/g, '').replace(/r="8"/g, 'r="5"');
    return C(100, 75, 58, 'chalk') + L(34, 75, 166, 75, 'axis') + L(100, 12, 100, 138, 'axis') + arc([100, 75], 58, 0, 90, 'gold') + dot([158, 75], 8, 'pin2') + dot([100, 17], 11, 'puck') + dot([42, 75], 6, 'pin2');
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH5_ART = {
    fig: { el: el, R: R, L: L, C: C, P: P, Tx: Tx, poly: poly, svg: svg, fx: fx, f2: f2, at: at, seg: seg, dot: dot, unit: unit, wave: wave, rink: rink, wheel: wheel, cosine: cosine, shoot: shoot, globe: globe, lune: lune, dial: dial },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson V.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) { var O = [190, 110], T = at(O, 140, 84); return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + C(190, 110, 84, 'chalk') + L(106, 110, 286, 110, 'axis') + L(56, 16, 56, 204, 'axis') + L(100, 226, 290, 226, 'axis') + seg(T, [56, T[1]], 'glassline') + seg(T, [T[0], 226], 'glassline') + L(56, 110, 56, T[1], 'gold') + L(190, 226, T[0], 226, 'floor') + seg(O, T) + dot(O, 5, 'pin2') + dot(T, 9)); }
  };
})(window);
