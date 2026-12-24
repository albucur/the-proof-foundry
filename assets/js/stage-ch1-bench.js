/* The Proof Foundry · Chapter I Bench Demos (M3): one worked sample per lesson, step by step,
   each with an exact figure the student can move. Problems: docs/CHAPTER-PLAN.md, Shelf I. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, el = K.el, svg = K.svg, txt = K.txt, btn = K.btn;
  function slider(view, st, key, min, max, label, draw, api) {
    var pic = h('div', { 'class': 'pic', html: draw(st[key]) });
    var input = h('input', { type: 'range', min: String(min), max: String(max), step: '1', 'data-act': 'bench-slider', 'aria-label': label });
    input.value = st[key];
    input.addEventListener('input', function () { st[key] = +input.value; pic.innerHTML = draw(st[key]); });
    input.addEventListener('change', function () { api.redraw(); });
    var bump = function (d) { return function () { st[key] = Math.max(min, Math.min(max, st[key] + d)); api.redraw(); }; };
    view.appendChild(pic);
    view.appendChild(h('div', { 'class': 'vctl' }, [btn('bench-less', '−1', bump(-1)), input, btn('bench-more', '+1', bump(1))]));
  }

  /* I.1: (n+2)(n+3) as unit tiles */
  function areaSVG(n, step) {
    var u = Math.min(46, Math.floor(400 / (n + 3))), x0 = (680 - u * (n + 3)) / 2, y0 = 74, s = '';
    var v = n * n + 5 * n + 6;
    s += txt(340, 36, 'n = ' + n + ' gives n² + 5n + 6 = ' + v, 'big');
    for (var r = 0; r < n + 2; r++) for (var c = 0; c < n + 3; c++) {
      var kind = r < n && c < n ? 'a1' : r < n ? 'a2' : c < n ? 'a3' : 'a4';
      s += el('rect', { x: x0 + c * u, y: y0 + r * u, width: u - 2, height: u - 2, rx: 3, 'class': kind });
    }
    var bottom = y0 + (n + 2) * u;
    if (step >= 2) {
      s += el('rect', { x: x0 - 4, y: y0 - 4, width: u * (n + 3) + 6, height: u * (n + 2) + 6, 'class': 'frame' });
      s += txt(340, bottom + 34, 'width n + 3 = ' + (n + 3) + ' · height n + 2 = ' + (n + 2), 'mono');
    } else s += txt(340, bottom + 34, v + ' unit tiles', 'mono');
    return svg(680, 420, 'Rectangle of ' + v + ' unit tiles, ' + (n + 3) + ' wide and ' + (n + 2) + ' tall', s);
  }
  /* I.2: 15 = 2·7 + 1, dealt into rows of d */
  function rowsSVG(d) {
    var q = Math.floor(15 / d), r = 15 % d, u = 40, x0 = (680 - u * d) / 2, s = txt(340, 40, '15 dealt into rows of ' + d, 'big');
    for (var i = 0; i < 15; i++) s += el('circle', { cx: x0 + (i % d) * u + u / 2, cy: 84 + Math.floor(i / d) * u, r: 14, 'class': i >= q * d ? 'ccomp' : 'cprime' });
    s += txt(340, 396, '15 = ' + d + ' · ' + q + ' + ' + r + (r ? ', left over: ' + r : ', divides exactly'), r ? 'bad' : 'good');
    return svg(680, 420, '15 dots in rows of ' + d + ', remainder ' + r, s);
  }
  /* I.3: squares modulo 5 */
  function modSVG(a) {
    var sq = a * a, q = Math.floor(sq / 5), r = sq % 5, s = txt(340, 42, 'a = ' + a + ', so a² = ' + sq + ' = 5 · ' + q + ' + ' + r, 'big');
    s += txt(340, 92, 'Remainder of a, and of a², when divided by 5', 'dim');
    for (var i = 0; i < 5; i++) {
      var x = 50 + i * 118, on = a % 5 === i;
      s += el('rect', { x: x, y: 120, width: 108, height: 82, rx: 10, 'class': on ? 'plate on' : 'cell0' }) + txt(x + 54, 152, 'a leaves', 'dim') + txt(x + 54, 188, String(i), 'big');
      s += el('path', { d: 'M' + (x + 54) + ' 208v34m-7 -9l7 9 7 -9', 'class': 'axis' });
      s += el('rect', { x: x, y: 252, width: 108, height: 82, rx: 10, 'class': on ? 'plate on' : 'cell0' }) + txt(x + 54, 284, 'a² leaves', 'dim') + txt(x + 54, 320, String((i * i) % 5), (i * i) % 5 ? 'big' : 'good');
    }
    s += txt(340, 384, r ? 'a is not a multiple of 5, and neither is a²' : 'a² is a multiple of 5 exactly when a is', r ? 'bad' : 'good');
    return svg(680, 420, 'a equals ' + a + ', a squared leaves remainder ' + r + ' on division by 5', s);
  }

  var SAY = {
    1: [
      [['iris', 'Iris', 'Sample first. Is n² + 5n + 6 ever prime, for a positive whole n?'], ['player', '{{PLAYER}}', 'n = 1 gives 12. n = 2 gives 20. n = 3 gives 30. Never.'], ['iris', 'Iris', 'That is a mood, not a reason.']],
      [['kit', 'Kit', 'Then check a hundred more!'], ['player', '{{PLAYER}}', 'No. Build it. One n-by-n square, five strips of length n, six units.'], ['iris', 'Iris', 'Slide n. Does the shape ever fail to close?']],
      [['player', '{{PLAYER}}', 'It always closes into one rectangle: (n + 3) wide, (n + 2) tall.'], ['iris', 'Iris', 'For the n on your slider, or for every n?']],
      [['player', '{{PLAYER}}', 'Every n. Both sides are at least 3, so it always splits into two factors.'], ['iris', 'Iris', 'Now that goes on a shelf.'], ['kit', 'Kit', 'And which step would break for n² + n + 41?']]
    ],
    2: [
      [['iris', 'Iris', 'A short list: only 2 and 7. Run Euclid’s machine on it.'], ['player', '{{PLAYER}}', 'N = 2 · 7 + 1 = 15.']],
      [['kit', 'Kit', 'Deal 15 into rows of 2, then rows of 7!'], ['player', '{{PLAYER}}', 'One left over both times. Neither listed prime divides it.']],
      [['player', '{{PLAYER}}', 'But rows of 3 and rows of 5 come out even. 15 = 3 · 5.'], ['iris', 'Iris', '15 is not prime. Did you need it to be?']],
      [['player', '{{PLAYER}}', 'No. I needed a prime that wasn’t listed. I got two.'], ['iris', 'Iris', 'So what exactly does the “plus one” buy you?']]
    ],
    3: [
      [['iris', 'Iris', 'The root of five. Suppose √5 = a/b in lowest terms.'], ['player', '{{PLAYER}}', 'Square it: a² = 5b². So 5 divides a².']],
      [['kit', 'Kit', 'So 5 divides a. Obviously.'], ['iris', 'Iris', '“Obviously” again. Show it.'], ['player', '{{PLAYER}}', 'Slide a. Unless a is a multiple of 5, a² leaves 1 or 4.']],
      [['player', '{{PLAYER}}', 'So 5 divides a. Put a = 5k: 25k² = 5b², so b² = 5k².'], ['iris', 'Iris', 'And what does that say about b?']],
      [['player', '{{PLAYER}}', '5 divides b too. Both have a factor 5, so it was never lowest terms.'], ['iris', 'Iris', 'Would the same five lines work for √4? Think before the Forge Job.']]
    ],
    4: [
      [['iris', 'Iris', 'A 5×5 board. Cut one light square. Can dominoes cover the other 24?'], ['kit', 'Kit', '24 squares, 12 dominoes. Easy!']],
      [['player', '{{PLAYER}}', 'Count colors first. 13 dark, 12 light before the cut.'], ['iris', 'Iris', 'Pick a light square and cut it.']],
      [['player', '{{PLAYER}}', '13 dark against 11 light. Each domino takes one of each.'], ['iris', 'Iris', 'How many dominoes did you try?'], ['player', '{{PLAYER}}', 'None. No.']],
      [['iris', 'Iris', 'Cut a dark square instead. Is 12 against 12 a promise?'], ['kit', 'Kit', 'Yes?'], ['player', '{{PLAYER}}', 'Not yet. Balance alone proved nothing.']]
    ]
  };
  var TEX = {
    1: ['n^2+5n+6', '= n^2+3n+2n+6', 'n^2+5n+6 = (n+2)(n+3)', 'n+2\\ge 3,\\quad n+3\\ge 3'],
    2: ['N = 2\\cdot 7+1 = 15', '15 = 2\\cdot 7+1 = 7\\cdot 2+1', '15 = 3\\cdot 5', '\\{3,5\\}\\cap\\{2,7\\} = \\varnothing'],
    3: ['a^2 = 5b^2', 'r^2 \\bmod 5 \\in \\{0,1,4,4,1\\}', '(5k)^2 = 5b^2 \\Rightarrow b^2 = 5k^2', '5\\mid a,\\; 5\\mid b'],
    4: ['13+12 = 25', '13 - 0 \\text{ dark},\\; 12 - 1 \\text{ light}', '13 \\ne 11', '12 = 12 \\;\\text{is not yet a tiling}']
  };
  var TITLE = { 1: 'Never Prime', 2: 'A Short List', 3: 'The Root of Five', 4: 'The 5×5 Board' };
  function visual(k, view, st, step, api) {
    if (k === 1) { st.n = st.n || 3; return slider(view, st, 'n', 1, 8, 'Choose n', function (n) { return areaSVG(n, step); }, api); }
    if (k === 2) { st.d = st.d || (step >= 2 ? 3 : 2); return slider(view, st, 'd', 2, 7, 'Row length', rowsSVG, api); }
    if (k === 3) { st.a = st.a || 7; return slider(view, st, 'a', 1, 20, 'Choose a', modSVG, api); }
    var removed = {}; if (st.cut && step >= 1) removed[st.cut] = 1;
    var d = 13, l = 12;
    if (removed[st.cut]) { var p = st.cut.split(',').map(Number); if (K.dark(p[0], p[1])) d--; else l--; }
    view.appendChild(K.board(5, { removed: removed, colours: step >= 1, onCell: step >= 1 ? function (r, c) { st.cut = st.cut === r + ',' + c ? null : r + ',' + c; api.redraw(); } : null }));
    view.appendChild(h('p', { 'class': 'tally big', role: 'status', text: step >= 1 ? 'Dark ' + d + ' · Light ' + l : '25 squares' }));
  }
  g.TPF_STAGE_BENCH = { title: TITLE, say: SAY, tex: TEX, visual: visual, steps: 4 };
})(window.TPFStage, window);
