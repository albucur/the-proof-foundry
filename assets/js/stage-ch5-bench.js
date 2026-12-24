/* The Proof Foundry · Shelf V Bench Demos (M10a: one worked sample per lesson, four steps), Forge Job figures and the Shelf V registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH5_ART, F = ART.fig, Tx = F.Tx, R = F.R, L = F.L, C = F.C;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  var TITLE = { 1: 'Past Ninety', 2: 'Arc on the Rink', 3: 'Two Pucks', 4: 'One Eighth of the World', 5: 'Turn It' };
  var SAY = {
    1: [[Me('The tip is at 120°. Where is it?')], [Me('Half a radius left, and √3/2 up.'), Kt('Left is allowed?'), Me('Left is negative.')], [Me('Check: 1/4 + 3/4 = 1. It is still on the circle.')], [Me('On a 40 cm circle it sits about 34.64 cm up.'), I('No triangle was stretched.')]],
    2: [[Me('A skater rounds a circle of radius 3 m.')], [Me('She turns 2 radians.'), Kt('2 what?'), Me('Two radiuses of rim.')], [Me('Path: 3 × 2 = 6 m.')], [Me('In degrees that is about 114.6°.'), I('Radians did the work. Degrees only translate.')]],
    3: [[Me('From the face-off dot, pucks lie 3 m and 8 m away, 60° apart.')], [Me('c² = 9 + 64 − 2·3·8·cos 60°.')], [Me('73 − 24 = 49. So 7 m.'), Kt('Pythagoras said √73.'), I('He was not asked.')], [Me('And the area is half of 3 × 8 × sin 60°: 6√3 m².')]],
    4: [[Me('Radius 2, and a triangle with three right angles.')], [Me('Sum 270°. The excess is 90°, or π/2.')], [Me('Area: 4 × π/2 = 2π.')], [Me('The whole sphere is 16π. One eighth: 2π. It agrees.'), Kt('The globe was cut like an orange.')]],
    5: [[Me('Plot 3 + i.')], [Me('Multiply by i: 3i + i².')], [Me('i² is −1, so −1 + 3i.'), Kt('It moved!')], [A('Same length, my friend: the square root of ten.'), Me('A quarter turn apart.')]]
  };
  var TEX = {
    1: ['\\theta=120^\\circ', 'P=\\left(-\\tfrac12,\\ \\tfrac{\\sqrt3}{2}\\right)', '\\tfrac14+\\tfrac34=1', '40\\cdot\\tfrac{\\sqrt3}{2}\\approx 34.64'],
    2: ['r=3', '\\theta=2\\text{ rad}', 's=r\\theta=6', '\\dfrac{2\\cdot 180}{\\pi}\\approx 114.6^\\circ'],
    3: ['a=3,\\;b=8,\\;C=60^\\circ', 'c^2=9+64-48\\cos60^\\circ', 'c^2=49,\\;c=7', '\\tfrac12\\cdot3\\cdot8\\cdot\\tfrac{\\sqrt3}{2}=6\\sqrt3'],
    4: ['R=2,\\;90^\\circ,\\,90^\\circ,\\,90^\\circ', '\\text{excess}=\\tfrac{\\pi}{2}', '\\text{area}=4\\cdot\\tfrac{\\pi}{2}=2\\pi', '\\tfrac18\\cdot 16\\pi=2\\pi'],
    5: ['z=3+i', 'iz=3i+i^2', 'iz=-1+3i', '|z|=|iz|=\\sqrt{10}']
  };
  function visual(k, view, st, step) {
    var s, label;
    if (k === 1) { s = F.unit(120, { tri: step >= 1, note: step >= 3 ? '40 cm: 34.64' : 'radius 1' }); label = ['The angle', 'The tip', 'On the circle', '34.64 cm up'][step]; }
    else if (k === 2) { s = F.rink(step >= 1 ? 2 : 0, 3, { ask: step < 2 }); label = ['Radius 3 m', 'Turn 2 rad', '6 m of ice', 'About 114.6°'][step]; }
    else if (k === 3) { s = F.cosine(3, 8, 60, { x: 120, ask: step < 2 }) + (step >= 3 ? Tx(180, 60, 'area 6√3 m²', 'big') : ''); label = ['The setup', 'The law', 'Seven metres', 'The area'][step]; }
    else if (k === 4) { s = F.globe(90, 0, { ask: step < 1 }) + (step >= 2 ? Tx(545, 382, 'area 2π', 'big') : ''); label = ['Three right angles', 'Excess π/2', 'Area 2π', 'One eighth'][step]; }
    else { s = F.dial(step >= 2 ? [-1, 3] : [3, 1], { trail: step >= 2 ? [[3, 1]] : [], foot: step >= 3 ? 'length √10' : '' }); label = ['The point', 'Multiply', 'Land', 'Same length'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 400, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['5'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) {
      var O = [220, 200], r = 150; s += C(O[0], O[1], r, 'chalk') + L(50, 200, 390, 200, 'axis') + F.seg(O, F.at(O, 30, r)) + F.seg(O, F.at(O, 150, r)) + F.seg(O, F.at(O, 200, r), 'gold') + F.seg(O, F.at(O, 210, r)) + F.dot(F.at(O, 30, r)) + F.dot(F.at(O, 150, r)) + F.dot(F.at(O, 200, r)) + F.dot(F.at(O, 210, r)) + Tx(545, 180, 'radius', 'dim') + Tx(545, 226, '40 cm', 'huge') + Tx(378, 108, '30°') + Tx(56, 108, '150°') + Tx(46, 258, '200°') + Tx(68, 306, '210°'); label = 'A 40 centimetre stick drawn at 30, 150, 200 and 210 degrees';
    } else if (k === 2) { s += F.wheel(0, { ask: true, level: 17 }); label = 'A wheel of radius 10 metres with its centre 12 metres up, the seat at the bottom, and a 17 metre line';
    } else if (k === 3) { s += F.shoot(20, 10, { ask: true }); label = 'A shooter 20 feet out and 10 feet to the side of a net with posts 6 feet apart';
    } else if (k === 4) { s += F.globe(60, 0, { ask: true }); label = 'A globe triangle from the North Pole to two equator points 60 degrees apart';
    } else { s += F.dial([2, 1], { foot: 'start 2 + i' }); label = 'The number plane dial with the marker at 2 plus i'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s.replace(/<circle[^>]*class="grab handle"[^>]*\/>/g, '')) });
  }

  /* ---------- the Shelf V registry entry ---------- */
  var D = g.TPF_STAGE_CH5;
  g.TPF_SHELVES['5'] = {
    id: '5', roman: 'V', title: 'The Spinning Circle', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH5_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A brass arm on a circle throwing a shadow on a wall and another on a floor', forgeVisual: forgeVisual,
    closingDone: 'One circle, many shadows. Next: the undo machine.'
  };
})(window.TPFStage, window);
