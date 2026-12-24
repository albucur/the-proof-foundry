/* The Proof Foundry · Shelf IV Bench Demos (M9a: one worked sample per lesson, four steps), Forge Job figures and the Shelf IV registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH4_ART, F = ART.fig, Tx = F.Tx, R = F.R, L = F.L, C = F.C;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  var TITLE = { 1: 'Four Corners', 2: 'The Parallel Cut', 3: 'Which Side of the Chord?', 4: 'Off the Boards', 5: 'Half a Right Angle' };
  var SAY = {
    1: [[Me('Angles 90°, 110°, 85°. What is the fourth?')], [Me('I draw one diagonal.'), Kt('Now there are two problems.'), Me('Two triangles I already understand.')], [Me('180 and 180: 360 all round.')], [Me('360 − 285 = 75.'), I('No protractor was harmed.')]],
    2: [[Me('DE is parallel to BC. AD is 4, DB 2, AE 6, BC 9.')], [Me('Same ratio on both sides: 4 to 2, so 6 to 3.')], [Me('The small triangle is two thirds the size, so DE = 6.'), Kt('Two thirds of the area!')], [Me('Two thirds of each side. Area: four ninths.'), I('Square it, Kit.')]],
    3: [[Me('The angle at the centre, AOB, is 130°.')], [Me('C on the long arc sees AB at half: 65°.')], [Me('D on the short arc sees the other arc, 230°: 115°.'), Kt('Same chord!')], [I('Same chord. Where are you standing?'), Me('65 and 115 make 180.')]],
    4: [[Me('Boards on y = 0. Puck at (0, 2), stick at (8, 6).')], [Me('Reflect the stick to (8, −6).')], [Me('One straight line. It meets the boards at x = 2.'), Kt('Not 4?'), I('Not 4.')], [A('Eight down, eight across, my friend.'), Me('So the length is 8√2.')]],
    5: [[Me('I need 45° with compass only. Start with a segment.')], [Me('Two equal arcs from each end. Their crossings are equally far from both.'), Me('So that line is square to it: 90°.')], [Me('Equal arc on both arms, so the two marks are one radius from the corner.')], [Me('Equal arcs from those marks. Two small triangles with three equal sides: each half is 45°.'), I('You named every arc. Good.')]]
  };
  var TEX = {
    1: ['90^\\circ,\\;110^\\circ,\\;85^\\circ,\\;x', '\\text{quadrilateral}=2\\text{ triangles}', '2\\cdot180^\\circ=360^\\circ', 'x=360^\\circ-285^\\circ=75^\\circ'],
    2: ['\\begin{gathered}AD=4,\\;DB=2\\\\AE=6,\\;BC=9\\end{gathered}', '\\dfrac{4}{2}=\\dfrac{6}{EC}\\Rightarrow EC=3', 'DE=\\tfrac46\\cdot 9=6', '\\dfrac{[ADE]}{[ABC]}=\\left(\\tfrac23\\right)^2=\\tfrac49'],
    3: ['\\angle AOB=130^\\circ', '\\angle ACB=\\tfrac12\\cdot130^\\circ=65^\\circ', '\\angle ADB=\\tfrac12\\cdot230^\\circ=115^\\circ', '65^\\circ+115^\\circ=180^\\circ'],
    4: ['A=(0,2),\\;B=(8,6)', 'B^{\\prime}=(8,-6)', 'y=2-x\\Rightarrow x=2', 'AB^{\\prime}=\\sqrt{8^2+8^2}=8\\sqrt2'],
    5: ['45^\\circ=\\tfrac12\\cdot90^\\circ', 'PA=PB\\Rightarrow 90^\\circ', 'OP=OQ', '\\tfrac12\\cdot90^\\circ=45^\\circ']
  };
  function half45(step) {
    var O = [340, 310], r = 190, s = L(80, 310, 600, 310, 'chalk'), Pp = [O[0] + r, O[1]], Q = [O[0], O[1] - r], X = [O[0] + r, O[1] - r];
    if (step >= 1) s += C(O[0] - 120, 310, 6, 'pin2') + C(O[0] + 120, 310, 6, 'pin2') + F.P('M320 ' + (310 - 219) + 'Q340 ' + (310 - 205) + ' 360 ' + (310 - 219), 'glassline') + L(340, 40, 340, 340, 'gold') + F.P('M340 290H360V310', 'chalk') + Tx(366, 60, '90°', 'big', 'start');
    else s += C(O[0] - 120, 310, 7, 'pin') + C(O[0] + 120, 310, 7, 'pin');
    if (step >= 2) s += F.P('M' + (O[0] + r) + ' 300A' + r + ' ' + r + ' 0 0 0 ' + (O[0] + r - 2) + ' 285', 'glassline') + C(Pp[0], Pp[1], 8, 'pin') + C(Q[0], Q[1], 8, 'pin') + Tx(Pp[0], Pp[1] + 34, 'P') + Tx(Q[0] - 24, Q[1] + 8, 'Q');
    if (step >= 3) s += F.P('M' + (X[0] - 14) + ' ' + (X[1] - 6) + 'Q' + X[0] + ' ' + X[1] + ' ' + (X[0] + 6) + ' ' + (X[1] + 14), 'glassline') + L(Pp[0], Pp[1], X[0], X[1], 'glassline') + L(Q[0], Q[1], X[0], X[1], 'glassline') + C(X[0], X[1], 8, 'pin2') + L(O[0], O[1], X[0] + 30, X[1] - 30, 'gold') + F.wedge(O, 0, 45, 72, 'a1') + F.wedge(O, 45, 90, 72, 'a2') + F.wlab(O, 0, 45, 108, '45°') + F.wlab(O, 45, 90, 108, '45°');
    return s + C(O[0], O[1], 7, 'pin') + Tx(O[0] - 14, O[1] + 34, 'O');
  }
  function visual(k, view, st, step) {
    var s, label;
    if (k === 1) { s = F.fourCorners(step, 180, 360, 62); label = ['Three angles given', 'One diagonal', 'Two triangles', 'The fourth is 75°'][step]; }
    else if (k === 2) { s = F.cut(step); label = ['Read the figure', 'Same ratio', 'Same shape', 'Area 4/9'][step]; }
    else if (k === 3) { s = F.inscribed(130, step >= 2 ? 270 : 70, { O: [340, 210], r: 160, bare: true, name: step >= 2 ? 'D' : 'C' }) + (step >= 1 ? Tx(120, 60, step >= 2 ? 'D sees 115°' : 'C sees 65°', 'big') : Tx(120, 60, 'O sees 130°', 'big')) + (step >= 3 ? Tx(560, 60, 'C saw 65°', 'big') : ''); label = ['The centre angle', 'Long arc', 'Short arc', 'They make 180°'][step]; }
    else if (k === 4) { s = F.mirror(0, 2, 8, 6, step >= 2 ? 2 : 6, { ox: 230, ghost: step >= 1, line: step >= 2, bare: true }) + (step >= 3 ? Tx(130, 260, '8√2', 'huge') : ''); label = ['The setup', 'The ghost stick', 'Go straight', 'Length 8√2'][step]; }
    else { s = half45(step); label = ['The plan', 'Perpendicular first', 'Equal marks', 'Bisect'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 420, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['4'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) {
      s += F.tri(48, 67, { x: 120, y: 90, w: 440, h: 250, lc: '?', ext: true }); label = 'A tape triangle with angles 48 and 67 degrees, the third unknown';
    } else if (k === 2) {
      s += F.shadow(2.4, { pole: 9, u: 32, pl: '?', ps: 'shadow 12 m' }); label = 'A player 1.8 metres tall with a 2.4 metre shadow and a pole with a 12 metre shadow';
    } else if (k === 3) { s += F.squareOnCircle(true); label = 'A carpenter square with its corner on a circle, arms of 18 and 24 feet';
    } else if (k === 4) {
      var y = 320; s += L(70, y, 610, y, 'gold') + C(160, y - 3 * 45, 11, 'puck') + C(520, y - 5 * 45, 10, 'pin') + L(160, y, 160, y - 135, 'glassline') + L(520, y, 520, y - 225, 'glassline');
      s += Tx(146, y - 60, '3 m', 'big', 'end') + Tx(534, y - 100, '5 m', 'big', 'start') + Tx(160, y - 154, 'passer') + Tx(520, y - 244, 'receiver') + Tx(340, y + 36, '6 m along the boards') + Tx(340, y + 66, 'boards', 'dim'); label = 'Passer 3 metres and receiver 5 metres from the boards, 6 metres apart along them';
    } else {
      s += F.C(340, 200, 170, 'chalk') + F.ngon(6, 1, 340, 200, 150) + Tx(340, 192, 'TEAM CREST', 'big') + Tx(340, 232, '30° and a hexagon', 'dim'); label = 'Team crest template: a regular hexagon in a circle';
    }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf IV registry entry ---------- */
  var D = g.TPF_STAGE_CH4;
  g.TPF_SHELVES['4'] = {
    id: '4', roman: 'IV', title: 'One Clever Line', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH4_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A triangle with a gold line through its top, parallel to its base', forgeVisual: forgeVisual,
    closingDone: 'One clever line each. Next: the spinning circle.'
  };
})(window.TPFStage, window);
