/* The Proof Foundry · Shelf 0 coded plates and figures (M7a): exact Chalk & Brass SVG only. No figures of people, no cartoons.
   TPF_CH0_ART.fig holds pure figure builders (shared by plates, toys, pop-ups and Bench Demos).
   .plate(id, alt) -> 680x510 svg; .thumb(k) -> 200x150 fingerprint without text; .hero() -> nine gauges. M7b adds painted pictures. */
(function (g) {
  'use strict';
  function n2(v) { return Math.round(v * 100) / 100; }
  function m1(v) { return String(v).replace(/-/g, '−'); }
  function fx(v) { return m1(n2(v)); }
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
  function poly(pts, c, close) { return P('M' + pts.map(function (p) { return n2(p[0]) + ' ' + n2(p[1]); }).join('L') + (close === false ? '' : 'Z'), c); }
  function svg(w, h, label, inner) { return '<svg class="geo" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" role="img" aria-label="' + String(label).replace(/["<>&]/g, '') + '">' + inner + '</svg>'; }

  /* ---------- 1 · two machines: square then negate, negate then square ---------- */
  function machines(x) {
    var box = function (bx, y, t) { return R(bx, y, 190, 64, 'plate', 10) + Tx(bx + 95, y + 41, t); };
    var arrow = function (cx, y) { return L(cx, y, cx, y + 26, 'gold') + P('M' + (cx - 9) + ' ' + (y + 20) + 'L' + cx + ' ' + (y + 32) + 'L' + (cx + 9) + ' ' + (y + 20), 'gold'); };
    var s = R(290, 14, 100, 56, 'brassplate', 10) + Tx(340, 52, fx(x), 'onbrass');
    s += L(290, 42, 175, 80, 'axis') + L(390, 42, 505, 80, 'axis');
    s += box(80, 82, 'square it') + box(410, 82, 'flip the sign') + arrow(175, 150) + arrow(505, 150);
    s += box(80, 186, 'flip the sign') + box(410, 186, 'square it') + arrow(175, 254) + arrow(505, 254);
    s += R(90, 292, 170, 62, 'a1', 10) + Tx(175, 334, fx(x === 0 ? 0 : -x * x), 'big') + R(420, 292, 170, 62, 'a2', 10) + Tx(505, 334, fx(x * x), 'big');
    s += Tx(175, 388, '−x²', 'mono') + Tx(505, 388, '(−x)²', 'mono');
    return s;
  }
  /* parabolas x², (−x)² and −x² with a moving x */
  function signGraph(x) {
    var X = function (v) { return 330 + v * 56; }, Y = function (v) { return 200 - v * 5.6; }, up = '', dn = '';
    for (var i = 0; i <= 100; i++) { var v = -5 + i / 10; up += (i ? 'L' : 'M') + n2(X(v)) + ' ' + n2(Y(v * v)); dn += (i ? 'L' : 'M') + n2(X(v)) + ' ' + n2(Y(-v * v)); }
    var s = L(30, 200, 630, 200, 'axis') + L(330, 20, 330, 380, 'axis') + P(up, 'curve') + P(dn, 'glassline');
    s += L(X(x), Y(x * x), X(x), Y(-x * x), 'drop') + C(X(x), Y(x * x), 10, 'pin') + C(X(x), Y(-x * x), 10, 'pin2') + C(X(x), 200, 8, 'pin');
    return s + Tx(40, 34, '(−x)² = ' + fx(x * x), '', 'start') + Tx(40, 386, '−x² = ' + fx(x ? -x * x : 0), '', 'start') + Tx(620, 232, 'x = ' + fx(x), 'mono', 'end');
  }

  /* ---------- 2 · two loops of beats ---------- */
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function lcm(a, b) { return a / gcd(a, b) * b; }
  function beats(a, b, upto) {
    var N = upto || 72, X = function (v) { return 50 + v * 580 / N; }, m = lcm(a, b), s = '';
    [[a, 130, 'pin', 'A every ' + a], [b, 250, 'pin2', 'B every ' + b]].forEach(function (row) {
      s += L(50, row[1], 630, row[1], 'axis') + Tx(50, row[1] - 30, 'loop ' + row[3], '', 'start');
      for (var v = 0; v <= N; v += row[0]) s += C(X(v), row[1], 8, row[2]);
    });
    for (var v = m; v <= N; v += m) s += L(X(v), 130, X(v), 250, 'gold') + C(X(v), 130, 16, 'halo') + C(X(v), 250, 16, 'halo');
    for (var t = 0; t <= N; t += N / 6) s += Tx(X(t), 296, String(n2(t)), 'dim');
    return s + Tx(340, 360, m <= N ? 'first together at beat ' + m : 'not together before beat ' + N, 'big');
  }
  function factorTrees(a, b) {
    function primes(n) { var out = [], d = 2; while (n > 1) { if (n % d === 0) { out.push(d); n /= d; } else d++; } return out; }
    function row(n, y) {
      var list = primes(n), s = R(60, y, 90, 60, 'plate', 10) + Tx(105, y + 39, String(n), 'big') + Tx(186, y + 39, '=', 'big');
      list.forEach(function (p, i) { var x = 220 + i * 76; s += C(x + 26, y + 30, 29, p === 2 ? 'a1' : p === 3 ? 'a2' : 'a3') + Tx(x + 26, y + 39, String(p), 'big'); });
      return s;
    }
    return row(a, 70) + row(b, 180) + L(60, 270, 620, 270, 'gold');
  }
  function loops(t, a, b) {
    var s = '';
    [[a, 170, 'pin'], [b, 490, 'pin2']].forEach(function (c) {
      var n = c[0], cx = c[1], cy = 180;
      s += C(cx, cy, 120, 'rim');
      for (var i = 0; i < n; i++) { var q = i / n * 2 * Math.PI - Math.PI / 2; s += C(cx + 120 * Math.cos(q), cy + 120 * Math.sin(q), 4, 'pin2'); }
      var p = (t % n) / n * 2 * Math.PI - Math.PI / 2;
      s += L(cx, cy, cx + 120 * Math.cos(p), cy + 120 * Math.sin(p), 'gold') + C(cx + 120 * Math.cos(p), cy + 120 * Math.sin(p), 13, c[2]);
      s += C(cx, cy - 120, t % n === 0 ? 24 : 0, 'halo') + Tx(cx, 340, n + '-beat loop');
    });
    return s + Tx(340, 386, 'beat ' + t + (t % a === 0 && t % b === 0 ? ' · together' : ''), 'big');
  }

  /* ---------- 3 · the doubling dial and the mirror curve ---------- */
  function powText(n) { return n >= 0 ? String(Math.pow(2, n)) : '1/' + Math.pow(2, -n); }
  function ladder(n) {
    var s = Tx(340, 40, '2 to the power ' + fx(n) + ' = ' + powText(n), 'big');
    for (var i = -3; i <= 9; i++) {
      var x = 30 + (i + 3) * 48, h = 30 + (i + 3) * 18;
      s += R(x, 320 - h, 40, h, i === n ? 'a4f' : 'a1', 4) + Tx(x + 20, 350, fx(i), 'dim');
    }
    s += Tx(340, 392, 'right: × 2 each step · left: ÷ 2 each step', 'mono');
    return s;
  }
  function mirror(x) {
    var u = 40, X = function (v) { return 190 + v * u; }, Y = function (v) { return 290 - v * u; }, a = '', b = '';
    for (var i = 0; i <= 90; i++) { var v = -3 + i / 15, w = Math.pow(2, v); if (w > 7) break; a += (a ? 'L' : 'M') + n2(X(v)) + ' ' + n2(Y(w)); b += (b ? 'L' : 'M') + n2(X(w)) + ' ' + n2(Y(v)); }
    var y = Math.pow(2, x), s = L(40, Y(0), 620, Y(0), 'axis') + L(X(0), 10, X(0), 400, 'axis') + L(X(-2.6), Y(-2.6), X(6.8), Y(6.8), 'axis') + P(a, 'curve') + P(b, 'glassline');
    s += L(X(x), Y(y), X(y), Y(x), 'drop') + C(X(x), Y(y), 10, 'pin') + C(X(y), Y(x), 10, 'pin2');
    return s + Tx(20, 34, 'gold: y = 2 to the x', '', 'start') + Tx(660, 390, 'dashed: the undo curve', '', 'end') + Tx(660, 34, 'x = ' + fx(x) + ' · y = ' + fx(y), 'mono', 'end');
  }

  /* ---------- 4 · number lines and the mirror at zero ---------- */
  function axisLine(y, lo, hi, x0, u, every) {
    var s = L(x0 - 20, y, x0 + (hi - lo) * u + 20, y, 'axis');
    for (var i = lo; i <= hi; i++) { var x = x0 + (i - lo) * u; s += L(x, y - 8, x, y + 8, 'axis'); if (i % (every || 1) === 0) s += Tx(x, y + 36, fx(i), 'dim'); }
    return s;
  }
  /* test point on c0 - c1 x (op) rhs; op is '>' or '<=' */
  function testLine(c0, c1, op, rhs, x, lo, hi) {
    var u = 560 / (hi - lo), X = function (v) { return 60 + (v - lo) * u; }, val = c0 - c1 * x, ok = op === '>' ? val > rhs : val <= rhs, name = c0 + ' − ' + (c1 === 1 ? '' : c1) + 'x';
    return Tx(340, 60, name + (op === '>' ? ' > ' : ' ≤ ') + rhs, 'huge') + axisLine(200, lo, hi, 60, u, 2) + C(X(x), 200, 30, 'halo') + C(X(x), 200, 14, ok ? 'pin' : 'pin2') + L(X(x), 140, X(x), 180, 'gold') +
      Tx(340, 310, 'x = ' + fx(x) + ' gives ' + name + ' = ' + fx(val), 'mono') + Tx(340, 366, ok ? 'holds: a solution' : 'fails: not a solution', ok ? 'good' : 'bad');
  }
  function flipLine(k) {
    var u = 52, X = function (v) { return 340 + v * u; }, a = 3 * k, b = 5 * k;
    var s = axisLine(110, -6, 6, X(-6), u, 1) + axisLine(280, -6, 6, X(-6), u, 1) + L(340, 70, 340, 330, 'glassline');
    s += L(X(3), 110, X(a), 280, 'gold') + L(X(5), 110, X(b), 280, 'chalk') + C(X(3), 110, 12, 'pin') + C(X(5), 110, 12, 'pin2') + C(X(a), 280, 12, 'pin') + C(X(b), 280, 12, 'pin2');
    return s + Tx(340, 46, '3 < 5', 'big') + Tx(340, 378, fx(a) + (a < b ? ' < ' : a > b ? ' > ' : ' = ') + fx(b) + '   after × ' + fx(k), 'big');
  }

  /* ---------- 5 · the slope triangle ---------- */
  var SX = function (x) { return 250 + x * 34; }, SY = function (y) { return 392 - y * 32; };
  function grid5() {
    var s = '';
    for (var i = -6; i <= 11; i++) s += L(SX(i), SY(0), SX(i), SY(12), 'grid');
    for (var j = 0; j <= 12; j++) s += L(SX(-6), SY(j), SX(11), SY(j), 'grid');
    return s + L(SX(-6), SY(0), SX(11), SY(0), 'axis') + L(SX(0), SY(0), SX(0), SY(12), 'axis');
  }
  function slope(ax, ay, bx, by) {
    var run = bx - ax, rise = by - ay;
    return grid5() + poly([[SX(ax), SY(ay)], [SX(bx), SY(ay)], [SX(bx), SY(by)]], 'a1') + L(SX(ax), SY(ay), SX(bx), SY(by), 'gold') + C(SX(ax), SY(ay), 10, 'pin') + C(SX(bx), SY(by), 26, 'halo') + C(SX(bx), SY(by), 11, 'handle') +
      R(10, 14, 196, 96, 'plate', 10) + Tx(108, 52, 'run ' + fx(run)) + Tx(108, 92, 'rise ' + fx(rise)) +
      Tx(SX(ax) - 18, SY(ay) + 6, 'A (' + ax + ', ' + ay + ')', '', 'end') + Tx(SX(bx) - 32, SY(by) + 8, 'B (' + bx + ', ' + by + ')', '', 'end');
  }
  function turn(deg) {
    var t = deg * Math.PI / 180, O = [SX(1), SY(2)], u = 32;
    var rot = function (x, y) { return [O[0] + (x * Math.cos(t) - y * Math.sin(t)) * u, O[1] - (x * Math.sin(t) + y * Math.cos(t)) * u]; };
    var run = 3 * Math.cos(t) - 9 * Math.sin(t), rise = 3 * Math.sin(t) + 9 * Math.cos(t);
    var s = grid5() + poly([O, [O[0] + 96, O[1]], [O[0] + 96, O[1] - 288]], 'bare') + poly([rot(0, 0), rot(3, 0), rot(3, 9)], 'a1') + poly([rot(0, 0), rot(3, 9)], 'gold', false);
    return s + C(O[0], O[1], 9, 'pin') + C(rot(3, 9)[0], rot(3, 9)[1], 11, 'pin2') + R(424, 14, 246, 96, 'plate', 10) + Tx(547, 52, 'turned ' + fx(deg) + '°') + Tx(547, 92, 'run ' + fx(run) + ' · rise ' + fx(rise), 'mono');
  }

  /* ---------- 6 · squares and cubes scaled by k ---------- */
  function scale(k) {
    var u = Math.min(44, 190 / k), c = Math.cos(Math.PI / 6), s = '', i, q = 30 + (190 - k * u) / 2;
    for (i = 0; i < k; i++) for (var j = 0; j < k; j++) s += R(q + i * u, 110 + (190 - k * u) / 2 + j * u, u, u, 'a2') ;
    s += R(q, 110 + (190 - k * u) / 2, k * u, k * u, 'frame');
    var cu = Math.min(46, 118 / k), o = [470, 205];
    var P3 = function (x, y, z) { return [o[0] + (x - y) * c * cu, o[1] + (x + y) * 0.5 * cu - z * cu]; };
    var n = Math.ceil(k - 1e-9), steps = [];
    for (i = 0; i <= n; i++) steps.push(Math.min(i, k));
    s += poly([P3(0, 0, k), P3(k, 0, k), P3(k, k, k), P3(0, k, k)], 'a1') + poly([P3(k, 0, 0), P3(k, k, 0), P3(k, k, k), P3(k, 0, k)], 'a3') + poly([P3(0, k, 0), P3(k, k, 0), P3(k, k, k), P3(0, k, k)], 'a2');
    steps.forEach(function (v) {
      [[[v, 0, k], [v, k, k]], [[0, v, k], [k, v, k]], [[k, v, 0], [k, v, k]], [[v, k, 0], [v, k, k]], [[k, 0, v], [k, k, v]], [[0, k, v], [k, k, v]]].forEach(function (e) {
        var a = P3.apply(null, e[0]), b = P3.apply(null, e[1]); s += L(a[0], a[1], b[0], b[1], 'chalk');
      });
    });
    return s + Tx(340, 40, 'every length × ' + fx(k), 'big') + Tx(125, 344, 'face × ' + fx(k * k)) + Tx(470, 392, 'volume × ' + fx(k * k * k));
  }

  /* ---------- 7 · torn corners on a parallel line ---------- */
  function triangle(A, B, t) {
    var c = 180 - A - B, rad = Math.PI / 180, b0 = [110, 320], b1 = [570, 320], base = 460;
    var side = base * Math.sin(B * rad) / Math.sin((A + B) * rad), h = side * Math.sin(A * rad), k = Math.min(1, 230 / h);
    var p0 = [340 - (base * k) / 2, 320], p1 = [340 + (base * k) / 2, 320], top = [p0[0] + side * k * Math.cos(A * rad), 320 - side * k * Math.sin(A * rad)];
    var wedge = function (o, from, to, cls) {
      var pts = [o]; for (var i = 0; i <= 14; i++) { var a = (from + (to - from) * i / 14) * rad; pts.push([o[0] + 46 * Math.cos(a), o[1] - 46 * Math.sin(a)]); }
      return poly(pts, cls);
    };
    var mix = function (a, b) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; };
    var s = poly([p0, p1, top], 'chalk') + L(40, top[1], 640, top[1], 'glassline');
    /* the two base corners slide to the apex and sit on the line: alternate angles */
    var o0 = mix(p0, top), o1 = mix(p1, top), r0 = 180 * t, r1 = 180 * t;
    s += wedge(o0, 0 + r0, A + r0, 'a4f') + wedge(o1, 180 - B + r1, 180 + r1, 'a2') + wedge(top, 180 + A, 180 + A + c, 'a3');
    s += Tx(p0[0], 356, fx(A) + '°') + Tx(p1[0], 356, fx(B) + '°') + Tx(top[0], top[1] - 62, fx(c) + '°');
    return s + Tx(340, 394, t >= 0.98 ? A + ' + ' + B + ' + ' + c + ' = 180: a straight line' : 'slide the two base corners up', 'mono');
  }
  function quad() {
    return poly([[150, 320], [530, 300], [470, 90], [200, 130]], 'chalk') + poly([[150, 320], [530, 300], [470, 90]], 'a1') + poly([[150, 320], [470, 90], [200, 130]], 'a2') + L(150, 320, 470, 90, 'gold') +
      Tx(400, 260, '180°', 'big') + Tx(245, 190, '180°', 'big') + Tx(340, 46, 'one diagonal, two triangles', 'big') + Tx(340, 380, 'four corners = ? degrees', 'mono');
  }

  /* ---------- 8 · the notched template ---------- */
  function notch(w, h, t, mid) {
    var u = 46, x0 = 156, y0 = 66, W = 8, H = 6, X = function (v) { return x0 + v * u; }, Y = function (v) { return y0 + v * u; };
    var left = mid ? (W - w) / 2 : W - w, pts = mid
      ? [[X(0), Y(0)], [X(left), Y(0)], [X(left), Y(h)], [X(left + w), Y(h)], [X(left + w), Y(0)], [X(W), Y(0)], [X(W), Y(H)], [X(0), Y(H)]]
      : [[X(0), Y(0)], [X(left), Y(0)], [X(left), Y(h)], [X(W), Y(h)], [X(W), Y(H)], [X(0), Y(H)]];
    var s = poly(pts, 'a1');
    for (var i = 1; i < W; i++) s += L(X(i), Y(0), X(i), Y(H), 'grid');
    for (var j = 1; j < H; j++) s += L(X(0), Y(j), X(W), Y(j), 'grid');
    if (w && h) s += R(X(left), Y(0), w * u, h * u, 'bare');
    s += poly(pts, 'gold');
    if (!mid && t > 0) s += L(X(left), Y(h * (1 - t)), X(W), Y(h * (1 - t)), 'glassline') + L(X(left + w * t), Y(0), X(left + w * t), Y(h), 'glassline');
    return s + Tx(X(W / 2), Y(H) + 34, '8 cm') + Tx(X(0) - 14, Y(H / 2), '6 cm', '', 'end') + Tx(340, 36, mid ? 'notch ' + w + ' × ' + h + ' in the middle of a side' : 'corner notch ' + w + ' × ' + h, 'big') + (t >= 0.98 && !mid ? Tx(X(W) + 14, Y(3), 'the full', '', 'start') + Tx(X(W) + 14, Y(3) + 30, 'outline', '', 'start') : '');
  }

  /* ---------- 9 · dice grid and the seesaw ---------- */
  function dice(sum) {
    var s = '', u = 47, x0 = 196, y0 = 78, n = 0;
    for (var i = 1; i <= 6; i++) {
      s += Tx(x0 + (i - 1) * u + u / 2, y0 - 12, String(i), 'dim') + Tx(x0 - 18, y0 + (i - 1) * u + 31, String(i), 'dim');
      for (var j = 1; j <= 6; j++) { var on = i + j === sum; if (on) n++; s += R(x0 + (j - 1) * u, y0 + (i - 1) * u, u - 3, u - 3, on ? 'a4f' : 'cell0', 6) + el('text', { x: x0 + (j - 1) * u + u / 2 - 1.5, y: y0 + (i - 1) * u + 30, 'class': on ? 'onbrass' : 'dim', 'text-anchor': 'middle' }, String(i + j)); }
    }
    return s + Tx(340, 30, 'sum ' + sum + ': ' + n + ' of 36 boxes', 'big') + Tx(340, 394, 'rows: first die · columns: second die', 'dim');
  }
  function seesaw(v) {
    var data = [2, 3, 3, 4, v], mean = (12 + v) / 5, X = function (q) { return 40 + q * 6; }, s = '', seen = {};
    s += L(30, 230, 650, 230, 'gold');
    for (var t = 0; t <= 100; t += 20) s += L(X(t), 230, X(t), 244, 'axis') + Tx(X(t), 272, String(t), 'dim');
    data.forEach(function (d) { seen[d] = (seen[d] || 0) + 1; s += C(X(d), 232 - seen[d] * 24, 11, 'pin'); });
    s += poly([[X(mean), 282], [X(mean) - 20, 316], [X(mean) + 20, 316]], 'a4f') + L(X(3), 108, X(3), 228, 'glassline');
    return s + Tx(340, 40, 'hours: 2, 3, 3, 4, ' + v, 'big') + Tx(X(3), 92, 'median 3', 'good', 'start') + Tx(Math.max(130, Math.min(550, X(mean))), 352, 'balance point: mean ' + fx(mean)) + Tx(340, 392, 'the beam balances at the mean', 'dim');
  }

  /* ---------- nine brass gauges ---------- */
  function gauge(cx, cy, r, i, lit) {
    var s = C(cx, cy, r, 'rim'), a = Math.PI * (lit ? 1.75 : 1.12 + (i * 0.23) % 0.76);
    for (var k = 0; k <= 8; k++) { var t = Math.PI * (1 + k / 8); s += L(cx + r * 0.66 * Math.cos(t), cy + r * 0.66 * Math.sin(t), cx + r * 0.82 * Math.cos(t), cy + r * 0.82 * Math.sin(t), 'axis'); }
    return s + L(cx, cy, cx + r * 0.7 * Math.cos(a), cy + r * 0.7 * Math.sin(a), 'gold') + C(cx, cy, r * 0.11, 'pin') + (lit ? C(cx, cy + r * 0.5, r * 0.14, 'a2') : '');
  }
  function gauges(x0, y0, dx, dy, r, lit) {
    var s = ''; for (var i = 0; i < 9; i++) s += gauge(x0 + (i % 3) * dx, y0 + Math.floor(i / 3) * dy, r, i, lit); return s;
  }

  var HIST = {
    h1: ['China, before 100 CE', 'The Nine Chapters', 'counting rods in two colours', 'one colour gains, one colour owes'],
    h2: ['Alexandria, about 240 BCE', 'Eratosthenes’ sieve', 'strike out every multiple', 'what survives is prime'],
    h3: ['Syracuse, 3rd century BCE', 'The Sand Reckoner', 'Archimedes adds the exponents', 'to name a number beyond the sand'],
    h4: ['England, 1557', 'Recorde’s =', 'two parallel lines,', 'because no two things are more equal'],
    h5: ['Egypt, about 1550 BCE', 'The seked', 'how far a pyramid face runs in', 'for one cubit of rise'],
    h6: ['Italy, 1638', 'Galileo’s giant', 'weight grows like k³,', 'bone strength only like k²'],
    h7: ['Alexandria, about 300 BCE', 'Euclid I.32', 'draw one parallel line', 'and the three angles stand in a row'],
    h8: ['LEGEND · Carthage', 'Dido’s oxhide', 'how much land can one strip', 'of leather fence in?'],
    h9: ['France, 1654', 'Pascal and Fermat', 'letters about a game', 'stopped before anyone had won']
  };
  function history(key) {
    var h = HIST[key], s = R(70, 60, 540, 390, 'parch', 8) + R(92, 82, 496, 346, 'inkframe', 4);
    return s + Tx(340, 130, h[0], 'ink') + Tx(340, 208, h[1], 'ink huge') + L(160, 244, 520, 244, 'inkline') + Tx(340, 302, h[2], 'ink') + Tx(340, 346, h[3], 'ink') + L(250, 392, 430, 392, 'inkline');
  }
  var SHOW = [function () { return signGraph(3); }, function () { return beats(12, 18); }, function () { return ladder(6); }, function () { return testLine(5, 2, '>', 11, -4, -10, 6); },
    function () { return slope(1, 2, 4, 11); }, function () { return scale(3); }, function () { return triangle(40, 60, 1); }, function () { return notch(2, 3, 1, false); }, function () { return dice(7); }];
  var ASK = ['−3² + (−2)³ ÷ 4 = 7 ?', '12 beats and 18 beats', '(2³)²  or  2^(3²) ?', '5 − 2x > 11', '(1, 2) to (4, 11)', 'every length × 3', 'angles 2 : 3 : 4', '8 × 6, minus 2 × 3', 'two dice make 7'];
  var NAMES = ['Sign Gauge', 'Prime Sieve', 'Power Dial', 'Balance Beam', 'Slope Level', 'Scale Press', 'Angle Square', 'Cutting Template', 'Odds Meter'];
  function plateBody(id) {
    if (id === 'opening') return Tx(340, 46, 'Nine instruments on the bench', 'big') + gauges(190, 140, 150, 130, 54, false) + Tx(340, 484, 'Not a test. Which ruler is bent?', 'dim');
    if (id === 'closing') return Tx(340, 46, 'Nine instruments, read true', 'big') + gauges(190, 140, 150, 130, 54, true) + Tx(340, 484, 'Next: the machine that lies', 'dim');
    if (HIST[id]) return history(id);
    var k = +id.charAt(1), part = id.slice(2);
    if (part === 'p1') return Tx(340, 70, NAMES[k - 1], 'big') + gauge(340, 215, 105, k - 1, false) + R(70, 350, 540, 90, 'plate', 12) + Tx(340, 406, ASK[k - 1], 'big') + Tx(340, 478, 'Commit an answer before you read on', 'dim');
    return '<g transform="translate(0 56)">' + SHOW[k - 1]() + '</g>' + Tx(340, 36, NAMES[k - 1] + ': the picture', 'dim');
  }
  function inner(k) {
    var s = '', i;
    if (k === 1) { s = L(20, 76, 180, 76, 'axis'); var a = '', b = ''; for (i = 0; i <= 40; i++) { var v = -3 + i * 0.15; a += (i ? 'L' : 'M') + n2(100 + v * 24) + ' ' + n2(76 - v * v * 7); b += (i ? 'L' : 'M') + n2(100 + v * 24) + ' ' + n2(76 + v * v * 7); } return s + P(a, 'curve') + P(b, 'glassline'); }
    if (k === 2) return C(76, 75, 48, 'rim') + C(126, 75, 48, 'chalk') + C(101, 34, 9, 'pin') + C(101, 116, 9, 'pin2');
    if (k === 3) { for (i = 0; i < 7; i++) s += R(20 + i * 23, 130 - (12 + i * i * 3), 18, 12 + i * i * 3, i === 6 ? 'a4f' : 'a1', 3); return s; }
    if (k === 4) return L(14, 60, 186, 60, 'axis') + L(14, 112, 186, 112, 'axis') + L(130, 60, 70, 112, 'gold') + L(160, 60, 40, 112, 'chalk') + C(130, 60, 7, 'pin') + C(160, 60, 7, 'pin2') + C(70, 112, 7, 'pin') + C(40, 112, 7, 'pin2') + L(100, 30, 100, 135, 'glassline');
    if (k === 5) return poly([[70, 130], [106, 130], [106, 22]], 'a1') + L(70, 130, 106, 22, 'gold') + poly([[70, 130], [70, 94], [178, 94]], 'a2') + L(70, 130, 178, 94, 'chalk') + C(70, 130, 7, 'pin');
    if (k === 6) { for (i = 0; i < 9; i++) s += R(50 + (i % 3) * 34, 24 + Math.floor(i / 3) * 34, 34, 34, 'a2'); return s + R(50, 24, 102, 102, 'frame'); }
    if (k === 7) return poly([[30, 122], [170, 122], [84, 34]], 'chalk') + L(16, 34, 184, 34, 'glassline') + poly([[84, 34], [50, 34], [62, 56]], 'a4f') + poly([[84, 34], [124, 34], [108, 58]], 'a2') + poly([[84, 34], [66, 58], [106, 60]], 'a3');
    if (k === 8) return poly([[34, 26], [124, 26], [124, 70], [166, 70], [166, 126], [34, 126]], 'a1') + R(124, 26, 42, 44, 'bare') + poly([[34, 26], [124, 26], [124, 70], [166, 70], [166, 126], [34, 126]], 'gold');
    for (i = 0; i < 36; i++) s += R(52 + (i % 6) * 16, 27 + Math.floor(i / 6) * 16, 14, 14, i % 6 + Math.floor(i / 6) === 5 ? 'a4f' : 'cell0', 2);
    return s;
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH0_ART = {
    fig: { el: el, R: R, L: L, C: C, P: P, Tx: Tx, poly: poly, svg: svg, fx: fx, SX: SX, SY: SY, gcd: gcd, lcm: lcm, powText: powText, machines: machines, signGraph: signGraph, beats: beats, factorTrees: factorTrees, loops: loops, ladder: ladder, mirror: mirror, testLine: testLine, flipLine: flipLine, slope: slope, turn: turn, scale: scale, triangle: triangle, quad: quad, notch: notch, dice: dice, seesaw: seesaw },
    ids: ['opening', 'closing'].concat(Object.keys(HIST)),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + plateBody(id)); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson 0.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) { return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + gauges(68, 48, 100, 78, 34, false)); }
  };
})(window);
