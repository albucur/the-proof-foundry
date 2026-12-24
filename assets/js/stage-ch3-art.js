/* The Proof Foundry · Shelf III coded plates and figures (M8a): exact Chalk & Brass SVG only. No figures of people, no cartoons.
   TPF_CH3_ART.fig holds pure figure builders (shared by plates, toys, pop-ups and Bench Demos).
   .plate(id, alt) -> 680x510 svg; .thumb(k, size) -> 4:3 fingerprint without text; .hero(alt). M8b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  function n2(v) { return Math.round(v * 100) / 100; }
  function fx(v) { return String(n2(v)).replace(/-/g, '−'); }
  function sg(v) { return v < 0 ? ' − ' + fx(-v) : ' + ' + fx(v); }
  function el(name, a, text) {
    var s = '<' + name;
    Object.keys(a).forEach(function (k) { s += ' ' + k + '="' + (typeof a[k] === 'number' ? n2(a[k]) : a[k]) + '"'; });
    return s + (text === undefined ? '/>' : '>' + text + '</' + name + '>');
  }
  function R(x, y, w, h, c, rx) { var a = { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), 'class': c }; if (rx) a.rx = rx; return el('rect', a); }
  function L(x1, y1, x2, y2, c) { return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': c || 'chalk' }); }
  function C(x, y, r, c) { return el('circle', { cx: x, cy: y, r: r, 'class': c }); }
  function P(d, c) { return el('path', { d: d, 'class': c }); }
  function Tx(x, y, s, c, anchor) { return el('text', { x: x, y: y, 'class': c || '', 'text-anchor': anchor || 'middle' }, s); }
  function path(pts, close) { return 'M' + pts.map(function (p) { return n2(p[0]) + ' ' + n2(p[1]); }).join('L') + (close ? 'Z' : ''); }
  function poly(pts, c) { return P(path(pts, true), c); }
  function svg(w, h, label, inner) { return '<svg class="geo" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + String(label).replace(/["<>&]/g, '') + '">' + inner + '</svg>'; }
  /* a coordinate plane: origin (ox, oy), u pixels per unit, x in [x0, x1], y in [y0, y1] */
  function plane(ox, oy, u, x0, x1, y0, y1) {
    var X = function (x) { return ox + x * u; }, Y = function (y) { return oy - y * u; }, s = '', i;
    for (i = x0; i <= x1; i++) s += L(X(i), Y(y0), X(i), Y(y1), 'grid');
    for (i = y0; i <= y1; i++) s += L(X(x0), Y(i), X(x1), Y(i), 'grid');
    s += L(X(x0), Y(0), X(x1), Y(0), 'axis') + L(X(0), Y(y0), X(0), Y(y1), 'axis');
    return { X: X, Y: Y, bg: s };
  }
  /* roots of the system x + y = s, x^2 + y^2 = r2 */
  function meet(s, r2) {
    var d = 2 * r2 - s * s;
    if (d < -1e-9) return [];
    if (d < 1e-9) return [[s / 2, s / 2]];
    var q = Math.sqrt(d);
    return [[(s - q) / 2, (s + q) / 2], [(s + q) / 2, (s - q) / 2]];
  }
  function pt(p) { return '(' + fx(p[0]) + ', ' + fx(p[1]) + ')'; }

  /* ---------- III.1 · DUAL PANE: letters on the left, the picture on the right ---------- */
  function dual(s) {
    var Q = plane(490, 200, 23, -7, 7, -8, 8), pts = meet(s, 25), p = (s * s - 25) / 2, o = R(12, 14, 292, 372, 'plate', 12);
    o += Tx(158, 56, 'LETTERS', 'dim') + Tx(158, 106, 'x + y = ' + fx(s), 'big') + Tx(158, 150, 'x² + y² = 25', 'big');
    o += Tx(158, 208, 'product xy = ' + fx(p), 'mono') + Tx(158, 248, 't² − ' + (s < 0 ? '(' + fx(s) + ')' : fx(s)) + 't' + sg(p) + ' = 0', 'mono');
    o += Tx(158, 306, pts.length === 2 ? 'two pairs' : pts.length ? 'one pair' : 'no real pair', 'big');
    (pts.length ? pts : [null]).forEach(function (v, i) { o += Tx(158, pts.length === 2 ? 342 + i * 30 : 350, v ? pt(v) : 'the line misses', 'mono'); });
    o += Q.bg + C(Q.X(0), Q.Y(0), 5 * 23, 'chalk');
    var a = Math.max(-7, s - 8), b = Math.min(7, s + 8);
    if (a < b) o += L(Q.X(a), Q.Y(s - a), Q.X(b), Q.Y(s - b), 'gold');
    pts.forEach(function (v) { o += C(Q.X(v[0]), Q.Y(v[1]), 9, 'pin'); });
    return o;
  }

  /* ---------- III.3 · the face-off circle and a sliding line ---------- */
  function kiss(s, r2) {
    var u = 40, Q = plane(340, 200, u, -6, 6, -4, 4), pts = meet(s, r2), d = 4 * (2 * r2 - s * s), o = Q.bg + C(340, 200, Math.sqrt(r2) * u, 'chalk');
    var a = Math.max(-6, s - 4.4), b = Math.min(6, s + 4.4);
    if (a < b) o += L(Q.X(a), Q.Y(s - a), Q.X(b), Q.Y(s - b), 'gold');
    pts.forEach(function (v) { o += C(Q.X(v[0]), Q.Y(v[1]), 10, 'pin'); });
    o += R(8, 8, 216, 92, 'plate', 10) + Tx(116, 44, 'x + y = ' + fx(s), '') + Tx(116, 80, 'x² + y² = ' + fx(r2), '');
    o += R(470, 8, 202, 56, 'plate', 10) + Tx(571, 45, 'points: ' + pts.length, 'big');
    o += R(426, 336, 246, 56, 'plate', 10) + Tx(549, 372, 'Δ = ' + fx(d), 'big');
    return o;
  }

  /* ---------- III.3 BONUS · the circle of the p-distance, Euclid (p = 2) to taxicab (p = 1) ---------- */
  function ringPts(p, r, n) {
    var out = [], i, t, c, s;
    for (i = 0; i < n; i++) {
      t = 2 * Math.PI * i / n; c = Math.cos(t); s = Math.sin(t);
      c = Math.abs(c) < 1e-12 ? 0 : c; s = Math.abs(s) < 1e-12 ? 0 : s;
      var m = Math.pow(Math.pow(Math.abs(c), p) + Math.pow(Math.abs(s), p), 1 / p);
      out.push([r * c / m, r * s / m]);
    }
    return out;
  }
  /* circumference measured with the same p-distance, divided by the diameter */
  function ratio(p) {
    var q = ringPts(p, 1, 1440), sum = 0;
    q.forEach(function (a, i) { var b = q[(i + 1) % q.length]; sum += Math.pow(Math.pow(Math.abs(b[0] - a[0]), p) + Math.pow(Math.abs(b[1] - a[1]), p), 1 / p); });
    return sum / 2;
  }
  function taxi(p) {
    var u = 46, Q = plane(212, 200, u, -4, 4, -4, 4), o = Q.bg;
    o += el('circle', { cx: 212, cy: 200, r: 3 * u, 'class': 'glassline' });
    o += poly(ringPts(p, 3, 240).map(function (v) { return [Q.X(v[0]), Q.Y(v[1])]; }), 'curve');
    o += C(212, 200, 8, 'pin') + C(Q.X(3), 200, 8, 'pin') + C(212, Q.Y(3), 8, 'pin');
    o += R(418, 30, 250, 340, 'plate', 12) + Tx(543, 76, p >= 1.999 ? 'EUCLID' : p <= 1.001 ? 'TAXICAB' : 'IN BETWEEN', 'big');
    o += Tx(543, 126, 'radius 3', 'mono') + Tx(543, 176, 'distance:', 'dim');
    o += Tx(543, 212, p >= 1.999 ? '√(Δx² + Δy²)' : p <= 1.001 ? '|Δx| + |Δy|' : 'p = ' + fx(p), 'mono');
    o += Tx(543, 272, 'around ÷ across', 'dim') + Tx(543, 326, ratio(p).toFixed(3), 'huge');
    return o;
  }

  /* ---------- III.2 · the Gougu four: four triangles slide, the empty area never changes ---------- */
  function gougu(t, a, b) {
    var s = a + b, u = 336 / s, X = function (x) { return 40 + x * u; }, Y = function (y) { return 368 - y * u; }, o = '';
    var tri = [[[0, 0], [a, 0], [0, b]], [[a, 0], [s, 0], [s, a]], [[s, a], [s, s], [b, s]], [[b, s], [0, s], [0, b]]];
    var mv = [[0, 0], [0, b], [-b, -a], [a, 0]];
    o += R(X(0), Y(s), s * u, s * u, t < 0.02 || t > 0.98 ? 'corner' : 'hole');
    if (t > 0.98) o += R(X(0), Y(s), a * u, a * u, 'corner filled') + R(X(a), Y(b), b * u, b * u, 'corner filled') + Tx(X(a / 2), Y(b + a / 2) + 7, 'a² = ' + a * a, '') + Tx(X(a + b / 2), Y(b / 2) + 7, 'b² = ' + b * b, '');
    tri.forEach(function (T, i) { o += poly(T.map(function (p) { return [X(p[0] + mv[i][0] * t), Y(p[1] + mv[i][1] * t)]; }), i % 2 ? 'a1' : 'a2'); o += poly(T.map(function (p) { return [X(p[0] + mv[i][0] * t), Y(p[1] + mv[i][1] * t)]; }), 'chalk'); });
    if (t < 0.02) o += Tx(X(s / 2), Y(s / 2) + 9, 'c² = ' + (a * a + b * b), 'big');
    o += R(420, 30, 248, 340, 'plate', 12) + Tx(544, 78, 'legs ' + a + ' and ' + b, 'big') + Tx(544, 136, 'big square ' + s * s, 'mono') + Tx(544, 180, '4 triangles ' + 2 * a * b, 'mono') + Tx(544, 224, 'empty ' + (a * a + b * b), 'mono');
    o += Tx(544, 300, t < 0.02 ? 'empty = c²' : t > 0.98 ? 'empty = a² + b²' : 'sliding…', 'big') + Tx(544, 344, 'same leftover', 'dim');
    return o;
  }

  /* ---------- III.2 · Euclid I.47 by shearing (legs 3 and 4, hypotenuse 5): shear, shear, slide ---------- */
  function shear(t) {
    var c = 5, p = 1.8, h = 2.4, u = 29, X = function (x) { return 186 + x * u; }, Y = function (y) { return 250 - y * u; };
    function map(list) { return list.map(function (v) { return [X(v[0]), Y(v[1])]; }); }
    function lerp(A, B, f) { return A.map(function (v, i) { return [v[0] + (B[i][0] - v[0]) * f, v[1] + (B[i][1] - v[1]) * f]; }); }
    function stage(sq, par, rect) {
      var down = rect.map(function (v) { return [v[0], v[1] - c]; });
      return t <= 1 / 3 ? lerp(sq, par, t * 3) : t <= 2 / 3 ? lerp(par, rect, t * 3 - 1) : lerp(rect, down, Math.min(1, t * 3 - 2));
    }
    var left = stage([[0, 0], [p, h], [p - h, h + p], [-h, p]], [[0, 0], [p, h], [p, h + c], [0, c]], [[0, 0], [p, 0], [p, c], [0, c]]);
    var right = stage([[c, 0], [p, h], [p + h, h + c - p], [c + h, c - p]], [[c, 0], [p, h], [p, h + c], [c, c]], [[c, 0], [p, 0], [p, c], [c, c]]);
    var o = R(X(0), Y(0), c * u, c * u, 'corner') + L(X(p), Y(0), X(p), Y(-c), 'glassline');
    o += poly(map(left), 'a1') + poly(map(left), 'gold') + poly(map(right), 'a2') + poly(map(right), 'chalk');
    o += poly(map([[0, 0], [c, 0], [p, h]]), t > 0.34 ? 'frame' : 'plate') + (t < 0.05 ? L(X(p), Y(h), X(p), Y(0), 'glassline') : '');
    o += R(440, 30, 228, 340, 'plate', 12) + Tx(554, 76, 'legs 3 and 4', 'big') + Tx(554, 128, 'square on 3: 9', 'mono') + Tx(554, 170, 'square on 4: 16', 'mono') + Tx(554, 212, 'on 5: 25', 'mono');
    o += Tx(554, 284, t === 0 ? 'two squares' : t <= 1 / 3 ? 'first shear' : t <= 2 / 3 ? 'second shear' : t < 1 ? 'slide down' : '9 + 16 = 25', 'big') + Tx(554, 330, 'no stretching', 'dim');
    return o;
  }

  /* ---------- III.2 · distance on the grid ---------- */
  function dist(dx, dy) {
    var u = 40, Q = plane(70, 362, u, 0, 8, 0, 8), o = Q.bg;
    o += poly([[Q.X(0), Q.Y(0)], [Q.X(dx), Q.Y(0)], [Q.X(dx), Q.Y(dy)]], 'a1') + L(Q.X(0), Q.Y(0), Q.X(dx), Q.Y(dy), 'gold');
    o += C(Q.X(0), Q.Y(0), 9, 'pin') + C(Q.X(dx), Q.Y(dy), 9, 'pin');
    o += R(440, 60, 228, 280, 'plate', 12) + Tx(554, 112, 'Δx = ' + dx, 'big') + Tx(554, 162, 'Δy = ' + dy, 'big') + Tx(554, 228, 'Δx² + Δy²', 'mono') + Tx(554, 274, '= ' + (dx * dx + dy * dy), 'big') + Tx(554, 316, 'that is d²', 'dim');
    return o;
  }

  /* ---------- III.2 · the camera on the rail ---------- */
  function rail(x, hide) {
    var u = 42, Q = plane(70, 370, u, 0, 13, 0, 8), o = Q.bg, A = [2, 3], B = [10, 7];
    o += L(Q.X(0), Q.Y(1), Q.X(13), Q.Y(1), 'gold');
    o += C(Q.X(2), Q.Y(3), 11, 'pin2') + Tx(Q.X(2), Q.Y(3) - 22, 'A (2, 3)', '') + C(Q.X(10), Q.Y(7), 11, 'pin2') + Tx(Q.X(10) - 18, Q.Y(7) + 8, 'B (10, 7)', '', 'end');
    if (!hide) {
      o += L(Q.X(x), Q.Y(1), Q.X(2), Q.Y(3), 'chalk') + L(Q.X(x), Q.Y(1), Q.X(10), Q.Y(7), 'chalk') + R(Q.X(x) - 14, Q.Y(1) - 12, 28, 24, 'brassplate', 5);
      var a2 = (x - A[0]) * (x - A[0]) + 4, b2 = (x - B[0]) * (x - B[0]) + 36;
      o += R(360, 12, 308, 92, 'plate', 10) + Tx(514, 46, 'to A: d² = ' + fx(a2), 'mono') + Tx(514, 82, 'to B: d² = ' + fx(b2), 'mono');
    } else o += Tx(Q.X(6.5), Q.Y(1) + 30, 'camera rail y = 1', '');
    return o;
  }

  /* ---------- III.4 · GRAPH PRESS ---------- */
  function curve(Q, a, h, k, x0, x1, y0, y1, c) {
    var seg = [], out = '', i, x, y;
    for (i = 0; i <= 280; i++) {
      x = x0 + (x1 - x0) * i / 280; y = a * (x - h) * (x - h) + k;
      if (y >= y0 && y <= y1) seg.push([Q.X(x), Q.Y(y)]);
      else if (seg.length) { if (seg.length > 1) out += P(path(seg), c); seg = []; }
    }
    return out + (seg.length > 1 ? P(path(seg), c) : '');
  }
  function vertexForm(a, h, k) {
    var lead = a === 1 ? '' : a === -1 ? '−' : fx(a), tail = k ? (k < 0 ? '−' + fx(-k) : '+' + fx(k)) : '';
    return 'y=' + lead + (h ? '(x' + (h > 0 ? '−' + fx(h) : '+' + fx(-h)) + ')²' : 'x²') + tail;
  }
  function press(a, h, k, probe) {
    var u = 29, Q = plane(148, 200, u, -4, 10, -6, 6), o = Q.bg;
    o += curve(Q, 1, 0, 0, -4, 10, -6, 6, 'glassline') + (a ? curve(Q, a, h, k, -4, 10, -6, 6, 'curve') : L(Q.X(-4), Q.Y(k), Q.X(10), Q.Y(k), 'curve'));
    if (Math.abs(h) <= 10 && Math.abs(k) <= 6) o += C(Q.X(h), Q.Y(k), 9, 'pin');
    var y = probe === undefined ? null : a * (probe - h) * (probe - h) + k;
    if (y !== null && y >= -6 && y <= 6) o += L(Q.X(probe), Q.Y(0), Q.X(probe), Q.Y(y), 'drop') + C(Q.X(probe), Q.Y(y), 9, 'pin2');
    o += R(446, 10, 224, 380, 'plate', 12) + Tx(558, 46, 'THE MACHINE', 'dim');
    var steps = [probe === undefined ? 'x in' : 'x = ' + fx(probe), h ? (h > 0 ? 'subtract ' + fx(h) : 'add ' + fx(-h)) : 'keep it', 'square it', 'times ' + fx(a), k ? (k > 0 ? 'add ' + fx(k) : 'subtract ' + fx(-k)) : 'add 0'];
    steps.forEach(function (s, i) { o += R(470, 60 + i * 50, 176, 40, i ? 'plate' : 'plate on', 8) + Tx(558, 87 + i * 50, s, 'mono'); });
    o += Tx(558, 336, y === null ? 'y out' : 'y = ' + fx(y), 'big') + Tx(558, 374, vertexForm(a, h, k), 'mono');
    return o;
  }
  /* three slap-shot arcs, all from (0, 0), with their peaks */
  /* rising: stop each trail at its peak, so a Forge Job picture never shows where the puck lands */
  function arcs(label, rising) {
    var u = 48, Q = plane(70, 330, u, 0, 12, 0, 5), o = Q.bg;
    [[[6, 3], 'curve'], [[4, 4], 'glassline'], [[5, 2.5], 'chalk']].forEach(function (A, i) {
      var h = A[0][0], k = A[0][1];
      o += curve(Q, -k / (h * h), h, k, 0, rising ? h : Math.min(12, 2 * h), 0, 5, A[1]) + C(Q.X(h), Q.Y(k), 9, 'pin');
      if (label) o += i === 0 ? Tx(Q.X(h) + 24, Q.Y(k) - 16, 'A (6, 3)', 'mono', 'start') : i === 1 ? Tx(Q.X(h), Q.Y(k) - 18, 'B (4, 4)', 'mono') : Tx(Q.X(h), Q.Y(k) + 34, 'C (5, 2.5)', 'mono');
    });
    return o;
  }

  /* ---------- plates ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function shift(y, s) { return '<g transform="translate(0 ' + y + ')">' + s + '</g>'; }
  function card(y, big, small) { return R(60, y, 560, 92, 'plate', 12) + Tx(340, y + 42, big, 'big') + Tx(340, y + 74, small, 'dim'); }
  var PLATES = {
    opening: function () { return cap('Line meets circle', 'Every system is a picture') + shift(62, dual(7)); },
    closing: function () { return cap('Letters and pictures agree', 'Next shelf: one clever line') + shift(62, kiss(4, 8)); },
    f1p1: function () { return cap('Two boards, one problem', 'How many answers are there?') + R(30, 80, 300, 360, 'plate', 12) + Tx(180, 150, 'LETTERS', 'dim') + Tx(180, 236, 'x + y = 7', 'big') + Tx(180, 300, 'x² + y² = 25', 'big') + Tx(180, 390, 'x = ?', 'mono') + R(350, 80, 300, 360, 'plate', 12) + Tx(500, 130, 'PICTURE', 'dim') + C(500, 280, 110, 'chalk') + L(406, 198, 594, 362, 'gold') + C(434, 222, 9, 'pin') + C(566, 338, 9, 'pin'); },
    f1p2: function () { var Q = plane(340, 285, 34, -6, 6, -5, 5); return cap('Two skaters, two lenses', 'Coordinates turn places into numbers') + Q.bg + C(Q.X(3), Q.Y(4), 13, 'puck') + C(Q.X(4), Q.Y(3), 13, 'puck') + L(Q.X(3), Q.Y(4), Q.X(3), Q.Y(0), 'drop') + L(Q.X(4), Q.Y(3), Q.X(0), Q.Y(3), 'drop') + Tx(Q.X(3) - 20, Q.Y(4) - 8, '(3, 4)', '', 'end') + Tx(Q.X(4) + 22, Q.Y(3) + 4, '(4, 3)', '', 'start'); },
    f1p3: function () { return cap('Lay the drawing over the chalk', 'Each pair on both graphs solves both lines of chalk') + shift(62, dual(7)); },
    f1p4: function () { return cap('Two lit points', 'Iris counts them. So should you.') + C(340, 270, 150, 'chalk') + L(184, 156, 496, 384, 'gold') + C(246, 201, 34, 'halo') + C(428, 334, 34, 'halo') + C(246, 201, 11, 'pin') + C(428, 334, 11, 'pin'); },
    h1: function () { return cap('France, 1630s: numbers move onto the plane') + card(90, 'René Descartes', 'La Géométrie, 1637') + card(200, 'Pierre de Fermat', 'a manuscript circulating from about 1636') + card(330, 'LEGEND: a fly on the ceiling', 'Descartes, lazing in bed. A good story, weak evidence.'); },
    f2p1: function () { var o = cap('Archie’s sand tray', 'Draw it in sand first') + R(110, 80, 460, 360, 'parch', 10); return o + poly([[250, 330], [430, 330], [315, 244]], 'inkline') + poly([[250, 330], [430, 330], [430, 430], [250, 430]], 'inkline') + poly([[250, 330], [315, 244], [229, 179], [164, 265]], 'inkline') + poly([[430, 330], [315, 244], [401, 129], [516, 215]], 'inkline'); },
    f2p2: function () { return cap('Shear, do not stretch', 'A sheared shape keeps its area') + shift(62, shear(0.34)); },
    f2p3: function () { return cap('The camera on the rail', 'Equal distance to both players') + shift(62, rail(5, true)); },
    f2p4: function () { return cap('The Gougu puzzle on the floor', 'Four triangles, one frame') + shift(62, gougu(0, 3, 4)); },
    h2: function () { return cap('One rule, many rooms') + card(84, 'Babylonian scribes', 'the number relation, 1,000+ years before Pythagoras') + card(186, 'Zhoubi Suanjing · Zhao Shuang', 'China, about the 3rd century CE: the Gougu rule proved') + card(288, 'Euclid I.47', 'Alexandria, about 300 BCE: the windmill') + Tx(340, 440, 'Not one inventor. Many hands.', ''); },
    f3p1: function () { return cap('A light beam and a face-off circle', 'Slide it closer') + shift(62, kiss(5, 8)); },
    f3p2: function () { return cap('Two dots become one', 'The kissing point') + shift(62, kiss(4, 8)); },
    f3p3: function () { return cap('Archie taps the touching point', 'The radius meets the tangent square on') + C(300, 290, 140, 'chalk') + L(440, 110, 440, 440, 'gold') + L(300, 290, 440, 290, 'glassline') + P('M416 290V266H440', 'chalk') + C(300, 290, 8, 'pin2') + C(440, 290, 11, 'pin'); },
    f3p4: function () { var o = cap('Cones at right angles', 'Up and across only: how far is that?'), i, j; for (i = 0; i < 8; i++) for (j = 0; j < 5; j++) o += C(130 + i * 60, 120 + j * 72, 6, 'pin2'); return o + P('M130 408H310V264H550V120', 'curve') + L(130, 408, 550, 120, 'glassline'); },
    h3: function () { return cap('Old tangents, newer taxis') + card(84, 'Euclid, Book III', 'a tangent meets the radius at a right angle (III.18)') + card(186, 'Hermann Minkowski', 'studied this other distance around 1900') + card(288, 'Karl Menger', 'popularised the name “taxicab” in the 1950s') + Tx(340, 440, 'Real geometry. A different distance.', ''); },
    f4p1: function () { return cap('Three arcs on the video wall', 'Same parabola, different coats?') + shift(62, arcs(true, true)); },
    f4p2: function () { return cap('The brass graph press', 'Slide, then stretch') + shift(62, press(1, 3, -4)); },
    f4p3: function () { return cap('A matched arc', 'One curve, pressed onto the trail') + shift(62, press(-0.25, 4, 4)); },
    f4p4: function () { return cap('Kit rides it the wrong way', 'f(x − 3) goes which way?') + shift(62, press(1, 3, 0)); },
    h4: function () { return cap('A curve with a long memory') + card(90, 'Apollonius of Perga', 'Conics, about 200 BCE: the name “parabola”') + card(214, 'Galileo Galilei', 'Two New Sciences, 1638: a thrown body draws one') + Tx(340, 380, 'Air ignored, as he did and as we do.', ''); }
  };
  function inner(k) {
    var s = '';
    if (k === 1) return L(16, 75, 184, 75, 'grid') + L(100, 8, 100, 142, 'grid') + C(100, 75, 52, 'chalk') + L(50, 22, 160, 118, 'gold') + C(65.8, 35.8, 8, 'pin') + C(143.5, 103.6, 8, 'pin');
    if (k === 2) return poly([[64, 92], [136, 92], [90, 58]], 'plate') + poly([[64, 92], [136, 92], [136, 142], [64, 142]], 'corner') + poly([[64, 92], [90, 58], [56, 32], [30, 66]], 'a1') + poly([[136, 92], [90, 58], [124, 12], [170, 46]], 'a2') + poly([[64, 92], [136, 92], [90, 58]], 'gold');
    if (k === 3) return C(86, 84, 48, 'chalk') + L(86, 16.1, 172, 102.1, 'gold') + L(86, 84, 119.9, 50.1, 'glassline') + C(119.9, 50.1, 22, 'halo') + C(119.9, 50.1, 9, 'pin');
    s = L(14, 118, 186, 118, 'axis');
    return s + P('M20 118Q62 -12 104 118', 'curve') + P('M20 118Q76 44 132 118', 'glassline') + P('M20 118Q100 6 180 118', 'chalk') + C(62, 53, 7, 'pin');
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH3_ART = {
    fig: { el: el, R: R, L: L, C: C, P: P, Tx: Tx, poly: poly, svg: svg, fx: fx, plane: plane, meet: meet, dual: dual, kiss: kiss, taxi: taxi, ratio: ratio, gougu: gougu, shear: shear, dist: dist, rail: rail, press: press, arcs: arcs, vertexForm: vertexForm },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson III.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) { return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + L(20, 126, 316, 126, 'grid') + L(168, 14, 168, 238, 'grid') + C(168, 126, 86, 'chalk') + L(72, 46, 266, 208, 'gold') + C(101.9, 71, 24, 'halo') + C(233.9, 181.2, 24, 'halo') + C(101.9, 71, 9, 'pin') + C(233.9, 181.2, 9, 'pin')); }
  };
})(window);
