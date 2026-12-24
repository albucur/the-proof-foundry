/* The Proof Foundry · Shelf III Bench Demos (M8a: one worked sample per lesson, four steps), Forge Job figures and the Shelf III registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH3_ART, F = ART.fig, Tx = F.Tx, R = F.R, L = F.L, C = F.C;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  var TITLE = { 1: 'One Line, One Circle', 2: 'Is It Square?', 3: 'Just Touching', 4: 'Undress a Parabola' };
  var SAY = {
    1: [[Me('x − y = 1 with x² + y² = 25. So x = y + 1.')], [Me('(y + 1)² + y² = 25, so y² + y − 12 = 0.'), I('Where did the 2 go?'), Me('Divided out of 2y² + 2y − 24.')], [Me('y = 3 or y = −4.'), Kt('Negative skaters!'), I('Left of centre ice.')], [Me('(4, 3) and (−3, −4). I drew both before you asked.'), I('Noted. Annoying.')]],
    2: [[Me('Corners (0, 0), (4, 2), (3, 4). Is one angle square?')], [Me('Squared sides: 20, 25, 5.'), Kt('No square roots?'), Me('Don’t need them.')], [Me('20 + 5 = 25.')], [Me('By the converse, the angle at (4, 2) is right.'), I('Opposite which side?'), Me('The long one.')]],
    3: [[Me('For which c does y = x + c touch x² + y² = 8 once?')], [Me('Substitute: 2x² + 2cx + c² − 8 = 0.')], [Me('Discriminant: 64 − 4c².'), Kt('Make it big for more touching.'), I('Make it zero for one.')], [Me('c = ±4.'), A('Two lines, kissing from opposite sides.')]],
    4: [[Me('y = x² − 6x + 5. Where is its valley?')], [Me('Fill the corner: (x − 3)² − 4.')], [Me('Plain parabola, moved right 3, down 4.'), Kt('Minus three, so left!'), I('Set x − 3 to zero, Kit.')], [Me('It crosses zero at 1 and 5.')]]
  };
  var TEX = {
    1: ['x-y=1,\\quad x^2+y^2=25', 'y^2+y-12=0', '(y-3)(y+4)=0', '(4,3),\\;(-3,-4)'],
    2: ['(0,0),\\;(4,2),\\;(3,4)', '20,\\;\\;25,\\;\\;5', '20+5=25', '\\angle(4,2)=90^\\circ'],
    3: ['y=x+c,\\quad x^2+y^2=8', '2x^2+2cx+c^2-8=0', '\\Delta=64-4c^2', 'c=\\pm 4'],
    4: ['y=x^2-6x+5', 'y=(x-3)^2-4', '(h,k)=(3,-4)', 'x=1,\\;x=5']
  };
  function visual(k, view, st, step) {
    var s, Q, label;
    if (k === 1) {
      Q = F.plane(340, 210, 34, -6, 6, -5, 5); s = Q.bg + C(340, 210, 170, 'chalk');
      if (step >= 0) s += L(Q.X(-4), Q.Y(-5), Q.X(6), Q.Y(5), 'gold');
      if (step >= 2) s += C(Q.X(4), Q.Y(3), 10, 'pin') + C(Q.X(-3), Q.Y(-4), 10, 'pin');
      if (step >= 3) s += Tx(Q.X(4) + 22, Q.Y(3) + 8, '(4, 3)', 'big', 'start') + Tx(Q.X(-3) - 22, Q.Y(-4), '(−3, −4)', 'big', 'end');
      label = ['Draw both', 'One unknown', 'Two roots', 'Two crossings'][step];
    } else if (k === 2) {
      Q = F.plane(180, 340, 64, -1, 6, 0, 5); s = Q.bg + F.poly([[Q.X(0), Q.Y(0)], [Q.X(4), Q.Y(2)], [Q.X(3), Q.Y(4)]], 'a1') + F.poly([[Q.X(0), Q.Y(0)], [Q.X(4), Q.Y(2)], [Q.X(3), Q.Y(4)]], 'gold');
      s += C(Q.X(0), Q.Y(0), 9, 'pin') + C(Q.X(4), Q.Y(2), 9, 'pin') + C(Q.X(3), Q.Y(4), 9, 'pin') + Tx(Q.X(0) - 14, Q.Y(0) + 34, '(0, 0)', '', 'end') + Tx(Q.X(4) + 20, Q.Y(2) + 8, '(4, 2)', '', 'start') + Tx(Q.X(3), Q.Y(4) - 20, '(3, 4)', '');
      if (step >= 1) s += Tx(Q.X(2) + 26, Q.Y(1) + 26, '20', 'big') + Tx(Q.X(1.5) - 30, Q.Y(2) - 6, '25', 'big') + Tx(Q.X(3.5) + 30, Q.Y(3) - 4, '5', 'big');
      if (step >= 3) s += F.P('M' + Q.X(3.72) + ' ' + Q.Y(1.86) + 'L' + Q.X(3.58) + ' ' + Q.Y(2.14) + 'L' + Q.X(3.86) + ' ' + Q.Y(2.28), 'chalk');
      label = ['Plot the corners', 'Square each side', 'They add up', 'Right angle'][step];
    } else if (k === 3) {
      Q = F.plane(340, 210, 40, -6, 6, -4, 4); s = Q.bg + C(340, 210, Math.sqrt(8) * 40, 'chalk');
      var c = [1, 2, 3, 4][step], lo = Math.max(-6, -4.6 - c), hi = Math.min(6, 4.4 - c), d = 64 - 4 * c * c, xs = d > 0 ? [(-2 * c - Math.sqrt(d)) / 4, (-2 * c + Math.sqrt(d)) / 4] : [-c / 2];
      s += L(Q.X(lo), Q.Y(lo + c), Q.X(hi), Q.Y(hi + c), 'gold');
      xs.forEach(function (x) { s += C(Q.X(x), Q.Y(x + c), 10, 'pin'); });
      if (step >= 3) s += L(Q.X(-0.4), Q.Y(-4.4), Q.X(4.4), Q.Y(0.4), 'glassline') + C(Q.X(2), Q.Y(-2), 10, 'pin2');
      s += R(8, 8, 216, 56, 'plate', 10) + Tx(116, 45, 'y = x + ' + c, 'big');
      s += R(446, 8, 226, 56, 'plate', 10) + Tx(559, 45, step < 1 ? 'points: 2' : 'Δ = ' + d, 'big');
      label = ['A sliding line', 'Substitute', 'Watch the roots', 'Just touching'][step];
    } else {
      s = F.press(1, step >= 1 ? 3 : 0, step >= 2 ? -4 : 0);
      if (step >= 3) s += C(177, 200, 9, 'pin2') + C(293, 200, 9, 'pin2');
      label = ['Meet the curve', 'Slide across', 'Slide down', 'Read the zeros'][step];
    }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 420, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['3'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label, Q;
    if (k === 1) {
      s += R(60, 40, 560, 320, 'plate', 14) + Tx(340, 110, 'skater tracker', 'dim') + Tx(340, 188, 'x + y = 17', 'big') + Tx(340, 252, 'x² + y² = 169', 'big') + Tx(340, 326, 'metres from the corner', 'dim');
      label = 'Tracker: x plus y is 17, x squared plus y squared is 169';
    } else if (k === 2) { s += '<g transform="translate(0 4)">' + F.rail(0, true) + '</g>'; label = 'Players at A (2, 3) and B (10, 7) above the camera rail y = 1'; }
    else if (k === 3) {
      Q = F.plane(340, 200, 10.5, -17, 17, -17, 17);
      s += F.C(340, 200, 157.5, 'chalk') + L(Q.X(-17), 200, Q.X(17), 200, 'axis') + L(340, 22, 340, 378, 'axis') + L(Q.X(-17), Q.Y(9), Q.X(17), Q.Y(9), 'gold') + C(340, 200, 8, 'pin') + L(340, 200, 340 - 111.4, 200 + 111.4, 'glassline');
      s += Tx(214, 340, '15 ft', 'big', 'end') + Tx(532, Q.Y(9) + 8, 'y = 9', 'big', 'start');
      label = 'Face-off circle of radius 15 feet crossed by the line y = 9';
    } else { s += '<g transform="translate(0 20)">' + F.arcs(true, true) + '</g>'; label = 'Three arcs from (0, 0) with peaks (6, 3), (4, 4) and (5, 2.5)'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf III registry entry ---------- */
  var D = g.TPF_STAGE_CH3;
  g.TPF_SHELVES['3'] = {
    id: '3', roman: 'III', title: 'Line Meets Circle', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH3_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A gold line crosses a chalk circle at two lit points', forgeVisual: forgeVisual,
    closingDone: 'Line met circle. Next: one clever line.'
  };
  var tex = g.TPF_CH3_KIT.explain.taxi;
  S.modal('explain-3-taxi', { label: 'See it move BONUS:', kicker: 'BONUS: · III.3', title: tex.title, render: function (cols) { cols.classList.add('explain'); tex.render(cols); } });
})(window.TPFStage, window);
