/* The Proof Foundry · Finale toys (M15a): DEPENDENCY MAP (with the audit of four forged plates), TOOL FINDER, COLLATZ TRAIL,
   and their explanation pop-ups. Each toy: render(view, side, state, api); missions M1 to M3 vault the room. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_FINALE_ART, MAP = ART.map, BY = MAP.BY, btn = K.btn, T = K.T;
  var parse = g.TPF_CH3_KIT.parse;
  function near(v, want) { return Math.abs(parse(v) - want) < 1e-9; }
  var P = function (s) { return S.formatPlayerText(s); };
  var FORGED = MAP.NODES.filter(function (n) { return n.kind === 'forged'; }).map(function (n) { return n.id; });
  var BROKEN = { examples: 'Broken thread: examples only. Checked cases are not a proof.', zero: 'Broken thread: it divides by a − b, which is zero.',
    diagram: 'Broken thread: the drawing puts a point where it cannot be.', circle: 'Broken thread: it runs in a circle back to the plate it should support.' };
  function soundDown(id) { return MAP.downstream(id).filter(function (p) { return BY[p].kind !== 'forged'; }); }
  function kindName(n) { return n.kind === 'iou' ? 'Foundation (IOU)' : n.kind === 'forged' ? 'Forged plate' : 'Plate · Shelf ' + n.shelf; }
  function names(ids) { return ids.map(function (p) { return BY[p].name; }); }

  /* ---------- shared: a mission strip and commit fields ---------- */
  function missions(side, st, api, list) {
    var m = st.m || 'M1';
    side.appendChild(h('div', { 'class': 'mrow', role: 'tablist' }, list.map(function (x) {
      var done = api.done(x[0]);
      return btn('mission-' + x[0], (done ? '✓ ' : '') + x[0], function () { st.m = x[0]; st.msg = ''; api.redraw(); },
        { role: 'tab', 'aria-selected': String(x[0] === m), 'aria-label': 'Mission ' + x[0] + (done ? ', done' : ''), 'class': done ? 'done' : '' });
    })));
    var task = list.filter(function (x) { return x[0] === m; })[0];
    side.appendChild(T('p', 'task', task[1]));
    return { m: m, c: task[2] };
  }
  function commit(box, st, api, m, c) {
    var fields = h('div', { 'class': 'one' });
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
  }
  function feed(side, st) { if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: P(st.msg) })); }
  function F(fields, right, win, wrong) { return { fields: fields, right: right, win: win, wrong: wrong }; }

  /* ---------- Room 1: the Dependency Map ---------- */
  var MAP_MISSIONS = [
    ['M1', 'Tap the law of cosines. Count everything it rests on, directly or through other plates. Commit the count.',
      F([['d1', 'rests on (count)']], function (st) { return st.sel !== 'cos' ? 'Tap the law of cosines on the map first.' : near(st.d1, MAP.upstream('cos').length); },
        'Six: distance formula, unit circle, Pythagoras, similarity, congruence and area, and the parallel postulate.', 'Count every lit plate and foundation behind it, not only the direct threads.')],
    ['M2', 'Tap induction. Count every plate it supports, directly or through other plates. Commit the count.',
      F([['d2', 'supports (count)']], function (st) { return st.sel !== 'iou-ind' ? 'Tap the induction foundation first.' : near(st.d2, soundDown('iou-ind').length); },
        'Five: infinitely many primes, √2 irrational, Euclid’s recipe, the chessboard sum and Euler’s formula.', 'Count every lit plate in front of it.')],
    ['M3', 'Audit: four plates in the wall are forged. Tap a suspect, then tap MARK AS FORGED. Find all four, then commit how many you found.',
      F([['d3', 'forged plates found']], function (st) { return st.found.length < 4 ? 'Only ' + st.found.length + ' of the four forged plates are marked so far.' : near(st.d3, 4); },
        'All four found: examples only, dividing by zero, the wrong drawing, and the circular thread.', 'Count the plates you marked.')]
  ];
  function mapInfo(side, st, api) {
    var n = st.sel && BY[st.sel];
    var box = h('div', { 'class': 'dinfo' });
    if (!n) { box.appendChild(T('p', 'small', 'Tap any plate or foundation on the map.')); side.appendChild(box); return; }
    var exposed = n.kind === 'forged' && st.found.indexOf(n.id) >= 0;
    box.appendChild(T('p', 'ckind', exposed ? 'Forged plate · found' : n.kind === 'forged' ? 'Plate · Shelf ' + n.shelf : kindName(n)));
    box.appendChild(T('p', 'dname', n.name));
    var up = MAP.upstream(n.id), dn = soundDown(n.id);
    box.appendChild(T('p', 'small up', 'Rests on (' + up.length + '): ' + (up.length ? names(n.on).join('; ') : 'nothing: a foundation')));
    box.appendChild(T('p', 'small down', 'Supports (' + dn.length + '): ' + (dn.length ? names(dn.filter(function (p) { return MAP.NODES.some(function (q) { return q.id === p && q.on.indexOf(n.id) >= 0; }); })).join('; ') : 'nothing further')));
    if (exposed) box.appendChild(T('p', 'small broken', BROKEN[n.broken]));
    side.appendChild(box);
  }
  function renderMap(view, side, st, api) {
    if (!st.found) st.found = [];
    if (st.sel === undefined) st.sel = null;
    var pic = h('div', { 'class': 'pic dmap' });
    var draw = function () {
      pic.innerHTML = MAP.svg({ sel: st.sel, found: st.found });
      pic.querySelectorAll('[data-node]').forEach(function (el) {
        var pick = function () { st.sel = el.getAttribute('data-node'); st.msg = ''; api.redraw(); };
        el.addEventListener('click', pick);
        el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pick(); } });
      });
    };
    draw(); view.appendChild(pic);
    var t = missions(side, st, api, MAP_MISSIONS);
    var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
    commit(box, st, api, t.m, t.c);
    feed(side, st);
    mapInfo(side, st, api);
    var n = st.sel && BY[st.sel], rowb = [];
    if (t.m === 'M3') {
      rowb.push(btn('mark', 'MARK AS FORGED', function () {
        if (!n) { st.msg = 'Tap a suspect plate first.'; st.cls = 'no'; return api.redraw(); }
        if (n.kind !== 'forged') { st.msg = 'That plate holds: its threads reach the IOU list without a break.'; st.cls = 'no'; return api.redraw(); }
        if (st.found.indexOf(n.id) < 0) st.found.push(n.id);
        st.msg = BROKEN[n.broken] + ' Found ' + st.found.length + ' of 4.'; st.cls = 'ok'; api.redraw();
      }));
    }
    rowb.push(btn('clear', 'CLEAR', function () { st.sel = null; st.msg = ''; api.redraw(); }));
    side.appendChild(h('div', { 'class': 'tctl' }, rowb));
    feed(side, st);
    if (t.m === 'M3') view.appendChild(h('p', { 'class': 'tally', role: 'status', text: 'Audit: ' + st.found.length + ' of 4 forged plates found' }));
    else if (n) view.appendChild(h('p', { 'class': 'tally', role: 'status', text: n.name + ' · rests on ' + MAP.upstream(n.id).length + ' · supports ' + soundDown(n.id).length }));
    else view.appendChild(h('p', { 'class': 'tally', role: 'status', text: 'Gold: rests on · teal: supports' }));
  }

  /* ---------- Room 2: the Tool Finder ---------- */
  var TOOLS = [['I', 'Shelf I · counterexample and contradiction'], ['II', 'Shelf II · algebra you can see'], ['IV', 'Shelf IV · one clever line'], ['V', 'Shelf V · the unit circle'],
    ['VI', 'Shelf VI · induction'], ['VII', 'Shelf VII · clock arithmetic'], ['VIII', 'Shelf VIII · counting and networks'], ['IX', 'Shelf IX · infinite sums']];
  var TOOL_MISSIONS = [
    ['M1', 'Which shelf’s tool proves that 7ⁿ − 1 is always divisible by 6? Pick the shelf, then commit the remainder when 7³ − 1 is divided by 6.', 'VII',
      F([['t1', 'remainder']], function (st) { return st.tool !== 'VII' ? 'Pick the shelf first: remainders live on the clock shelf.' : near(st.t1, 0); }, 'Shelf VII: 7 ≡ 1 (mod 6), so 7ⁿ ≡ 1 and the remainder is 0.', 'Compute 343 − 1.')],
    ['M2', 'Which shelf’s tool counts the segments joining 10 points, every pair joined? Pick the shelf, then commit the count.', 'VIII',
      F([['t2', 'segments']], function (st) { return st.tool !== 'VIII' ? 'Pick the shelf first: counting without counting lives on the networks shelf.' : near(st.t2, 45); }, 'Shelf VIII: 10 × 9 / 2 = 45.', 'Each pair is counted twice if you do 10 × 9.')],
    ['M3', 'Which shelf’s tool sums 1 + 2/3 + 4/9 + …? Pick the shelf, then commit the sum as a fraction.', 'IX',
      F([['t3', 'sum']], function (st) { return st.tool !== 'IX' ? 'Pick the shelf first: endless sums live on the infinity shelf.' : near(st.t3, 3); }, 'Shelf IX: 1/(1 − 2/3) = 3.', 'First term 1, ratio 2/3.')]
  ];
  function toolFig(st) {
    var s = B_R(1, 1, 678, 398, 'wall', 10);
    TOOLS.forEach(function (t, i) {
      var x = 30 + (i % 4) * 160, y = 60 + Math.floor(i / 4) * 160, on = st.tool === t[0];
      s += B_R(x, y, 140, 120, 'plate sound' + (on ? ' sel' : ''), 10) + B_Tx(x + 70, y + 70, t[0], 'big');
    });
    s += B_Tx(340, 370, st.tool ? 'Tool chosen: Shelf ' + st.tool : 'Which shelf owns the tool?', 'big');
    return B_svg(680, 400, 'Eight shelves to choose a tool from', s);
  }
  var B3 = g.TPF_CH3_ART.fig, B_R = B3.R, B_Tx = B3.Tx, B_svg = B3.svg;
  function renderTool(view, side, st, api) {
    if (st.tool === undefined) st.tool = null;
    view.appendChild(h('div', { 'class': 'pic', html: toolFig(st) }));
    view.appendChild(h('div', { 'class': 'lrow moves' }, TOOLS.slice(0, 4).map(tb)));
    view.appendChild(h('div', { 'class': 'lrow moves' }, TOOLS.slice(4).map(tb)));
    function tb(t) { return btn('tool-' + t[0], 'Shelf ' + t[0], function () { st.tool = t[0]; st.msg = ''; api.redraw(); }, { 'aria-pressed': String(st.tool === t[0]), 'aria-label': t[1] }); }
    var t = missions(side, st, api, TOOL_MISSIONS.map(function (x) { return [x[0], x[1], x[3]]; }));
    var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
    commit(box, st, api, t.m, t.c);
    feed(side, st);
  }

  /* ---------- Room 3: the Collatz Trail ---------- */
  function collatz(n) { var out = [n]; while (n !== 1 && out.length < 400) { n = n % 2 === 0 ? n / 2 : 3 * n + 1; out.push(n); } return out; }
  var COL_MISSIONS = [
    ['M1', 'Start at 6 and step through the trail. Commit the highest number it reaches.', F([['k1', 'highest']], function (st) { return st.start !== 6 ? 'Choose start 6.' : near(st.k1, 16); }, '6, 3, 10, 5, 16, 8, 4, 2, 1: the highest is 16.', 'Follow every step.')],
    ['M2', 'Start at 27. Commit how many steps it takes to reach 1.', F([['k2', 'steps']], function (st) { return st.start !== 27 ? 'Choose start 27.' : near(st.k2, collatz(27).length - 1); }, '111 steps, climbing to 9,232 on the way.', 'Count the arrows, not the numbers.')],
    ['M3', 'Start at 27. Commit the highest number on its trail.', F([['k3', 'highest']], function (st) { return st.start !== 27 ? 'Choose start 27.' : near(st.k3, Math.max.apply(null, collatz(27))); }, '9,232. A wild climb, and still it falls to 1.', 'Watch the readout as you step.')]
  ];
  function colFig(st) {
    var trail = collatz(st.start), shown = trail.slice(0, st.steps + 1), s = B_R(1, 1, 678, 398, 'wall', 10);
    var top = Math.max.apply(null, trail), X = function (i) { return 50 + i * 600 / Math.max(1, trail.length - 1); }, Y = function (v) { return 330 - v / top * 270; };
    var pts = shown.map(function (v, i) { return X(i).toFixed(1) + ' ' + Y(v).toFixed(1); });
    s += '<path d="M' + pts.join('L') + '" class="trail"/>';
    shown.forEach(function (v, i) { s += B3.C(X(i), Y(v), 4, 'tdot'); });
    var last = shown[shown.length - 1];
    s += B_Tx(340, 40, 'start ' + st.start + ' · step ' + st.steps + ' of ' + (trail.length - 1), 'big');
    s += B_Tx(340, 375, 'now at ' + last + ' · highest so far ' + Math.max.apply(null, shown), 'big');
    return B_svg(680, 400, 'The Collatz trail from ' + st.start, s);
  }
  function renderCol(view, side, st, api) {
    if (st.start === undefined) { st.start = 6; st.steps = 0; }
    var len = collatz(st.start).length - 1;
    view.appendChild(h('div', { 'class': 'pic', html: colFig(st) }));
    view.appendChild(h('div', { 'class': 'lrow moves' }, [6, 7, 27].map(function (n) {
      return btn('cs-' + n, 'start ' + n, function () { st.start = n; st.steps = 0; st.msg = ''; api.redraw(); }, { 'aria-pressed': String(st.start === n) });
    }).concat([
      btn('c-step', 'STEP ›', function () { st.steps = Math.min(len, st.steps + 1); api.redraw(); }),
      btn('c-run', 'RUN TO 1', function () { st.steps = len; api.redraw(); }),
      btn('c-back', 'RESET', function () { st.steps = 0; api.redraw(); })
    ])));
    var t = missions(side, st, api, COL_MISSIONS);
    var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
    commit(box, st, api, t.m, t.c);
    feed(side, st);
  }

  g.TPF_TOYS.F = { 1: { name: 'DEPENDENCY MAP', render: renderMap }, 2: { name: 'TOOL FINDER', render: renderTool }, 3: { name: 'COLLATZ TRAIL', render: renderCol } };

  /* ---------- explanation pop-ups ---------- */
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display="true"></span></div>'; }
  function chainList(id) {
    /* proof chain: foundations first, then plates in dependency order */
    var up = MAP.upstream(id).concat([id]).filter(function (p) { return true; });
    up.sort(function (a, b) { return MAP.depth(a) - MAP.depth(b); });
    return up;
  }
  function exMap(cols) {
    var st = exMap.st = exMap.st || { sel: 'cos', step: 99 };
    var n = BY[st.sel];
    var chain = chainList(st.sel), shown = Math.min(st.step, chain.length);
    var fig = h('div', { 'class': 'xfig', html: MAP.svg({ sel: st.sel, found: [] }) });
    var read = h('div', { 'class': 'xread' });
    read.appendChild(h('p', { 'class': 'ckind', text: kindName(n) }));
    read.appendChild(h('h3', { text: n.name }));
    read.appendChild(h('p', { text: n.why }));
    if (n.kind === 'forged') read.appendChild(h('p', { 'class': 'broken', text: BROKEN[n.broken] }));
    var ol = h('ol', { 'class': 'chain' });
    chain.slice(0, shown).forEach(function (p) { ol.appendChild(h('li', { text: (BY[p].kind === 'iou' ? 'IOU · ' : 'Shelf ' + BY[p].shelf + ' · ') + BY[p].name })); });
    read.appendChild(h('p', { 'class': 'small', text: 'Proof chain, foundations first (' + shown + ' of ' + chain.length + '):' }));
    read.appendChild(ol);
    var nav = h('div', { 'class': 'row' }, [
      btn('ch-prev', '‹', function () { st.step = Math.max(0, shown - 1); S.refresh(); }, { 'aria-label': 'One link back' }),
      btn('ch-next', '›', function () { st.step = Math.min(chain.length, shown + 1); S.refresh(); }, { 'aria-label': 'One link on' })
    ]);
    var pick = h('div', { 'class': 'row dpick' }, [['cos', 'law of cosines'], ['girard', 'Girard'], ['forge-ouro', 'sphere via Girard'], ['lock', 'toy lock']].map(function (p) {
      return btn('pick-' + p[0], p[1], function () { st.sel = p[0]; st.step = 99; S.refresh(); }, { 'aria-pressed': String(st.sel === p[0]) });
    }));
    pick.insertBefore(nav.children[0], pick.firstChild);
    pick.appendChild(nav.children[0]);
    fig.appendChild(pick);
    cols.appendChild(fig); cols.appendChild(read);
  }
  function exSimple(title, text, fig) {
    return function (cols) {
      cols.appendChild(h('div', { 'class': 'xfig', html: fig() }));
      var read = h('div', { 'class': 'xread' });
      read.appendChild(h('h3', { text: title }));
      text.forEach(function (t) { if (t[0] === '$') read.insertAdjacentHTML('beforeend', tx(t.slice(1))); else read.appendChild(h('p', { text: t })); });
      cols.appendChild(read);
    };
  }
  g.TPF_SHELVES_EXPLAIN_F = null;
  var EX = {
    1: { title: 'Why it holds: the proof chain', render: exMap },
    2: { title: 'Borrowing a tool across shelves', render: exSimple('Why 7ⁿ − 1 is always divisible by 6', ['On a clock with 6 hours, 7 lands on 1.', '$7\\equiv 1 \\pmod 6', 'Powers of 1 stay 1, so 7ⁿ − 1 lands on 0.', 'A Shelf VII clock settles a divisibility question from anywhere.'], function () { return B_svg(680, 400, 'Seven on a six-hour clock', B_R(1, 1, 678, 398, 'wall', 10) + B_Tx(340, 200, '7 ≡ 1 (mod 6)', 'big')); }) },
    3: { title: 'Why checks are not proofs', render: exSimple('The long climb from 27', ['The Collatz trail from 27 takes 111 steps.', 'It climbs to 9,232 before it falls to 1.', 'Every start checked so far reaches 1. Endlessly many starts remain, so the question stays open.'], function () { return colFig({ start: 27, steps: 111 }); }) }
  };
  g.TPF_CHF_KIT = { explain: EX, soundDown: soundDown, collatz: collatz };
})(window.TPFStage, window);
