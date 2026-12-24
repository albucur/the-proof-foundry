/* The Proof Foundry · Shelf II Bench Demos (M6a): one worked sample per lesson, four steps. Not scored. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, el = K.el, svg = K.svg, txt = K.txt, C2 = g.TPF_CH2_KIT;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  function R(x, y, w, hh, c) { return el('rect', { x: x, y: y, width: w, height: hh, 'class': c }); }
  var TITLE = { 1: 'Mental Ice: 103 × 97', 2: 'Six Roots Make Sixteen', 3: 'Flip Check', 4: 'Pick the First Lock', 5: 'A Duel That Behaves' };
  var SAY = {
    1: [[I('103 × 97. No pencil, no phone.'), Me('Both sit 3 from 100.')],
      [Me('Draw a 100 square. Add a strip of 3, remove a strip of 3.'), Kt('So it’s still 10,000!')],
      [Me('Not quite: 100² − 3² = 9,991.'), I('Now show me where the 9 went.')],
      [Me('The little 3 by 3 corner. It never comes back.'), I('Good. Kit, stop ordering flooring.')]],
    2: [[Me('x² + 6x = 16. Six roots: two strips, 3 wide.'), I('And the hole?')],
      [Me('3 by 3. Fill it: add 9 to both sides.')],
      [Me('(x + 3)² = 25, so x + 3 = 5 and x = 2.'), Kt('Done! Vault it!')],
      [I('The tiles forgot one.'), Me('x + 3 = −5 also works. x = −8.')]],
    3: [[Me('7 − 3x ≥ 19. Subtract 7: −3x ≥ 12.')],
      [Me('Divide by −3 and flip: x ≤ −4.'), Kt('I didn’t flip! I got x ≥ −4.')],
      [Me('Test it: −5 gives 22, good. 0 gives 7, no.'), I('Two tests. Cheaper than being wrong.')],
      [Me('Bonus: positives with product 36 sum to at least 12.'), I('Reached where?'), Me('At 6 and 6.')]],
    4: [[Me('p(x) = x³ − 7x + 6. Try x = 1: 1 − 7 + 6 = 0.')],
      [Me('So (x − 1) comes out: x² + x − 6 is left.')],
      [Me('That factors: (x − 2)(x + 3). Roots 1, 2, −3.'), Kt('Any more?'), I('With what fourth bracket?')],
      [Me('They add to 0, matching the missing x² term.'), I('The front of the lock was talking all along.')]],
    5: [[Me('x³ = 6x + 9. So p = 6 and q = 9.')],
      [Me('Under the root: 81/4 − 8 = 49/4. Positive. Lovely.')],
      [Me('Cube roots of 9/2 ± 7/2, so of 8 and of 1: x = 2 + 1 = 3.')],
      [Me('Check: 27 = 18 + 9.'), I('Enjoy it. The next one bites.')]]
  };
  var TEX = {
    1: ['103\\cdot 97=(100+3)(100-3)', '(a+b)(a-b)=a^2-b^2', '100^2-3^2=10000-9=9991', '(n+d)(n-d)=n^2-d^2'],
    2: ['x^2+6x=16', 'x^2+6x+9=16+9', '(x+3)^2=25\\Rightarrow x=2', 'x+3=-5\\Rightarrow x=-8'],
    3: ['7-3x\\ge 19\\iff -3x\\ge 12', 'x\\le -4', '\\begin{gathered}7-3(-5)=22\\\\7-3(0)=7\\end{gathered}', 'ab=36\\Rightarrow a+b\\ge 2\\sqrt{36}=12'],
    4: ['p(1)=0', 'p(x)=(x-1)(x^2+x-6)', 'p(x)=(x-1)(x-2)(x+3)', '1+2+(-3)=0'],
    5: ['x^3=6x+9', '\\left(\\tfrac92\\right)^2-\\left(\\tfrac63\\right)^3=\\tfrac{81}{4}-8=\\tfrac{49}{4}', 'x=\\sqrt[\\scriptstyle 3]{8}+\\sqrt[\\scriptstyle 3]{1}=3', '3^3=27=6\\cdot 3+9']
  };
  function visual(k, view, st, step, api) {
    var s = '', label = '';
    if (k === 1) {
      s = R(170, 56, 270, 270, 'a1') + R(170, 56, 270, 270, 'frame') + txt(305, 42, '100') + txt(154, 198, '100', '', 'end');
      if (step >= 1) s += R(440, 56, 34, 270, step >= 3 ? 'a4f' : 'corner') + R(170, 292, 270, 34, 'bare') + txt(488, 198, '+3', '', 'start') + txt(305, 360, '−3', 'bad');
      if (step >= 3) s += R(440, 292, 34, 34, 'hole') + txt(488, 316, '3² = 9', 'mono', 'start');
      s += txt(340, 402, step >= 2 ? '103 × 97 = 9,991' : '103 × 97 = ?', 'big'); label = 'A 100 square with a strip of 3 added and a strip of 3 removed';
    } else if (k === 2) {
      var X = 190, w = 72, x = 209, y = 62;
      s = R(x, y, X, X, 'a1') + R(x + X, y, w, X, 'a4f') + R(x, y + X, X, w, 'a4f') + R(x + X, y + X, w, w, step >= 1 ? 'corner filled' : 'corner');
      s += txt(x + X / 2, y + X / 2 + 9, 'x²', 'big') + txt(x + X / 2, 46, 'x') + txt(x + X + w / 2, 46, '3') + txt(x + X + w / 2, y + X + w / 2 + 7, step >= 1 ? '9' : '?');
      s += txt(340, 368, step >= 1 ? '(x + 3)² = 25' : 'x² + 6x = 16', 'big') + txt(340, 406, step >= 3 ? 'x = 2 or x = −8' : step >= 2 ? 'x = 2' : 'find the side', 'mono'); label = 'A square with two strips of 3 and a corner';
    } else if (k === 3) {
      if (step >= 3) {
        s = R(215, 60, 250, 250, 'a2') + R(215, 60, 250, 250, 'frame') + txt(340, 42, '6') + txt(196, 192, '6', '', 'end') + txt(340, 194, 'area 36', 'big') + txt(340, 352, 'a + b = 12, the least it can be', 'mono');
        label = 'A six by six square';
      } else {
        var P = function (v) { return 340 + (v + 3) * 52; };
        s = txt(340, 70, step ? 'x ≤ −4' : '−3x ≥ 12', 'huge') + el('line', { x1: 20, y1: 220, x2: 660, y2: 220, 'class': 'axis' });
        for (var i = -8; i <= 2; i++) s += el('line', { x1: P(i), y1: 212, x2: P(i), y2: 228, 'class': 'axis' }) + txt(P(i), 264, String(i).replace('-', '−'), 'dim');
        if (step >= 1) s += el('line', { x1: 30, y1: 220, x2: P(-4), y2: 220, 'class': 'gold' }) + el('circle', { cx: P(-4), cy: 220, r: 12, 'class': 'pin' });
        if (step >= 2) s += el('circle', { cx: P(-5), cy: 160, r: 12, 'class': 'pin' }) + txt(P(-5), 132, '22 ✓', 'good') + el('circle', { cx: P(0), cy: 160, r: 12, 'class': 'pin2' }) + txt(P(0), 132, '7 ✗', 'bad');
        label = 'Number line for the inequality';
      }
    } else if (k === 4) {
      var f = function (v) { return v * v * v - 7 * v + 6; }, X4 = function (v) { return 340 + (v + 0.5) * 80; }, Y4 = function (v) { return 230 - v * 12; };
      s = txt(340, 36, 'p(x) = x³ − 7x + 6', 'big') + el('line', { x1: 20, y1: 230, x2: 660, y2: 230, 'class': 'axis' });
      for (var j = -4; j <= 3; j++) s += el('line', { x1: X4(j), y1: 224, x2: X4(j), y2: 236, 'class': 'axis' }) + txt(X4(j), 260, String(j).replace('-', '−'), 'dim');
      var d = '', pen = false;
      for (var n = 0; n <= 200; n++) { var v = -4 + 7 * n / 200, yy = Y4(f(v)); if (yy < 54 || yy > 340) { pen = false; continue; } d += (pen ? 'L' : 'M') + X4(v).toFixed(1) + ' ' + yy.toFixed(1); pen = true; }
      s += el('path', { d: d, 'class': 'curve' });
      (step >= 2 ? [1, 2, -3] : [1]).forEach(function (r) { s += el('circle', { cx: X4(r), cy: 230, r: 17, 'class': 'halo' }) + el('circle', { cx: X4(r), cy: 230, r: 9, 'class': 'pin' }); });
      s += txt(340, 392, ['one root: x = 1', '(x − 1)(x² + x − 6)', '(x − 1)(x − 2)(x + 3)', '1 + 2 − 3 = 0'][step], 'mono'); label = 'Cubic curve with its roots pinned';
    } else {
      s = txt(340, 62, 'x³ = 6x + 9', 'huge') + R(60, 90, 560, 80, 'plate') + txt(340, 140, step >= 1 ? '(9/2)² − (6/3)³ = 49/4' : 'p = 6 · q = 9', 'big');
      if (step >= 2) s += R(150, 210, 150, 90, 'a2') + R(380, 210, 150, 90, 'a3') + txt(225, 264, '∛8 = 2', 'big') + txt(455, 264, '∛1 = 1', 'big') + txt(340, 264, '+', 'big') + txt(340, 350, 'x = 3', 'huge');
      if (step >= 3) s += txt(340, 396, '27 = 18 + 9 ✓', 'good');
      label = 'The cubic formula worked on x cubed equals 6 x plus 9';
    }
    view.appendChild(h('div', { 'class': 'pic', html: svg(680, 420, label, s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: ['Set it up', 'Make the move', 'Read the answer', 'Check what was missed'][step] }));
  }
  g.TPF_BENCH['2'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- the Shelf II registry entry ---------- */
  var D = g.TPF_STAGE_CH2, ART = g.TPF_CH2_ART;
  g.TPF_SHELVES['2'] = {
    id: '2', roman: 'II', title: 'Algebra You Can See', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: C2.explain,
    plate: ART.plate, thumb: ART.thumb, forgeVisual: C2.forgeVisual,
    closingDone: 'Chapter II is on the shelf.'
  };
})(window.TPFStage, window);
