/* The Proof Foundry · Shelf II coded plates (M6a): exact Chalk & Brass SVG diagrams that hold the picture slots
   until the painted M6b panels arrive. No figures of people, no cartoons: only geometry, numbers and lines.
   TPF_CH2_ART.plate(id, alt) -> 680x510 svg; .thumb(k) -> 200x150 fingerprint without text. */
(function (g) {
  'use strict';
  function n2(v) { return Math.round(v * 100) / 100; }
  function el(name, a, text) {
    var s = '<' + name;
    Object.keys(a).forEach(function (k) { s += ' ' + k + '="' + (typeof a[k] === 'number' ? n2(a[k]) : a[k]) + '"'; });
    return s + (text === undefined ? '/>' : '>' + text + '</' + name + '>');
  }
  function R(x, y, w, h, c, extra) { var a = { x: x, y: y, width: w, height: h, 'class': c }; if (extra) a.rx = extra; return el('rect', a); }
  function L(x1, y1, x2, y2, c) { return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': c || 'chalk' }); }
  function C(x, y, r, c) { return el('circle', { cx: x, cy: y, r: r, 'class': c }); }
  function P(d, c) { return el('path', { d: d, 'class': c }); }
  function Tx(x, y, s, c, anchor) { return el('text', { x: x, y: y, 'class': c || '', 'text-anchor': anchor || 'middle' }, s); }
  function arrow(x1, y1, x2, y2, c) {
    var a = Math.atan2(y2 - y1, x2 - x1), h = 12;
    return L(x1, y1, x2, y2, c) + P('M' + n2(x2 - h * Math.cos(a - 0.45)) + ' ' + n2(y2 - h * Math.sin(a - 0.45)) + 'L' + n2(x2) + ' ' + n2(y2) + 'L' + n2(x2 - h * Math.cos(a + 0.45)) + ' ' + n2(y2 - h * Math.sin(a + 0.45)), c);
  }
  function graph(f, x0, x1, sx, sy, c, clipTop, clipBot) {
    var d = '', pen = false;
    for (var i = 0; i <= 160; i++) {
      var x = x0 + (x1 - x0) * i / 160, X = sx(x), Y = sy(f(x));
      if ((clipTop != null && Y < clipTop) || (clipBot != null && Y > clipBot)) { pen = false; continue; }
      d += (pen ? 'L' : 'M') + n2(X) + ' ' + n2(Y); pen = true;
    }
    return P(d, c);
  }
  function square(x, y, a, b, labels) {
    var s = R(x, y, a, a, 'a1') + R(x + a, y, b, a, 'a4f') + R(x, y + a, a, b, 'a4f') + R(x + a, y + a, b, b, 'a3') + R(x, y, a + b, a + b, 'frame');
    if (labels) s += Tx(x + a / 2, y + a / 2 + 9, 'a²', 'big') + Tx(x + a + b / 2, y + a / 2 + 9, 'ab', 'onbrass') + Tx(x + a / 2, y + a + b / 2 + 9, 'ab', 'onbrass') + Tx(x + a + b / 2, y + a + b / 2 + 9, 'b²', 'big') +
      Tx(x + a / 2, y - 14, 'a') + Tx(x + a + b / 2, y - 14, 'b') + Tx(x - 18, y + a / 2 + 7, 'a') + Tx(x - 18, y + a + b / 2 + 7, 'b');
    return s;
  }
  function pinwheel(x, y, a, b, labels) {
    var s = R(x, y, a, b, 'a4f') + R(x + a, y, b, a, 'a2') + R(x + b, y + a, a, b, 'a4f') + R(x, y + b, b, a, 'a2') + R(x + b, y + b, a - b, a - b, 'hole') + R(x, y, a + b, a + b, 'frame');
    if (labels) s += Tx(x + a / 2, y + b / 2 + 7, 'ab', 'onbrass') + Tx(x + a + b / 2, y + a / 2 + 7, 'ab') + Tx(x + b + a / 2, y + a + b / 2 + 7, 'ab', 'onbrass') + Tx(x + b / 2, y + b + a / 2 + 7, 'ab') + Tx(x + (a + b) / 2, y + (a + b) / 2 + 7, '(a−b)²');
    return s;
  }
  function missingCorner(x, y, s0, w, labels) {
    var s = R(x, y, s0, s0, 'a1') + R(x + s0, y, w, s0, 'a4f') + R(x, y + s0, s0, w, 'a4f') + R(x + s0, y + s0, w, w, 'corner');
    if (labels) s += Tx(x + s0 / 2, y + s0 / 2 + 9, 'x²', 'big') + Tx(x + s0 + w / 2, y + s0 / 2 + 7, '5x', 'onbrass') + Tx(x + s0 / 2, y + s0 + w / 2 + 7, '5x', 'onbrass') + Tx(x + s0 + w / 2, y + s0 + w / 2 + 7, '?', 'big') +
      Tx(x + s0 / 2, y - 14, 'x') + Tx(x + s0 + w / 2, y - 14, '5');
    return s;
  }
  function bridge(lit) {
    var s = R(20, 300, 150, 150, 'rock') + R(510, 300, 150, 150, lit ? 'rock lit' : 'rock');
    for (var i = 0; i < 10; i++) s += R(172 + i * 34, 290 - Math.sin((i + 0.5) / 10 * Math.PI) * -46, 30, 14, 'a4f', 3);
    s += P('M170 286 Q340 190 510 286', 'gold');
    s += el('ellipse', { cx: 340, cy: 340, rx: 165, ry: 92, 'class': 'fog' }) + el('ellipse', { cx: 300, cy: 318, rx: 110, ry: 56, 'class': 'fog' }) + el('ellipse', { cx: 395, cy: 358, rx: 105, ry: 52, 'class': 'fog' });
    return s;
  }
  function scoreboard(open) {
    var s = R(90, 70, 500, 370, 'plate', 16) + R(112, 92, 456, 100, 'cell0', 8) + Tx(340, 152, 'p(x) = x³ − 4x² − 7x + 10', 'big');
    if (!open) {
      [0, 1, 2].forEach(function (i) { var cx = 210 + i * 130; s += C(cx, 280, 46, 'rim') + Tx(cx, 292, '?', 'huge'); });
      s += R(290, 370, 100, 48, 'a4f', 8) + P('M308 370v-16a32 32 0 0 1 64 0v16', 'gold') + C(340, 394, 8, 'hole');
    } else {
      s += L(130, 300, 550, 300, 'axis') + graph(function (t) { return (t + 1.7) * (t - 0.4) * (t - 2.1); }, -2.3, 2.6, function (x) { return 340 + x * 80; }, function (y) { return 300 - y * 18; }, 'gold', 200, 420);
      [-1.7, 0.4, 2.1].forEach(function (x) { s += C(340 + x * 80, 300, 16, 'halo') + C(340 + x * 80, 300, 8, 'pin'); });
    }
    return s;
  }
  var PLATES = {
    o: function () {
      return Tx(340, 46, 'SHELF II · ALGEBRA YOU CAN SEE', 'big') + square(208, 116, 190, 90, true) + Tx(340, 448, 'al-jabr: restoring a broken part') + Tx(340, 486, 'Formulas are pictures, not spells.', 'dim');
    },
    c: function () {
      var s = Tx(340, 50, 'Five pictures on the shelf', 'big');
      [[1, 40, 90], [2, 250, 90], [3, 460, 90], [4, 145, 290], [5, 355, 290]].forEach(function (p) {
        s += R(p[1], p[2], 180, 135, 'plate', 10) + '<g transform="translate(' + p[1] + ' ' + p[2] + ') scale(0.9)">' + inner(p[0]) + '</g>' + Tx(p[1] + 90, p[2] + 166, 'II.' + p[0]);
      });
      return s;
    },
    f1p1: function () {
      return Tx(340, 46, 'The riser grows by b on each side', 'big') + R(180, 110, 220, 220, 'a1') + R(400, 110, 90, 220, 'bare') + R(180, 330, 220, 90, 'bare') + R(400, 330, 90, 90, 'a3') + R(180, 110, 310, 310, 'frame') +
        Tx(290, 229, 'old riser a²', 'big') + Tx(445, 229, 'bare', 'bad') + Tx(290, 383, 'bare', 'bad') + Tx(445, 383, 'b²') + Tx(290, 92, 'a') + Tx(445, 92, 'b') + Tx(340, 474, 'Kit ordered a² + b² of flooring', 'dim');
    },
    f1p2: function () { return Tx(340, 46, 'Four tiles, no gaps', 'big') + square(206, 104, 200, 100, true) + Tx(340, 470, '(a + b)² = a² + 2ab + b²', 'mono'); },
    f1p3: function () {
      return Tx(340, 46, 'Synthetic ice: cut a strip, slide it', 'big') + R(60, 110, 240, 210, 'a1') + R(60, 320, 210, 30, 'a4f') + R(270, 320, 30, 30, 'hole') + Tx(180, 98, 'a') + Tx(180, 392, 'a² − b²') +
        arrow(312, 220, 368, 220, 'gold') + R(380, 140, 240, 180, 'a1') + R(620, 140, 30, 180, 'a4f') + Tx(515, 126, 'a + b') + Tx(515, 362, '(a − b)(a + b)') + Tx(340, 462, '49 × 51 = 50² − 1²', 'huge');
    },
    f1p4: function () {
      return Tx(340, 46, 'A chant is not a proof', 'big') + P('M120 110H360L330 190L385 250L345 330L370 390H120Z', 'brassplate') + P('M386 114H560V388H398L374 332L412 250L358 188Z', 'brassplate') +
        Tx(232, 190, 'first', 'onbrass') + Tx(232, 250, 'outer', 'onbrass') + Tx(486, 190, 'inner', 'onbrass') + Tx(486, 250, 'last', 'onbrass') +
        P('M420 408l34 8l-14 26z M300 420l24 -6l-4 24z M500 430l20 12l-28 10z', 'a4f') + Tx(340, 490, 'Iris: “Why?”', 'iris');
    },
    f1h: function () {
      var s = Tx(340, 46, 'House of Wisdom, Baghdad', 'big');
      [0, 1, 2, 3].forEach(function (i) { var x = 60 + i * 140; s += P('M' + x + ' 390V210a70 70 0 0 1 140 0V390', 'gold') + P('M' + (x + 24) + ' 390V222a46 46 0 0 1 92 0V390', 'axis'); });
      return s + L(40, 390, 640, 390, 'gold') + R(230, 300, 220, 66, 'parch', 4) + C(230, 333, 34, 'parchroll') + C(450, 333, 34, 'parchroll') + Tx(340, 440, 'about 820 CE: a book named al-jabr') + Tx(340, 480, 'no x yet, only sentences and squares', 'dim');
    },
    f2p1: function () {
      return Tx(340, 46, 'A riddle with no x in it', 'big') + R(110, 130, 460, 240, 'parch', 6) + C(110, 250, 42, 'parchroll') + C(570, 250, 42, 'parchroll') +
        Tx(340, 214, '“A square and ten', 'ink') + Tx(340, 260, 'of its roots', 'ink') + Tx(340, 306, 'make thirty-nine.”', 'ink') + Tx(340, 446, 'What is the root?', 'dim');
    },
    f2p2: function () { return Tx(340, 46, 'One square, two strips, one hole', 'big') + missingCorner(190, 110, 210, 90, true) + Tx(340, 466, 'the shaded L has area 39', 'mono'); },
    f2p3: function () {
      return Tx(340, 46, 'The last brass tile', 'big') + missingCorner(160, 130, 190, 90, false) + R(510, 120, 90, 90, 'a4f') + Tx(555, 174, '5×5', 'onbrass') + arrow(508, 210, 442, 320, 'gold') +
        Tx(255, 234, 'x²', 'big') + Tx(340, 462, 'Fill the corner and the picture is a square', 'dim');
    },
    f2p4: function () {
      var sx = function (t) { return 90 + t * 320; }, sy = function (h) { return 400 - h * 88; };
      return Tx(340, 46, 'Over the glass', 'big') + arrow(90, 400, 640, 400, 'axis') + arrow(90, 400, 90, 80, 'axis') + L(90, sy(2.4), 620, sy(2.4), 'glassline') + Tx(620, sy(2.4) - 12, 'glass 2.4 m', '', 'end') +
        graph(function (t) { return 8 * t - 5 * t * t; }, 0, 1.6, sx, sy, 'gold') + C(sx(0), sy(0), 10, 'puck') + Tx(112, 92, 'h', '', 'start') + Tx(640, 432, 't', '', 'end') + Tx(340, 470, 'h = 8t − 5t²', 'mono');
    },
    f2h: function () {
      var x = 160, w = 50, ox = 210, oy = 110;
      return Tx(340, 46, 'His second picture: four strips', 'big') + R(ox + w, oy + w, x, x, 'a1') + R(ox + w, oy, x, w, 'a4f') + R(ox + w, oy + w + x, x, w, 'a4f') + R(ox, oy + w, w, x, 'a4f') + R(ox + w + x, oy + w, w, x, 'a4f') +
        [[0, 0], [1, 0], [0, 1], [1, 1]].map(function (c) { return R(ox + c[0] * (w + x), oy + c[1] * (w + x), w, w, 'corner'); }).join('') + Tx(340, oy + w + x / 2 + 9, 'x²', 'big') +
        Tx(340, 420, 'ten roots cut into four strips, each 2½ wide', 'dim') + Tx(340, 466, 'fill the four corners', 'mono');
    },
    f3p1: function () {
      var X = function (v) { return 340 + v * 50; };
      var s = Tx(340, 46, 'Kit keeps the arrow', 'big') + arrow(40, 250, 650, 250, 'axis');
      for (var i = -5; i <= 5; i++) s += L(X(i), 242, X(i), 258, 'axis') + Tx(X(i), 288, String(i).replace('-', '−'), 'dim');
      return s + C(X(3), 250, 10, 'pin') + C(X(5), 250, 10, 'pin') + Tx(340, 140, '3 < 5', 'huge') + R(190, 340, 300, 96, 'plate', 10) + Tx(340, 400, '−3 < −5 ?', 'huge') + Tx(340, 478, 'Where do −3 and −5 really sit?', 'dim');
    },
    f3p2: function () {
      var X = function (v) { return 340 + v * 52; };
      var s = Tx(340, 46, '×(−1) is a mirror at zero', 'big') + arrow(40, 290, 650, 290, 'axis') + L(340, 100, 340, 340, 'glassline');
      for (var i = -5; i <= 5; i++) s += L(X(i), 282, X(i), 298, 'axis') + Tx(X(i), 328, String(i).replace('-', '−'), 'dim');
      s += P('M' + X(3) + ' 278Q340 130 ' + X(-3) + ' 278', 'gold') + P('M' + X(5) + ' 278Q340 40 ' + X(-5) + ' 278', 'chalk');
      return s + C(X(3), 290, 11, 'pin') + C(X(5), 290, 11, 'pin2') + C(X(-3), 290, 11, 'pin') + C(X(-5), 290, 11, 'pin2') + Tx(340, 420, '3 < 5  becomes  −3 > −5', 'huge');
    },
    f3p3: function () {
      return Tx(340, 46, '40 m of boards, one free wall', 'big') + R(100, 100, 480, 34, 'rock') + Tx(340, 124, 'WALL') + R(180, 134, 320, 220, 'a2') + P('M180 134V354H500V134', 'gold') +
        Tx(156, 252, 'x', 'big') + Tx(524, 252, 'x', 'big') + Tx(340, 392, '40 − 2x', 'big') + Tx(340, 252, 'practice pen') + Tx(340, 462, 'Three sides use all 40 m. Which shape holds most?', 'dim');
    },
    f3p4: function () {
      var s = Tx(340, 46, 'Pace it, then prove it', 'big') + R(80, 100, 520, 30, 'rock') + R(130, 130, 420, 250, 'a1') + P('M130 130V380H550V130', 'gold');
      for (var i = 1; i < 20; i++) s += L(130 + i * 21, 388, 130 + i * 21, i % 5 ? 402 : 414, 'axis');
      for (var j = 1; j < 12; j++) s += L(108, 130 + j * 21, j % 5 ? 120 : 102, 130 + j * 21, 'axis');
      return s + L(130, 130, 550, 380, 'chord') + Tx(340, 276, 'area = x(40 − 2x)', 'big') + Tx(340, 470, 'A measuring cord finds numbers. A square finds the best.', 'dim');
    },
    f3h: function () { return Tx(340, 46, 'Four tiles on a table', 'big') + pinwheel(200, 90, 190, 90, true) + Tx(340, 430, '(a + b)² − 4ab = (a − b)²', 'mono') + Tx(340, 474, 'a square is never negative', 'dim'); },
    f4p1: function () { return Tx(340, 46, 'The Zero-Divider’s lock', 'big') + scoreboard(false) + Tx(340, 486, 'Three secret numbers read zero', 'dim'); },
    f4p2: function () {
      var s = Tx(340, 46, 'Turn the wheels', 'big') + Tx(340, 100, 'try x, read p(x)', 'dim');
      [0, 1, 2].forEach(function (i) {
        var cx = 130 + i * 210, cy = 260; s += C(cx, cy, 92, 'rim') + C(cx, cy, 62, 'plate') + Tx(cx, cy + 18, ['r', 's', 't'][i], 'huge') + P('M' + (cx - 12) + ' ' + (cy - 116) + 'h24l-12 22z', 'a4f');
        for (var k = 0; k < 16; k++) { var a = k * Math.PI / 8; s += L(cx + 68 * Math.cos(a), cy + 68 * Math.sin(a), cx + 84 * Math.cos(a), cy + 84 * Math.sin(a), 'axis'); }
      });
      return s + Tx(340, 440, 'a root r turns (x − r) into a factor', 'mono');
    },
    f4p3: function () { return Tx(340, 46, 'The board springs open', 'big') + scoreboard(true) + Tx(340, 486, 'Three pins where the curve meets zero', 'dim'); },
    f4p4: function () {
      return Tx(340, 46, 'What the coefficients already knew', 'big') + R(90, 110, 500, 300, 'brassplate', 14) + Tx(340, 190, 'x² + Bx + C', 'onbrass big') + Tx(340, 260, '= (x − r)(x − s)', 'onbrass big') + R(150, 300, 160, 70, 'cell0', 8) + R(370, 300, 160, 70, 'cell0', 8) +
        Tx(230, 344, 'r + s = ?') + Tx(450, 344, 'r · s = ?') + Tx(340, 466, 'Expand it and compare', 'dim');
    },
    f4h: function () {
      return Tx(340, 46, 'François Viète, 1590s', 'big') + R(100, 100, 480, 320, 'parch', 8) + Tx(340, 168, 'unknowns: vowels', 'ink') + Tx(340, 224, 'A  E  I  O  U', 'ink huge') + L(160, 258, 520, 258, 'inkline') + Tx(340, 312, 'knowns: consonants', 'ink') + Tx(340, 368, 'B  C  D  F  G', 'ink huge') + Tx(340, 470, 'Now one line can speak of every equation', 'dim');
    },
    f5p1: function () {
      var s = Tx(340, 46, 'Sealed envelopes', 'big') + L(50, 300, 630, 300, 'gold');
      [['1535', 'duel'], ['1539', 'oath'], ['1545', 'book'], ['1548', 'contest'], ['1572', 'Bombelli']].forEach(function (e, i) {
        var x = 82 + i * 129; s += C(x, 300, 9, 'pin') + R(x - 52, 160, 104, 72, 'parch', 4) + P('M' + (x - 52) + ' 162L' + x + ' 204L' + (x + 52) + ' 162', 'inkline') + C(x, 204, 12, 'seal') + L(x, 232, x, 292, 'axis') + Tx(x, 346, e[0], 'mono') + Tx(x, 384, e[1], 'dim');
      });
      return s + Tx(340, 462, 'Who knew the method, and who had promised what?', 'dim');
    },
    f5p2: function () { return Tx(340, 46, 'x³ = 15x + 4', 'huge') + Tx(340, 100, 'the answer 4 is on the far side', 'dim') + bridge(false) + Tx(95, 380, 'cubic') + Tx(585, 380, 'x = ?') + Tx(340, 482, 'The planks vanish into indigo fog', 'dim'); },
    f5p3: function () { return Tx(340, 46, 'The impossible step', 'big') + bridge(false) + Tx(340, 130, '√(−121)', 'huge') + arrow(340, 150, 340, 224, 'gold') + Tx(95, 380, 'cubic') + Tx(340, 482, 'Bombelli: keep the rules, keep walking', 'dim'); },
    f5p4: function () { return Tx(340, 46, 'Solid ground again', 'big') + bridge(true) + Tx(585, 260, 'x = 4', 'huge') + Tx(340, 130, '(2 + i) + (2 − i) = 4', 'mono') + Tx(95, 380, 'cubic') + Tx(340, 482, 'The fog was on the way, not in the answer', 'dim'); },
    f5h: function () {
      var s = Tx(340, 46, 'Milan, 1548: a public contest', 'big') + P('M70 120L340 80L610 120', 'gold') + L(60, 120, 620, 120, 'gold');
      [90, 190, 490, 590].forEach(function (x) { s += R(x - 14, 132, 28, 240, 'rock') + R(x - 24, 124, 48, 10, 'a4f') + R(x - 24, 372, 48, 12, 'a4f'); });
      return s + R(235, 290, 70, 82, 'a1') + R(375, 290, 70, 82, 'a3') + Tx(270, 270, 'T', 'huge') + Tx(410, 270, 'F', 'huge') + L(40, 386, 640, 386, 'gold') + Tx(340, 434, 'Tartaglia faces Ferrari, not Cardano') + Tx(340, 476, 'and leaves before it ends', 'dim');
    }
  };
  /* the five fingerprints, 200 x 150, no lettering */
  function inner(k) {
    if (k === 1) return square(41, 16, 80, 38, false);
    if (k === 2) return missingCorner(46, 19, 78, 34, false);
    if (k === 3) return pinwheel(38, 13, 82, 42, false);
    if (k === 4) {
      var s = L(14, 80, 186, 80, 'axis') + graph(function (t) { return (t + 1.6) * (t - 0.1) * (t - 1.7); }, -2.1, 2.2, function (x) { return 100 + x * 40; }, function (y) { return 80 - y * 16; }, 'gold', 8, 144);
      [-1.6, 0.1, 1.7].forEach(function (x) { s += C(100 + x * 40, 80, 12, 'halo') + C(100 + x * 40, 80, 6, 'pin'); });
      return s;
    }
    return R(8, 90, 42, 44, 'rock') + R(150, 90, 42, 44, 'rock lit') + P('M50 92Q100 20 150 92', 'gold') + el('ellipse', { cx: 100, cy: 78, rx: 40, ry: 30, 'class': 'fog' }) + el('ellipse', { cx: 108, cy: 88, rx: 30, ry: 20, 'class': 'fog' });
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH2_ART = {
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson II.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); }
  };
})(window);
