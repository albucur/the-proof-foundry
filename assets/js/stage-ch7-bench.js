/* The Proof Foundry · Shelf VII Bench Demos (M12a: one worked sample per lesson, four steps), Forge Job figures and the Shelf VII registry entry. */
(function (S, g) {
  'use strict';
  var h = S.h, ART = g.TPF_CH7_ART, F = ART.fig, Tx = F.Tx, R = F.R;
  var I = function (s) { return ['iris', 'Iris', s]; }, Kt = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; };
  var TITLE = { 1: 'Shrink Before Multiplying', 2: 'One Number, Two Tests', 3: 'A Very High Power', 4: 'A Lock of Fifteen' };
  var SAY = {
    1: [[I('38 times 29 on a 12-clock. Do not multiply yet.')], [Me('38 is three turns and 2. 29 is two turns and 5.')], [Me('So it is 2 × 5 = 10.')], [Kt('I did it the long way. 1,102, then I lost my place.'), I('It also leaves 10.')]],
    2: [[Me('4,725. Is it divisible by 9?')], [Me('4 + 7 + 2 + 5 = 18. Yes.')], [Me('For 11, from the right: 5 − 2 + 7 − 4 = 6.')], [Kt('So it passes one test and fails the other.'), I('It leaves 6 on 11. A remainder is information.')]],
    3: [[Me('2 to the 103 on an 11-clock. I am not writing that out.')], [Me('Fermat: 2 to the 10 leaves 1.')], [Me('103 is ten blocks of 10, and 3 more.')], [Me('Only 2 cubed survives: 8.'), Kt('One hundred hops of nothing.'), I('The best kind.')]],
    4: [[I('A smaller box: n = 15, lock power 3, open power 3.')], [Me('Message 2. Cube it: 8.')], [Me('Open: 8 cubed is 512.')], [Me('512 leaves 2 on 15. It opens.'), Kt('Same key both ways?'), I('A tiny box. Do not trust it with anything.')]]
  };
  var TEX = {
    1: ['38\\times 29\\pmod{12}', '38\\equiv 2,\\ \\ 29\\equiv 5', '2\\times 5=10', '1102=91\\cdot 12+10'],
    2: ['4725\\pmod 9', '4+7+2+5=18\\equiv 0', '5-2+7-4=6', '4725\\equiv 6\\pmod{11}'],
    3: ['2^{103}\\pmod{11}', '2^{10}\\equiv 1', '2^{103}=(2^{10})^{10}\\cdot 2^3', '2^{103}\\equiv 8\\pmod{11}'],
    4: ['n=15,\\ e=3,\\ d=3', '2^3=8', '8^3=512', '512\\equiv 2\\pmod{15}']
  };
  function visual(k, view, st, step) {
    var s, label;
    if (k === 1) { s = step === 0 ? F.clock({ n: 12, a: 38, b: 29, op: 'mul', ask: true, foot: 'two big numbers' }) : F.reduce(38, 29, 12); label = ['The question', 'Reduce each', 'Multiply the small ones', 'Both ways agree'][step]; }
    else if (k === 2) { s = F.digits({ num: '4725', mod: step < 2 ? 9 : 11, ask: step === 0 || step === 2 }); label = ['Mod 9', 'Sum 18', 'Mod 11', 'Remainder 6'][step]; }
    else if (k === 3) { s = F.cycle({ a: 2, n: 11, k: [0, 10, 10, 13][step], note: step === 3 ? '103 acts like 3' : '' }); label = ['The start', 'Home in 10', 'Drop ten blocks', 'Three hops left'][step]; }
    else { s = F.lock({ n: 15, e: 3, d: 3, m: 2, askc: step === 0, asko: step < 3, head: 'a lock of fifteen' }); label = ['The lock', 'Locked: 8', 'Open with 3', 'Back to 2'][step]; }
    view.appendChild(h('div', { 'class': 'pic', html: F.svg(680, 400, TITLE[k] + ', worked step ' + (step + 1), s) }));
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: label }));
  }
  g.TPF_BENCH['7'] = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };

  /* ---------- Forge Job figures: the job's own data, never its answers ---------- */
  function cards(list) { return list.map(function (c, i) { var y = 30 + i * (360 / list.length); return R(40, y, 600, 360 / list.length - 16, 'plate', 12) + Tx(340, y + (360 / list.length - 16) / 2 + 10, c, 'big'); }).join(''); }
  function forgeVisual(k) {
    var s = R(1, 1, 678, 398, 'backdrop', 10), label;
    if (k === 1) { s += cards(['goal light: every 7 s', 'horn loop: every 4 s', 'both start at second 0']); label = 'A light every 7 seconds and a horn every 4'; }
    else if (k === 2) { s += cards(['ticket one:  82?5', 'divisible by 9', 'ticket two:  80,927']); label = 'Two ticket codes'; }
    else if (k === 3) { s += cards(['warm-up: last digit of 7 to the 2026', 'then: 3 to the 2026, mod 7']); label = 'Two very high powers'; }
    else { s += F.lock({ m: 14, askc: true, asko: true, head: 'N = 14, E = 5, T = 20' }); label = 'The public lock waiting for the letters of NET'; }
    return h('div', { 'class': 'pic', html: F.svg(680, 400, label, s) });
  }

  /* ---------- the Shelf VII registry entry ---------- */
  var D = g.TPF_STAGE_CH7;
  g.TPF_SHELVES['7'] = {
    id: '7', roman: 'VII', title: 'Clock Codes', claim: D.opening.claim, data: D, lessons: D.meta,
    pins: D.pins, cards: D.cards, records: D.records, explain: g.TPF_CH7_KIT.explain,
    plate: ART.plate, thumb: ART.thumb, hero: ART.hero, heroAlt: 'A clock dial with a gold key and an indigo key', forgeVisual: forgeVisual,
    closingDone: 'Every lock on this shelf has its key. Next: networks and chance.'
  };
})(window.TPFStage, window);
