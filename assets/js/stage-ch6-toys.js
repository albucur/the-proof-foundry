/* The Proof Foundry · Shelf VI toys (M11a): five exact SVG instruments and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH6_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
  function num(v) { return Math.round(v * 100) / 100; }
  var parse = g.TPF_CH3_KIT.parse;
  function is(v, want) { return Math.abs(parse(v) - want) < 1e-9; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function snap(v, step) { return num(Math.round(v / step) * step); }
  function slider(st, spec, live, done) {
    var key = spec[0], label = spec[1], min = spec[2], max = spec[3], step = spec[4], shown = spec[5];
    var out = h('b'), r = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), 'data-act': 'sl-' + key, 'aria-label': label });
    function show() { out.textContent = label + ' = ' + (shown ? shown(st[key]) : fx(st[key])); }
    r.value = st[key]; show();
    r.addEventListener('input', function () { st[key] = +r.value; show(); live(); });
    r.addEventListener('change', done);
    var bump = function (d) { return function () { st[key] = num(clamp(st[key] + d * step, min, max)); r.value = st[key]; show(); live(); done(); }; };
    return h('div', { 'class': 'sl', 'data-sl': key }, [out, btn('sl-' + key + '-m', '−', bump(-1), { 'aria-label': label + ' down' }), r, btn('sl-' + key + '-p', '+', bump(1), { 'aria-label': label + ' up' })]);
  }
  /* pointer drag on a figure: fn gets viewBox coordinates */
  function drag(pic, fn, done) {
    var on = false;
    function at(e) { var s = pic.querySelector('svg'), b = s.getBoundingClientRect(), v = s.viewBox.baseVal; fn((e.clientX - b.left) / b.width * v.width, (e.clientY - b.top) / b.height * v.height); }
    pic.classList.add('drag');
    pic.addEventListener('pointerdown', function (e) { on = true; try { pic.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ } at(e); });
    pic.addEventListener('pointermove', function (e) { if (on) at(e); });
    pic.addEventListener('pointerup', function () { if (on) { on = false; if (done) done(); } });
    pic.addEventListener('pointercancel', function () { on = false; });
  }
  function syncSliders(root, st, rows) {
    rows.forEach(function (row) { row.forEach(function (sp) {
      var el = root.querySelector('[data-sl="' + sp[0] + '"]'); if (!el) return;
      el.querySelector('input').value = st[sp[0]]; el.querySelector('b').textContent = sp[1] + ' = ' + (sp[5] ? sp[5](st[sp[0]]) : fx(st[sp[0]]));
    }); });
  }

  function toy(spec) {
    return function (view, side, st, api) {
      Object.keys(spec.init).forEach(function (k) { if (st[k] === undefined) st[k] = JSON.parse(JSON.stringify(spec.init[k])); });
      var m = st.m || 'M1';
      side.appendChild(h('div', { 'class': 'mrow' + (spec.missions.length > 3 ? ' four' : ''), role: 'tablist' }, spec.missions.map(function (x) {
        var done = api.done(x[0]), name = x[0] === 'M4' ? 'BONUS:' : x[0];
        return btn('mission-' + x[0], (done ? '✓ ' : '') + name, function () { st.m = x[0]; st.msg = ''; api.redraw(); },
          { role: 'tab', 'aria-selected': String(x[0] === m), 'aria-label': 'Mission ' + name + (done ? ', done' : ''), 'class': done ? 'done' : '' });
      })));
      var task = spec.missions.filter(function (x) { return x[0] === m; })[0];
      side.appendChild(T('p', 'task', task[1]));
      var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
      if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: S.formatPlayerText(st.msg) }));
      var pic = h('div', { 'class': 'pic' });
      var draw = function () { pic.innerHTML = svg(680, 400, spec.label, spec.fig(st, m)); };
      draw(); view.appendChild(pic);
      var rows = spec.sliders ? spec.sliders(st, m) : [];
      rows.forEach(function (row) { view.appendChild(h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, draw, api.redraw); }))); });
      if (spec.drag) drag(pic, function (x, y) { spec.drag(st, x, y, m); draw(); syncSliders(view, st, rows); }, api.redraw);
      if (spec.controls) spec.controls(view, st, m, api);
      var c = task[2], fields = h('div', { 'class': c.fields.length > 1 ? 'nums' : 'one' });
      c.fields.forEach(function (f) {
        var el = K.field(f[0], f[1], st[f[0]], function (v) { st[f[0]] = v; });
        el.querySelector('input').setAttribute('inputmode', 'text'); /* minus and / must be typable on an iPad */
        fields.appendChild(el);
      });
      if (c.fields.length) box.appendChild(fields);
      box.appendChild(btn('c-' + m.toLowerCase(), 'COMMIT', function () {
        var r = c.right(st);
        if (r === true) { st.msg = c.win; st.cls = 'ok'; api.win(m, 3); }
        else { st.msg = typeof r === 'string' ? r : c.wrong; st.cls = 'no'; api.redraw(); }
      }, { 'class': 'pri' }));
    };
  }
  function M(id, text, check) { return [id, text, check]; }
  function fields(list, right, win, wrong) { return { fields: list, right: right, win: win, wrong: wrong }; }

  function near(v, want, tol) { return Math.abs(parse(v) - want) <= (tol || 1e-9); }
  function toggle(view, list) { view.appendChild(h('div', { 'class': 'lrow moves' }, list)); }
  function press(act, label, on, fn) { return btn(act, label, fn, { 'aria-pressed': String(!!on) }); }
  var LO = F.LO, U = F.U;
  function fromX(px, lo, hi) { return clamp(snap((px - 15) / U + LO, 0.5), lo, hi); }

  /* ---------- VI.2 · the domino run ---------- */
  function key(st) { return [st.base, st.step, st.cut].join(); }
  function falls(st) { return st.base ? (st.step ? st.cut : 1) : 0; }
  function run(st) { var ran = st.ran === key(st); return F.dominoes({ base: st.base, step: st.step, cut: st.cut, fallen: ran ? falls(st) : 0, ask: !ran }); }
  function dominoButtons(view, st, m, api) {
    function set(k) { return function () { st[k] = !st[k]; st.msg = ''; api.redraw(); }; }
    toggle(view, [press('dom-base', 'Base case', st.base, set('base')), press('dom-step', 'Step', st.step, set('step')), btn('dom-run', 'PUSH', function () { st.ran = key(st); st.msg = ''; api.redraw(); })]);
  }
  /* ---------- VI.4 · the mirror ---------- */
  function mirrorButtons(view, st, m, api) {
    function set(kind) { return function () { st.kind = kind; if (kind === 'half' && st.x < 0) st.x = -st.x; st.msg = ''; api.redraw(); }; }
    toggle(view, [press('fn-exp', '2 to the x', st.kind === 'exp', set('exp')), press('fn-sq', 'x squared', st.kind === 'sq', set('sq')), press('fn-half', 'x², x ≥ 0', st.kind === 'half', set('half'))]);
  }
  function lbl(v) { return fx(v); }
  var steadyOf = function (g_) { return function (d) { return 500 + g_ * d; }; }, doubled = function (d) { return 10 * Math.pow(2, d); };

  var SPEC = {
    1: { name: 'GRAPH PRESS with a chessboard', label: 'A chessboard filled with doubling grains up to the chosen square', init: { n: 4 },
      fig: function (st, m) { return F.board(st.n, { ask: m !== 'M3' }); },
      sliders: function () { return [[['n', 'square', 1, 64, 1, lbl]]]; },
      missions: [
        M('M1', 'Go to square 11. Commit the grains on that square alone.', fields([['g11', 'grains']], function (st) { return st.n !== 11 ? 'Set the board to square 11 first.' : near(st.g11, 1024); }, 'Ten doublings from 1: 1,024.', 'Square 1 has one grain. Count the doublings.')),
        M('M2', 'Go to square 10. Commit the grains on squares 1 to 10 together.', fields([['s10', 'total grains']], function (st) { return st.n !== 10 ? 'Set the board to square 10 first.' : near(st.s10, 1023); }, '1,023: one grain short of square 11.', 'Add a spare grain and watch the doubling.')),
        M('M3', 'Find the first square holding more than a million grains. Commit its number.', fields([['sq', 'square number']], function (st) { return st.n !== 21 ? 'Scrub to the first square past 1,000,000.' : near(st.sq, 21); }, 'Square 21 holds 1,048,576.', 'Read the square number from the board.'))
      ] },
    2: { name: 'DOMINO RUN', label: 'Twenty dominoes with a base case, a step and a breakable link', init: { base: false, step: false, cut: 20, ran: '' },
      fig: run, controls: dominoButtons,
      sliders: function () { return [[['cut', 'links hold up to domino', 1, 20, 1, lbl]]]; },
      missions: [
        M('M1', 'Supply the base and the step, keep every link, and PUSH. Commit how many fall.', fields([['all', 'fallen']], function (st) { return !(st.base && st.step && st.cut === 20 && st.ran === key(st)) ? 'Base on, step on, links up to 20, then PUSH.' : near(st.all, 20); }, 'Base and step together: all 20, and it would be all million.', 'Count the tipped tiles.')),
        M('M2', 'Keep the step but take away the base. PUSH. Commit how many fall.', fields([['none', 'fallen']], function (st) { return !(!st.base && st.step && st.ran === key(st)) ? 'Base off, step on, then PUSH.' : near(st.none, 0); }, 'A perfect chain, and nothing moves.', 'Who pushes domino 1?')),
        M('M3', 'Base and step on, but the links hold only up to domino 7. PUSH. Commit how many fall.', fields([['seven', 'fallen']], function (st) { return !(st.base && st.step && st.cut === 7 && st.ran === key(st)) ? 'Base on, step on, links up to 7, then PUSH.' : near(st.seven, 7); }, 'Seven. One missing link stops all the rest.', 'Stop counting at the broken link.'))
      ] },
    3: { name: 'SLIDE RULE FORGE', label: 'Two logarithmic scales, one sliding over the other', init: { a: 1, b: 2 },
      fig: function (st, m) { return F.rules(st.a, st.b, { ask: m !== 'M1' }); },
      sliders: function () { return [[['a', 'top 1 over', 1, 10, 0.5, lbl]], [['b', 'cursor on top', 1, 10, 0.5, lbl]]]; },
      drag: function (st, x) { st.a = clamp(snap(Math.pow(10, (x - 40) / 300), 0.5), 1, 10); },
      missions: [
        M('M1', 'Line up the top 1 over 2 and set the cursor to 3. Commit the product.', fields([['p6', 'product']], function (st) { return !(st.a === 2 && st.b === 3) ? 'Top 1 over 2, cursor at 3.' : near(st.p6, 6); }, '2 × 3 = 6: two lengths added.', 'Read the bottom scale under the cursor.')),
        M('M2', 'Set up 4 × 8 and commit the product.', fields([['p32', 'product']], function (st) { return !(st.a * st.b === 32) ? 'Set the rules for 4 and 8.' : near(st.p32, 32); }, '32, and in base 2 the exponents went 2 + 3 = 5.', 'Under the cursor on the long scale.')),
        M('M3', 'Set up 5 × 8. Commit the product.', fields([['p40', 'product']], function (st) { return !(st.a * st.b === 40) ? 'Set the rules for 5 and 8.' : near(st.p40, 40); }, '40: log 5 + log 8 = log 40.', 'Lengths add, numbers multiply.'))
      ] },
    4: { name: 'GRAPH PRESS MIRROR', label: 'A curve and its twin mirrored across the line y = x', init: { kind: 'exp', x: 1 },
      fig: function (st, m) { return F.mirror({ kind: st.kind, x: st.x, ask: m !== 'M2', note: st.kind === 'sq' ? 'jammed: two inputs, one output' : 'drag the gold point' }); },
      controls: mirrorButtons,
      sliders: function () { return [[['x', 'input x', -3, 3, 0.5, lbl]]]; },
      drag: function (st, px) { st.x = fromX(px, st.kind === 'half' ? 0 : -3, 3); },
      missions: [
        M('M1', 'On 2 to the x, move the input to 3. Commit the point on the twin.', fields([['tx', 'twin: first'], ['ty', 'twin: second']], function (st) { return !(st.kind === 'exp' && st.x === 3) ? 'Use 2 to the x with input 3.' : near(st.tx, 8) && near(st.ty, 3); }, '(3, 8) becomes (8, 3): log base 2 of 8 is 3.', 'Swap the two coordinates.')),
        M('M2', 'Press x squared and see the jam. Then cut the domain and commit what the undo does to 4.', fields([['u4', 'undo of 4']], function (st) { return st.kind !== 'half' ? 'Cut the domain first: x², x ≥ 0.' : near(st.u4, 2); }, 'With x ≥ 0 only 2 gives 4, so the undo is √x.', 'Which non-negative input gave 4?')),
        M('M3', 'Back on 2 to the x, move the input to −2. Commit log base 2 of 0.25.', fields([['lg', 'log₂ 0.25']], function (st) { return !(st.kind === 'exp' && st.x === -2) ? 'Use 2 to the x with input −2.' : near(st.lg, -2); }, 'A log may be negative: 2 to the −2 is a quarter.', 'Which power of 2 is a quarter?'))
      ] },
    5: { name: 'GRAPH PRESS overlay', label: 'Steady views against doubling views with a day scrubber', init: { d: 2, g: 100 },
      fig: function (st, m) { return F.race({ d: st.d, days: 12, max: 6000, steady: steadyOf(st.g), dbl: doubled }); },
      sliders: function () { return [[['d', 'day', 0, 12, 1, lbl]], [['g', 'steady gain a day', 100, 500, 100, lbl]]]; },
      drag: function (st, x) { st.d = clamp(Math.round((x - 60) / 340 * 12), 0, 12); },
      missions: [
        M('M1', 'Gain 100 a day, day 5. Commit how far ahead the steady clip is.', fields([['gap', 'steady lead']], function (st) { return !(st.d === 5 && st.g === 100) ? 'Set gain 100 and day 5.' : near(st.gap, 680); }, '1,000 − 320 = 680.', 'Subtract the doubling count from the steady count.')),
        M('M2', 'Gain 100 a day. Find the first day the doubling clip leads. Commit it.', fields([['first', 'day']], function (st) { return !(st.d === 7 && st.g === 100) ? 'Scrub to the first day gold passes cyan.' : near(st.first, 7); }, 'Day 7: 1,280 against 1,200.', 'Read the day.')),
        M('M3', 'Triple the steady gain to 300. Find the new first day and commit it.', fields([['later', 'day']], function (st) { return !(st.d === 9 && st.g === 300) ? 'Gain 300, then scrub to the first day gold leads.' : near(st.later, 9); }, 'Day 9. Three times the gain bought only two days.', 'Read the day.'))
      ] }
  };
  g.TPF_TOYS['6'] = {};
  [1, 2, 3, 4, 5].forEach(function (k) { g.TPF_TOYS['6'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });
  /* ---------- "See it move" pop-ups ---------- */
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display="true"></span></div>'; }
  function ex(title, init, rows, fig, read, onDrag) {
    var st = Object.assign({}, init);
    return { title: title, st: st, render: function (cols) {
      var pic = h('div', { 'class': 'pic' }), out = h('div', { 'class': 'xread', 'aria-live': 'polite' });
      function update() { pic.innerHTML = svg(680, 400, title, fig(st)); out.innerHTML = read(st); S.tex(out); }
      cols.appendChild(h('div', { 'class': 'xfig' }, [pic].concat(rows.map(function (row) { return h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, update, function () { }); })); }))));
      cols.appendChild(h('div', {}, [out]));
      if (onDrag) drag(pic, function (x, y) { onDrag(st, x, y); update(); syncSliders(cols, st, rows); });
      update();
    } };
  }
  var big = F.big;
  var EX = {
    1: ex('Count the factors', { m: 5, n: -2 }, [[['m', 'first exponent', 0, 6, 1, lbl]], [['n', 'second exponent', -4, 6, 1, lbl]]],
      function (st) { return F.factors(st.m, st.n); },
      function (st) { return '<p>Each ÷2 cancels one ×2. What survives is the sum of the exponents.</p>' + tx('2^{' + st.m + '}\\cdot 2^{' + st.n + '}=2^{' + (st.m + st.n) + '}') + '<p>' + (st.m + st.n === 0 ? 'Everything cancels: that is why a to the 0 is 1.' : st.m + st.n < 0 ? 'Divisions left over: that is a negative power.' : 'Factors left over: a positive power.') + '</p>'; }),
    2: ex('Grow the staircase', { k: 4 }, [[['k', 'side', 1, 8, 1, lbl]]],
      function (st) { return F.stair(st.k); },
      function (st) { return '<p>The new L-shape wraps the old square. Its two arms share one corner.</p>' + tx((st.k - 1) + '^2+' + (2 * st.k - 1) + '=' + st.k + '^2') + '<p>This is the induction step, drawn.</p>'; }),
    3: ex('Add the lengths', { m: 3, n: 5 }, [[['m', 'first exponent', 0, 6, 1, lbl]], [['n', 'second exponent', 0, 6, 1, lbl]]],
      function (st) { return F.addbars(st.m, st.n); },
      function (st) { return '<p>Numbers multiply while their logs simply add.</p>' + tx('\\log_2 ' + Math.pow(2, st.m) + '+\\log_2 ' + Math.pow(2, st.n) + '=' + (st.m + st.n)) + tx('\\log_2 ' + Math.pow(2, st.m + st.n) + '=' + (st.m + st.n)); }),
    4: ex('Move the point, watch its twin', { b: 2, x: 1.5 }, [[['b', 'base', 0.5, 3, 0.5, lbl]], [['x', 'input x', -3, 3, 0.5, lbl]]],
      function (st) { return F.mirror({ base: st.b, x: st.x, title: st.b === 1 ? 'base 1: jammed' : 'base ' + fx(st.b), note: 'drag the gold point' }); },
      function (st) { if (st.b === 1) return '<p>Every power of 1 is 1. All inputs share one output, so the twin is a vertical line: not a function. There is no log base 1.</p>' + tx('1^x=1'); var y = Math.round(Math.pow(st.b, st.x) * 1000) / 1000; return '<p>The dashed link crosses the mirror at a right angle and is cut in half.</p>' + tx('y=' + st.b + '^{x}') + tx('x=\\log_{' + st.b + '}y') + tx('(' + st.x + ',\\ ' + y + ')\\leftrightarrow(' + y + ',\\ ' + st.x + ')') + '<p>Swap the pair and you have reflected it.</p>'; },
      function (st, px) { st.x = fromX(px, -3, 3); }),
    5: ex('Who gains more today?', { d: 4, g: 200 }, [[['d', 'day', 0, 12, 1, lbl]], [['g', 'steady gain a day', 100, 1000, 100, lbl]]],
      function (st) { return F.race({ d: st.d, days: 12, max: 6000, steady: steadyOf(st.g), dbl: doubled }); },
      function (st) { var add = doubled(st.d); return '<p>From this day to the next, compare what each clip adds.</p>' + tx('\\text{doubling adds }' + add) + tx('\\text{steady adds }' + st.g) + '<p>' + (add > st.g ? 'The doubling clip now gains on the other every single day.' : 'The steady clip still gains more. Wait for the doublings.') + '</p>'; })
  };
  g.TPF_CH6_KIT = { explain: EX };
})(window.TPFStage, window);
