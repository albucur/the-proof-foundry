/* The Proof Foundry · Shelf IX Bench Demos (M14a: one worked sample per lesson, four steps), Forge Job figures and the Shelf IX registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH9_ART, F = ART.fig, Tx = F.Tx, R = F.R;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  var TITLE = { 1: 'Thirds', 2: 'A Taller Arch', 3: 'The First Squeeze', 4: 'One Step of Frost', 5: 'One More Guest' };
  var SAY = {
    1: [[I('Thirds: 1/3 + 1/9 + 1/27 + … Where does it settle?')], [Me('A geometric series with first term 1/3 and ratio 1/3.')], [Me('(1/3)/(1 − 1/3) = (1/3)/(2/3) = 1/2.')], [Me('The gap shrinks to a third each step.'), Kt('So it lands on a half. Zeno can rest.')]],
    2: [[A('A taller arch, my friend: y = 4 − x².')], [Me('The big triangle: base 4, height 4. Area 8.')], [Me('The arch is 4/3 of its triangle.')], [Me('4/3 × 8 = 32/3.'), Kt('Same ratio, taller arch.')]],
    3: [[I('The first squeeze. A circle of diameter 2.')], [Me('Inside: a hexagon, perimeter 6.')], [Me('Outside: a square, perimeter 8.')], [Me('So 3 < π < 4.'), I('Sloppy. True. Tighten it.')]],
    4: [[I('One step of frost. Triangle side 9.')], [Me('Perimeter 27 becomes 36.')], [Me('Three small triangles grow on the edges.')], [Me('Together they add 1/3 of the area.'), Kt('Frosty, and finite.')]],
    5: [[I('One more guest. The hotel is full.')], [Me('Move room n to n + 1.')], [Me('Room 1 is free.'), Kt('Nobody is evicted.')], [I('Where did the last guest go?'), Me('There is no last guest.')]]
  };
  var TEX = {
    1: ['\\tfrac13+\\tfrac19+\\tfrac1{27}+\\cdots', 'a=\\tfrac13,\\ r=\\tfrac13', '\\tfrac{1/3}{1-1/3}=\\tfrac12', '\\text{gap}\\times\\tfrac13\\text{ each step}'],
    2: ['y=4-x^2', 'T=\\tfrac12\\cdot 4\\cdot 4=8', '\\text{segment}=\\tfrac43 T', '\\tfrac43\\cdot 8=\\tfrac{32}{3}'],
    3: ['d=2', '6', '8', '3<\\pi<4'],
    4: ['27', '27\\times\\tfrac43=36', '3\\text{ new triangles}', '+\\tfrac13\\text{ of the area}'],
    5: ['n\\to n+1', '1\\ \\text{free}', '\\text{no eviction}', '\\text{no last guest}']
  };
  function visual(k, view, st, step) {
    var s = '', label;
    if (k === 1) { s = F.sumbar({ series: 'thirds', n: [1, 3, 6, 10][step], y: 90, h: 64 }); label = ['Thirds', 'Ratio 1/3', 'Settles at 1/2', 'Gap shrinks'][step]; }
    else if (k === 2) { s = F.parab({ depth: [0, 0, 2, 5][step], c: 4, x0: 30, x1: 400, yb: 360, hgt: 300 }) + F.side([['y = 4 − x²', 'big'], ['triangle 8'], null, [step < 3 ? 'arch = ?' : 'arch = 32/3', 'big']]); label = ['The taller arch', 'Triangle 8', 'Times 4/3', '32/3'][step]; }
    else if (k === 3) { s = F.squeeze({ n: 6, cx: 210, cy: 200, r: 150 }) + F.side([['diameter 2', 'big'], ['hexagon inside'], ['perimeter 6'], null, ['square outside'], ['perimeter 8'], null, [step < 3 ? '?' : '3 < π < 4', 'big']]); if (step >= 2) s += F.poly(F.ngon(4, 150 * Math.SQRT2, 210, 200, Math.PI / 4), 'poly out'); label = ['The circle', 'Inside: 6', 'Outside: 8', '3 < π < 4'][step]; }
    else if (k === 4) { s = F.snow({ step: step >= 1 ? 1 : 0, cx: 210, cy: 205, size: 250 }) + F.side([['side 9', 'big'], ['perimeter'], [step < 1 ? '27' : '36', 'big'], null, ['new triangles'], [step < 2 ? '?' : '3'], [step < 3 ? '' : '+1/3 of area']]); label = ['Start: 27', 'Step 1: 36', 'Three triangles', 'Plus one third'][step]; }
    else { s = F.hotel({ mode: step >= 1 ? 'one' : 'full' }); label = ['Full', 'Shift along', 'Room 1 free', 'No last guest'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 400, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['9'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) { s += F.sumbar({ series: 'quarters', n: 5, y: 90, h: 64 }); label = 'A bouncing puck: each bounce half as high'; }
    else if (k === 2) { s += F.parab({ depth: 0, c: 1, x0: 30, x1: 400, yb: 360, hgt: 300 }) + F.side([['y = 1 − x²', 'big'], ['from −1 to 1'], null, ['triangle?'], ['segment?']]); label = 'The arch window'; }
    else if (k === 3) { s += F.sphereCyl(210, 200, 140) + F.side([['dome', 'big'], ['radius 10 m'], null, ['10 m² per litre'], null, ['face-off circle'], ['radius 15 ft']]); label = 'The dome and the face-off circle'; }
    else if (k === 4) { s += F.snow({ step: 0, cx: 210, cy: 205, size: 250, circle: true }) + F.side([['side 1', 'big'], ['three steps'], null, ['perimeter?'], ['area?']]); label = 'The snowflake start'; }
    else { s += F.hotel({ mode: 'full' }); label = 'The full hotel'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf IX registry entry ---------- */
  var D = g.TPF_STAGE_CH9;
  g.TPF_SHELVES['9'] = {
    id: '9', roman: 'IX', title: 'Taming Infinity', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH9_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A halved bar, a snowflake and Cantor’s diagonal', forgeVisual: forgeVisual,
    closingDone: 'Every infinity on this shelf is tamed. Next: the Finale.'
  };
})(window.TPFStage, window);
