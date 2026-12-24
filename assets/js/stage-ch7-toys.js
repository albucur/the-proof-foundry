/* The Proof Foundry · Shelf VII toys (M12a): the CLOCK DIAL in four settings, and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH7_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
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
      Object.keys(spec.init).forEach(function (k) { if (st[k] === undefined) st[k] = spec.init[k]; });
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
      spec.sliders.forEach(function (row) { view.appendChild(h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, draw, api.redraw); }))); });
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
  function choose(view, st, api, key, list) {
    view.appendChild(h('div', { 'class': 'lrow moves' }, list.map(function (x) { return press(x[0], x[1], st[key] === x[2], function () { st[key] = x[2]; st.msg = ''; api.redraw(); }); })));
  }
  function lockAt(st) { return F.powmod(st.x, st.e, 33); }

  var SPEC = {
    1: { name: 'CLOCK DIAL', label: 'A clock dial that adds and multiplies', init: { n: 7, a: 3, b: 4, op: 'add' },
      fig: function (st, m) { return F.clock({ n: st.n, a: st.a, b: st.b, op: st.op, ask: m !== 'M3' }); },
      sliders: [[['n', 'places', 2, 24, 1]], [['a', 'a', 0, 30, 1], ['b', 'b', 0, 30, 1]]],
      controls: function (view, st, api) { choose(view, st, api, 'op', [['op-add', 'a + b', 'add'], ['op-mul', 'a × b', 'mul']]); },
      missions: [
        M('M1', 'On a 12-clock, add 9 and 8. Commit where the hand lands.', fields([['v1', 'place']], function (st) { return !(st.n === 12 && st.op === 'add' && st.a === 9 && st.b === 8) ? 'Set 12 places, a + b, a = 9 and b = 8.' : near(st.v1, 5); }, '17 is one full turn and 5 more.', 'Take away whole turns of 12.')),
        M('M2', 'On a 7-clock, multiply 5 by 4. Commit where it lands.', fields([['v2', 'place']], function (st) { return !(st.n === 7 && st.op === 'mul' && st.a === 5 && st.b === 4) ? 'Set 7 places, a × b, a = 5 and b = 4.' : near(st.v2, 6); }, '20 = 2 × 7 + 6.', '20 on a dial of 7: what is left over?')),
        M('M3', 'On a 12-clock, find the smallest b above 0 that makes 3 × b land on 0. Set it and commit it.', fields([['v3', 'b']], function (st) { return !(st.n === 12 && st.op === 'mul' && st.a === 3 && st.b === 4) ? 'Set 12 places, a × b, a = 3, then the smallest b that lands on 0.' : near(st.v3, 4); }, '3 × 4 lands on 0, though neither is 0. Beware of cancelling.', 'Commit the b on the dial.'))
      ] },
    2: { name: 'CLOCK DIAL digit machines', label: 'Digit tiles with the weight of each place mod 9 or 11', init: { d3: 1, d2: 2, d1: 3, d0: 4, mo: 9 },
      fig: function (st, m) { return F.digits({ num: '' + st.d3 + st.d2 + st.d1 + st.d0, mod: st.mo, ask: m !== 'M3' }); },
      sliders: [[['d3', 'thousands', 0, 9, 1], ['d2', 'hundreds', 0, 9, 1]], [['d1', 'tens', 0, 9, 1], ['d0', 'units', 0, 9, 1]]],
      controls: function (view, st, api) { choose(view, st, api, 'mo', [['mod-9', 'mod 9', 9], ['mod-11', 'mod 11', 11]]); },
      missions: [
        M('M1', 'Load 4725 into the mod 9 machine. Commit the digit sum.', fields([['s1', 'digit sum']], function (st) { return !(st.mo === 9 && '' + st.d3 + st.d2 + st.d1 + st.d0 === '4725') ? 'Choose mod 9 and build 4725.' : near(st.s1, 18); }, '18, which 9 divides. So 9 divides 4725.', 'Add the four digits.')),
        M('M2', 'Same number, mod 11. Commit the remainder.', fields([['s2', 'remainder']], function (st) { return !(st.mo === 11 && '' + st.d3 + st.d2 + st.d1 + st.d0 === '4725') ? 'Choose mod 11 and keep 4725.' : near(st.s2, 6); }, '5 − 2 + 7 − 4 = 6.', 'Start at the units: plus, minus, plus, minus.')),
        M('M3', 'Mod 9, build 5?71 so that 9 divides it. Commit the hundreds digit.', fields([['s3', 'digit']], function (st) { return !(st.mo === 9 && st.d3 === 5 && st.d2 === 5 && st.d1 === 7 && st.d0 === 1) ? 'Mod 9, thousands 5, tens 7, units 1; then find the hundreds digit.' : near(st.s3, 5); }, '5 + 5 + 7 + 1 = 18.', 'Commit the digit you set.'))
      ] },
    3: { name: 'CLOCK DIAL cycle tracer', label: 'A dial tracing the powers of a number as a star path', init: { a: 3, n: 7, k: 0 },
      fig: function (st, m) { return F.cycle({ a: st.a, n: st.n, k: st.k, ask: m === 'M3' }); },
      sliders: [[['a', 'base a', 2, 12, 1], ['n', 'places', 3, 13, 1]], [['k', 'hops', 0, 24, 1]]],
      missions: [
        M('M1', 'Powers of 3 on a 7-clock. Hop until you are back at 1. Commit the cycle length.', fields([['l1', 'length']], function (st) { return !(st.a === 3 && st.n === 7 && st.k >= 6) ? 'Base 3, 7 places, then hop until the hand is back at 1.' : near(st.l1, 6); }, 'Six hops, six different places.', 'Count hops from 1 back to 1.')),
        M('M2', 'Now base 2 on the 7-clock. Commit the cycle length.', fields([['l2', 'length']], function (st) { return !(st.a === 2 && st.n === 7 && st.k >= 3) ? 'Base 2, 7 places, then hop until back at 1.' : near(st.l2, 3); }, 'Only three, and 3 divides 6.', 'Count hops to the first 1.')),
        M('M3', 'Base 2 on an 11-clock. Set 14 hops and commit where the hand is.', fields([['l3', 'place']], function (st) { return !(st.a === 2 && st.n === 11 && st.k === 14) ? 'Base 2, 11 places, 14 hops.' : near(st.l3, 5); }, '14 = 10 + 4, and 2 to the 4th is 16, which leaves 5.', 'Ten hops bring you home. How many are left?'))
      ] },
    4: { name: 'CLOCK DIAL lockbox', label: 'A lockbox that locks with power e and opens with power d on a 33-clock', init: { x: 2, e: 3, d: 1 },
      fig: function (st, m) { return F.lock({ m: st.x, e: st.e, d: st.d, askc: m === 'M1', asko: m === 'M1' }); },
      sliders: [[['x', 'message', 0, 32, 1]], [['e', 'public e', 1, 19, 2], ['d', 'private d', 1, 19, 1]]],
      missions: [
        M('M1', 'Public e = 3. Lock the message 4. Commit the locked number.', fields([['k1', 'locked']], function (st) { return !(st.x === 4 && st.e === 3) ? 'Set the message to 4 and e to 3.' : near(st.k1, 31); }, '64 = 33 + 31.', 'Cube the message, keep the remainder on 33.')),
        M('M2', 'With e = 3, find a private d that opens every message. Set it and commit it.', fields([['k2', 'd']], function (st) { return !(st.e === 3 && st.d % 10 === 7 && st.x > 1) ? 'Keep e = 3 and a message above 1. Turn d until the box opens for every message you try.' : near(st.k2, st.d); }, 'It opens. Check a few other messages too.', 'Commit the d on the slider.')),
        M('M3', 'With e = 3, find a message above 1 that the lock leaves unchanged. Commit the locked number.', fields([['k3', 'locked']], function (st) { return !(st.e === 3 && st.x > 1 && lockAt(st) === st.x) ? 'Keep e = 3 and try messages until the locked number equals the message.' : near(st.k3, st.x); }, 'A toy lock leaks: some messages leave it just as they entered.', 'Commit the number inside the locked box.'))
      ] }
  };
  g.TPF_TOYS['7'] = {};
  [1, 2, 3, 4].forEach(function (k) { g.TPF_TOYS['7'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

  /* ---------- "See it move" pop-ups ---------- */
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display="true"></span></div>'; }
  function ex(title, init, rows, fig, read) {
    var st = Object.assign({}, init);
    return { title: title, st: st, render: function (cols) {
      var pic = h('div', { 'class': 'pic' }), out = h('div', { 'class': 'xread', 'aria-live': 'polite' });
      function update() { pic.innerHTML = svg(680, 400, title, fig(st)); out.innerHTML = read(st); S.tex(out); }
      cols.appendChild(h('div', { 'class': 'xfig' }, [pic].concat(rows.map(function (row) { return h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, update, function () { }); })); }))));
      cols.appendChild(h('div', {}, [out]));
      update();
    } };
  }
  var EX = {
    1: ex('Shrink before multiplying', { a: 38, b: 29, n: 12 }, [[['a', 'a', 10, 99, 1], ['b', 'b', 10, 99, 1]], [['n', 'places', 2, 13, 1]]],
      function (st) { return F.reduce(st.a, st.b, st.n); },
      function (st) { var ra = st.a % st.n, rb = st.b % st.n; return '<p>Each number differs from its remainder by whole turns. Whole turns never move the hand.</p>' + tx(st.a + '\\equiv ' + ra + ',\\ \\ ' + st.b + '\\equiv ' + rb) + tx(st.a + '\\cdot ' + st.b + '\\equiv ' + (ra * rb % st.n) + '\\pmod{' + st.n + '}'); }),
    2: ex('What each place is worth', { v: 4725, mo: 9 }, [[['v', 'number', 1000, 9999, 1]], [['mo', 'clock', 9, 11, 2]]],
      function (st) { return F.digits({ num: String(st.v), mod: st.mo }); },
      function (st) { var t = F.digitSum(String(st.v), st.mo); return '<p>' + (st.mo === 9 ? 'On a 9-clock every power of ten stands on 1.' : 'On an 11-clock the powers of ten swing between +1 and −1.') + '</p>' + tx(st.mo === 9 ? '10\\equiv 1\\pmod 9' : '10\\equiv -1\\pmod{11}') + tx(st.v + '\\equiv ' + t + '\\pmod{' + st.mo + '}') + '<p>Scrub the number: the two sides never part.</p>'; }),
    3: ex('Why the powers come home', { a: 3, p: 7 }, [[['a', 'multiply by', 1, 12, 1]], [['p', 'prime p', 5, 11, 2]]],
      function (st) { return F.shuffle(st.a, st.p === 9 ? 7 : st.p); },
      function (st) { var p = st.p === 9 ? 7 : st.p; return st.a % p === 0 ? '<p>Here a is a multiple of p, so everything lands on 0. The theorem asks for p not to divide a.</p>' + tx(st.a + '\\equiv 0\\pmod{' + p + '}') : '<p>The lines only rearrange the numbers, so both rows have the same product. Cancel it.</p>' + tx(st.a + '^{' + (p - 1) + '}\\cdot ' + (p - 1) + '!\\equiv ' + (p - 1) + '!') + tx(st.a + '^{' + (p - 1) + '}\\equiv 1\\pmod{' + p + '}'); }),
    4: ex('Lock, then open', { x: 14, d: 7 }, [[['x', 'message', 0, 32, 1]], [['d', 'private d', 1, 19, 1]]],
      function (st) { return F.lock({ m: st.x, e: 3, d: st.d }); },
      function (st) { var c = F.powmod(st.x, 3, 33), o = F.powmod(c, st.d, 33); return '<p>Lock with the cube, open with power ' + st.d + '.</p>' + tx(st.x + '^3\\equiv ' + c + '\\pmod{33}') + tx(c + '^{' + st.d + '}\\equiv ' + o) + '<p>' + (st.d % 10 === 7 ? 'This key opens every message.' : o === st.x ? 'It opens this one by luck, not every message.' : 'Wrong key: the message stays hidden.') + '</p>'; })
  };
  g.TPF_CH7_KIT = { explain: EX };
})(window.TPFStage, window);
