/* The Proof Foundry · Shelf IX coded plates and figures (M14a): Taming Infinity. Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   Every partial sum, triangle, polygon bound, fractal step, room move and diagonal digit is computed. TPF_CH9_ART.fig holds the pure builders (shared by plates, toys,
   pop-ups, Bench Demos and Forge figures). M14b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var B = g.TPF_CH3_ART.fig, R = B.R, L = B.L, C = B.C, P = B.P, Tx = B.Tx, svg = B.svg, fx = B.fx, poly = B.poly;
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(a, b) { var d = gcd(Math.abs(a), Math.abs(b)) || 1; a /= d; b /= d; if (b < 0) { a = -a; b = -b; } return a + (b === 1 ? '' : '/' + b); }
  function dec(v, d) { return fx(Math.round(v * Math.pow(10, d)) / Math.pow(10, d)); }
  function side(lines, x) {
    var x0 = x || 438, w = 668 - x0, s = R(x0, 24, w, 352, 'plate', 12);
    lines.forEach(function (l, i) { if (l) s += Tx(x0 + w / 2, 64 + i * 40, l[0], l[1] || 'dim'); });
    return s;
  }
  function f2(v) { return Math.round(v * 100) / 100; }

  /* ---------- IX.1 endless sums ---------- */
  var SERIES = {
    halves: { name: 'halves', term: function (k) { return Math.pow(0.5, k); }, label: function (k) { return frac(1, Math.pow(2, k)); }, limit: 1, ratio: '1/2' },
    thirds: { name: 'thirds', term: function (k) { return Math.pow(1 / 3, k); }, label: function (k) { return frac(1, Math.pow(3, k)); }, limit: 0.5, ratio: '1/3' },
    quarters: { name: 'quarters', term: function (k) { return Math.pow(0.25, k - 1); }, label: function (k) { return frac(1, Math.pow(4, k - 1)); }, limit: 4 / 3, ratio: '1/4' },
    harmonic: { name: 'harmonic', term: function (k) { return 1 / k; }, label: function (k) { return frac(1, k); }, limit: Infinity, ratio: '' }
  };
  function psum(key, n) { var s = 0, k; for (k = 1; k <= n; k++) s += SERIES[key].term(k); return s; }
  function fsum(key, n) { /* exact fraction strings for the shown partial sums */
    if (key === 'halves') return frac(Math.pow(2, n) - 1, Math.pow(2, n));
    if (key === 'thirds') return frac(Math.pow(3, n) - 1, 2 * Math.pow(3, n));
    if (key === 'quarters') return frac(Math.pow(4, n) - 1, 3 * Math.pow(4, n - 1));
    var a = 0, b = 1, k; for (k = 1; k <= n; k++) { a = a * k + b; b = b * k; var d = gcd(a, b); a /= d; b /= d; } return a + '/' + b;
  }
  function gap(key, n) { if (key === 'halves') return frac(1, Math.pow(2, n)); if (key === 'thirds') return frac(1, 2 * Math.pow(3, n)); if (key === 'quarters') return frac(1, 3 * Math.pow(4, n - 1)); return ''; }
  /* stacked bar of partial sums on a number line from 0 to top */
  function sumbar(o) {
    var key = o.series, S_ = SERIES[key], n = o.n, x0 = 80, x1 = o.x1 || 620, top = S_.limit === Infinity ? 4 : key === 'quarters' ? 1.5 : 1.2;
    var X = function (v) { return x0 + v / top * (x1 - x0); }, y = o.y || 150, hgt = o.h || 70, s = '', k, acc = 0;
    s += L(x0, y + hgt + 14, x1 + 10, y + hgt + 14, 'axis');
    for (k = 0; k <= Math.floor(top + 1e-9); k++) s += L(X(k), y + hgt + 8, X(k), y + hgt + 22, 'tick') + Tx(X(k), y + hgt + 52, String(k), 'mono');
    for (k = 1; k <= n; k++) {
      var t = S_.term(k), a = X(acc), b = X(acc + t); acc += t;
      s += R(a, y, Math.max(0.6, b - a - 1.5), hgt, 'seg' + (k % 2 ? '' : ' alt'), 2);
      if (b - a >= 44 && k <= 5) s += Tx((a + b) / 2, y + hgt / 2 + 7, S_.label(k), 'segtxt');
    }
    if (isFinite(S_.limit)) {
      s += L(X(S_.limit), y - 34, X(S_.limit), y + hgt + 6, 'limit') + Tx(X(S_.limit) + 10, y - 12, 'sum ' + (key === 'quarters' ? '4/3' : frac(Math.round(S_.limit * 2), 2)), 'mono', 'start');
    } else {
      for (k = 1; k <= 3; k++) { var e = Math.pow(2, k); if (e <= n) s += L(X(psum(key, e)), y - 10, X(psum(key, e)), y + hgt + 6, 'limit'); }
    }
    s += Tx((x0 + x1) / 2, y + hgt + 92, 'partial sum after ' + n + ' term' + (n > 1 ? 's' : '') + ': ' + fsum(key, n), 'big');
    if (o.foot) s += Tx((x0 + x1) / 2, y + hgt + 130, o.foot, 'dim');
    return s;
  }
  /* the unit bar split into halves, for the story and plates */
  function halves(n, y) {
    var x0 = 60, w = 560, s = R(x0, y, w, 70, 'seg base', 4), acc = 0, k;
    for (k = 1; k <= n; k++) { var t = Math.pow(0.5, k); s += R(x0 + acc * w, y, t * w - 1.5, 70, 'seg' + (k % 2 ? '' : ' alt'), 2); if (t * w > 50) s += Tx(x0 + (acc + t / 2) * w, y + 43, frac(1, Math.pow(2, k)), 'segtxt'); acc += t; }
    return s;
  }

  /* ---------- IX.2 the parabola segment and its triangles ---------- */
  /* coordinates: parabola y = 4c x (1 - x) on [0, 1], scaled; points of order m are at k / 2^m */
  function parab(o) {
    var depth = o.depth || 0, c = o.c || 1, x0 = o.x0 || 40, x1 = o.x1 || 400, yb = o.yb || 350, hgt = o.hgt || 290, s = '';
    var X = function (x) { return x0 + x * (x1 - x0); }, Y = function (y) { return yb - y / c * hgt; };
    var pt = function (x) { return [X(x), Y(4 * c * x * (1 - x))]; };
    if (o.shade !== false) { var d = 'M' + X(0) + ' ' + yb, i; for (i = 0; i <= 60; i++) { var q = pt(i / 60); d += 'L' + f2(q[0]) + ' ' + f2(q[1]); } s += P(d + 'Z', 'segshade'); }
    var path = ''; for (i = 0; i <= 60; i++) { q = pt(i / 60); path += (i ? 'L' : 'M') + f2(q[0]) + ' ' + f2(q[1]); }
    for (var m = depth; m >= 0; m--) {
      var parts = Math.pow(2, m);
      for (var k = 0; k < parts; k++) {
        if (m > 0 && k % 2 === 0) continue;
        var a = pt(k / parts), b = pt((k + 1) / parts), v = pt((2 * k + 1) / (2 * parts));
        s += poly([a, v, b], 'ptri l' + Math.min(m, 4));
      }
    }
    s += P(path, 'curve') + L(x0 - 16, yb, x1 + 16, yb, 'axis');
    return s;
  }
  function triSum(depth) { var t = 0, m; for (m = 0; m <= depth; m++) t += Math.pow(0.25, m); return t; }

  /* ---------- IX.3 polygons squeezing the circle ---------- */
  function ngon(n, r, cx, cy, turn) { var pts = [], i; for (i = 0; i < n; i++) { var a = -Math.PI / 2 + (turn || 0) + i * 2 * Math.PI / n; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); } return pts; }
  function squeeze(o) {
    var n = o.n, cx = o.cx || 210, cy = o.cy || 200, r = o.r || 150, s = '';
    var out = r / Math.cos(Math.PI / n);
    s += poly(ngon(n, out, cx, cy, Math.PI / n), 'poly out') + C(cx, cy, r, 'ring') + poly(ngon(n, r, cx, cy), 'poly in');
    return s;
  }
  function bounds(n) { return { lo: n * Math.sin(Math.PI / n), hi: n * Math.tan(Math.PI / n) }; }
  /* circle unrolled into wedges, rearranged toward a rectangle r by pi r */
  function wedges(o) {
    var n = o.n, cx = o.cx || 170, cy = o.cy || 170, r = o.r || 120, s = C(cx, cy, r, 'ring'), i;
    for (i = 0; i < n; i++) { var a = i * 2 * Math.PI / n - Math.PI / 2; s += L(cx, cy, cx + r * Math.cos(a), cy + r * Math.sin(a), 'spoke'); }
    return s;
  }

  /* ---------- IX.4 Koch snowflake and Sierpinski ---------- */
  function koch(step) {
    var pts = [[0, 0], [1, 0], [0.5, Math.sqrt(3) / 2]], s3 = Math.sqrt(3);
    for (var it = 0; it < step; it++) {
      var out = [], n = pts.length;
      for (var i = 0; i < n; i++) {
        var a = pts[i], b = pts[(i + 1) % n], dx = (b[0] - a[0]) / 3, dy = (b[1] - a[1]) / 3;
        var p1 = [a[0] + dx, a[1] + dy], p3 = [a[0] + 2 * dx, a[1] + 2 * dy];
        /* outward: rotate the edge direction by -60 degrees (clockwise) for a clockwise-free counter-clockwise outline? choose the side away from the centre */
        var p2 = [p1[0] + dx * 0.5 + dy * s3 / 2, p1[1] + dy * 0.5 - dx * s3 / 2];
        var alt = [p1[0] + dx * 0.5 - dy * s3 / 2, p1[1] + dy * 0.5 + dx * s3 / 2];
        var cen = [0.5, s3 / 6], d1 = Math.hypot(p2[0] - cen[0], p2[1] - cen[1]), d2 = Math.hypot(alt[0] - cen[0], alt[1] - cen[1]);
        out.push(a, p1, d1 > d2 ? p2 : alt, p3);
      }
      pts = out;
    }
    return pts;
  }
  function kochPerim(step, side) { return 3 * side * Math.pow(4 / 3, step); }
  function kochArea(step) { var a = 1, k; for (k = 1; k <= step; k++) a += (1 / 3) * Math.pow(4 / 9, k - 1); return a; }
  function snow(o) {
    var step = o.step, cx = o.cx || 210, cy = o.cy || 205, size = o.size || 250, s = '', pts = koch(step);
    var s3 = Math.sqrt(3), X = function (x) { return cx + (x - 0.5) * size; }, Y = function (y) { return cy + (s3 / 6 - y) * size; };
    if (o.circle) s += C(cx, cy, size * s3 / 3 * 1.02, 'case');
    s += poly(pts.map(function (p) { return [X(p[0]), Y(p[1])]; }), 'snow');
    return s;
  }
  function sierp(o) {
    var depth = o.depth, cx = o.cx || 210, top = o.top || 40, size = o.size || 330, s = '';
    var hgt = size * Math.sqrt(3) / 2;
    function tri(x, y, sd, d) {
      var h = sd * Math.sqrt(3) / 2;
      if (d === 0) { s += poly([[x, y], [x - sd / 2, y + h], [x + sd / 2, y + h]], 'stri'); return; }
      tri(x, y, sd / 2, d - 1); tri(x - sd / 4, y + h / 2, sd / 2, d - 1); tri(x + sd / 4, y + h / 2, sd / 2, d - 1);
    }
    tri(cx, top, size, depth);
    return s;
  }
  function pascalOdd(o) {
    var rows = o.rows, cx = o.cx || 340, top = o.top || 30, dy = o.dy || 22, dx = o.dx || 22, s = '';
    for (var n = 0; n < rows; n++) for (var k = 0; k <= n; k++) {
      var odd = true, a = n, b = k; /* Lucas: odd iff every bit of k is a bit of n */
      while (a > 0 || b > 0) { if ((b & 1) && !(a & 1)) odd = false; a >>= 1; b >>= 1; }
      s += R(cx + (k - n / 2) * dx - dx / 2 + 1, top + n * dy, dx - 2, dy - 2, odd ? 'pcell odd' : 'pcell', 2);
    }
    return s;
  }

  /* ---------- IX.5 Hilbert's hotel and Cantor's diagonal ---------- */
  function hotel(o) {
    var mode = o.mode || 'full', n = o.shown || 8, s = '', w = 46, x0 = 18, y = 120, h = 150;
    s += Tx(210, 50, mode === 'full' ? 'every room taken' : mode === 'one' ? 'one new guest: n moves to n + 1' : 'endless bus: n moves to 2n', 'big');
    for (var i = 1; i <= n; i++) {
      var x = x0 + (i - 1) * (w + 3), who = '', cls = 'hdoor';
      if (mode === 'full') who = 'G' + i;
      else if (mode === 'one') { if (i === 1) { who = 'NEW'; cls += ' fresh'; } else who = 'G' + (i - 1); }
      else { if (i % 2 === 0) who = 'G' + (i / 2); else { who = 'B' + ((i + 1) / 2); cls += ' fresh'; } }
      s += R(x, y, w, h, cls, 4) + Tx(x + w / 2, y + 34, String(i), 'mono') + C(x + w / 2, y + h / 2 + 22, 19, who.indexOf('B') === 0 || who === 'NEW' ? 'guest new' : 'guest') + Tx(x + w / 2, y + h / 2 + 29, who, 'gtxt');
    }
    s += Tx(x0 + n * (w + 3) + 6, y + h / 2 + 8, '…', 'big');
    var foot = mode === 'full' ? 'no last room, no last guest' : mode === 'one' ? 'room 1 is free; nobody is evicted' : 'evens: old guests · odds: the bus';
    s += Tx(210, 340, foot, 'dim');
    return s;
  }
  function rooms(o) { /* move rule as arrows: n -> f(n) */
    return '';
  }
  var LIST = null;
  function digits(seed) {
    var s = seed || 7, out = [], r, c;
    for (r = 0; r < 6; r++) { var row = []; for (c = 0; c < 6; c++) { s = (s * 48271) % 2147483647; row.push(Math.floor(s / 2147483647 * 10)); } out.push(row); }
    return out;
  }
  function diagonal(o) {
    var list = o.list, s = '', cw = 52, x0 = o.x0 || 90, y0 = o.y0 || 62, built = o.built || 0, out = [];
    s += Tx(x0 - 40, y0 - 16, 'n', 'dim');
    for (var c = 0; c < 6; c++) s += Tx(x0 + 44 + c * cw + cw / 2, y0 - 16, String(c + 1), 'dim');
    for (var r = 0; r < 6; r++) {
      s += Tx(x0 - 40, y0 + r * 46 + 31, String(r + 1), 'mono') + Tx(x0 + 18, y0 + r * 46 + 31, '0.', 'mono');
      for (c = 0; c < 6; c++) {
        var d = list[r][c], diag = r === c;
        s += R(x0 + 44 + c * cw + 2, y0 + r * 46 + 3, cw - 4, 40, 'dcell' + (diag && r < built ? ' diag' : ''), 4) + Tx(x0 + 44 + c * cw + cw / 2, y0 + r * 46 + 31, String(d), diag && r < built ? 'dtxt on' : 'dtxt');
        if (diag) out.push(d === 4 ? 5 : 4);
      }
    }
    s += L(x0 + 44, y0, x0 + 44 + 6 * cw, y0 + 6 * 46, 'diagline');
    var yb = y0 + 6 * 46 + 14;
    s += Tx(x0 - 40, yb + 30, 'new', 'mono') + Tx(x0 + 18, yb + 30, '0.', 'mono');
    for (c = 0; c < 6; c++) s += R(x0 + 44 + c * cw + 2, yb + 2, cw - 4, 40, c < built ? 'dcell built' : 'dcell', 4) + (c < built ? Tx(x0 + 44 + c * cw + cw / 2, yb + 30, String(out[c]), 'dtxt') : '');
    return { s: s, out: out };
  }
  /* von Neumann: nested empty braces */
  function vonN(n) { if (n === 0) return '{}'; var a = [], k; for (k = 0; k < n; k++) a.push(vonN(k)); return '{' + a.join(', ') + '}'; }
  function nested(upto) {
    var s = '', k;
    for (k = 0; k <= upto; k++) {
      var y = 40 + k * 84;
      s += R(40, y, 90, 64, 'vbox', 8) + Tx(85, y + 41, String(k), 'big') + Tx(150, y + 41, '=', 'big') + Tx(180, y + 41, vonN(k), 'mono', 'start');
    }
    return s;
  }

  /* ---------- plates ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function plate(t, b, fig) { return function () { return cap(t, b) + '<g transform="translate(0 62)">' + fig() + '</g>'; }; }
  function cards(t, b, list) { return function () { return cap(t, b) + list.map(function (c, i) { var y = 78 + i * 126; return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, c[0], 'big') + Tx(340, y + 74, c[1], 'dim'); }).join(''); }; }
  function sphereCyl(cx, cy, r) {
    var s = R(cx - r, cy - r, 2 * r, 2 * r, 'cyl', 0) + C(cx, cy, r, 'sphere');
    s += P('M' + (cx - r) + ' ' + (cy - r) + 'A' + r + ' ' + (r / 4) + ' 0 0 0 ' + (cx + r) + ' ' + (cy - r), 'cyl');
    s += P('M' + (cx - r) + ' ' + (cy + r) + 'A' + r + ' ' + (r / 4) + ' 0 0 0 ' + (cx + r) + ' ' + (cy + r), 'cyl');
    s += P('M' + (cx - r) + ' ' + (cy - r) + 'A' + r + ' ' + (r / 4) + ' 0 0 1 ' + (cx + r) + ' ' + (cy - r), 'cyl back');
    return s;
  }
  function small(fn) { return function () { return '<g transform="translate(0 0)">' + fn() + '</g>'; }; }
  var PLATES = {
    open: plate('Taming Infinity', 'infinity can be tamed, and sized', function () { return halves(5, 60) + Tx(340, 190, 'half, then half the rest, then half again', 'dim') + '<g transform="translate(130 200) scale(0.42)">' + hotel({ mode: 'full' }) + '</g>' + '<g transform="translate(400 205) scale(0.5)">' + snow({ step: 3, cx: 210, cy: 190, size: 230 }) + '</g>'; }),
    f1p1: plate('Halfway, then halfway again', 'does the serve ever reach the net?', function () { return halves(4, 120) + Tx(340, 270, 'the net is at 1', 'big'); }),
    f1p2: plate('A rink line, halved', 'the puck stops halfway, again and again', function () { return halves(6, 120) + Tx(340, 270, 'each stop is halfway from the last stop to the end', 'dim'); }),
    f1p3: plate('A bouncing puck', 'each bounce rises half as high as the one before', function () { var s = L(30, 330, 650, 330, 'axis'), x = 40, fall = 250, pts = [[x, 330 - fall]], k; s += L(40, 60, 40, 330, 'tick') + Tx(52, 80, '2 m', 'mono', 'start'); for (k = 0; k < 6; k++) { var w = 100 * Math.pow(0.82, k); var nx = x + w; s += P('M' + f2(x) + ' ' + f2(330 - (k === 0 ? fall : fall * Math.pow(0.5, k))) + 'Q' + f2(x + w / 2) + ' ' + f2(330 + 40) + ' ' + f2(nx) + ' 330', 'curve bounce'); x = nx; } return s + Tx(340, 380, 'down 2, up 1, down 1, up a half, down a half, …', 'big'); }),
    f1p4: plate('Blocks that never stop', 'each block of the harmonic series tops one half', function () { return sumbar({ series: 'harmonic', n: 8, x1: 620 }); }),
    h1: cards('About 450 BCE', 'Zeno of Elea and the puzzles of motion', [['Zeno argues motion is impossible', 'first you must go halfway'], ['Nicole Oresme, about 1350', 'the harmonic series grows past every bound'], ['A sum of endlessly many terms', 'is the number its partial sums approach']]),
    f2p1: plate('The parabolic arch', 'Archie frames one triangle inside it', function () { return parab({ depth: 0, c: 1 }) + side([['the arch', 'big'], ['y = 1 − x²'], null, ['one triangle'], ['area ?']]); }),
    f2p2: plate('The first triangle', 'base from −1 to 1, top at the peak', function () { return parab({ depth: 0, c: 1 }) + side([['base 2', 'big'], ['height 1'], null, ['area'], ['2 × 1 / 2 = 1', 'big']]); }),
    f2p3: plate('Smaller triangles fill in', 'each new layer adds a quarter of the last', function () { return parab({ depth: 3, c: 1 }) + side([['layers', 'big'], ['1'], ['+ 1/4'], ['+ 1/16'], ['+ 1/64'], null, ['filling ' + frac(85, 64), 'big']]); }),
    f2p4: plate('The arch is 4/3 of its triangle', 'Archie peaks with joy', function () { return parab({ depth: 5, c: 1 }) + side([['1 + 1/4 + 1/16 + …', 'big'], ['= 4/3'], null, ['segment'], ['= 4/3 × triangle', 'big']]); }),
    h2: cards('Archimedes of Syracuse', 'died 212 BCE', [['The parabola segment', 'exactly 4/3 of its triangle'], ['π squeezed by 96-gons', 'between 3 10/71 and 3 1/7'], ['Sphere in a cylinder', '2 to 3, carved on his tomb']]),
    f3p1: plate('Polygon rings close on the circle', 'inside and outside, tighter and tighter', function () { return squeeze({ n: 12 }) + side([['12 sides', 'big'], ['inside: ' + dec(bounds(12).lo, 4)], ['outside: ' + dec(bounds(12).hi, 4)], null, ['π lies between']]); }),
    f3p2: plate('The circle unrolled into wedges', 'thin wedges make a rectangle r by πr', function () { return wedges({ n: 16 }) + side([['circle area', 'big'], ['= π r²'], null, ['wedges laid out:'], ['r tall, π r wide']]); }),
    f3p3: plate('Painting the dome', 'half a sphere of radius 10 m', function () { return sphereCyl(210, 210, 140) + side([['hemisphere', 'big'], ['area 2 π r²'], null, ['r = 10 m'], ['200 π m²', 'big']]); }),
    f3p4: plate('Sphere nested in a cylinder', 'volumes 2 to 3', function () { return sphereCyl(210, 210, 140) + side([['sphere', 'big'], ['4/3 π r³'], null, ['cylinder'], ['2 π r³'], null, ['ratio 2 : 3', 'big']]); }),
    h3: cards('The tomb and the palimpsest', 'Archimedes, remembered and recovered', [['Cicero, 75 BCE', 'found the neglected tomb'], ['Heiberg, 1906', 'read a scraped-off copy'], ['After the 1998 sale', 'imaging recovered more']]),
    f4p1: plate('The snowflake lamp', 'every step grows new edges', function () { return snow({ step: 2 }) + side([['step 2', 'big'], ['perimeter grows'], ['by 4/3 each step'], null, ['area stays'], ['inside a circle']]); }),
    f4p2: plate('Inside a small round case', 'endless edge, finite area', function () { return snow({ step: 4, circle: true }) + side([['step 4', 'big'], ['the edge keeps'], ['growing'], null, ['the case still'], ['holds it all', 'big']]); }),
    f4p3: plate('Endless border ribbon', 'perimeter 3 × (4/3)ⁿ', function () { return snow({ step: 3 }) + side([['step 0: 3'], ['step 1: 4'], ['step 2: 16/3'], ['step 3: 64/9', 'big'], null, ['past every bound']]); }),
    f4p4: plate('A triangle lamp full of holes', 'Sierpinski, 1915', function () { return sierp({ depth: 4 }) + side([['depth 4', 'big'], ['holes inside holes'], null, ['odd entries of'], ['Pascal’s triangle']]); }),
    h4: cards('Koch, 1904 · Sierpinski, 1915', 'curves that defeat the eye', [['Helge von Koch', 'a snowflake with endless edge'], ['Wacław Sierpiński', 'a triangle full of holes'], ['Coastlines', 'measured with ever smaller rulers']]),
    f5p1: plate('The endless corridor', 'every brass door has a guest', function () { return hotel({ mode: 'full' }); }),
    f5p2: plate('Guests shift one door along', 'room n moves to n + 1', function () { return hotel({ mode: 'one' }); }),
    f5p3: plate('A diagonal through the tile table', 'change every digit on it', function () { return diagonal({ list: digits(7), built: 6 }).s; }),
    f5p4: plate('Under the open dome', 'some infinities are bigger than others', function () { return nested(3); }),
    h5: cards('Cantor, 1874 and 1891', 'Kronecker fiercely resisted this mathematics', [['Georg Cantor', 'some infinities are bigger'], ['David Hilbert, 1924', 'the hotel lecture'], ['John von Neumann, 1923', 'numbers built from the empty set']]),
    close: plate('Tamed, and sized', 'Shelf IX', function () { return parab({ depth: 4, c: 1, x0: 30, x1: 300, yb: 330, hgt: 250 }) + '<g transform="translate(330 30) scale(0.62)">' + snow({ step: 3, circle: true }) + '</g>'; })
  };

  /* lesson fingerprints (no text) on a 200x150 card */
  function strip(s) { return s.replace(/<text[^>]*>[^<]*<\/text>/g, ''); }
  function inner(k) {
    if (k === 1) return '<g transform="translate(-20 0) scale(0.36)">' + strip(halves(5, 150)) + '</g>';
    if (k === 2) return '<g transform="scale(0.3)">' + parab({ depth: 4, c: 1, x0: 40, x1: 620, yb: 440, hgt: 400 }) + '</g>';
    if (k === 3) return '<g transform="translate(10 0) scale(0.36)">' + sphereCyl(250, 210, 150) + '</g>';
    if (k === 4) return '<g transform="translate(10 -5) scale(0.42)">' + snow({ step: 3, circle: true }) + '</g>';
    return '<g transform="translate(-10 -8) scale(0.42)">' + strip(diagonal({ list: digits(7), built: 6 }).s) + '</g>';
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH9_ART = {
    fig: { R: R, L: L, C: C, P: P, Tx: Tx, svg: svg, fx: fx, poly: poly, frac: frac, dec: dec, side: side, SERIES: SERIES, psum: psum, fsum: fsum, gap: gap, sumbar: sumbar, halves: halves, parab: parab, triSum: triSum, squeeze: squeeze, bounds: bounds, wedges: wedges, ngon: ngon, koch: koch, kochPerim: kochPerim, kochArea: kochArea, snow: snow, sierp: sierp, pascalOdd: pascalOdd, hotel: hotel, digits: digits, diagonal: diagonal, vonN: vonN, nested: nested, sphereCyl: sphereCyl },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + (PLATES[id] || PLATES.open)()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson IX.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) {
      return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + '<g transform="translate(-10 -10) scale(0.5)">' + strip(halves(6, 60)) + '</g>' + '<g transform="translate(10 50) scale(0.42)">' + snow({ step: 3, circle: true }) + '</g>' + '<g transform="translate(170 60) scale(0.36)">' + strip(diagonal({ list: digits(7), built: 6 }).s) + '</g>');
    }
  };
})(window);
