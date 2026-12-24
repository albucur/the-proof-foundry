/* The Proof Foundry · Shelf VI Bench Demos (M11a: one worked sample per lesson, four steps), Forge Job figures and the Shelf VI registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH6_ART, F = ART.fig, Tx = F.Tx, R = F.R, L = F.L, C = F.C, P = F.P;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  var TITLE = { 1: 'Laws at Work', 2: 'The Odd Staircase', 3: 'Adding Exponents', 4: 'Run It Backwards', 5: 'Day Five' };
  var SAY = {
    1: [[I('Count factors, then tell me why the minus sign cancels them.'), Me('Ten ×2, then three ÷2.')], [Me('Each ÷2 undoes one ×2. Seven survive: 128.')], [Me('Now (2⁵)². That is two groups of five.')], [Me('Ten factors: 1,024.'), Kt('I would have guessed 2⁷.'), I('You would have added.')]],
    2: [[Me('Claim: the first n odd numbers make n². Base: 1 = 1².')], [Me('Suppose k odd numbers fill a k by k square.')], [Me('The next odd number is 2k + 1: an L around the corner.')], [Me('k² + 2k + 1 = (k + 1)². The next square.'), I('Now both halves are on the bench.')]],
    3: [[Me('log₂ 8 asks: how many 2s make 8? Three.')], [Me('log₂ 32 is five.')], [Me('Lay them end to end: 8.'), Kt('So 8 × 32 is 8?')], [Me('No. 2⁸ = 256, and 8 × 32 = 256.'), I('Lengths add. Numbers multiply.')]],
    4: [[Me('f(x) = 3x − 4. Put in 5: out comes 11.')], [I('Run it backwards. Which step do you undo first?'), Me('The last one. Add 4.')], [Me('Then divide by 3.'), Kt('I put on socks, then skates. I remove skates first.')], [Me('(11 + 4) ÷ 3 = 5. Home again.')]],
    5: [[Me('Steady: 100 + 100d. Viral: 5 × 3 to the d.')], [Me('Day 4: 500 against 405. Still behind.')], [Me('Day 5: 600 against 1,215. It passed.')], [Kt('It tripled and trampled.'), I('From now on it adds more every day than the other does.')]]
  };
  var TEX = {
    1: ['2^{10}\\times 2^{-3}', '2^{10-3}=2^7=128', '(2^5)^2=2^{5+5}', '2^{10}=1{,}024'],
    2: ['1=1^2', '1+3+\\dots+(2k-1)=k^2', 'k^2+(2k+1)', 'k^2+2k+1=(k+1)^2'],
    3: ['\\log_2 8=3', '\\log_2 32=5', '3+5=8', '\\log_2 8+\\log_2 32=\\log_2 256'],
    4: ['f(5)=3\\cdot5-4=11', '11+4=15', '15\\div3=5', 'f^{-1}(x)=\\dfrac{x+4}{3}'],
    5: ['100+100d\\ \\text{vs}\\ 5\\cdot 3^d', '500>405', '600<1{,}215', '5\\cdot3^5=1{,}215']
  };
  function box(x, y, t, cls) { return R(x, y, 120, 76, 'ftile ' + cls, 12) + Tx(x + 60, y + 48, t, 'big'); }
  function arrow(x, y, back) { return P(back ? 'M' + (x + 54) + ' ' + y + 'H' + x + 'l12 -9m-12 9l12 9' : 'M' + x + ' ' + y + 'h54l-12 -9m12 9l-12 9', 'link'); }
  function machines(step) {
    var s = Tx(340, 50, 'forward', 'dim') + Tx(62, 138, '5', 'huge') + arrow(104, 122) + box(170, 84, '× 3', 'up') + arrow(302, 122) + box(370, 84, '− 4', 'up') + arrow(504, 122) + Tx(620, 138, '11', 'huge');
    if (step >= 1) s += Tx(340, 226, 'backward: last step undone first', 'dim') + Tx(620, 306, '11', 'huge') + arrow(504, 290, true) + box(370, 252, '+ 4', 'down') + arrow(302, 290, true) + (step >= 2 ? box(170, 252, '÷ 3', 'down') + arrow(104, 290, true) : Tx(230, 306, '?', 'huge')) + (step >= 3 ? Tx(62, 306, '5', 'huge') : '');
    return s;
  }
  function visual(k, view, st, step) {
    var s, label;
    if (k === 1) { s = step < 2 ? F.factors(10, -3, { ask: step < 1 }) : F.factors(5, 5, { ask: step < 3 }); label = ['Ten up, three down', 'Seven left', 'Two groups of five', '1,024'][step]; }
    else if (k === 2) { s = F.stair([1, 3, 4, 5][step], { plain: step === 1 }); label = ['The base', 'Assume k', 'Add the L', 'The next square'][step]; }
    else if (k === 3) { s = F.addbars(3, step ? 5 : 0); label = ['Three', 'Five more', 'Eight in all', '256'][step]; }
    else if (k === 4) { s = machines(step); label = ['Forward', 'Add 4', 'Divide by 3', 'Back to 5'][step]; }
    else { s = F.race({ d: step >= 2 ? 5 : step ? 4 : 0, days: 6, max: 1500, steady: function (d) { return 100 + 100 * d; }, dbl: function (d) { return 5 * Math.pow(3, d); } }); label = ['The race', 'Day 4', 'Day 5', 'Passed'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 400, TITLE[k] + ', worked step ' + (step + 1), s.replace(/<circle[^>]*class="grab handle"[^>]*\/>/g, '')) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['6'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function bracket() {
    var s = Tx(560, 60, '16 teams', 'big') + Tx(560, 100, 'one champion', 'dim') + Tx(560, 300, 'and a board', 'dim') + Tx(560, 334, 'of 64 squares', 'dim'), ys = [], i, c;
    for (i = 0; i < 16; i++) ys.push(30 + i * 22.6);
    for (c = 0; c < 4; c++) {
      var x = 40 + c * 100, next = [];
      for (i = 0; i < ys.length; i += 2) { var mid = (ys[i] + ys[i + 1]) / 2; s += P('M' + x + ' ' + ys[i] + 'h100V' + ys[i + 1] + 'h-100', 'chalk'); next.push(mid); }
      ys = next;
    }
    return s + L(440, ys[0], 480, ys[0], 'gold') + C(490, ys[0], 10, 'pin');
  }
  function cards(list) { return list.map(function (c, i) { var y = 30 + i * (360 / list.length); return R(40, y, 600, 360 / list.length - 16, 'plate', 12) + Tx(340, y + (360 / list.length - 16) / 2 + 10, c, 'big'); }).join(''); }
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) { s += F.board(33, { ask: true, note: 'first of the far half' }); label = 'A chessboard filled to square 33'; }
    else if (k === 2) { s += bracket(); label = 'A knockout bracket for sixteen teams'; }
    else if (k === 3) { s += cards(['2,048 = 2 to the 11', '4,096 = 2 to the 12', 'log 3,217 ≈ 3.5075', 'log 4,689 ≈ 3.6711']); label = 'The two exact powers and the two logarithms'; }
    else if (k === 4) { s += cards(['machine 1:  2x + 6', 'machine 2:  x², x ≥ 0', 'machine 3:  10 to the x']); label = 'Three machines waiting for undo buttons'; }
    else { s += cards(['steady: 50,000 + 1,000 d', 'doubling: 100 × 2 to the d', 'd counts days']); label = 'The two view counts by day'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf VI registry entry ---------- */
  var D = g.TPF_STAGE_CH6;
  g.TPF_SHELVES['6'] = {
    id: '6', roman: 'VI', title: 'The Undo Machine', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH6_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'Columns doubling from 1 to 128 grains', forgeVisual: forgeVisual,
    closingDone: 'Every doubling now has an undo. Next: clock codes.'
  };
})(window.TPFStage, window);
