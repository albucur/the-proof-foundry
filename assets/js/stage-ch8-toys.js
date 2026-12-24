/* The Proof Foundry · Shelf VIII toys (M13a): BRIDGE WALKER, PICK BOARD, POLYHEDRON PRESS, PASCAL TREE, DOOR SIM, TRAFFIC NETWORK,
   and their "See it move" pop-ups. Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH8_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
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
      var draw = function () { if (spec.clean) spec.clean(st); pic.innerHTML = svg(680, 400, spec.label, spec.fig(st, m)); };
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

  /* ---------- BRIDGE WALKER: tap a land to start, then tap the next land ---------- */
  function stand(st) { return st.path.length ? st.path[st.path.length - 1] : null; }
  function walkedAll(st, map, extra) { return st.map === map && st.extra === extra && st.used.length === F.edgesOf(map, extra).length; }
  function wipe(st) { st.path = []; st.used = []; }
  function hop(st, to) {
    var at = stand(st);
    if (at === null) { st.path = [to]; return ''; }
    var es = F.edgesOf(st.map, st.extra), i;
    for (i = 0; i < es.length; i++) if (st.used.indexOf(i) < 0 && ((es[i][0] === at && es[i][1] === to) || (es[i][1] === at && es[i][0] === to))) { st.used.push(i); st.path.push(to); return ''; }
    return 'No unused bridge joins those two.';
  }

  /* ---------- DOOR SIM: a seeded run of 1,000 games ---------- */
  function sim(n, knows) {
    var seed = 12345 + n * 7 + (knows ? 0 : 1), rnd = function () { seed = (seed * 48271) % 2147483647; return seed / 2147483647; };
    var stay = 0, sw = 0, games = 0;
    while (games < 1000) {
      var prize = Math.floor(rnd() * n), pick = Math.floor(rnd() * n), left;
      if (knows) { left = prize !== pick ? prize : (pick + 1 + Math.floor(rnd() * (n - 1))) % n; }
      else { left = (pick + 1 + Math.floor(rnd() * (n - 1))) % n; if (prize !== pick && prize !== left) continue; }
      games++; if (pick === prize) stay++; if (left === prize) sw++;
    }
    return { stay: stay, sw: sw };
  }
  function doorFig(st, m) {
    var n = st.n, pick = st.pick > n ? 0 : st.pick, open = [], left = 0, i;
    if (pick) { left = pick === 1 ? 2 : 1; for (i = 1; i <= n; i++) if (i !== pick && i !== left) open.push(i); }
    var s = F.doors({ n: n, pick: pick, open: open, left: left, y: 24, h: 140 });
    s += F.R(40, 184, 600, 200, 'plate', 12) + F.Tx(340, 222, (st.knows ? 'the host knows' : 'the host guesses') + ': ' + (pick ? (n - 2) + ' empty door' + (n > 3 ? 's' : '') + ' opened' : 'pick a door first'), 'big');
    if (st.ran === st.n + ':' + st.knows && pick) {
      var r = sim(n, st.knows);
      [['stay', r.stay, 248], ['switch', r.sw, 306]].forEach(function (v) {
        s += F.Tx(114, v[2] + 24, v[0], 'mono') + F.R(180, v[2], 340, 34, 'tile', 6) + F.R(180, v[2], v[1] * 0.34, 34, v[0] === 'stay' ? 'tile violet' : 'tile cyan', 6) + F.Tx(576, v[2] + 24, v[1] + ' wins', 'mono');
      });
      s += F.Tx(340, 368, '1,000 games' + (st.knows ? '' : ' that happened to show no puck'), 'dim');
    } else s += F.Tx(340, 296, 'commit a door, then run 1,000 games', 'dim');
    return s;
  }

  var SPEC = {
    1: { name: 'BRIDGE WALKER', label: 'A walker on a network of bridges with degree counters', init: { map: 'konig', extra: 0, path: [], used: [] },
      fig: function (st) { return F.net({ map: st.map, extra: st.extra, used: st.used, here: stand(st), glow: false }) + F.side([[st.map === 'konig' ? 'Königsberg' : 'the house', 'big'], ['letter · degree'], null, ['bridges ' + F.edgesOf(st.map, st.extra).length], ['walked ' + st.used.length, 'big'], null, [st.path.length ? 'you stand on ' + F.MAPS[st.map].names[stand(st)] : 'tap a start'], [st.extra ? 'one bridge built' : 'gold = crossed']]); },
      controls: function (view, st, api) {
        var set = function (map, extra) { return function () { st.map = map; st.extra = extra; wipe(st); st.msg = ''; api.redraw(); }; };
        row(view, 'moves', [press('map-konig', 'Königsberg', st.map === 'konig', set('konig', 0)), press('map-house', 'the house', st.map === 'house', set('house', 0)),
          press('build', 'BUILD A BRIDGE', st.extra === 1, set('konig', st.extra ? 0 : 1)), btn('wipe', 'WIPE WALK', function () { wipe(st); st.msg = ''; api.redraw(); })]);
        row(view, 'moves', F.MAPS[st.map].names.map(function (x, i) { return btn('go-' + x, (st.path.length ? 'to ' : 'start ') + x, function () { st.msg = hop(st, i); st.cls = 'no'; api.redraw(); }); }));
      },
      missions: [
        M('M1', 'Königsberg as built. Commit how many lands have an odd number of bridges.', fields([['v1', 'odd lands']], function (st) { return !(st.map === 'konig' && st.extra === 0) ? 'Choose Königsberg with no new bridge.' : near(st.v1, 4); }, 'Four odd places. A walk can afford only two.', 'Read the degree beside each letter.')),
        M('M2', 'Build one bridge, then walk all eight. Commit how many odd lands remain.', fields([['v2', 'odd lands']], function (st) { return !walkedAll(st, 'konig', 1) ? 'Build the bridge and cross all eight, each once. Start on an odd land.' : near(st.v2, 2); }, 'Two odd places: you start on one and end on the other.', 'Count the odd degrees now.')),
        M('M3', 'Walk all eight lines of the house. Then commit the sum of all its degrees.', fields([['v3', 'degree sum']], function (st) { return !walkedAll(st, 'house', 0) ? 'Choose the house and draw all eight lines, each once. Start on A or B.' : near(st.v3, 16); }, '16 = 2 × 8. Every line has two ends.', 'Add the five degrees.'))
      ] },
    2: { name: 'PICK BOARD', label: 'Skaters to pick, with every order of the chosen ones stacked', init: { n: 5, k: 2, ordered: true, picked: [] },
      clean: function (st) { st.picked = st.picked.filter(function (x) { return x <= st.n; }).slice(0, st.k); },
      fig: function (st) { return F.board({ n: st.n, k: st.k, picked: st.picked, ordered: st.ordered }); },
      sliders: [[['n', 'skaters', 3, 8, 1], ['k', 'picks', 1, 3, 1]]],
      controls: function (view, st, api) {
        var list = [], i;
        for (i = 1; i <= st.n; i++) (function (j) { list.push(press('sk-' + j, String(j), st.picked.indexOf(j) >= 0, function () { var at = st.picked.indexOf(j); if (at >= 0) st.picked.splice(at, 1); else if (st.picked.length < st.k) st.picked.push(j); st.msg = ''; api.redraw(); })); })(i);
        row(view, 'moves skaters', list);
        row(view, 'moves', [press('in-order', 'in order', st.ordered, function () { st.ordered = true; api.redraw(); }), press('as-group', 'as a group', !st.ordered, function () { st.ordered = false; api.redraw(); })]);
      },
      missions: [
        M('M1', 'Captain then alternate from 5 skaters. Pick two in order, then commit the number of possible picks.', fields([['c1', 'ordered picks']], function (st) { return !(st.n === 5 && st.k === 2 && st.ordered && st.picked.length === 2) ? 'Set 5 skaters, 2 picks, in order, and tap two.' : near(st.c1, 20); }, '5 × 4 = 20.', 'How many choices first? Then second?')),
        M('M2', 'Now a pair with no titles. Switch to groups and commit the count.', fields([['c2', 'groups']], function (st) { return !(st.n === 5 && st.k === 2 && !st.ordered && st.picked.length === 2) ? 'Keep 5 and 2, choose “as a group”, with two tapped.' : near(st.c2, 10); }, '20 / 2 = 10.', 'Each group was counted how many times?')),
        M('M3', '6 skaters, lines of 3. Tap a line. Commit how many different lines exist.', fields([['c3', 'lines']], function (st) { return !(st.n === 6 && st.k === 3 && !st.ordered && st.picked.length === 3) ? 'Set 6 skaters, 3 picks, as a group, and tap three.' : near(st.c3, 20); }, '6 × 5 × 4 = 120 lists, 6 per line: 20.', 'Count ordered picks, then divide by the orders of one line.'))
      ] },
    3: { name: 'POLYHEDRON PRESS', label: 'Regular polygons pressed together at one corner, and the solid they fold into', init: { p: 4, q: 3 },
      fig: function (st, m) {
        var key = st.p + ',' + st.q, sol = F.SOLIDS[key], a = 180 - 360 / st.p, tot = st.q * a;
        var s = F.corner({ p: st.p, q: st.q, cx: 170, cy: 170, len: { 3: 116, 4: 84, 5: 62, 6: 50 }[st.p] });
        s += F.Tx(170, 372, st.q + ' × ' + fx(a) + '° = ' + fx(tot) + '°', 'big') + F.R(352, 16, 316, 372, 'plate', 12);
        if (sol) s += F.solid(sol[0], 510, 170, 112) + F.Tx(510, 328, sol[1], 'big') + F.Tx(510, 364, 'faces ' + sol[4] + ' · edges ?', 'dim');
        else s += F.Tx(510, 190, tot === 360 ? 'lies flat' : 'overlaps', 'big') + F.Tx(510, 232, 'no solid', 'big');
        return s;
      },
      sliders: [[['p', 'sides p', 3, 6, 1], ['q', 'at a corner q', 3, 6, 1]]],
      missions: [
        M('M1', 'Triangles, three at a corner. Commit the number of edges of the solid.', fields([['e1', 'edges']], function (st) { return !(st.p === 3 && st.q === 3) ? 'Set p = 3 and q = 3.' : near(st.e1, 6); }, '4 faces × 3 sides, halved: 6.', 'Faces times sides counts each edge twice.')),
        M('M2', 'Pentagons, three at a corner. Commit the number of edges.', fields([['e2', 'edges']], function (st) { return !(st.p === 5 && st.q === 3) ? 'Set p = 5 and q = 3.' : near(st.e2, 30); }, '12 × 5 / 2 = 30.', 'Faces times sides, then halve.')),
        M('M3', 'Hexagons, three at a corner. Commit the total angle there.', fields([['e3', 'degrees']], function (st) { return !(st.p === 6 && st.q === 3) ? 'Set p = 6 and q = 3.' : near(st.e3, 360); }, 'Flat. No fold, no corner, no solid.', 'Add the three inner angles.'))
      ] },
    4: { name: 'PASCAL TREE', label: 'The unplayed games of a stopped series, on Pascal’s triangle', init: { a: 2, b: 2 },
      fig: function (st, m) {
        var sh = F.share(st.a, st.b);
        return F.tree({ a: st.a, b: st.b }) + F.side([['unplayed', 'big'], ['leader needs ' + st.a], ['trailer needs ' + st.b], ['games on paper ' + sh.n], ['records ' + sh.all, 'big'], null, ['gold: leader wins'], ['indigo: trailer wins']]);
      },
      sliders: [[['a', 'leader needs', 1, 4, 1], ['b', 'trailer needs', 1, 4, 1]]],
      missions: [
        M('M1', 'First to 3, stopped at 2–0. Set what each side needs and commit the trailer’s share.', fields([['t1', 'trailer’s share']], function (st) { return !(st.a === 1 && st.b === 3) ? 'The leader needs 1 more, the trailer 3.' : near(st.t1, 1 / 8); }, 'Three heads in a row: 1/8.', 'Count the indigo records out of all of them.')),
        M('M2', 'Best of 7, stopped at 3–2. Commit the trailer’s share.', fields([['t2', 'trailer’s share']], function (st) { return !(st.a === 1 && st.b === 2) ? 'First to 4 at 3–2: the leader needs 1, the trailer 2.' : near(st.t2, 1 / 4); }, 'One record of four.', 'Two games on paper, four records.')),
        M('M3', 'Best of 7, stopped at 2–0. Commit the leader’s share.', fields([['t3', 'leader’s share']], function (st) { return !(st.a === 2 && st.b === 4) ? 'First to 4 at 2–0: the leader needs 2, the trailer 4.' : near(st.t3, 13 / 16); }, '26 of 32 records: 13/16.', 'Add the gold leaves, out of 32.'))
      ] },
    5: { name: 'DOOR SIM', label: 'Brass doors: commit a door, then run a thousand games', init: { n: 3, knows: true, pick: 0, ran: false },
      clean: function (st) { if (st.pick > st.n) { st.pick = 0; st.ran = false; } },
      fig: doorFig,
      sliders: [[['n', 'doors', 3, 8, 1]]],
      controls: function (view, st, api) {
        var list = [], i;
        for (i = 1; i <= st.n; i++) (function (j) { list.push(press('door-' + j, 'door ' + j, st.pick === j, function () { st.pick = j; st.ran = false; st.msg = ''; api.redraw(); })); })(i);
        row(view, 'moves', list);
        row(view, 'moves', [press('host-knows', 'host knows', st.knows, function () { st.knows = true; st.ran = false; api.redraw(); }), press('host-random', 'host guesses', !st.knows, function () { st.knows = false; st.ran = false; api.redraw(); }),
          btn('run', 'RUN 1,000 GAMES', function () { if (!st.pick) { st.msg = 'Commit a door first.'; st.cls = 'no'; } else { st.ran = st.n + ':' + st.knows; st.msg = ''; } api.redraw(); })]);
      },
      missions: [
        M('M1', '3 doors, host knows. Pick, run, then commit the chance that switching wins.', fields([['d1', 'switch wins']], function (st) { return !(st.n === 3 && st.knows && st.pick && st.ran === '3:true') ? 'Set 3 doors, host knows, pick a door and run.' : near(st.d1, 2 / 3); }, 'Two in three: switching wins whenever you first missed.', 'When was your first pick wrong?')),
        M('M2', '4 doors, the host opens two empties. Commit the chance that switching wins.', fields([['d2', 'switch wins']], function (st) { return !(st.n === 4 && st.knows && st.pick && st.ran === '4:true') ? 'Set 4 doors, host knows, pick and run.' : near(st.d2, 3 / 4); }, 'Three in four.', 'How often is the first pick wrong?')),
        M('M3', '3 doors, the host guesses and happens to show nothing. Commit the chance now.', fields([['d3', 'switch wins']], function (st) { return !(st.n === 3 && !st.knows && st.pick && st.ran === '3:false') ? 'Set 3 doors, host guesses, pick and run.' : near(st.d3, 1 / 2); }, 'Even. A lucky host tells you less than a knowing one.', 'Compare the two bars.'))
      ] },
    6: { name: 'TRAFFIC NETWORK', label: 'Two routes to the rink and a free tunnel between them', init: { n: 3000, open: false },
      fig: function (st) { return F.braess({ n: st.n, open: st.open, ask: true }); },
      sliders: [[['n', 'cars', 1000, 5000, 500]]],
      controls: function (view, st, api) {
        row(view, 'moves', [press('t-shut', 'tunnel shut', !st.open, function () { st.open = false; st.msg = ''; api.redraw(); }), press('t-open', 'tunnel open', st.open, function () { st.open = true; st.msg = ''; api.redraw(); })]);
      },
      missions: [
        M('M1', '4,000 cars, tunnel shut, split evenly. Commit each drive time.', fields([['r1', 'minutes']], function (st) { return !(st.n === 4000 && !st.open) ? 'Set 4,000 cars with the tunnel shut.' : near(st.r1, 65); }, '20 + 45 = 65.', '2,000 cars on a cars/100 road, then 45.')),
        M('M2', 'Open the tunnel and let each driver choose for himself. Commit the drive time.', fields([['r2', 'minutes']], function (st) { return !(st.n === 4000 && st.open) ? 'Set 4,000 cars with the tunnel open.' : near(st.r2, 80); }, '40 + 0 + 40 = 80. Everyone is later.', 'Even jammed, a narrow road beats 45. So who uses it?')),
        M('M3', 'Tunnel open. One driver leaves alone for a road plus a 45. Commit his time.', fields([['r3', 'minutes']], function (st) { return !(st.n === 4000 && st.open) ? 'Set 4,000 cars with the tunnel open.' : near(st.r3, 85); }, '40 + 45 = 85. So nobody moves.', 'One crowded road, then the 45.'))
      ] }
  };
  g.TPF_TOYS['8'] = {};
  [1, 2, 3, 4, 5, 6].forEach(function (k) { g.TPF_TOYS['8'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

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
  /* the cube drawn flat: first a tree reaching all eight corners (7 edges), then the 5 edges that close faces */
  var CUBE = [[120, 40], [560, 40], [560, 360], [120, 360], [240, 120], [440, 120], [440, 280], [240, 280]];
  var STEPS = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 6], [3, 7], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4]];
  function growth(st) {
    var seen = { 0: 1 }, s = '', i;
    for (i = 0; i < st.e; i++) { var a = CUBE[STEPS[i][0]], b = CUBE[STEPS[i][1]]; seen[STEPS[i][0]] = seen[STEPS[i][1]] = 1; s += F.L(a[0], a[1], b[0], b[1], i === st.e - 1 ? 'bridge walked' : 'bridge'); }
    var v = Object.keys(seen).length;
    Object.keys(seen).forEach(function (j) { s += F.C(CUBE[j][0], CUBE[j][1], 12, 'land'); });
    return { s: s, v: v, e: st.e, f: st.e - v + 2 };
  }
  var EX = {
    1: ex('Every bridge has two ends', { extra: 0 }, [[['extra', 'new bridges', 0, 3, 1]]],
      function (st) { return F.net({ map: 'konig', extra: st.extra, glow: true }) + F.side([['bridges', 'big'], [String(7 + st.extra), 'big'], null, ['degrees add to'], [String(14 + 2 * st.extra), 'big'], null, ['odd lands'], [String(F.oddCount('konig', st.extra)), 'big']]); },
      function (st) { var d = F.degrees('konig', st.extra); return '<p>Each bridge adds one to two different lands, so the total is always twice the bridges.</p>' + tx(d.join('+') + '=' + (14 + 2 * st.extra)) + tx('2\\times ' + (7 + st.extra) + '=' + (14 + 2 * st.extra)) + '<p>An even total forces an even number of odd lands.</p>'; }),
    2: ex('The captain is in or out', { n: 5, k: 2 }, [[['n', 'n', 2, 7, 1], ['k', 'k', 1, 6, 1]]],
      function (st) { var k = Math.min(st.k, st.n - 1); return F.pascal({ rows: 7, top: 30, dy: 48, dx: 80, r: 21, hot: [st.n + ':' + k], lit: [(st.n - 1) + ':' + (k - 1), (st.n - 1) + ':' + k] }); },
      function (st) { var n = st.n, k = Math.min(st.k, st.n - 1); return '<p>Fix one skater. Groups with him: choose the other ' + (k - 1) + ' from ' + (n - 1) + '. Groups without him: choose all ' + k + ' from ' + (n - 1) + '.</p>' + tx('C(' + n + ',' + k + ')=' + F.choose(n, k)) + tx('C(' + (n - 1) + ',' + (k - 1) + ')+C(' + (n - 1) + ',' + k + ')') + tx(F.choose(n - 1, k - 1) + '+' + F.choose(n - 1, k) + '=' + F.choose(n, k)); }),
    3: ex('Each new edge pays for itself', { e: 4 }, [[['e', 'edges drawn', 1, 12, 1]]],
      function (st) { return growth(st).s; },
      function (st) { var r = growth(st); return '<p>' + (st.e <= 7 ? 'A new edge reaching a new corner adds 1 to V and 1 to E.' : 'A new edge between old corners splits a face: 1 more E and 1 more F.') + '</p>' + tx('V=' + r.v + ',\\ E=' + r.e + ',\\ F=' + r.f) + tx(r.v + '-' + r.e + '+' + r.f + '=2') + '<p>The outside counts as a face.</p>'; }),
    4: ex('Play the dead games too', { a: 2, b: 3 }, [[['a', 'leader needs', 1, 4, 1], ['b', 'trailer needs', 1, 4, 1]]],
      function (st) { var sh = F.share(st.a, st.b); return F.tree({ a: st.a, b: st.b }) + F.side([['trailer takes', 'dim'], [F.frac(sh.trail, sh.all), 'big'], null, ['leader takes'], [F.frac(sh.lead, sh.all), 'big']]); },
      function (st) { var sh = F.share(st.a, st.b); return '<p>At most ' + sh.n + ' more games decide it. Write all ' + sh.all + ' records, even games nobody needs: now every record is equally likely.</p>' + tx('\\text{leader}=\\dfrac{' + sh.lead + '}{' + sh.all + '}') + tx('\\text{trailer}=\\dfrac{' + sh.trail + '}{' + sh.all + '}') + '<p>Assumption: independent games, equal chances.</p>'; }),
    5: ex('Where the chance goes', { n: 3 }, [[['n', 'doors', 3, 12, 1]]],
      function (st) { var open = [], i; for (i = 3; i <= st.n; i++) open.push(i); return F.doors({ n: st.n, pick: 1, open: open, left: 2, y: 40 }) + F.R(40, 250, 600, 60, 'tile', 8) + F.R(40, 250, 600 / st.n, 60, 'tile violet', 8) + F.R(40 + 600 / st.n, 250, 600 - 600 / st.n, 60, 'tile cyan', 8) + F.Tx(340, 350, 'violet: stay wins · cyan: switch wins', 'dim'); },
      function (st) { return '<p>Your door was picked before anything opened. The host cannot open the puck, so nothing he does improves that first guess.</p>' + tx('P(\\text{stay})=\\tfrac{1}{' + st.n + '}') + tx('P(\\text{switch})=\\tfrac{' + (st.n - 1) + '}{' + st.n + '}'); }),
    6: ex('When a shortcut pays', { n: 4000 }, [[['n', 'cars', 1000, 5000, 250]]],
      function (st) { return F.braess({ n: st.n, open: true }); },
      function (st) { var shut = F.times(st.n, false).t, open = F.times(st.n, true).t; return '<p>Drag the traffic and compare.</p>' + tx('\\text{shut: }' + shut + '\\text{ min}') + tx('\\text{open: }' + open + '\\text{ min}') + '<p>' + (open < shut ? 'Light traffic: the tunnel helps.' : open === shut ? 'Exactly even.' : 'Heavy traffic: the tunnel hurts everyone.') + '</p>'; })
  };
  g.TPF_CH8_KIT = { explain: EX };
})(window.TPFStage, window);
