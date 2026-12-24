/* The Proof Foundry · Shelf IV coded plates and figures (M9a): exact Chalk & Brass SVG only. No figures of people, no cartoons.
   Every point is computed: angles and lengths on the picture are the true ones. TPF_CH4_ART.fig holds the pure builders
   (shared by plates, toys, pop-ups, Bench Demos and Forge figures). M9b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var F = g.TPF_CH3_ART.fig, el = F.el, R = F.R, L = F.L, C = F.C, P = F.P, Tx = F.Tx, poly = F.poly, svg = F.svg, fx = F.fx;
  var D2R = Math.PI / 180;
  function r1(v) { return Math.round(v * 10) / 10; }
  function at(V, deg, r) { return [V[0] + r * Math.cos(deg * D2R), V[1] - r * Math.sin(deg * D2R)]; }
  function dirOf(V, Q) { return Math.atan2(V[1] - Q[1], Q[0] - V[0]) / D2R; }
  function dist(a, b) { return Math.hypot(b[0] - a[0], b[1] - a[1]); }
  function mid(a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  function seg(a, b, c) { return L(a[0], a[1], b[0], b[1], c || 'chalk'); }
  function dot(p, r, c) { return C(p[0], p[1], r || 7, c || 'pin'); }
  function lab(p, s, c, anchor) { return Tx(p[0], p[1], s, c || '', anchor); }
  /* the interior angle at V between the rays to P and Q, as a wedge of radius r */
  function sweep(a0, a1) { var d = ((a1 - a0) % 360 + 360) % 360; return d > 180 ? [a1, 360 - d] : [a0, d]; }
  function wedge(V, a0, a1, r, c) {
    var s = sweep(a0, a1), p = at(V, s[0], r), q = at(V, s[0] + s[1], r);
    return P('M' + V[0].toFixed(2) + ' ' + V[1].toFixed(2) + 'L' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 0 0 ' + q[0].toFixed(2) + ' ' + q[1].toFixed(2) + 'Z', c);
  }
  function arc(O, r, a0, a1, c) {
    var p = at(O, a0, r), q = at(O, a1, r), big = ((a1 - a0) % 360 + 360) % 360 > 180 ? 1 : 0;
    return P('M' + p[0].toFixed(2) + ' ' + p[1].toFixed(2) + 'A' + r + ' ' + r + ' 0 ' + big + ' 0 ' + q[0].toFixed(2) + ' ' + q[1].toFixed(2), c || 'glassline');
  }
  function wlab(V, a0, a1, r, s, c) { var w = sweep(a0, a1), p = at(V, w[0] + w[1] / 2, r); return Tx(p[0], p[1] + 7, s, c || ''); }
  function square(V, a, b, size) { var p = at(V, a, size), q = at(V, b, size), o = [p[0] + q[0] - V[0], p[1] + q[1] - V[1]]; return P('M' + p[0] + ' ' + p[1] + 'L' + o[0] + ' ' + o[1] + 'L' + q[0] + ' ' + q[1], 'chalk'); }

  /* ---------- IV.1 · a triangle with base angles al and be, fitted into a box ---------- */
  function triPts(al, be, x, y, w, h) {
    var t = Math.sin(be * D2R) / Math.sin((al + be) * D2R), cx = t * Math.cos(al * D2R), cy = t * Math.sin(al * D2R);
    var lo = Math.min(0, cx), hi = Math.max(1, cx), u = Math.min(w / (hi - lo), h / cy);
    var ox = x + (w - (hi - lo) * u) / 2 - lo * u, base = y + h - (h - cy * u) / 2;
    return { A: [ox, base], B: [ox + u, base], C: [ox + cx * u, base - cy * u] };
  }
  /* opt: line 'none' | 'par' | 'alt' | 'bis'; ext: exterior angle at C; fold 0..1: carry the base wedges up to C; hide: no degree labels */
  function tri(al, be, opt) {
    var o = opt || {}, T = o.pts || triPts(al, be, o.x === undefined ? 70 : o.x, o.y === undefined ? 74 : o.y, o.w || 540, o.h || 270);
    var A = T.A, B = T.B, Cc = T.C, ga = 180 - al - be, s = '', r = Math.max(24, Math.min(44, 0.24 * Math.min(dist(A, B), dist(A, Cc), dist(B, Cc))));
    var aa = dirOf(A, Cc), bb = dirOf(B, Cc), ca = dirOf(Cc, A), cb = dirOf(Cc, B), fold = o.fold || 0;
    s += poly([A, B, Cc], 'plate');
    s += wedge(A, 0, aa, r, 'a1') + wedge(B, bb, 180, r, 'a2') + wedge(Cc, ca, cb, r, 'a3');
    if (fold) {
      var turn = function (M, V, a0, a1, c) { var th = 180 * fold, mv = function (p) { var dx = p[0] - M[0], dy = p[1] - M[1], k = Math.cos(th * D2R), n = Math.sin(th * D2R); return [M[0] + dx * k - dy * n, M[1] + dx * n + dy * k]; }, W = mv(V); return wedge(W, a0 - th, a1 - th, r, c); };
      s += turn(mid(A, Cc), A, 0, aa, 'a1') + turn(mid(B, Cc), B, bb, 180, 'a2') + dot(mid(A, Cc), 5, 'pin2') + dot(mid(B, Cc), 5, 'pin2');
    }
    s += seg(A, B) + seg(B, Cc) + seg(Cc, A);
    if (o.line === 'par' || fold >= 1) s += L(Math.max(12, Cc[0] - 230), Cc[1], Math.min(668, Cc[0] + 230), Cc[1], 'gold');
    if (o.line === 'par') s += wedge(Cc, 180, ca, r, 'a1') + wedge(Cc, cb, 360, r, 'a2') + seg(Cc, A) + seg(Cc, B) + L(Math.max(12, Cc[0] - 230), Cc[1], Math.min(668, Cc[0] + 230), Cc[1], 'gold');
    if (o.line === 'alt') { s += L(Cc[0], Cc[1], Cc[0], A[1], 'gold'); if (Cc[0] < A[0] || Cc[0] > B[0]) s += L(Cc[0], A[1], Cc[0] < A[0] ? A[0] : B[0], A[1], 'glassline'); }
    if (o.line === 'bis') { var th = ca + sweep(ca, cb)[1] / 2 * (sweep(ca, cb)[0] === ca ? 1 : -1), len = (A[1] - Cc[1]) / -Math.sin(th * D2R); s += seg(Cc, at(Cc, th, len), 'gold'); }
    if (o.ext) { var far = at(Cc, ca + 180, 80); s += L(Cc[0], Cc[1], far[0], far[1], 'glassline') + arc(Cc, r + 14, sweep(ca + 180, cb)[0], sweep(ca + 180, cb)[0] + sweep(ca + 180, cb)[1], 'gold'); }
    if (!o.hide) s += Tx(A[0] - 8, A[1] + 30, (o.la || fx(al) + '°'), '', 'middle') + Tx(B[0] + 8, B[1] + 30, (o.lb || fx(be) + '°'), '', 'middle') + Tx(Cc[0] + (o.line === 'par' ? 0 : 0), Cc[1] - (o.ext ? 44 : 16), (o.lc || fx(ga) + '°'), '', 'middle');
    s += dot(A, 6) + dot(B, 6) + dot(Cc, o.grab ? 12 : 6, o.grab ? 'handle' : 'pin');
    return s;
  }
  /* three wedges side by side on one straight chalk line */
  function onLine(al, be, x, y, r) {
    var V = [x, y], ga = 180 - al - be;
    return wedge(V, 180 - al, 180, r, 'a1') + wedge(V, be, 180 - al, r, 'a3') + wedge(V, 0, be, r, 'a2') + L(x - r - 30, y, x + r + 30, y, 'gold') + dot(V, 7)
      + wlab(V, 180 - al, 180, r + 24, fx(al) + '°') + wlab(V, be, 180 - al, r + 24, fx(ga) + '°') + wlab(V, 0, be, r + 24, fx(be) + '°');
  }
  /* a quadrilateral with interior angles 90, 110, 85 and 75, in that order */
  function quad(x, y, u) {
    var ang = [90, 110, 85, 75], len = [4, 4.2], pts = [[0, 0]], h = 0, i;
    for (i = 0; i < 2; i++) { var p = pts[pts.length - 1]; pts.push([p[0] + len[i] * Math.cos(h * D2R), p[1] + len[i] * Math.sin(h * D2R)]); h += 180 - ang[i + 1]; }
    var c = pts[2], dx = Math.cos(h * D2R), dy = Math.sin(h * D2R), t = -c[0] / dx;
    pts.push([0, c[1] + t * dy]);
    return pts.map(function (q) { return [x + q[0] * u, y - q[1] * u]; });
  }
  function fourCorners(step, x, y, u) {
    var q = quad(x, y, u), ang = [90, 110, 85, 75], s = poly(q, 'plate'), cls = ['a1', 'a2', 'a3', 'a4'], i;
    for (i = 0; i < 4; i++) { var V = q[i], p = q[(i + 3) % 4], n = q[(i + 1) % 4]; if (i < 3 || step >= 3) s += wedge(V, dirOf(V, p), dirOf(V, n), 34, cls[i]); s += wlab(V, dirOf(V, p), dirOf(V, n), 62, i < 3 || step >= 3 ? ang[i] + '°' : '?', 'big'); }
    s += poly(q, 'chalk');
    if (step >= 1) s += seg(q[0], q[2], 'gold');
    if (step >= 2) s += Tx(x + 2.7 * u, y - 0.9 * u, '180°', 'dim') + Tx(x + 1.1 * u, y - 3 * u, '180°', 'dim');
    q.forEach(function (p) { s += dot(p, 6); });
    return s;
  }

  /* ---------- IV.2 · shadows, nested triangles, the goalie cone ---------- */
  function shadow(sh, opt) {
    var o = opt || {}, pole = o.pole || 6, u = o.u || 40, base = 340, px = 60, k = pole / 1.8, S = k * sh, qx = 560, s = '';
    s += L(20, base, 660, base, 'axis');
    s += L(px, base, px, base - pole * u, 'gold') + L(px + S * u, base, px, base - pole * u, 'glassline') + L(px, base + 8, px + S * u, base + 8, 'curve');
    s += Tx(px + 14, base - pole * u / 2, o.pl || fx(pole) + ' m', 'big', 'start') + Tx(px + Math.max(70, S * u / 2), base + 42, o.ps || 'shadow ' + fx(r1(S)) + ' m', 'mono');
    s += R(qx - 120, 30, 230, 210, 'plate', 12) + Tx(qx - 5, 62, 'THE PLAYER', 'dim');
    var x0 = qx - 92, b = 196, v = 50;
    s += L(x0 - 8, b, x0 + 190, b, 'axis') + L(x0, b, x0, b - 1.8 * v, 'gold') + L(x0 + sh * v, b, x0, b - 1.8 * v, 'glassline') + L(x0, b + 6, x0 + sh * v, b + 6, 'curve') + Tx(x0 + 12, b - 70, '1.8 m', 'mono', 'start') + Tx(qx - 5, 232, 'shadow ' + fx(sh) + ' m', 'mono');
    return s;
  }
  function nested(k, opt) {
    var o = opt || {}, A = [o.x || 200, o.y || 40], B = [A[0] - 150, A[1] + 310], Cc = [A[0] + 190, A[1] + 310], s = poly([A, B, Cc], 'plate'), i, j;
    var at3 = function (i, j) { return [A[0] + (B[0] - A[0]) * i / k + (Cc[0] - A[0]) * j / k, A[1] + (B[1] - A[1]) * i / k + (Cc[1] - A[1]) * j / k]; };
    s += poly([at3(0, 0), at3(1, 0), at3(0, 1)], 'a3');
    for (i = 1; i <= k; i++) s += seg(at3(i, 0), at3(0, i), i === k ? 'gold' : 'glassline');
    for (i = 0; i < k; i++) for (j = 0; i + j < k; j++) { if (i) s += seg(at3(i, j), at3(i, j + 1)); if (j) s += seg(at3(i, j), at3(i + 1, j)); }
    s += seg(A, B) + seg(A, Cc) + seg(B, Cc, k === 1 ? 'gold' : 'chalk');
    if (!o.bare) s += R(430, 60, 236, 260, 'plate', 12) + Tx(548, 100, 'sides × ' + k, 'big') + Tx(548, 160, 'small triangles', 'dim') + Tx(548, 224, String(k * k), 'huge') + Tx(548, 292, 'area × ' + k * k, 'big');
    return s;
  }
  /* the parallel cut bench: AB = 6, AC = 9, BC = 9, AD = 4, AE = 6 */
  function cut(step) {
    var u = 40, B0 = [0, 0], C0 = [9, 0], A0 = [2, Math.sqrt(32)], M = function (p) { return [160 + p[0] * u, 350 - p[1] * u]; };
    var A = M(A0), B = M(B0), Cc = M(C0), Dd = M(mix(A0, B0, 4 / 6)), E = M(mix(A0, C0, 6 / 9));
    var s = poly([A, B, Cc], 'plate');
    if (step >= 3) s += poly([A, Dd, E], 'a3');
    s += poly([A, B, Cc], 'chalk') + seg(Dd, E, 'gold') + dot(Dd) + dot(E);
    s += lab([A[0], A[1] - 14], 'A') + lab([B[0] - 18, B[1] + 8], 'B') + lab([Cc[0] + 18, Cc[1] + 8], 'C') + lab([Dd[0] - 22, Dd[1] + 6], 'D') + lab([E[0] + 22, E[1] + 2], 'E');
    s += lab(mix(mid(A, Dd), [0, mid(A, Dd)[1]], 0.14), '4', 'big') + lab([mid(Dd, B)[0] - 26, mid(Dd, B)[1]], '2', 'big') + lab([mid(A, E)[0] + 28, mid(A, E)[1]], '6', 'big') + lab([mid(B, Cc)[0], B[1] + 34], 'BC = 9', 'big');
    s += lab([mid(E, Cc)[0] + 30, mid(E, Cc)[1] + 6], step >= 1 ? '3' : '?', 'big');
    s += lab([mid(Dd, E)[0], Dd[1] + 32], step >= 2 ? 'DE = 6' : 'DE = ?', 'big');
    return s;
  }
  /* overhead: goal mouth 6 ft at the bottom, shooter 20 ft straight out, goalie 3 ft wide at d ft from the goal line */
  function cone(d, opt) {
    var o = opt || {}, u = o.u || 15, cx = o.cx || 220, base = o.base || 352, S = [cx, base - 20 * u], l = [cx - 3 * u, base], r = [cx + 3 * u, base], y = base - d * u;
    var w = 6 * (20 - d) / 20, half = 1.5, s = poly([S, l, r], 'corner');
    s += seg(S, l, 'glassline') + seg(S, r, 'glassline') + L(cx - 3 * u, base, cx + 3 * u, base, 'gold') + dot(l, 6) + dot(r, 6);
    s += L(cx - half * u, y, cx + half * u, y, 'curve') + L(cx - half * u, y - 6, cx - half * u, y + 6, 'curve') + L(cx + half * u, y - 6, cx + half * u, y + 6, 'curve');
    s += C(S[0], S[1], 9, 'puck') + lab([S[0] + 20, S[1] + 8], 'shooter', 'dim', 'start') + lab([cx, base + 30], 'goal 6 ft', 'dim');
    if (!o.bare) s += R(430, 50, 236, 290, 'plate', 12) + Tx(548, 90, 'goalie ' + fx(d) + ' ft out', 'mono') + Tx(548, 150, 'cone width there', 'dim') + Tx(548, 208, fx(r1(w)) + ' ft', 'huge') + Tx(548, 262, 'goalie 3 ft', 'dim') + Tx(548, 310, w <= 3.0001 ? 'covered' : 'open', w <= 3.0001 ? 'big good' : 'big bad');
    return s;
  }

  /* ---------- IV.3 · chord AB, a point P on the circle, the angle it sees ---------- */
  function inscribed(central, pos, opt) {
    var o = opt || {}, O = o.O || [220, 200], r = o.r || 150, a = 270 - central / 2, b = 270 + central / 2, p = pos;
    var off = function (x) { return ((p - x + 540) % 360) - 180; };
    if (Math.abs(off(a)) < 14) p = a + (off(a) <= 0 ? -14 : 14); else if (Math.abs(off(b)) < 14) p = b + (off(b) >= 0 ? 14 : -14);
    var A = at(O, a, r), B = at(O, b, r), Q = at(O, p, r), minor = ((p - a) % 360 + 360) % 360 < central && central < 360, ang = minor ? 180 - central / 2 : central / 2;
    var s = C(O[0], O[1], r, 'chalk');
    if (o.radius) s += poly([O, Q, A], 'a1') + poly([O, Q, B], 'a2');
    s += wedge(O, dirOf(O, A), dirOf(O, B), 30, 'a3') + wedge(Q, dirOf(Q, A), dirOf(Q, B), 36, 'a4');
    s += arc(O, r, a, b, 'curve') + seg(O, A, 'glassline') + seg(O, B, 'glassline') + seg(A, B) + seg(Q, A, 'gold') + seg(Q, B, 'gold');
    if (o.radius) s += seg(O, Q);
    s += dot(O, 6) + dot(A) + dot(B) + dot(Q, 12, 'handle');
    s += lab(at(O, a, r + 22), 'A') + lab(at(O, b, r + 22), 'B') + lab([at(O, p, r + 26)[0], at(O, p, r + 26)[1] + 6], o.name || 'P');
    if (!o.bare) s += R(430, 46, 236, 300, 'plate', 12) + Tx(548, 88, 'angle at O', 'dim') + Tx(548, 140, central + '°', 'big') + Tx(548, 196, 'angle at P', 'dim') + Tx(548, 262, fx(ang) + '°', 'huge') + Tx(548, 318, minor ? 'P on the short arc' : central === 180 ? 'P on a half circle' : 'P on the long arc', 'mono');
    return s;
  }
  /* the carpenter square: corner on a circle of radius 15 ft, arms reaching it 18 ft and 24 ft away */
  function squareOnCircle(labels, second) {
    var u = 11, O = [220, 200], M = function (x, y) { return [O[0] + x * u, O[1] - y * u]; };
    var Q = M(-4.2, 14.4), A = M(-15, 0), B = M(15, 0), s = C(O[0], O[1], 15 * u, 'chalk');
    s += seg(Q, A, 'gold') + seg(Q, B, 'gold') + square(Q, dirOf(Q, A), dirOf(Q, B), 26) + dot(Q) + dot(A) + dot(B);
    if (second) s += seg(A, B, 'glassline') + seg(M(-4.2, -14.4), M(4.2, 14.4), 'glassline') + dot(O, 10, 'pin2');
    if (labels) s += lab([mid(Q, A)[0] - 14, mid(Q, A)[1]], '18 ft', 'big', 'end') + lab([mid(Q, B)[0] + 8, mid(Q, B)[1] - 12], '24 ft', 'big', 'start');
    return s;
  }

  /* ---------- IV.4 · the mirror rink: boards y = 0, puck A, stick B, hit point x ---------- */
  function mirror(Ax, Ay, Bx, By, x, opt) {
    var o = opt || {}, u = o.u || 22, ox = o.ox || 60, oy = o.oy || 200, M = function (a, b) { return [ox + a * u, oy - b * u]; };
    var A = M(Ax, Ay), B = M(Bx, By), G = M(Bx, -By), H = M(x, 0), fold = o.fold, len = Math.hypot(x - Ax, Ay) + Math.hypot(Bx - x, By);
    var s = R(ox - 20, oy - 8.6 * u, 10 * u + 40, 8.6 * u, 'plate', 10);
    if (o.ghost) s += R(ox - 20, oy, 10 * u + 40, 8.6 * u, 'corner', 10) + Tx(ox + 5 * u, oy + 8.6 * u - 10, 'ghost rink', 'dim');
    s += L(ox - 24, oy, ox + 10 * u + 24, oy, 'gold') + seg(A, H, 'curve') + seg(H, B, 'curve');
    if (o.ghost) s += seg(H, G, 'glassline') + dot(G, 9, 'pin2') + lab([G[0] - 6, G[1] + 28], 'B′', 'big');
    if (fold !== undefined) s += seg(H, M(x + (Bx - x), By * (1 - 2 * fold)), 'gold') + dot(M(Bx, By * (1 - 2 * fold)), 9, 'pin2');
    if (o.line) s += seg(A, G, 'glassline');
    s += C(A[0], A[1], 10, 'puck') + lab([A[0] + 6, A[1] - 18], o.la || 'puck', 'mono') + dot(B, 9) + lab([B[0] - 6, B[1] - 18], o.lb || 'stick', 'mono') + dot(H, 11, 'handle');
    if (!o.bare) s += R(430, 60, 236, 280, 'plate', 12) + Tx(548, 100, 'hit at x = ' + fx(x), 'mono') + Tx(548, 160, 'path length', 'dim') + Tx(548, 226, len.toFixed(2), 'huge') + Tx(548, 286, x > Ax ? 'at A: ' + (Ay / (x - Ax)).toFixed(2) : 'at A: upright', 'mono') + Tx(548, 318, x < Bx ? 'at B: ' + (By / (Bx - x)).toFixed(2) : 'at B: upright', 'mono');
    return s;
  }

  /* ---------- IV.5 · compass and straightedge, exactly ---------- */
  var MOVES = {
    eq: [['ca', 'Circle at A through B'], ['cb', 'Circle at B through A'], ['join', 'Join a crossing to A and B', ['ca', 'cb']], ['half', 'Circle at the middle, guessed'], ['meas', 'Ruler: mark 6 cm up']],
    pb: [['ca', 'Circle at A through B'], ['cb', 'Circle at B through A'], ['line', 'Line through both crossings', ['ca', 'cb']], ['guess', 'Line up the middle by eye'], ['tri', 'Join one crossing to A', ['ca', 'cb']]],
    ab: [['arc', 'Arc at O across both arms'], ['cp', 'Arc at P', ['arc']], ['cq', 'Same arc at Q', ['arc']], ['line', 'Line from O through the crossing', ['cp', 'cq']], ['eye', 'Halve it by eye']],
    hex: [['circ', 'Circle at O'], ['step', 'Step its radius round it', ['circ']], ['wide', 'Step its diameter round it', ['circ']], ['join', 'Join the marks in order', ['step']]]
  };
  function compass(kind, done) {
    var has = function (x) { return (done || []).indexOf(x) >= 0; }, s = '', i;
    if (kind === 'eq' || kind === 'pb') {
      var A = [240, 210], B = [440, 210], r = 200, Cc = [340, 210 - r * Math.sqrt(3) / 2], Dd = [340, 210 + r * Math.sqrt(3) / 2];
      if (has('ca')) s += C(A[0], A[1], r, 'glassline'); if (has('cb')) s += C(B[0], B[1], r, 'glassline');
      s += seg(A, B, 'chalk');
      if (has('ca') && has('cb')) s += dot(Cc, 8, 'pin2') + dot(Dd, 8, 'pin2');
      if (has('join')) s += seg(A, Cc, 'gold') + seg(B, Cc, 'gold') + seg(A, B, 'gold');
      if (has('tri')) s += seg(A, Cc, 'gold');
      if (has('line')) s += seg([340, 14], [340, 386], 'gold') + square([340, 210], 0, 90, 18);
      if (has('half')) s += C(340, 210, 96, 'drop');
      if (has('meas')) s += seg([340, 210], [340, 50], 'drop') + Tx(352, 68, '6 cm?', 'dim', 'start');
      if (has('guess')) s += seg([352, 30], [330, 380], 'drop');
      s += dot(A) + dot(B) + lab([A[0] - 20, A[1] + 28], 'A', 'big') + lab([B[0] + 20, B[1] + 28], 'B', 'big');
    } else if (kind === 'ab') {
      var O = [150, 330], arm = 420, rr = 220, Pp = at(O, 0, rr), Qq = at(O, 60, rr), X = [O[0] + Pp[0] + Qq[0] - 2 * O[0], Pp[1] + Qq[1] - O[1]];
      s += seg(O, at(O, 0, arm)) + seg(O, at(O, 60, 340));
      if (has('arc')) s += arc(O, rr, -8, 68, 'glassline') + dot(Pp, 8, 'pin2') + dot(Qq, 8, 'pin2') + lab([Pp[0] + 4, Pp[1] + 30], 'P') + lab([Qq[0] - 22, Qq[1]], 'Q');
      if (has('cp')) s += arc(Pp, rr, 30, 100, 'glassline');
      if (has('cq')) s += arc(Qq, rr, -40, 30, 'glassline');
      if (has('cp') && has('cq')) s += dot(X, 8, 'pin2');
      if (has('line')) s += seg(O, mix(O, X, 1.15), 'gold') + wedge(O, 0, 30, 70, 'a1') + wedge(O, 30, 60, 70, 'a2') + lab(at(O, 15, 108), '30°') + lab(at(O, 45, 108), '30°');
      if (has('eye')) s += seg(O, at(O, 35, 360), 'drop');
      s += dot(O) + lab([O[0] - 20, O[1] + 24], 'O', 'big');
    } else {
      var H = [340, 200], R6 = 168, pts = [];
      for (i = 0; i < 6; i++) pts.push(at(H, 60 * i, R6));
      if (has('circ')) s += C(H[0], H[1], R6, 'chalk');
      if (has('step')) pts.forEach(function (p, i) { s += arc(p, R6, 60 * i + 110, 60 * i + 130, 'glassline') + dot(p, 8, 'pin2'); });
      if (has('wide')) s += arc(pts[0], 2 * R6, 170, 190, 'drop') + dot(pts[0], 8, 'pin2') + dot(pts[3], 8, 'pin2');
      if (has('join')) s += poly(pts, 'gold');
      s += dot(H) + lab([H[0], H[1] + 34], 'O', 'big');
    }
    return s;
  }
  /* the regular n-gon, drawn t of the way round (t in 0..1), each vertex marked with a small gold arc */
  function ngon(n, t, cx, cy, r, marks) {
    var O = [cx, cy], pts = [], i, k = Math.round(t * n), s = C(cx, cy, r, 'chalk');
    for (i = 0; i <= n; i++) pts.push(at(O, 90 + 360 * i / n, r));
    for (i = 0; i < k; i++) s += seg(pts[i], pts[i + 1], 'gold') + (marks ? arc(pts[i], 2 * r * Math.sin(Math.PI / n), 90 + 360 * (i + 1) / n + 90 - 180 / n - 8, 90 + 360 * (i + 1) / n + 90 - 180 / n + 8, 'glassline') : '');
    for (i = 0; i < n; i++) s += dot(pts[i], r > 80 ? 5 : 3);
    return s;
  }
  function buildable(n) { var m = n, f = [3, 5, 17, 257, 65537]; while (m % 2 === 0) m /= 2; f.forEach(function (p) { if (m % p === 0) m /= p; }); return m === 1; }
  /* the seventeen-point star: every sixth corner of the 17-gon */
  function star17(cx, cy, r) { var pts = [], i; for (i = 0; i < 17; i++) pts.push(at([cx, cy], 90 + 360 * ((i * 6) % 17) / 17, r)); return poly(pts, 'gold') + pts.map(function (p) { return dot(p, 5); }).join(''); }

  /* ---------- story plates, 680 x 510 ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function shift(y, s) { return '<g transform="translate(0 ' + y + ')">' + s + '</g>'; }
  function card(y, big, small) { return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, big, 'big') + Tx(340, y + 74, small, 'dim'); }
  function pole(x, base, h, sh) { return L(x, base, x, base - h, 'gold') + L(x, base, x + sh, base, 'curve') + L(x + sh, base, x, base - h, 'glassline'); }
  var PLATES = {
    opening: function () { return cap('One clever line', 'One auxiliary object cracks it') + shift(62, tri(60, 60, { line: 'par', hide: true })); },
    closing: function () { return cap('Four centuries of one good line', 'Next shelf: the spinning circle') + C(340, 262, 178, 'chalk') + star17(340, 262, 178); },
    f1p1: function () { return cap('Look how perfect', 'Every triangle, the Faker says') + shift(62, tri(60, 60, {})); },
    f1p2: function () { return cap('Three torn corners', 'Proved? For that triangle.') + shift(62, tri(70, 45, { x: 150, w: 380, h: 110, y: 40, hide: true })) + onLine(70, 45, 340, 420, 110); },
    f1p3: function () { return cap('One chalk line', 'Through the top, parallel to the base') + shift(62, tri(58, 47, { line: 'par' })); },
    f1p4: function () { return cap('Drag one corner', 'The 60-degree story falls apart') + shift(62, tri(105, 30, { grab: true })); },
    h1: function () { return cap('A theorem older than your rink') + card(84, 'The Pythagoreans', 'credited by Proclus, centuries later') + card(196, 'Euclid, Elements I.32', 'about 300 BCE: the angles make two right angles') + card(308, 'The parallel postulate', 'the assumption underneath. V.4 will poke it.'); },
    f2p1: function () { return cap('The light pole', 'Too tall to climb. Its shadow is not.') + L(30, 420, 650, 420, 'axis') + pole(90, 420, 320, 420) + Tx(108, 210, 'height ?', 'big', 'start') + Tx(300, 458, 'paced along the ice lot', 'mono'); },
    f2p2: function () { return cap('Nested brass triangles', 'Same angles, new size') + shift(80, nested(3, { x: 340, bare: true })); },
    f2p3: function () { return cap('The shooter’s cone of light', 'Seen from above') + shift(62, cone(0.5, { cx: 340, bare: true })); },
    f2p4: function () { return cap('Skate out', 'The same goalie, a narrower cone') + shift(62, cone(12, { cx: 220 })); },
    h2: function () { return cap('Measuring the unreachable') + card(84, 'Thales of Miletus, about 600 BCE', 'said to have measured a pyramid by its shadow') + card(196, 'Reported centuries later', 'by Diogenes Laertius and by Plutarch') + card(308, 'Euclid VI.2', 'the parallel cut, proved with areas'); },
    f3p1: function () { return cap('Where is centre ice?', 'A painted circle, no centre mark') + C(340, 262, 170, 'chalk') + L(196, 172, 470, 366, 'drop') + L(214, 384, 478, 170, 'drop') + Tx(340, 270, '?', 'huge'); },
    f3p2: function () { return cap('A carpenter’s square', 'Corner on the line, arms across') + shift(62, '<g transform="translate(120 0)">' + squareOnCircle(false) + '</g>'); },
    f3p3: function () { return cap('Two diameters cross', 'Centre found') + shift(62, '<g transform="translate(120 0)">' + squareOnCircle(false, true) + '</g>'); },
    f3p4: function () { return cap('A bead on a brass hoop', 'Watch the number at P') + shift(62, inscribed(80, 110, {})); },
    h3: function () { return cap('An ox, allegedly') + card(84, 'Thales, about 600 BCE', 'LEGEND: sacrificed an ox after this proof') + card(196, 'Euclid III.20', 'the centre angle is twice the circle angle') + card(308, 'Euclid III.31', 'the angle in a semicircle is right'); },
    f4p1: function () { return cap('Bank it off the boards', 'Where must the puck hit?') + shift(62, mirror(0, 3, 9, 6, 6.5, { ox: 230, bare: true })); },
    f4p2: function () { return cap('A ghost rink', 'Behind the boards') + shift(62, mirror(0, 3, 9, 6, 6.5, { ox: 230, ghost: true, bare: true })); },
    f4p3: function () { return cap('Kit aims at the midpoint', 'Longer than it needs to be') + shift(62, mirror(0, 2, 8, 6, 4, { ox: 80, ghost: true })); },
    f4p4: function () { return cap('One gold line into the mirror', 'Straight is shortest') + shift(62, mirror(0, 3, 9, 6, 3, { ox: 80, ghost: true, line: true })); },
    h4: function () { return cap('Light takes the short way') + card(120, 'Heron of Alexandria, 1st century CE', 'Catoptrics: reflected light takes the shortest path') + card(260, 'Your boards, tonight', 'an ideal bounce obeys the same geometry'); },
    f5p1: function () { return cap('Protractor confiscated', 'Compass and straightedge only') + shift(62, compass('eq', [])); },
    f5p2: function () { return cap('Two circles', 'Three equal sides') + shift(62, compass('eq', ['ca', 'cb', 'join'])); },
    f5p3: function () { return cap('The second protractor', 'Also confiscated') + shift(62, compass('pb', ['ca', 'cb', 'line'])); },
    f5p4: function () { return cap('Seventeen points on the dome', 'Built with compass and straightedge: cited') + C(340, 262, 178, 'chalk') + star17(340, 262, 178); },
    h5: function () { return cap('A nineteen-hundred-year wait, and more') + card(84, 'Braunschweig, 30 March 1796', 'Gauss, aged 18: the regular 17-gon can be built') + card(196, 'He chose mathematics', 'over the study of languages') + card(308, 'Paris, 1837', 'Wantzel: no general trisection (cited)'); }
  };

  /* lesson fingerprints (4:3, no text) */
  function inner(k) {
    if (k === 1) { var V = [100, 108]; return wedge(V, 122, 180, 66, 'a1') + wedge(V, 47, 122, 66, 'a3') + wedge(V, 0, 47, 66, 'a2') + L(14, 108, 186, 108, 'gold') + C(100, 108, 7, 'pin'); }
    if (k === 2) return poly([[100, 14], [22, 136], [178, 136]], 'plate') + poly([[100, 14], [48, 95], [152, 95]], 'a2') + poly([[100, 14], [74, 55], [126, 55]], 'a3') + L(74, 55, 126, 55, 'gold') + L(48, 95, 152, 95, 'gold') + poly([[100, 14], [22, 136], [178, 136]], 'chalk');
    if (k === 3) { var O = [100, 76], Q = at(O, 75, 58), A = at(O, 200, 58), B = at(O, 340, 58); return C(100, 76, 58, 'chalk') + wedge(Q, dirOf(Q, A), dirOf(Q, B), 22, 'a4') + seg(Q, A, 'gold') + seg(Q, B, 'gold') + seg(A, B) + dot(A, 6) + dot(B, 6) + dot(Q, 8); }
    if (k === 4) return R(14, 75, 172, 62, 'corner', 6) + L(14, 74, 186, 74, 'gold') + L(30, 40, 82.6, 74, 'curve') + L(82.6, 74, 170, 18, 'curve') + L(82.6, 74, 170, 130, 'glassline') + C(30, 40, 7, 'pin') + C(170, 18, 7, 'pin') + C(170, 130, 7, 'pin2');
    return C(100, 75, 62, 'chalk') + star17(100, 75, 62);
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH4_ART = {
    fig: { el: el, R: R, L: L, C: C, P: P, Tx: Tx, poly: poly, svg: svg, fx: fx, at: at, seg: seg, dot: dot, lab: lab, wedge: wedge, wlab: wlab, triPts: triPts, tri: tri, onLine: onLine, quad: quad, fourCorners: fourCorners, shadow: shadow, nested: nested, cut: cut, cone: cone, inscribed: inscribed, squareOnCircle: squareOnCircle, mirror: mirror, MOVES: MOVES, compass: compass, ngon: ngon, buildable: buildable },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson IV.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) { var V = [168, 176]; return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + poly([[44, 206], [292, 206], [132, 62]], 'plate') + wedge([44, 206], 0, dirOf([44, 206], [132, 62]), 34, 'a1') + wedge([292, 206], dirOf([292, 206], [132, 62]), 180, 34, 'a2') + wedge([132, 62], 180, dirOf([132, 62], [44, 206]), 34, 'a1') + wedge([132, 62], dirOf([132, 62], [44, 206]), dirOf([132, 62], [292, 206]), 34, 'a3') + wedge([132, 62], dirOf([132, 62], [292, 206]), 360, 34, 'a2') + poly([[44, 206], [292, 206], [132, 62]], 'chalk') + L(20, 62, 316, 62, 'gold') + dot([132, 62], 7)); }
  };
})(window);
