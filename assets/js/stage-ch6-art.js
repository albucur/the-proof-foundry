/* The Proof Foundry · Shelf VI coded plates and figures (M11a): The Undo Machine. Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   Every domino, grain count, curve and reflection is computed. TPF_CH6_ART.fig holds the pure builders (shared by plates, toys, pop-ups,
   Bench Demos and Forge figures). M11b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var F = g.TPF_CH3_ART.fig, el = F.el, R = F.R, L = F.L, C = F.C, P = F.P, Tx = F.Tx, poly = F.poly, svg = F.svg, fx = F.fx;
  function big(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function grains(n) { return big((1n << BigInt(n - 1))); }
  function total(n) { return big((1n << BigInt(n)) - 1n); }
  function path(pts, c) { return P('M' + pts.map(function (p) { return p[0].toFixed(2) + ' ' + p[1].toFixed(2); }).join('L'), c); }
  function dot(p, r, c) { return C(p[0], p[1], r || 7, c || 'pin'); }

  /* ---------- VI.1 · the chessboard of doubling grains, and factor tiles ---------- */
  function board(n, opt) {
    var o = opt || {}, s = '', i, x0 = 22, y0 = 56, c = 36;
    for (i = 0; i < 64; i++) {
      var col = i % 8, row = 7 - Math.floor(i / 8), k = i + 1;
      s += R(x0 + col * c, y0 + row * c, c, c, k === n ? 'sq now' : k < n ? 'sq full' : (col + Math.floor(i / 8)) % 2 ? 'sq' : 'sq dk', 0);
      if (k <= n) s += C(x0 + col * c + c / 2, y0 + row * c + c / 2, 2 + 14 * k / 64, 'grain');
    }
    if (!o.bare) {
      s += R(326, 56, 342, 288, 'plate', 12) + Tx(497, 98, 'square ' + n, 'big');
      s += Tx(497, 148, 'on this square', 'dim') + Tx(497, 184, o.ask ? '?' : grains(n), o.ask ? 'big' : 'mono');
      s += Tx(497, 240, 'all squares so far', 'dim') + Tx(497, 276, o.ask ? '?' : total(n), o.ask ? 'big' : 'mono');
      s += Tx(497, 326, o.note || 'each square doubles', 'dim');
    }
    return s;
  }
  function factors(m, n, opt) {
    var o = opt || {}, s = '', i, cut = n < 0 ? Math.min(m, -n) : 0, w = 46;
    function tile(x, y, t, cls) { return R(x, y, 40, 44, 'ftile ' + cls, 8) + Tx(x + 20, y + 30, t); }
    s += Tx(340, 44, '2 to the ' + fx(m) + '  times  2 to the ' + fx(n), 'big');
    for (i = 0; i < m; i++) { s += tile(40 + i * w, 84, '×2', 'up'); if (i < cut) s += L(40 + i * w, 128, 80 + i * w, 84, 'strike'); }
    for (i = 0; i < Math.abs(n); i++) { s += tile(40 + i * w, 156, n > 0 ? '×2' : '÷2', n > 0 ? 'up' : 'down'); if (i < cut) s += L(40 + i * w, 200, 80 + i * w, 156, 'strike'); }
    if (!m) s += Tx(150, 114, 'no factors: 1', 'dim');
    if (!n) s += Tx(150, 186, 'no factors: 1', 'dim');
    var t = m + n;
    s += R(40, 232, 600, 130, 'plate', 12) + Tx(340, 278, 'exponent left over: ' + fx(m) + (n < 0 ? ' − ' + -n : ' + ' + n) + ' = ' + fx(t), 'big');
    s += Tx(340, 332, o.ask ? 'value ?' : 'value ' + (t >= 0 ? big(Math.pow(2, t)) : '1/' + big(Math.pow(2, -t))), 'big');
    return s;
  }

  /* ---------- VI.2 · the domino run and the odd-number staircase ---------- */
  function dominoes(o) {
    var s = '', i, n = 20, x0 = 36, gap = 31, y = 250, fallen = o.fallen || 0, cut = o.cut === undefined ? n : o.cut;
    s += L(20, y, 660, y, 'axis');
    for (i = 0; i < n; i++) {
      var x = x0 + i * gap, down = i < fallen;
      var rect = R(x, y - 90, 12, 90, i === 0 && o.base ? 'dom first' : down ? 'dom down' : 'dom', 3);
      s += down ? '<g transform="rotate(' + (i === fallen - 1 && (fallen === n || i === cut - 1) ? 78 : 18) + ' ' + (x + 12) + ' ' + y + ')">' + rect + '</g>' : rect;
      if (i < n - 1) {
        if (o.step && i !== cut - 1) s += P('M' + (x + 8) + ' ' + (y - 108) + 'h' + (gap - 12) + 'l-6 -5m6 5l-6 5', 'link');
        else if (o.step) s += Tx(x + 21, y - 104, '✕', 'bad');
      }
    }
    s += Tx(x0 + 6, y + 34, '1') + Tx(x0 + 19 * gap + 6, y + 34, '20');
    s += Tx(340, 46, o.head || 'push and watch', 'big') + Tx(340, 92, (o.base ? 'base: domino 1 is pushed' : 'no base: nobody pushes domino 1'), 'dim');
    s += Tx(340, 326, o.step ? (cut < n ? 'step: broken after domino ' + cut : 'step: every domino knocks the next') : 'no step: nothing knocks the next one', 'dim');
    s += Tx(340, 374, o.ask ? 'how many fall?' : 'fallen: ' + fallen + ' of 20', 'big');
    return s;
  }
  function stair(k, opt) {
    var o = opt || {}, s = '', i, j, c = Math.min(46, Math.floor(280 / k)), x0 = 50, y0 = 56;
    for (i = 0; i < k; i++) for (j = 0; j < k; j++) {
      var ring = Math.max(i, j);
      s += R(x0 + i * c, y0 + (k - 1 - j) * c, c - 3, c - 3, ring === k - 1 && !o.plain ? 'sq now' : ring % 2 ? 'sq full' : 'sq dk', 4);
    }
    s += R(368, 56, 296, 280, 'plate', 12) + Tx(516, 106, 'side ' + k, 'big') + Tx(516, 160, 'new L-shape', 'dim') + Tx(516, 200, '2 × ' + k + ' − 1 = ' + (2 * k - 1), 'big') +
      Tx(516, 260, 'all tiles', 'dim') + Tx(516, 300, o.ask ? '?' : k + ' × ' + k + ' = ' + k * k, 'big');
    return s;
  }
  function pucks(n) {
    var s = Tx(340, 50, '“all pucks are one colour”: the step from 1 to 2', 'big');
    s += R(70, 110, 250, 150, 'plate', 70) + R(360, 110, 250, 150, 'plate', 70) + C(195, 185, 42, 'puck gold2') + C(485, 185, 42, 'puck ice');
    s += Tx(195, 192, '1') + Tx(485, 192, '2') + Tx(195, 296, 'group without puck 2', 'dim') + Tx(485, 296, 'group without puck 1', 'dim');
    s += Tx(340, 354, 'no puck in both groups', 'big') + Tx(340, 390, 'nothing carries the colour across', 'dim');
    return s;
  }

  /* ---------- VI.3 · two sliding log scales ---------- */
  function lx(v) { return 40 + 300 * Math.log10(v); }
  function rules(a, b, opt) {
    var o = opt || {}, s = '', off = lx(a) - 40;
    s += Tx(340, 44, o.head || 'slide, then read straight down', 'big');
    var top = R(lx(1) + off - 14, 108, 328, 74, 'rule top', 8);
    [1, 2, 3, 4, 5, 6, 8, 10].forEach(function (v) { top += L(lx(v) + off, 156, lx(v) + off, 182, 'tick') + Tx(lx(v) + off, 144, String(v)); });
    s += top + R(20, 186, 640, 74, 'rule', 8);
    [1, 2, 3, 4, 5, 6, 8, 10, 20, 30, 40, 50, 60, 80, 100].forEach(function (v) { s += L(lx(v), 186, lx(v), 212, 'tick') + Tx(lx(v), 244, String(v)); });
    var cur = lx(a) + lx(b) - 40;
    s += L(cur, 96, cur, 276, 'cursor') + Tx(Math.max(70, Math.min(610, cur)), 302, o.ask ? '?' : fx(Math.round(a * b * 100) / 100), 'big');
    s += Tx(340, 340, 'top 1 sits over ' + fx(a) + '; cursor at ' + fx(b) + ' on top', 'dim');
    s += Tx(340, 380, o.foot || 'lengths add: log ' + fx(a) + ' + log ' + fx(b), 'dim');
    return s;
  }
  function addbars(m, n) {
    var s = Tx(340, 46, 'log base 2: lengths are exponents', 'big'), u = 46, i;
    function bar(y, from, len, cls, label) { return (len ? R(50 + from * u, y, len * u, 52, 'ftile ' + cls, 6) : '') + Tx(50 + from * u + Math.max(len * u, 60) / 2, y + 34, label); }
    s += bar(84, 0, m, 'up', String(m)) + bar(150, m, n, 'down', String(n)) + bar(230, 0, m + n, 'sum', String(m + n));
    for (i = 0; i <= 12; i++) s += L(50 + i * u, 292, 50 + i * u, 304, 'axis') + (i % 2 ? '' : Tx(50 + i * u, 332, String(i), 'dim'));
    s += L(50, 298, 602, 298, 'axis') + Tx(340, 382, big(Math.pow(2, m)) + ' × ' + big(Math.pow(2, n)) + ' = ' + big(Math.pow(2, m + n)), 'big');
    return s;
  }

  /* ---------- VI.4 · a curve, its twin and the mirror y = x (equal units on both axes) ---------- */
  var LO = -3.5, HI = 9, U = 370 / 12.5;
  function X(v) { return 15 + (v - LO) * U; }
  function Y(v) { return 385 - (v - LO) * U; }
  function curve(f, a, b, swap, c) {
    var runs = [], run = [], i, N = 240;
    for (i = 0; i <= N; i++) {
      var x = a + (b - a) * i / N, y = f(x), px = swap ? y : x, py = swap ? x : y;
      if (px >= LO && px <= HI && py >= LO && py <= HI) run.push([X(px), Y(py)]); else if (run.length) { runs.push(run); run = []; }
    }
    if (run.length) runs.push(run);
    return runs.map(function (r) { return path(r, c); }).join('');
  }
  var FNS = {
    exp: { f: function (x, b) { return Math.pow(b, x); }, from: -3.5, name: 'y = 2 to the x' },
    sq: { f: function (x) { return x * x; }, from: -3, name: 'y = x squared' },
    half: { f: function (x) { return x * x; }, from: 0, name: 'x squared, x ≥ 0' },
    line: { f: function (x) { return 3 * x - 4; }, from: -3.5, name: 'y = 3x − 4' }
  };
  function mirror(o) {
    var kind = o.kind || 'exp', b = o.base || 2, d = FNS[kind], f = function (x) { return d.f(x, b); }, s = R(15, 15, 370, 370, 'plate', 4), i;
    for (i = -3; i <= 9; i++) s += L(X(i), 15, X(i), 385, i ? 'grid' : 'axis') + L(15, Y(i), 385, Y(i), i ? 'grid' : 'axis');
    s += L(X(LO), Y(LO), X(HI), Y(HI), 'mline') + curve(f, d.from, HI, false, 'curve') + curve(f, d.from, HI, true, kind === 'sq' ? 'twin warn' : 'twin');
    if (o.x !== undefined && o.x !== null) {
      var y = f(o.x);
      if (y >= LO && y <= HI) {
        s += L(X(o.x), Y(y), X(y), Y(o.x), 'link') + dot([X((o.x + y) / 2), Y((o.x + y) / 2)], 4, 'pin2') + dot([X(o.x), Y(y)], 8) + dot([X(y), Y(o.x)], 8, 'pin2') + C(X(o.x), Y(y), 24, 'grab handle');
        if (kind === 'sq' && o.x) s += dot([X(y), Y(-o.x)], 8, 'pin2') + L(X(y), Y(o.x), X(y), Y(-o.x), 'strike');
      }
    }
    if (!o.bare) {
      var pt = function (p, q) { return '(' + fx(Math.round(p * 100) / 100) + ', ' + fx(Math.round(q * 100) / 100) + ')'; };
      s += R(400, 15, 268, 370, 'plate', 12) + Tx(534, 56, o.title || (kind === 'exp' && b !== 2 ? 'base ' + fx(b) : d.name), 'big');
      s += Tx(534, 104, 'gold: the machine', 'dim') + Tx(534, 134, 'cyan: the undo', 'dim') + Tx(534, 164, 'dashed: y = x', 'dim');
      if (o.x !== undefined && o.x !== null) s += Tx(534, 222, 'on the machine', 'dim') + Tx(534, 256, pt(o.x, f(o.x)), 'big') + Tx(534, 304, 'on the twin', 'dim') + Tx(534, 338, o.ask ? '( ?, ? )' : pt(f(o.x), o.x), 'big');
      s += Tx(534, 372, o.note || '', 'dim');
    }
    return s;
  }

  /* ---------- VI.5 · steady against doubling ---------- */
  function race(o) {
    var D = o.days || 10, d = o.d, A = o.steady, B = o.dbl, s = '', i, max = o.max || Math.max(A(D), B(D));
    var px = function (k) { return 60 + 340 * k / D; }, py = function (v) { return 340 - 270 * Math.min(v, max) / max; };
    s += L(60, 340, 408, 340, 'axis') + L(60, 56, 60, 340, 'axis');
    var a = [], b = [];
    for (i = 0; i <= D * 4; i++) { var k = i / 4; a.push([px(k), py(A(k))]); if (B(k) <= max) b.push([px(k), py(B(k))]); }
    s += path(a, 'twin') + path(b, 'curve');
    for (i = 0; i <= D; i += D > 10 ? 2 : 1) s += Tx(px(i), 368, String(i), 'dim');
    s += L(px(d), 60, px(d), 340, 'cursor') + dot([px(d), py(A(d))], 7, 'pin2') + (B(d) <= max ? dot([px(d), py(B(d))], 7) : '');
    s += C(px(d), 340, 22, 'grab handle');
    var va = A(d), vb = B(d);
    s += R(422, 56, 246, 284, 'plate', 12) + Tx(545, 96, 'day ' + d, 'big') + Tx(545, 144, 'steady (cyan)', 'dim') + Tx(545, 180, o.ask ? '?' : big(va), 'big') +
      Tx(545, 232, 'doubling (gold)', 'dim') + Tx(545, 268, o.ask ? '?' : big(vb), 'big') + Tx(545, 320, o.ask ? 'who leads?' : vb > va ? 'doubling leads' : vb === va ? 'level' : 'steady leads', 'dim');
    s += Tx(234, 40, o.head || 'views by day', 'big');
    return s;
  }
  function towers(d, A, B) {
    var s = Tx(340, 44, 'day ' + d, 'big'), max = Math.max(A(d), B(d));
    [[190, A(d), 'ftile down', 'steady'], [390, B(d), 'ftile up', 'doubling']].forEach(function (t) {
      var h = Math.max(6, 250 * t[1] / max), y = 330 - h, i;
      s += R(t[0], y, 100, h, t[2], 4);
      for (i = 22; i < h; i += 22) s += L(t[0], 330 - i, t[0] + 100, 330 - i, 'grid');
      s += Tx(t[0] + 50, y - 10, big(t[1])) + Tx(t[0] + 50, 364, t[3], 'dim');
    });
    return s + L(60, 330, 620, 330, 'axis');
  }

  /* ---------- painted-slot stand-ins and lesson plates: 680 x 510 ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function shift(y, s) { return '<g transform="translate(0 ' + y + ')">' + s.replace(/<circle[^>]*class="grab handle"[^>]*\/>/g, '') + '</g>'; }
  function card(y, t, d) { return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, t, 'big') + Tx(340, y + 74, d, 'dim'); }
  function plate(t, b, fig) { return function () { return cap(t, b) + shift(62, fig()); }; }
  function cards(t, b, list) { return function () { return cap(t, b) + list.map(function (c, i) { return card(78 + i * 126, c[0], c[1]); }).join(''); }; }
  /* columns drawn to true proportion: each is exactly twice the one before */
  function bars(x, y, w, h, n) {
    var s = '', i, step = w / n;
    for (i = 0; i < n; i++) { var tall = h / Math.pow(2, n - 1 - i); s += R(x + i * step + 3, y - tall, step - 6, tall, i === n - 1 ? 'sq now' : 'sq full', 2); }
    return s + L(x, y, x + w, y, 'axis');
  }
  function sack() {
    return board(20, { bare: true }) + R(326, 56, 342, 288, 'plate', 12) + Tx(497, 104, 'one big sack', 'big') + Tx(497, 144, 'about a million grains', 'dim') +
      Tx(497, 214, 'squares 1 to 20', 'dim') + Tx(497, 254, total(20), 'big') + Tx(497, 312, 'empty by square 20', 'dim');
  }
  function flood() {
    var s = bars(40, 330, 600, 260, 8), i;
    for (i = 0; i < 8; i++) s += Tx(40 + i * 75 + 37, 362, String(57 + i), 'dim');
    return s + Tx(230, 70, 'square 64 alone', 'big') + Tx(230, 112, grains(64), 'mono') + Tx(230, 150, 'grains', 'dim');
  }
  function crank(n) {
    var s = R(150, 80, 380, 200, 'plate', 20);
    for (var i = 0; i < 4; i++) s += R(178 + i * 84, 130, 72, 100, 'ftile sum', 8) + Tx(214 + i * 84, 196, String(n)[i] || '0', 'huge');
    return s + C(560, 180, 30, 'chalk') + L(560, 180, 596, 144, 'gold') + dot([596, 144], 12) + Tx(340, 330, 'one turn, one doubling', 'dim') + Tx(340, 116, 'crank counter', 'dim');
  }
  var st = function (d) { return 50000 + 1000 * d; }, db = function (d) { return Math.round(100 * Math.pow(2, d)); };
  var PLATES = {
    opening: plate('The Undo Machine', 'Doubling gets out of hand', function () { return board(64, { note: 'the last square' }); }),
    closing: plate('Every machine that can be undone', 'Next shelf: clock codes', function () { return mirror({ x: 3, note: 'run it backwards' }); }),
    f1p1: plate('One sack for 64 squares?', 'Kit’s order for the whole board', sack),
    f1p2: plate('Grains, doubling', '1, 2, 4, 8 and onward', function () { return board(12, {}); }),
    f1p3: plate('The last squares bury the hall', 'Square 64 alone', flood),
    f1p4: plate('Count the factors', 'Not the grains', function () { return crank('1024'); }),
    h1: cards('LEGEND: the inventor and the king', 'Old story, many versions', [['One grain, then two, then four', 'the asked reward, square by square'], ['Ibn Khallikan, 1256', 'among the best-known early written versions'], ['Stamp: LEGEND', 'the arithmetic is true; the king is unproven']]),
    f2p1: plate('A long brass run', 'Twenty dominoes, one claim each', function () { return dominoes({ base: false, step: true, head: 'a domino run' }); }),
    f2p2: plate('The first one must fall', 'That is the base case', function () { return dominoes({ base: true, step: true, fallen: 1, head: 'place the first tile' }); }),
    f2p3: plate('One gap, everything stops', 'The step must hold at every link', function () { return dominoes({ base: true, step: true, fallen: 7, cut: 7, head: 'one broken link' }); }),
    f2p4: plate('Two pucks, two colours', 'The famous broken proof', pucks),
    h2: cards('Who spelled out induction?', 'A method with a slow birth', [['Francesco Maurolico, 1575', 'the first n odd numbers make n squared'], ['Blaise Pascal, about 1654', 'spells out the base case and the step'], ['Augustus De Morgan, 1838', 'names it “mathematical induction”']]),
    f3p1: plate('Two long brass rules', 'Marked by exponent, not by size', function () { return rules(1, 1, { head: 'two rules, not yet slid', foot: 'equal ratios take equal lengths' }); }),
    f3p2: plate('Endless paper', '2,048 × 4,096 by hand', function () { return addbars(3, 4); }),
    f3p3: plate('The rules click into line', '2 and 3 line up over 6', function () { return rules(2, 3, {}); }),
    f3p4: plate('A scale worth admiring', 'The gaps shrink as numbers grow', function () { return rules(1, 8, { head: 'one decade, then the next' }); }),
    h3: cards('Multiplying turned into adding', 'Edinburgh and beyond', [['John Napier, 1614', 'publishes logarithm tables after some twenty years'], ['Henry Briggs, 1615', 'rides to meet him; they move to base 10'], ['Jost Bürgi, 1620', 'a clockmaker publishes a similar idea']]),
    f4p1: plate('A mirror on the floor', 'The diagonal y = x', function () { return mirror({ title: 'the chalk mirror' }); }),
    f4p2: plate('Run it forward', 'A token goes in at 2, comes out at 4', function () { return mirror({ x: 2 }); }),
    f4p3: plate('Run it backward', 'Coordinates swap', function () { return mirror({ x: 3, note: 'log: 8 back to 3' }); }),
    f4p4: plate('The jammed lever', 'Two tokens, one slot', function () { return mirror({ kind: 'sq', x: 2, note: '2 and −2 both give 4' }); }),
    h4: cards('A clockmaker’s tables', 'The same idea, found twice', [['Jost Bürgi', 'Swiss clockmaker and instrument builder'], ['His progress table', 'pairs a counting list with a growing list'], ['Published 1620', 'six years after Napier']]),
    f5p1: plate('Two score towers', 'Day 0: 50,000 against 100', function () { return towers(0, st, db); }),
    f5p2: plate('The doubling tower shoots past', 'Day 12', function () { return towers(12, st, db); }),
    f5p3: plate('A day-counter wheel', 'Scrub the days, watch the gap', function () { return race({ d: 8, steady: st, dbl: db, days: 10 }); }),
    f5p4: plate('A chart-shaped blank plate', 'Waiting for your proof', function () { return race({ d: 0, steady: st, dbl: db, days: 10, ask: true, head: 'pin your claim' }); }),
    h5: cards('Tables at work', 'Ledgers and orbits', [['Traders and astronomers', 'long multiplications become additions'], ['Kepler, 1627', 'his Rudolphine Tables lean on logarithms'], ['For some 350 years', 'the slide rule rides in engineers’ pockets']])
  };

  /* ---------- fingerprints: 200 x 150 ---------- */
  function inner(k) {
    var s = '', i;
    if (k === 1) return bars(14, 132, 172, 114, 7);
    if (k === 2) { for (i = 0; i < 6; i++) s += R(24 + i * 29, 66, 11, 66, i ? 'dom' : 'dom first', 3) + (i < 5 ? P('M' + (33 + i * 29) + ' 46h18l-6 -5m6 5l-6 5', 'link') : ''); return s + L(14, 132, 190, 132, 'axis'); }
    if (k === 3) { s = R(46, 40, 130, 32, 'rule top', 4) + R(16, 74, 168, 32, 'rule', 4); [0, 0.3, 0.48, 0.6, 0.7, 1].forEach(function (v) { s += L(52 + v * 116, 56, 52 + v * 116, 72, 'tick') + L(24 + v * 150, 74, 24 + v * 150, 92, 'tick'); }); return s + L(122, 26, 122, 124, 'cursor'); }
    if (k === 4) { var a = [], b = []; for (i = 0; i <= 40; i++) { var x = -2 + i * 0.12, y = Math.pow(2, x), q = function (u, v) { return [66 + u * 20, 96 - v * 20]; }; if (y <= 4.6) { a.push(q(x, y)); b.push(q(y, x)); } } return L(16, 146, 156, 6, 'mline') + path(a, 'curve') + path(b, 'twin'); }
    var c = [], d = []; for (i = 0; i <= 40; i++) { var t = i / 4; c.push([20 + t * 16, 108 - t * 4]); if (t <= 7.4) d.push([20 + t * 16, 134 - Math.pow(2, t) * 0.75]); } return L(20, 134, 190, 134, 'axis') + L(20, 12, 20, 134, 'axis') + path(c, 'twin') + path(d, 'curve');
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH6_ART = {
    fig: { R: R, L: L, C: C, P: P, Tx: Tx, svg: svg, fx: fx, big: big, grains: grains, total: total, board: board, factors: factors, dominoes: dominoes, stair: stair, pucks: pucks, rules: rules, addbars: addbars, mirror: mirror, race: race, towers: towers, X: X, Y: Y, LO: LO, U: U },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson VI.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) {
      var s = R(1, 1, 334, 250, 'backdrop', 8) + bars(24, 222, 288, 184, 8), i;
      for (i = 0; i < 8; i++) s += Tx(24 + i * 36 + 18, 244, String(Math.pow(2, i)), 'dim');
      s += Tx(120, 56, '1, 2, 4, 8 …', 'big') + Tx(120, 92, 'how to undo it?', 'dim');
      return wrap(336, 252, [336, 252], alt, s);
    }
  };
})(window);
