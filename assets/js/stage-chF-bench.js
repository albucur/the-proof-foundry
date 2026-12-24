/* The Proof Foundry · Finale Bench Demos (M15a: one worked sample per room, four steps), Forge Job figures and the Finale registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_FINALE_ART, MAP = ART.map, B3 = g.TPF_CH3_ART.fig, R = B3.R, Tx = B3.Tx, svg = B3.svg;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  var TITLE = { 1: 'Tracing the Toy Lock', 2: 'Borrowing a Clock', 3: 'One Collatz Trail' };
  var SAY = {
    1: [[I('Trace the toy lock back to its foundations.')], [Me('The toy lock rests on Fermat’s Little Theorem.')], [Me('Fermat rests on the congruence rules and cancellation.')], [Me('One foundation: an IOU.'), Kt('One thread, all the way down.')]],
    2: [[I('Is 5ⁿ − 1 always divisible by 4?')], [Me('On a clock with 4 hours, 5 lands on 1.')], [Me('So 5ⁿ lands on 1 as well.')], [Me('The remainder is 0.'), Kt('Shelf VII again, on a Shelf I question.')]],
    3: [[I('Start the Collatz trail at 6.')], [Me('6 is even: halve to 3.')], [Me('3 is odd: triple and add one, 10. Then 5, then 16.')], [Me('16, 8, 4, 2, 1.'), I('Eight steps. Does every start do this?')]]
  };
  var TEX = {
    1: ['\\text{toy lock}', '\\text{toy lock}\\leftarrow\\text{Fermat}', '\\text{Fermat}\\leftarrow\\text{congruence rules}', '\\text{depth }2'],
    2: ['4\\mid 5^n-1\\ ?', '5\\equiv 1\\pmod 4', '5^n\\equiv 1^n=1\\pmod 4', '5^n-1\\equiv 0\\pmod 4'],
    3: ['6', '6\\to 3', '3\\to 10\\to 5\\to 16', '16\\to 8\\to 4\\to 2\\to 1']
  };
  function trailFig(upto) {
    var trail = g.TPF_CHF_KIT.collatz(6).slice(0, upto + 1), s = R(1, 1, 678, 398, 'wall', 10);
    trail.forEach(function (v, i) {
      var x = 30 + i * 70;
      s += R(x, 170, 60, 60, 'plate sound' + (i === trail.length - 1 ? ' sel' : ''), 8) + Tx(x + 30, 208, String(v), 'ntxt');
      if (i) s += Tx(x - 5, 208, '›', 'ntxt');
    });
    s += Tx(340, 90, 'Collatz from 6 · step ' + upto, 'big') + Tx(340, 320, upto >= 8 ? 'reached 1 in 8 steps' : 'halve if even, triple and add one if odd', 'dim');
    return svg(680, 400, 'The Collatz trail from 6', s);
  }
  function visual(k, view, st, step) {
    var html, label;
    if (k === 1) { html = MAP.svg({ sel: [null, 'lock', 'fermat', 'iou-cong'][step] }); label = ['The wall', 'Toy lock', 'Fermat', 'Congruence rules'][step]; }
    else if (k === 2) {
      var s = R(1, 1, 678, 398, 'wall', 10) + B3.C(340, 200, 140, 'seal in');
      for (var j = 0; j < 4; j++) { var a = -Math.PI / 2 + j * Math.PI / 2; s += Tx(340 + 110 * Math.cos(a), 208 + 110 * Math.sin(a), String(j), 'ntxt'); }
      s += Tx(340, 208, ['5ⁿ − 1', '5 ≡ 1', '5ⁿ ≡ 1', 'remainder 0'][step], 'big');
      html = svg(680, 400, 'A four-hour clock', s); label = ['The question', '5 lands on 1', 'Powers stay on 1', 'Divisible by 4'][step];
    } else { html = trailFig([0, 1, 4, 8][step]); label = ['Start 6', 'Halve', 'Climb to 16', 'Down to 1'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: html }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH.F = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function forgeVisual(k) {
    var html;
    if (k === 1) html = MAP.svg({});
    else if (k === 2) html = svg(680, 400, 'Nine shelves, one crucible', R(1, 1, 678, 398, 'wall', 10) + Tx(340, 180, 'All nine shelves,', 'big') + Tx(340, 230, 'one crucible', 'big'));
    else html = trailFig(0);
    return h('div', { 'class': 'pic', html: html });
  }

  /* ---------- the Finale registry entry ---------- */
  var D = g.TPF_STAGE_CHF;
  g.TPF_SHELVES.F = {
    id: 'F', roman: 'F', title: 'The Finale', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CHF_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'The Dependency Map: the law of cosines traced down to its foundations', forgeVisual: forgeVisual,
    closingDone: 'The whole vault is traced. The open problems still wait.'
  };
})(window.TPFStage, window);
