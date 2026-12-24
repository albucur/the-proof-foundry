/* The Proof Foundry · Shelf VIII Bench Demos (M13a: one worked sample per lesson, four steps), Forge Job figures and the Shelf VIII registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH8_ART, F = ART.fig, Tx = F.Tx, R = F.R;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  var TITLE = { 1: 'Draw the House', 2: 'Captain and Alternate', 3: 'Count a Cube', 4: 'Two Games Up', 5: 'Four Doors', 6: 'A Smaller Jam' };
  var SAY = {
    1: [[I('A square, a roof, both diagonals. One stroke, no line twice?')], [Me('Degrees: 3, 3, 4, 4, 2.')], [Me('Two odd corners. So I start at one bottom corner.')], [Me('And I finish at the other one.'), Kt('I started at the roof. I am now stuck in the basement.'), I('There is no basement.')]],
    2: [[I('Five skaters. A captain, then an alternate.')], [Me('5 choices, then 4: twenty.')], [I('Now take the titles away. A pair.'), Me('Each pair was counted twice: 10.')], [I('What did the titles buy you?'), Me('Order. Twice the count.')]],
    3: [[I('Count a cube. Corners, edges, faces.')], [Me('8 − 12 + 6 = 2.')], [I('Now slice off one corner.'), Me('10 corners, 15 edges, 7 faces.')], [Me('10 − 15 + 7 = 2 again.'), Kt('The formula did not even flinch.')]],
    4: [[I('First to 3, stopped at 2–0. Split the prize.')], [Me('The trailer needs three straight wins.')], [Me('Coin games: one half, three times. 1/8.')], [Me('So 7/8 to 1/8.'), Kt('Harsh.'), I('Fair. Those are different words.')]],
    5: [[I('Four doors. You pick one. The host opens two empties.')], [Me('My first pick is right 1 time in 4.')], [Me('Then 3 times in 4 the puck is elsewhere.')], [Me('Only one other door is shut. Switch: 3/4.'), Kt('I said switch before you counted.'), I('Now you know why.')]],
    6: [[I('2,000 cars. Two roads take cars/100 minutes, two take 25.')], [Me('Split evenly: 10 + 25 = 35.')], [Me('Add a free tunnel. A narrow road is at most 20, so all use both.')], [Me('20 + 20 = 40. Five minutes worse.'), Kt('Thanks, tunnel.')]]
  };
  var TEX = {
    1: ['\\text{8 lines}', '3+3+4+4+2=16', '\\#\\text{odd}=2', '\\text{start at A, end at B}'],
    2: ['n=5', '5\\times 4=20', '\\dfrac{20}{2}=10', 'C(5,2)=10'],
    3: ['V-E+F', '8-12+6=2', 'V=10,\\ E=15,\\ F=7', '10-15+7=2'],
    4: ['a=1,\\ b=3', '\\text{trailer needs 3 straight}', '\\left(\\tfrac12\\right)^{3}=\\tfrac18', '\\tfrac78:\\tfrac18'],
    5: ['n=4', 'P(\\text{stay})=\\tfrac14', '1-\\tfrac14=\\tfrac34', 'P(\\text{switch})=\\tfrac34'],
    6: ['x/100\\ \\text{and}\\ 25', '10+25=35', '20<25', '20+0+20=40']
  };
  function visual(k, view, st, step) {
    var s, label;
    if (k === 1) { s = F.net({ map: 'house', degs: step > 0, glow: step > 1, used: step === 3 ? [0, 1, 2, 3, 6, 5, 4, 7] : [] }) + F.side([['the house', 'big'], ['8 lines'], null, [step === 3 ? 'follow 1 to 8' : 'corner · degree']]); label = ['The drawing', 'Count the corners', 'Two odd: A and B', 'One stroke'][step]; }
    else if (k === 2) { s = F.board({ n: 5, k: 2, picked: [2, 4], ordered: step < 2, foot: ['captain, then alternate', '5 × 4 = 20', '20 / 2 = 10', 'a title is an order'][step] }); label = ['The question', 'In order', 'As a group', 'What titles buy'][step]; }
    else if (k === 3) {
      var cut = step >= 2;
      s = F.solid('cube', 200, 200, 160);
      if (cut) s = cutCube();
      s += F.side([[cut ? 'one corner cut' : 'the cube', 'big'], ['V = ' + (cut ? 10 : 8)], ['E = ' + (cut ? 15 : 12)], ['F = ' + (cut ? 7 : 6)], null, [step % 2 ? 'V − E + F = 2' : 'V − E + F = ?', 'big']]);
      label = ['The cube', 'Count: 2', 'Slice a corner', 'Still 2'][step];
    }
    else if (k === 4) { s = F.tree({ a: 1, b: 3 }) + F.side([['2–0, first to 3', 'big'], ['leader needs 1'], ['trailer needs 3'], null, [step < 2 ? 'trailer: ?' : 'trailer: 1/8', 'big'], [step < 3 ? 'leader: ?' : 'leader: 7/8', 'big']]); label = ['The question', 'Three in a row', 'One record of eight', 'The split'][step]; }
    else if (k === 5) { s = F.doors({ n: 4, pick: 1, open: step ? [3, 4] : [], left: step ? 2 : 0, y: 50, h: 190 }) + Tx(340, 300, ['pick one of four', 'first pick right: 1/4', 'puck elsewhere: 3/4', 'switch wins: 3/4'][step], 'big'); label = ['The doors', 'Stay', 'The rest', 'Switch'][step]; }
    else { s = F.braess({ n: 2000, side: 25, open: step >= 2, ask: step === 0 || step === 2 }); label = ['The roads', 'Split: 35', 'Tunnel opens', 'Everyone: 40'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 400, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  /* a cube with one corner sliced away: the corner is replaced by a triangle through the three edge midpoints */
  function cutCube() {
    var pt = function (x, y, z) { var a = 0.55, b = 0.42, X = x * Math.cos(a) - z * Math.sin(a), Z = x * Math.sin(a) + z * Math.cos(a), Y = y * Math.cos(b) - Z * Math.sin(b); return [200 + X * 95, 205 - Y * 95]; };
    var V = [], i;
    for (i = 0; i < 7; i++) V.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
    V.push([0, 1, 1], [1, 0, 1], [1, 1, 0]);
    var E = [[0, 1], [0, 2], [0, 4], [1, 3], [2, 3], [1, 5], [4, 5], [2, 6], [4, 6], [6, 7], [5, 8], [3, 9], [7, 8], [8, 9], [9, 7]];
    var s = E.map(function (e, n) { var p = pt.apply(null, V[e[0]]), q = pt.apply(null, V[e[1]]); return F.L(p[0], p[1], q[0], q[1], n < 3 ? 'wire back' : 'wire'); }).join('');
    return s + V.map(function (v) { var p = pt.apply(null, v); return F.C(p[0], p[1], 5, 'vert'); }).join('');
  }
  g.TPF_BENCH['8'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function cards(list) { return list.map(function (c, i) { var y = 30 + i * (360 / list.length); return R(40, y, 600, 360 / list.length - 16, 'plate', 12) + Tx(340, y + (360 / list.length - 16) / 2 + 10, c, 'big'); }).join(''); }
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) { s += F.net({ map: 'konig' }) + F.side([['Königsberg', 'big'], ['A · 3, B · 3'], ['C · 5, D · 3'], null, ['build as few'], ['as you can']]); label = 'Königsberg with its degrees'; }
    else if (k === 2) { s += cards(['12 forwards, lines of 3', '6 defenders, pairs of 2', 'one line with one pair']); label = 'The roster'; }
    else if (k === 3) { s += cards(['12 pentagons and 20 hexagons', 'three panels at every corner', 'six pins, all chords']); label = 'The stitched ball and the six pins'; }
    else if (k === 4) { s += cards(['best of 7: first to 4', 'stopped at 3–2, or at 2–0', 'games are fair coins']); label = 'The stopped series'; }
    else if (k === 5) { var i; for (i = 0; i < 100; i++) s += R(122 + (i % 20) * 22, 60 + Math.floor(i / 20) * 46, 18, 38, i === 0 ? 'door picked' : i === 73 ? 'door left' : 'door open', 2); s += Tx(340, 340, '100 doors, 98 opened', 'big'); label = 'One hundred doors with ninety-eight opened'; }
    else { s += F.braess({ n: 4000, open: true, ask: true }); label = 'The tunnel network with 4,000 cars'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf VIII registry entry ---------- */
  var D = g.TPF_STAGE_CH8;
  g.TPF_SHELVES['8'] = {
    id: '8', roman: 'VIII', title: 'Networks & Chance', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH8_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A network of bridges beside two regular solids', forgeVisual: forgeVisual,
    closingDone: 'Every count on this shelf is in. Next: taming infinity.'
  };
})(window.TPFStage, window);
