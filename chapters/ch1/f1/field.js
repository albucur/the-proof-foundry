/* Lesson I.1 · Forge Job · The Stained-Glass Window (no multiple choice) */
(function (g) {
  'use strict';
  function windowSVG(degs, label) {
    var cx = 110, cy = 110, r = 95, P = degs.map(function (d) { var a = d * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    var s = '<figure style="margin:0;text-align:center"><svg viewBox="0 0 220 220" width="220" height="220" role="img" aria-label="' + label + '"><circle cx="110" cy="110" r="95" fill="#F6E7B0" stroke="#1B2A4A" stroke-width="4"/>';
    for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) s += '<line x1="' + P[i][0].toFixed(1) + '" y1="' + P[i][1].toFixed(1) + '" x2="' + P[j][0].toFixed(1) + '" y2="' + P[j][1].toFixed(1) + '" stroke="#22355C" stroke-width="2.5"/>';
    P.forEach(function (p) { s += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="6" fill="#B8860B"/>'; });
    return s + '</svg><figcaption class="small">' + label + '</figcaption></figure>';
  }
  var B3 = [{ id: 'a', t: 'With even spacing,' }, { id: 'b', t: 'three long lead lines meet at the centre,' }, { id: 'c', t: 'so three crossings merge into one point' }, { id: 'd', t: 'and one pane disappears.' }, { id: 'x', t: 'and the glass shrinks.' }];
  var B4 = [{ id: 'a', t: 'Five matching cases are evidence,' }, { id: 'b', t: 'nobody proved the doubling rule,' }, { id: 'c', t: 'and the sixth case breaks it.' }, { id: 'x1', t: 'Doubling is always safe,' }, { id: 'x2', t: 'because the pattern looked obvious.' }];
  g.TPF_FIELDDEF = {
    visual: function (el) { el.innerHTML = '<div class="row" style="justify-content:center;gap:24px">' + windowSVG([8, 52, 118, 176, 228, 305], 'Toy-drawn window (irregular pins)') + windowSVG([0, 60, 120, 180, 240, 300], 'Architect\'s window (evenly spaced)') + '</div>'; },
    tasks: [
      { n: '1', inputs: [{ id: 'f1_fc', label: 'Doubling forecast (panes)', answer: 32 }, { id: 'f1_fq', label: 'Forecast quote', unit: 'USD', answer: 576 }] },
      { n: '2', inputs: [{ id: 'f1_c', label: 'True pane count', answer: 31 }, { id: 'f1_q', label: 'Correct quote', unit: 'USD', answer: 558 }, { id: 'f1_o', label: 'Overcharge', unit: 'USD', answer: 18 }] },
      { n: '3', inputs: [{ id: 'f1_ec', label: 'Evenly spaced pane count', answer: 30 }, { id: 'f1_eq', label: 'New quote', unit: 'USD', answer: 540 }], tiles: { id: 'f1_why3', bank: B3, answer: ['a', 'b', 'c', 'd'], seed: 3 } },
      { n: '4', tiles: { id: 'f1_why', bank: B4, answer: ['a', 'b', 'c'], seed: 4 } }
    ],
    stars: [['f1_fc', 'f1_fq', 'f1_c'], ['f1_q', 'f1_o'], ['f1_ec', 'f1_eq', 'f1_why3', 'f1_why']],
    labels: { f1_fc: 'task 1 forecast', f1_fq: 'task 1 quote', f1_c: 'task 2 count', f1_q: 'corrected quote', f1_o: 'overcharge', f1_ec: 'task 3 count', f1_eq: 'task 3 quote', f1_why3: 'task 3 reason', f1_why: 'task 4 sentence' },
    hint: 'Count with the toy: 1 + chords + crossings.'
  };
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.field = { answers: { f1_fc: 32, f1_fq: 576, f1_c: 31, f1_q: 558, f1_o: 18, f1_ec: 30, f1_eq: 540, f1_why3: ['a', 'b', 'c', 'd'], f1_why: ['a', 'b', 'c'] } };
})(window);
