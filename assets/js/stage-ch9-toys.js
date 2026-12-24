/* The Proof Foundry · Shelf IX toys (M14a): INFINITY SCRUBBER, TRIANGLE STACKER, POLYGON SQUEEZE, KOCH STEPPER, HOTEL SHUFFLER,
   and their "See it move" pop-ups. Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH9_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
  var parse = g.TPF_CH3_KIT.parse;
  function near(v, want) { return Math.abs(parse(v) - want) < 1e-9; }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function slider(st, spec, live, done) {
    var key = spec[0], label = spec[1], min = spec[2], max = spec[3], step = spec[4];
    var out = h('b'), r = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), 'data-act': 'sl-' + key, 'aria-label': label });
    function show() { out.textContent = label + ' = ' + fx(st[key]); }
    r.value = st[key]; show();
    r.addEventListener('input', function () { st[key] = +r.value; show(); live(); });
    r.addEventListener('change', done);
    var bump = function (d) { return function () { st[key] = clamp(st[key] + d * step, min, max); r.value = st[key]; show(); live(); done(); }; };
    return h('div', { 'class': 'sl', 'data-sl': key }, [out, btn('sl-' + key + '-m', '−', bump(-1), { 'aria-label': label + ' down' }), r, btn('sl-' + key + '-p', '+', bump(1), { 'aria-label': label + ' up' })]);
  }
  function toy(spec) {
    return function (view, side, st, api) {
      Object.keys(spec.init).forEach(function (k) { if (st[k] === undefined) st[k] = JSON.parse(JSON.stringify(spec.init[k])); });
      var m = st.m || 'M1';
      side.appendChild(h('div', { 'class': 'mrow', role: 'tablist' }, spec.missions.map(function (x) {
        var done = api.done(x[0]);
        return btn('mission-' + x[0], (done ? '✓ ' : '') + x[0], function () { st.m = x[0]; st.msg = ''; api.redraw(); },
          { role: 'tab', 'aria-selected': String(x[0] === m), 'aria-label': 'Mission ' + x[0] + (done ? ', done' : ''), 'class': done ? 'done' : '' });
      })));
      var task = spec.missions.filter(function (x) { return x[0] === m; })[0];
      side.appendChild(T('p', 'task', task[1]));
      var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
      if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: S.formatPlayerText(st.msg) }));
      var pic = h('div', { 'class': 'pic' });
      var draw = function () { pic.innerHTML = svg(680, 400, spec.label, spec.fig(st, m)); };
      draw(); view.appendChild(pic);
      (spec.sliders || []).forEach(function (row) { view.appendChild(h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, draw, api.redraw); }))); });
      if (spec.controls) spec.controls(view, st, api);
      var c = task[2], fields = h('div', { 'class': 'one' });
      c.fields.forEach(function (f) {
        var el = K.field(f[0], f[1], st[f[0]], function (v) { st[f[0]] = v; });
        el.querySelector('input').setAttribute('inputmode', 'text');
        fields.appendChild(el);
      });
      box.appendChild(fields);
      box.appendChild(btn('c-' + m.toLowerCase(), 'COMMIT', function () {
        var r = c.right(st);
        if (r === true) { st.msg = c.win; st.cls = 'ok'; api.win(m, 3); }
        else { st.msg = typeof r === 'string' ? r : c.wrong; st.cls = 'no'; api.redraw(); }
      }, { 'class': 'pri' }));
    };
  }
  function M(id, text, check) { return [id, text, check]; }
  function fields(list, right, win, wrong) { return { fields: list, right: right, win: win, wrong: wrong }; }
  function press(act, label, on, fn) { return btn(act, label, fn, { 'aria-pressed': String(!!on) }); }
  function row(view, cls, list) { view.appendChild(h('div', { 'class': 'lrow ' + cls }, list)); }
  var Tx = F.Tx, R = F.R;

  /* ---------- INFINITY SCRUBBER: partial sums of a chosen series ---------- */
  function scrub(st) {
    var key = st.series, n = st.n, S_ = F.SERIES[key];
    var s = F.sumbar({ series: key, n: n, y: 90, h: 64 });
    s += Tx(80, 40, key === 'halves' ? '1/2 + 1/4 + 1/8 + …' : key === 'thirds' ? '1/3 + 1/9 + 1/27 + …' : key === 'quarters' ? '1 + 1/4 + 1/16 + …' : '1 + 1/2 + 1/3 + 1/4 + …', 'big', 'start');
    s += Tx(340, 372, isFinite(S_.limit) ? 'gap left: ' + F.gap(key, n) : 'blocks marked: each tops one half', 'dim');
    return s;
  }
  /* ---------- TRIANGLE STACKER ---------- */
  function stack(st) {
    var d = st.depth, tot = F.triSum(d);
    return F.parab({ depth: d, c: 1, x0: 30, x1: 400, yb: 360, hgt: 300 }) + F.side([['layers filled ' + (d + 1), 'big'], ['new layer'], [d ? '1/' + Math.pow(4, d) : '1 (the first)'], null, ['filled so far'], [F.frac(Math.round(tot * Math.pow(4, d)), Math.pow(4, d)), 'big'], null, ['limit 4/3']]);
  }
  /* ---------- POLYGON SQUEEZE ---------- */
  function sq(st) {
    var n = [6, 12, 24, 48, 96][st.i], b = F.bounds(n);
    return F.squeeze({ n: n, cx: 210, cy: 200, r: 160 }) + F.side([[n + ' sides', 'big'], ['inside'], [F.dec(b.lo, 5)], ['outside'], [F.dec(b.hi, 5)], null, ['π is between', 'big'], ['gap ' + F.dec(b.hi - b.lo, 5)]]);
  }
  /* ---------- KOCH STEPPER ---------- */
  function kochFig(st) {
    if (st.mode === 'sierp') return F.sierp({ depth: Math.min(st.step, 5), cx: 210, top: 36, size: 340 }) + F.side([['Sierpinski', 'big'], ['depth ' + Math.min(st.step, 5)], null, ['area left'], [F.frac(Math.pow(3, Math.min(st.step, 5)), Math.pow(4, Math.min(st.step, 5))), 'big'], null, ['of the start']]);
    var p = F.kochPerim(st.step, 1), a = F.kochArea(st.step), pw = Math.pow(3, st.step);
    return F.snow({ step: st.step, cx: 210, cy: 205, size: 250, circle: true }) + F.side([['step ' + st.step, 'big'], ['edges ' + 3 * Math.pow(4, st.step)], ['perimeter'], [F.frac(Math.round(p * pw), pw), 'big'], null, ['area / start'], [F.frac(Math.round(a * Math.pow(9, st.step) * 3), Math.pow(9, st.step) * 3)], ['limit 8/5']]);
  }
  /* ---------- HOTEL SHUFFLER ---------- */
  function hotelFig(st, m) {
    if (st.mode === 'diag') { var d = F.diagonal({ list: F.digits(st.seed), built: st.built, y0: 50 }); return '<g transform="translate(110 -10) scale(0.86)">' + d.s + '</g>'; }
    return F.hotel({ mode: st.mode });
  }

  var SPEC = {
    1: { name: 'INFINITY SCRUBBER', label: 'Partial sums of an endless series stacked on a number line', init: { series: 'halves', n: 3 },
      fig: scrub,
      sliders: [[['n', 'terms', 1, 12, 1]]],
      controls: function (view, st, api) {
        var set = function (k) { return function () { st.series = k; st.msg = ''; api.redraw(); }; };
        row(view, 'moves', [press('s-halves', 'halves', st.series === 'halves', set('halves')), press('s-thirds', 'thirds', st.series === 'thirds', set('thirds')),
          press('s-quarters', 'quarters', st.series === 'quarters', set('quarters')), press('s-harmonic', 'harmonic', st.series === 'harmonic', set('harmonic'))]);
      },
      missions: [
        M('M1', 'Halves: 1/2 + 1/4 + … Take 4 terms. Commit the gap still left to 1.', fields([['g1', 'gap']], function (st) { return !(st.series === 'halves' && st.n === 4) ? 'Choose halves and set 4 terms.' : near(st.g1, 1 / 16); }, 'The gap is 1/16, and it halves with every term.', 'The gap equals the last term added.')),
        M('M2', 'Thirds: 1/3 + 1/9 + 1/27 + … Watch the partial sums settle. Commit the endless sum.', fields([['g2', 'sum']], function (st) { return st.series !== 'thirds' ? 'Choose thirds first.' : near(st.g2, 1 / 2); }, '(1/3)/(1 − 1/3) = 1/2.', 'Use a/(1 − r) with a = 1/3.')),
        M('M3', 'Harmonic: 1 + 1/2 + 1/3 + … Set 8 terms. Commit the partial sum, to two decimals or as a fraction.', fields([['g3', 'sum']], function (st) { if (!(st.series === 'harmonic' && st.n === 8)) return 'Choose harmonic and set 8 terms.'; var v = parse(st.g3); return Math.abs(v - 761 / 280) < 0.006; }, 'About 2.72. Already past 2, and still climbing.', 'Add the blocks: each one after 1/2 tops 1/2.'))
      ] },
    2: { name: 'TRIANGLE STACKER', label: 'Triangles filling a parabola segment, layer by layer', init: { depth: 0 },
      fig: stack,
      sliders: [[['depth', 'extra layers', 0, 6, 1]]],
      missions: [
        M('M1', 'No extra layers: only the first triangle under y = 1 − x². Commit its area.', fields([['t1', 'area']], function (st) { return st.depth !== 0 ? 'Set extra layers to 0.' : near(st.t1, 1); }, 'Base 2, height 1: area 1.', 'Base times height, halved.')),
        M('M2', 'Add one layer. Commit the area filled so far.', fields([['t2', 'filled']], function (st) { return st.depth !== 1 ? 'Set extra layers to 1.' : near(st.t2, 5 / 4); }, '1 + 1/4 = 5/4.', 'The new pair adds a quarter.')),
        M('M3', 'Fill 4 extra layers. Commit the endless total.', fields([['t3', 'total']], function (st) { return st.depth < 4 ? 'Set extra layers to 4 or more to see it settle.' : near(st.t3, 4 / 3); }, '1/(1 − 1/4) = 4/3.', 'Geometric series with r = 1/4.'))
      ] },
    3: { name: 'POLYGON SQUEEZE', label: 'A circle trapped between an inscribed and a circumscribed polygon', init: { i: 0 },
      fig: sq,
      controls: function (view, st, api) {
        row(view, 'moves', [6, 12, 24, 48, 96].map(function (n, i) { return press('n-' + n, n + ' sides', st.i === i, function () { st.i = i; st.msg = ''; api.redraw(); }); }));
      },
      missions: [
        M('M1', 'The first squeeze: 6 sides. Commit the lower bound for π that the inside polygon gives.', fields([['p1', 'lower bound']], function (st) { return st.i !== 0 ? 'Choose 6 sides.' : near(st.p1, 3); }, '3 < π. The outside square gives 4.', 'Half the perimeter of the inside hexagon, diameter 2.')),
        M('M2', '96 sides. Commit the outside bound, as a decimal to three places.', fields([['p2', 'upper bound']], function (st) { return st.i !== 4 ? 'Choose 96 sides.' : Math.abs(parse(st.p2) - F.bounds(96).hi) < 0.0006; }, 'About 3.1427: Archimedes’s 3 1/7.', 'Read the outside value.')),
        M('M3', '96 sides. Commit the gap between the outside and inside bounds, to four decimals.', fields([['p3', 'gap']], function (st) { if (st.i !== 4) return 'Choose 96 sides.'; var b = F.bounds(96); return Math.abs(parse(st.p3) - (b.hi - b.lo)) < 0.00006; }, 'About 0.0022. The trap is tight.', 'Subtract inside from outside.'))
      ] },
    4: { name: 'KOCH STEPPER', label: 'The Koch snowflake growing step by step, or the Sierpinski triangle', init: { step: 0, mode: 'koch' },
      fig: kochFig,
      sliders: [[['step', 'step', 0, 5, 1]]],
      controls: function (view, st, api) {
        row(view, 'moves', [press('m-koch', 'snowflake', st.mode === 'koch', function () { st.mode = 'koch'; st.msg = ''; api.redraw(); }), press('m-sierp', 'Sierpinski', st.mode === 'sierp', function () { st.mode = 'sierp'; st.msg = ''; api.redraw(); })]);
      },
      missions: [
        M('M1', 'Snowflake, step 1, starting side 1. Commit the perimeter.', fields([['k1', 'perimeter']], function (st) { return !(st.mode === 'koch' && st.step === 1) ? 'Choose the snowflake at step 1.' : near(st.k1, 4); }, '3 × 4/3 = 4. Twelve edges of length 1/3.', 'Count the edges.')),
        M('M2', 'Snowflake, step 3. Commit the perimeter as a fraction.', fields([['k2', 'perimeter']], function (st) { return !(st.mode === 'koch' && st.step === 3) ? 'Choose the snowflake at step 3.' : near(st.k2, 64 / 9); }, '3 × (4/3)³ = 64/9.', 'Multiply by 4/3 three times.')),
        M('M3', 'Snowflake, step 2. Commit the area as a multiple of the start.', fields([['k3', 'area / start']], function (st) { return !(st.mode === 'koch' && st.step === 2) ? 'Choose the snowflake at step 2.' : near(st.k3, 40 / 27); }, '1 + 1/3 + 4/27 = 40/27.', 'Add the new triangles of each step.'))
      ] },
    5: { name: 'HOTEL SHUFFLER', label: 'Hilbert’s hotel: guests moving along the rooms, and Cantor’s diagonal', init: { mode: 'full', seed: 7, built: 0 },
      fig: hotelFig,
      controls: function (view, st, api) {
        var set = function (k) { return function () { st.mode = k; st.msg = ''; api.redraw(); }; };
        row(view, 'moves', [press('h-full', 'full hotel', st.mode === 'full', set('full')), press('h-one', 'one new guest', st.mode === 'one', set('one')),
          press('h-bus', 'endless bus', st.mode === 'bus', set('bus')), press('h-diag', 'diagonal', st.mode === 'diag', set('diag'))]);
        if (st.mode === 'diag') row(view, 'moves', [btn('d-next', 'BUILD NEXT DIGIT', function () { st.built = Math.min(6, st.built + 1); api.redraw(); }), btn('d-new', 'NEW LIST', function () { st.seed = st.seed * 3 % 1000 + 1; st.built = 0; api.redraw(); }), btn('d-reset', 'CLEAR', function () { st.built = 0; api.redraw(); })]);
      },
      missions: [
        M('M1', 'One new guest. Move every guest along. Commit the room that the guest from room 7 takes.', fields([['h1', 'room']], function (st) { return st.mode !== 'one' ? 'Choose “one new guest”.' : near(st.h1, 8); }, 'Room n moves to n + 1: room 8. Room 1 is free.', 'One room up.')),
        M('M2', 'An endless bus. Commit the room that newcomer 5 takes.', fields([['h2', 'room']], function (st) { return st.mode !== 'bus' ? 'Choose “endless bus”.' : near(st.h2, 9); }, 'Old guests take even rooms 2n; newcomer k takes 2k − 1: room 9.', 'Which rooms are odd?')),
        M('M3', 'Diagonal. Build all 6 digits, then commit how many rows the new number is guaranteed to differ from.', fields([['h3', 'rows']], function (st) { if (st.mode !== 'diag') return 'Choose “diagonal”.'; if (st.built < 6) return 'Build all six digits first.'; return near(st.h3, 6); }, 'All six: it differs from row n in digit n.', 'Look along the gold diagonal.'))
      ] }
  };
  g.TPF_TOYS['9'] = {};
  [1, 2, 3, 4, 5].forEach(function (k) { g.TPF_TOYS['9'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

  /* ---------- "See it move" pop-ups ---------- */
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display="true"></span></div>'; }
  function ex(title, init, rows, fig, read) {
    var st = Object.assign({}, init);
    return { title: title, st: st, render: function (cols) {
      var pic = h('div', { 'class': 'pic' }), out = h('div', { 'class': 'xread', 'aria-live': 'polite' });
      function update() { pic.innerHTML = svg(680, 400, title, fig(st)); out.innerHTML = read(st); S.tex(out); }
      cols.appendChild(h('div', { 'class': 'xfig' }, [pic].concat(rows.map(function (r) { return h('div', { 'class': 'lrow' }, r.map(function (sp) { return slider(st, sp, update, function () { }); })); }))));
      cols.appendChild(h('div', {}, [out]));
      update();
    } };
  }
  var EX = {
    1: ex('The gap halves every step', { n: 3 }, [[['n', 'terms', 1, 12, 1]]],
      function (st) { return F.sumbar({ series: 'halves', n: st.n, y: 90, h: 64 }); },
      function (st) { return '<p>After ' + st.n + ' terms the gap to 1 is exactly the last piece, and it halves again next time.</p>' + tx('s_{' + st.n + '}=' + F.fsum('halves', st.n)) + tx('1-s_{' + st.n + '}=' + F.gap('halves', st.n)) + '<p>The gap gets and stays as small as you like: the sum is 1.</p>'; }),
    2: ex('Each layer adds a quarter', { d: 2 }, [[['d', 'extra layers', 0, 6, 1]]],
      function (st) { return stack({ depth: st.d }); },
      function (st) { var t = F.triSum(st.d), p = Math.pow(4, st.d); return '<p>Layer ' + st.d + ' adds ' + (st.d ? '1/' + p : '1') + ' of the first triangle.</p>' + tx('1' + (st.d >= 1 ? '+\\tfrac14' : '') + (st.d >= 3 ? '+\\cdots' : '') + (st.d >= 2 ? '+\\tfrac1{' + p + '}' : '') + '=' + (Math.round(t * p) === 1 ? '1' : '\\tfrac{' + Math.round(t * p) + '}{' + p + '}')) + tx('\\tfrac43-' + (Math.round(t * p) === 1 ? '1' : '\\tfrac{' + Math.round(t * p) + '}{' + p + '}') + '=\\tfrac1{' + 3 * p + '}') + '<p>The gap to 4/3 shrinks by a quarter each layer.</p>'; }),
    3: ex('The trap closes on π', { i: 1 }, [[['i', 'doublings', 0, 4, 1]]],
      function (st) { return sq({ i: st.i }); },
      function (st) { var n = [6, 12, 24, 48, 96][st.i], b = F.bounds(n); return '<p>With ' + n + ' sides the inside polygon is too short and the outside one too long.</p>' + tx(F.dec(b.lo, 5) + '<\\pi<' + F.dec(b.hi, 5)) + tx('\\text{gap}=' + F.dec(b.hi - b.lo, 5)) + '<p>Double the sides and the gap shrinks about fourfold.</p>'; }),
    4: ex('Edge grows, area settles', { s: 2 }, [[['s', 'step', 0, 5, 1]]],
      function (st) { return kochFig({ step: st.s, mode: 'koch' }); },
      function (st) { var p = F.kochPerim(st.s, 1), a = F.kochArea(st.s), q = Math.pow(3, st.s), r = Math.pow(9, st.s) * 3; return '<p>Step ' + st.s + ': every edge became four, each a third as long.</p>' + tx('P=' + F.frac(Math.round(p * q), q)) + tx('A=' + F.frac(Math.round(a * r), r) + '\\,A_0') + '<p>The perimeter passes every bound; the area stays below 8/5.</p>'; }),
    5: ex('Nobody is evicted', { b: 3 }, [[['b', 'digits built', 0, 6, 1]]],
      function (st) { return '<g transform="translate(110 -10) scale(0.86)">' + F.diagonal({ list: F.digits(7), built: st.b, y0: 50 }).s + '</g>'; },
      function (st) { var o = F.diagonal({ list: F.digits(7), built: 6 }).out; return '<p>' + st.b + ' digit' + (st.b === 1 ? '' : 's') + ' built. Digit n is 5 when row n has 4 there, and 4 otherwise.</p>' + tx('0.' + o.slice(0, st.b).join('') + (st.b < 6 ? '\\ldots' : '')) + '<p>The new number differs from every row, so no list of decimals is complete.</p>'; })
  };
  g.TPF_CH9_KIT = { explain: EX };
})(window.TPFStage, window);
