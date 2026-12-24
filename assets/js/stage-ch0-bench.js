/* The Proof Foundry · Shelf 0 Bench Demos (M7a: one worked sample per lesson, four steps) and the Shelf 0 registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH0_ART, F = ART.fig, Tx = F.Tx, R = F.R;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  var TITLE = { 1: 'Ten Minus a Square', 2: 'Lights on 8 and 20', 3: 'Tower Against Brackets', 4: 'The Other Flip', 5: 'Downhill Line', 6: 'Four Times Bigger', 7: 'One, Two, Three', 8: 'A Bigger Template', 9: 'Tens and a Long Night' };
  var SAY = {
    1: [[Me('10 − (−4)² ÷ 2. Which part binds first?')], [Me('The bracket squared: 16.'), Kt('I had −16.'), I('Where were the brackets?')], [Me('Then divide: 16 ÷ 2 = 8.')], [Me('10 − 8 = 2.'), I('One line, three decisions.')]],
    2: [[Me('Two lamps blink every 8 and every 20 seconds.')], [Me('8 = 2·2·2. 20 = 2·2·5.')], [Me('Keep three 2s and one 5: 40.'), Kt('Not 160?'), I('160 is a meeting. Not the first.')], [Me('Five blinks of 8, two of 20.')]],
    3: [[Me('(3²)³ against 3^(2³). Guess first.'), Kt('Tie.')], [Me('(3²)³ is three bundles of two: 3⁶.')], [Me('3^(2³) is 3⁸.')], [Me('Two extra threes: the second is 9 times bigger.'), I('Not twice. Note that.')]],
    4: [[Me('7 − 4x ≤ 19. Subtract 7: −4x ≤ 12.')], [Me('Divide by −4 and flip: x ≥ −3.')], [Me('Test 0: 7 ≤ 19. Good.')], [Me('Test −4: 23 ≤ 19. No.'), I('Both sides checked. Accepted.')]],
    5: [[Me('From (−1, 5) to (3, −3).')], [Me('Run 4, rise −8. Slope −2.'), Kt('Negative rise is allowed?'), I('It is called falling.')], [Me('Turn it: slope 1/2.')], [Me('−2 times 1/2 is −1. Right angle confirmed.')]],
    6: [[Me('A mascot model, scaled 4× in every length.')], [Me('Each face: 4 × 4 = 16 times the paint.')], [Me('Each block: 4 × 4 × 4 = 64 times the clay.')], [Me('So 4× taller is 64× heavier.'), I('And the ankles get only 16.')]],
    7: [[Me('Angles in ratio 1 : 2 : 3.')], [Me('Six equal parts share 180°.')], [Me('One part is 30°, so 30, 60, 90.')], [Me('A right triangle.'), I('Remember it. It returns.')]],
    8: [[Me('A 10 × 9 template loses a 4 × 2 corner.')], [Me('Area: 90 − 8 = 82.')], [Me('Perimeter: push the edges out.'), Kt('Still 38?')], [Me('2 × (10 + 9) = 38. Still.')]],
    9: [[Me('Two dice make 10 how often?')], [Me('(4,6), (5,5), (6,4): three boxes of 36, so 1/12.')], [Me('Now minutes 4, 5, 5, 6, 30. Median 5.')], [Me('Mean 50 ÷ 5 = 10.'), I('Which would you tell the coach?'), Me('The 5.')]]
  };
  var TEX = {
    1: ['10-(-4)^2\\div 2', '(-4)^2=16', '16\\div 2=8', '10-8=2'],
    2: ['\\operatorname{lcm}(8,20)=\\;?', '8=2^3,\\quad 20=2^2\\cdot 5', '2^3\\cdot 5=40', '40=8\\cdot 5=20\\cdot 2'],
    3: ['(3^2)^3\\;\\text{ or the tower?}', '(3^2)^3=3^6=729', '2^3=8,\\quad 3^8=6561', '6561=9\\cdot 729'],
    4: ['7-4x\\le 19\\iff -4x\\le 12', 'x\\ge -3', '7-4\\cdot 0=7\\le 19', '7-4(-4)=23>19'],
    5: ['(-1,5),\\;(3,-3)', 'm=\\dfrac{-3-5}{3-(-1)}=-2', 'm_\\perp=\\tfrac12', '(-2)\\cdot\\tfrac12=-1'],
    6: ['k=4', 'k^2=16', 'k^3=64', 'k^3:k^2=4:1'],
    7: ['\\alpha:\\beta:\\gamma=1:2:3', '1+2+3=6', '180^\\circ\\div 6=30^\\circ', '30^\\circ,\\;60^\\circ,\\;90^\\circ'],
    8: ['10\\times 9-4\\times 2', '90-8=82', '2(10+9)', '2(10+9)=38'],
    9: ['P(\\text{sum }10)=\\;?', 'P=\\tfrac{3}{36}=\\tfrac1{12}', '\\text{median}=5', '\\text{mean}=\\tfrac{50}{5}=10']
  };
  /* one exact sample figure per step: the worked line builds up, and a gold bar marks the move */
  var WORK = {
    1: ['10 − (−4)² ÷ 2', '10 − 16 ÷ 2', '10 − 8', '2'], 2: ['lamps: every 8 s and 20 s', '8 = 2·2·2    20 = 2·2·5', '2·2·2·5 = 40', '40 s: first together'],
    3: ['(3²)³   or   3^(2³)', '3⁶ = 729', '3⁸ = 6561', '9 times bigger'], 4: ['−4x ≤ 12', 'x ≥ −3', 'x = 0 passes', 'x = −4 fails'],
    5: ['(−1, 5) to (3, −3)', 'run 4, rise −8', 'perpendicular: 1/2', 'product −1'], 6: ['every length × 4', 'area × 16', 'volume × 64', 'weight outruns strength'],
    7: ['1 : 2 : 3', 'six equal parts', 'one part = 30°', '30°  60°  90°'], 8: ['10 × 9, corner 4 × 2', 'area 82', 'push the edges out', 'perimeter 38'],
    9: ['sum of 10', '3 boxes of 36', 'median 5', 'mean 10']
  };
  function visual(k, view, st, step) {
    var s = R(1, 1, 678, 418, 'backdrop', 10) + Tx(340, 42, TITLE[k], 'big');
    WORK[k].forEach(function (line, i) {
      if (i > step) return;
      var y = 76 + i * 84;
      s += R(70, y, 540, 66, i === step ? 'plate on' : 'plate', 12) + Tx(340, y + 43, line, i === step ? 'big' : '');
    });
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 420, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: ['Set it up', 'Make the move', 'Read the answer', 'Check it'][step] }));
  }
  g.TPF_BENCH['0'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  var FORGE = {
    1: ['Plus–minus', '+2   −3   +1   −4', 'ice −6 °C · lobby 18 °C'], 2: ['Skates every 6, tape every 4', 'both done today', 'next double job?'],
    3: ['Views double every hour', 'start: 5', '5 → 10 → 20 → …'], 4: ['Budget $400', '$85 flat + $45 per hour', 'whole hours only'],
    5: ['Ramp', '(2, 1) to (8, 4)', 'units: decimetres'], 6: ['Trophy × 2 in length', '150 g · 40 mL of lacquer', 'same material'],
    7: ['Passing triangle', '35°   65°   ?', 'corners add to a line'], 8: ['Stage 10 m × 7 m', 'corner cut 3 m × 2 m', 'for the drum riser'], 9: ['Goals in five games', '1, 2, 2, 3, 12', 'two fair dice']
  };
  function forgeVisual(k) {
    var f = FORGE[k], s = R(1, 1, 678, 398, 'backdrop', 10) + R(60, 40, 560, 320, 'plate', 14) + ART.fig.el('g', { transform: 'translate(240 52)' }, ART.thumb(k, 200).replace(/^<svg[^>]*>|<\/svg>$/g, '')) +
      Tx(340, 246, f[0], 'big') + Tx(340, 294, f[1]) + Tx(340, 336, f[2], 'dim');
    return h('div', { 'class': 'pic', html: F.svg(680, 400, 'Job sheet: ' + f.join(', '), s) });
  }

  /* ---------- the Shelf 0 registry entry ---------- */
  var D = g.TPF_STAGE_CH0;
  g.TPF_SHELVES['0'] = {
    id: '0', roman: '0', title: 'Bench Check', claim: 'Are your instruments true? An optional warm-up, never a gate.', data: D, lessons: D.meta, optional: true,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH0_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, forgeVisual: forgeVisual,
    closingDone: 'Every instrument is read. On to Shelf I.'
  };
})(window.TPFStage, window);
