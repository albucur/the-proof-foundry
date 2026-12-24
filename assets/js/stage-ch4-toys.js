/* The Proof Foundry · Shelf IV toys (M9a): five exact SVG instruments and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. IV.5 adds the hexagon as a BONUS: tab (saved as M4, never required). */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH4_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
  var R = F.R, Tx = F.Tx, L = F.L;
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
  function deg(v) { return v + '°'; }
  function pct(v) { return v + '%'; }

  /* ---------- IV.1 · the construction canvas: one extra line, par 1 ---------- */
  var LINES = [['par', 'Parallel to the base'], ['alt', 'Height from the top'], ['bis', 'Halve the top angle']];
  function canvasFig(st) {
    var o = { line: st.line, grab: true, h: 250 };
    return F.tri(st.al, st.be, o) + (st.line === 'none' ? Tx(340, 34, 'add one line, then judge it', 'dim') : '');
  }
  function lineButtons(view, st, m, api) {
    view.appendChild(h('div', { 'class': 'lrow moves' }, LINES.map(function (x) {
      return btn('line-' + x[0], x[1], function () { st.line = x[0]; api.redraw(); }, { 'aria-pressed': String(st.line === x[0]) });
    }).concat([btn('line-none', 'Erase', function () { st.line = 'none'; api.redraw(); })])));
  }
  function capAngles(st) { if (st.al + st.be > 160) st.be = 160 - st.al; }

  /* ---------- IV.2 · shadows, scaling, the goalie cone ---------- */
  function sizeFig(st, m) { return m === 'M1' ? F.shadow(st.sh) : m === 'M2' ? F.nested(st.k) : F.cone(st.d); }

  /* ---------- IV.4 · mirror rink missions have their own puck and stick ---------- */
  var RINK = { M1: [0, 3, 9, 6], M2: [0, 3, 9, 6], M3: [0, 2, 10, 8] };
  function rinkFig(st, m) { var p = RINK[m] || RINK.M1; return F.mirror(p[0], p[1], p[2], p[3], st.x, { u: 20, ghost: st.ghost, line: st.ghost && m === 'M2' }); }

  /* ---------- IV.5 · the compass canvas ---------- */
  var KIND = { M1: 'eq', M2: 'pb', M3: 'ab', M4: 'hex' };
  var GOAL = { M1: ['ca', 'cb', 'join'], M2: ['ca', 'cb', 'line'], M3: ['arc', 'cp', 'cq', 'line'], M4: ['circ', 'step', 'join'] };
  function drawn(st, m) { st.made = st.made || {}; return (st.made[m] = st.made[m] || []); }
  function compassButtons(view, st, m, api) {
    var list = drawn(st, m), par = GOAL[m].length;
    view.appendChild(h('div', { 'class': 'moves mv' }, F.MOVES[KIND[m]].map(function (x) {
      var b = btn('mv-' + x[0], x[1], function () { list.push(x[0]); st.msg = ''; api.redraw(); });
      b.disabled = list.indexOf(x[0]) >= 0 || (x[2] || []).some(function (need) { return list.indexOf(need) < 0; });
      return b;
    })));
    view.appendChild(h('div', { 'class': 'lrow moves' }, [
      h('span', { 'class': 'par', text: 'moves ' + list.length + ' · par ' + par }),
      btn('mv-undo', 'Undo', function () { list.pop(); st.msg = ''; api.redraw(); }),
      btn('mv-clear', 'Clear', function () { list.length = 0; st.msg = ''; api.redraw(); })]));
  }
  function built(m, win) {
    return fields([], function (st) {
      var list = drawn(st, m), goal = GOAL[m];
      if (!goal.every(function (x) { return list.indexOf(x) >= 0; })) return 'Not built yet. Each move must be forced by a compass or a straight edge.';
      return list.length <= goal.length ? true : 'Built, but over par. Erase the moves that did no work.';
    }, win, '');
  }

  var SPEC = {
    1: { name: 'CONSTRUCTION CANVAS · One Line', label: 'A triangle whose corner can be dragged, with one line to add', init: { al: 60, be: 60, line: 'none' },
      fig: canvasFig, controls: lineButtons,
      sliders: function () { return [[['al', 'left', 20, 120, 5, deg], ['be', 'right', 20, 120, 5, deg]]]; },
      drag: function (st, x, y) {
        var P = F.triPts(st.al, st.be, 70, 74, 540, 250), al = Math.atan2(P.A[1] - y, x - P.A[0]) * 180 / Math.PI, be = Math.atan2(P.B[1] - y, P.B[0] - x) * 180 / Math.PI;
        if (al < 1 || be < 1) return;
        st.al = clamp(snap(al, 5), 20, 120); st.be = clamp(snap(be, 5), 20, 120); capAngles(st);
      },
      missions: [
        M('M1', 'Par 1: add the one line that puts all three angles side by side. Then commit their total.', fields([['total', 'total, degrees']], function (st) { return st.line !== 'par' ? 'That line does not gather the three angles. Try another.' : is(st.total, 180); }, 'Three wedges on one straight line: 180°.', 'What does a straight line measure?')),
        M('M2', 'Break the Faker’s picture: make the left angle 100° and the right 35°. Commit the top angle.', fields([['top', 'top angle']], function (st) { return st.al !== 100 || st.be !== 35 ? 'Set left 100° and right 35° first.' : is(st.top, 45); }, '180 − 100 − 35 = 45. Sixty was never a law.', 'The three still add to the same total.')),
        M('M3', 'Set left 50° and right 70°. Commit the exterior angle at the top vertex.', fields([['outer', 'exterior angle']], function (st) { return st.al !== 50 || st.be !== 70 ? 'Set left 50° and right 70° first.' : is(st.outer, 120); }, '50 + 70 = 120: the two remote angles.', 'It shares a straight line with the top angle.'))
      ] },
    2: { name: 'SHADOW SCALER and GOALIE CONE', label: 'A light pole and player casting shadows, nested triangles, and a goalie in a light cone', init: { sh: 1.5, k: 1, d: 2 },
      fig: sizeFig, sliders: function (st, m) { return m === 'M1' ? [[['sh', 'player shadow', 0.9, 3.6, 0.3]]] : m === 'M2' ? [[['k', 'scale k', 1, 4, 1]]] : [[['d', 'feet out', 0, 18, 1]]]; },
      missions: [
        M('M1', 'Drag the sun until the 1.8 m player casts 2.7 m. Commit the shadow of the 6 m pole.', fields([['ps', 'pole shadow, m']], function (st) { return st.sh !== 2.7 ? 'Set the player’s shadow to 2.7 m first.' : is(st.ps, 9); }, 'Same sun, same shape: 6 ÷ 1.8 = 9 ÷ 2.7.', 'The pole’s shadow grows in step with yours.')),
        M('M2', 'Set k = 3. Commit how many copies of the small triangle fill the big one.', fields([['copies', 'copies']], function (st) { return st.k !== 3 ? 'Set k to 3 first.' : is(st.copies, 9); }, 'Sides × 3, area × 9.', 'Count every small triangle, upside down ones too.')),
        M('M3', 'Move the goalie to the spot nearest the goal line where his 3 ft cover the whole cone. Commit that distance.', fields([['far', 'feet out']], function (st) { return st.d !== 10 ? 'Find the first spot where the board says covered.' : is(st.far, 10); }, 'Halfway to the shooter, the cone is half as wide: 3 ft.', 'Read the distance from the goal line.'))
      ] },
    3: { name: 'BRASS HOOP', label: 'A point on a circle looking at a chord, with the angle at the centre', init: { c: 80, p: 70, radius: false },
      fig: function (st) { return F.inscribed(st.c, st.p, { radius: st.radius }); },
      sliders: function () { return [[['c', 'centre angle', 40, 180, 10, deg]], [['p', 'move P', 0, 355, 5, deg]]]; },
      drag: function (st, x, y) { st.p = (snap(Math.atan2(200 - y, x - 220) * 180 / Math.PI, 5) + 360) % 360; if (st.p > 355) st.p = 355; },
      controls: function (view, st, m, api) { view.appendChild(h('div', { 'class': 'lrow moves' }, [btn('radius', st.radius ? 'Hide the radius' : 'Add one radius', function () { st.radius = !st.radius; api.redraw(); }, { 'aria-pressed': String(st.radius) })])); },
      missions: [
        M('M1', 'Set the centre angle to 100°, keep P on the long arc. Commit the angle at P.', fields([['half', 'angle at P']], function (st) { return st.c !== 100 ? 'Set the centre angle to 100° first.' : is(st.half, 50); }, 'Half of 100 is 50, wherever P stands on that arc.', 'Compare it with the angle at O.')),
        M('M2', 'Make AB a diameter and add the radius to P. Commit the angle at P.', fields([['semi', 'angle at P']], function (st) { return st.c !== 180 || !st.radius ? 'Set the centre angle to 180° and add the radius.' : is(st.semi, 90); }, 'Half of a straight angle: 90°. Thales.', 'Two isosceles triangles share the top angle.')),
        M('M3', 'Set the centre angle to 130° and drag P to the short arc. Commit the angle at P.', fields([['minor', 'angle at P']], function (st) { var d = ((st.p - (270 - st.c / 2)) % 360 + 360) % 360; return st.c !== 130 || d <= 0 || d >= st.c ? 'Centre angle 130°, with P below the chord.' : is(st.minor, 115); }, '115°: the other side of the chord, the other arc.', 'The short-arc point sees the long arc.'))
      ] },
    4: { name: 'MIRROR RINK', label: 'A puck, a stick, the boards and a ghost rink behind them', init: { x: 6, ghost: false },
      fig: rinkFig, sliders: function () { return [[['x', 'hit at x', 0, 10, 0.5]]]; },
      drag: function (st, x) { st.x = clamp(snap((x - 60) / 20, 0.5), 0, 10); },
      controls: function (view, st, m, api) { view.appendChild(h('div', { 'class': 'lrow moves' }, [btn('ghost', st.ghost ? 'Hide the ghost rink' : 'Reflect the rink', function () { st.ghost = !st.ghost; api.redraw(); }, { 'aria-pressed': String(st.ghost) })])); },
      missions: [
        M('M1', 'Slide the hit point until the path is shortest. Commit that x.', fields([['best', 'x =']], function (st) { return st.x !== 3 ? 'The path can still get shorter. Watch the length.' : is(st.best, 3); }, 'x = 3, and the two slopes match: 1.00 and 1.00.', 'Give the x of the point you found.')),
        M('M2', 'Reflect the rink. From the puck at (0, 3) to the ghost stick at (9, −6), commit the squared length.', fields([['sq', 'length²']], function (st) { return !st.ghost ? 'Reflect the rink first.' : is(st.sq, 162); }, '81 + 81 = 162. The straight line is the whole answer.', 'Across 9, down 9. Square both.')),
        M('M3', 'New positions: puck (0, 2), stick (10, 8). Kit says x = 5. Find the best x and commit it.', fields([['near', 'x =']], function (st) { return st.x !== 2 ? 'Not the shortest yet. The midpoint is a guess, not a reason.' : is(st.near, 2); }, 'x = 2: nearer the puck, which is nearer the boards.', 'Give the x of the point you found.'))
      ] },
    5: { name: 'CONSTRUCTION CANVAS · Compass', label: 'Points and lines, with compass and straightedge moves to choose', init: { made: {} },
      fig: function (st, m) { return F.compass(KIND[m], drawn(st, m)); }, controls: compassButtons,
      missions: [
        M('M1', 'Par 3: build an equilateral triangle on AB. Draw, then commit.', built('M1', 'Three equal radii: every angle is 60°.')),
        M('M2', 'Par 3: build the perpendicular bisector of AB.', built('M2', 'Two crossings, each equally far from A and B.')),
        M('M3', 'Par 4: bisect the 60° angle at O. The result is 30°.', built('M3', '30° at par, with no protractor.')),
        M('M4', 'BONUS: par 3, a regular hexagon from one circle.', built('M4', 'The radius steps round exactly six times.'))
      ] }
  };
  g.TPF_TOYS['4'] = {};
  [1, 2, 3, 4, 5].forEach(function (k) { g.TPF_TOYS['4'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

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
  var EX = {
    1: ex('Fold the corners up', { al: 65, be: 50, t: 0 }, [[['t', 'fold', 0, 100, 5, pct]], [['al', 'left', 30, 90, 5, deg], ['be', 'right', 30, 80, 5, deg]]],
      function (st) { return F.tri(st.al, st.be, { fold: st.t / 100, x: 90, w: 500, y: 60, h: 270 }); },
      function (st) {
        return '<p>Each base wedge turns half a turn about the middle of a side. It lands beside the top angle without changing size.</p>' + tx('\\alpha+\\gamma+\\beta') + tx(st.al + '^\\circ+' + (180 - st.al - st.be) + '^\\circ+' + st.be + '^\\circ=180^\\circ') + '<p>' + (st.t >= 100 ? 'All three lie on the gold line: parallel to the base.' : 'Slide the fold to the end.') + '</p>';
      }, function (st, x) { st.t = clamp(snap((x - 90) / 5, 5), 0, 100); }),
    2: ex('Slide the cut', { k: 4, c: 2 }, [[['c', 'cut at', 1, 4, 1], ['k', 'parts', 2, 4, 1]]],
      function (st) { var cc = Math.min(st.c, st.k), f = cc / st.k, A = [220, 40], B = [70, 350], C = [410, 350], D = [A[0] + (B[0] - A[0]) * f, A[1] + (B[1] - A[1]) * f], E = [A[0] + (C[0] - A[0]) * f, A[1] + (C[1] - A[1]) * f], s = F.poly([A, B, C], 'plate') + F.poly([A, D, E], 'a3') + F.poly([A, B, C], 'chalk'), i;
        for (i = 1; i < st.k; i++) { var q = i / st.k; s += L(A[0] + (B[0] - A[0]) * q, A[1] + (B[1] - A[1]) * q, A[0] + (C[0] - A[0]) * q, A[1] + (C[1] - A[1]) * q, 'glassline'); }
        s += F.seg(D, E, 'gold') + F.dot(D) + F.dot(E) + Tx(A[0], A[1] - 12, 'A') + Tx(B[0] - 18, B[1] + 8, 'B') + Tx(C[0] + 18, C[1] + 8, 'C') + (cc < st.k ? Tx(D[0] - 22, D[1] + 4, 'D') + Tx(E[0] + 22, E[1] + 4, 'E') : '');
        return s + R(440, 60, 226, 280, 'plate', 12) + Tx(553, 100, 'AD : DB', 'dim') + Tx(553, 148, cc + ' : ' + (st.k - cc), 'big') + Tx(553, 200, 'AE : EC', 'dim') + Tx(553, 248, cc + ' : ' + (st.k - cc), 'big') + Tx(553, 310, 'area ' + cc * cc + '/' + st.k * st.k, 'big'); },
      function (st) { var c = Math.min(st.c, st.k); return '<p>DE stays parallel to BC. Both sides are always cut in the same ratio.</p>' + tx('\\dfrac{AD}{AB}=\\dfrac{AE}{AC}=\\dfrac{' + c + '}{' + st.k + '}') + tx('\\dfrac{[ADE]}{[ABC]}=\\left(\\dfrac{' + c + '}{' + st.k + '}\\right)^2'); }),
    3: ex('Sweep the arc', { c: 100, p: 90 }, [[['p', 'move P', 0, 355, 5, deg], ['c', 'centre', 40, 180, 10, deg]]],
      function (st) { return F.inscribed(st.c, st.p, { radius: true }); },
      function (st) { var d = ((st.p - (270 - st.c / 2)) % 360 + 360) % 360, minor = d > 0 && d < st.c, a = minor ? 180 - st.c / 2 : st.c / 2; return '<p>Drag P round the hoop. On one side of the chord the reading stays frozen.</p>' + tx('\\begin{gathered}\\angle APB\\\\=' + (minor ? '180^\\circ-' : '') + '\\tfrac12\\cdot' + st.c + '^\\circ\\\\=' + a + '^\\circ\\end{gathered}') + '<p>' + (minor ? 'P is on the short arc: it sees the long one.' : st.c === 180 ? 'A semicircle: always a right angle.' : 'P is on the long arc.') + '</p>'; },
      function (st, x, y) { st.p = (snap(Math.atan2(200 - y, x - 220) * 180 / Math.PI, 5) + 360) % 360; if (st.p > 355) st.p = 355; }),
    4: ex('Unfold the bounce', { x: 6, t: 0 }, [[['t', 'unfold', 0, 100, 5, pct], ['x', 'hit at x', 0, 8, 0.5]]],
      function (st) { return F.mirror(0, 2, 8, 6, st.x, { fold: st.t / 100, ghost: st.t >= 100 }); },
      function (st) { var a = st.x, b = 8 - st.x, len = Math.hypot(a, 2) + Math.hypot(b, 6); return '<p>Flip the second leg into the mirror. Its length never changes; only its direction does.</p>' + tx('\\begin{gathered}\\sqrt{' + num(a) + '^2+2^2}\\\\+\\sqrt{' + num(b) + '^2+6^2}\\\\\\approx ' + len.toFixed(2) + '\\end{gathered}') + tx('AB^{\\prime}=\\sqrt{8^2+8^2}=8\\sqrt2') + '<p>' + (a === 2 ? 'Straight line: the shortest path.' : 'The unfolded path still has a bend.') + '</p>'; },
      function (st, x) { st.x = clamp(snap((x - 60) / 22, 0.5), 0, 8); }),
    5: ex('A star in gold arcs', { n: 17, t: 0 }, [[['t', 'draw', 0, 100, 5, pct]], [['n', 'corners n', 3, 20, 1]]],
      function (st) { return F.ngon(st.n, st.t / 100, 220, 200, 170, true) + R(430, 60, 236, 280, 'plate', 12) + Tx(548, 110, 'regular', 'dim') + Tx(548, 180, st.n + '-gon', 'huge') + Tx(548, 250, F.buildable(st.n) ? 'can be built' : 'cannot be built', F.buildable(st.n) ? 'big good' : 'big bad') + Tx(548, 310, 'cited rule', 'dim'); },
      function (st) { return '<p>Slide to draw, then change the number of corners.</p>' + tx('n=2^k\\,p_1p_2\\cdots') + '<p>The p’s are different Fermat primes: 3, 5, 17, 257, 65537. CITED from Gauss and Wantzel, not vaulted here.</p><p>' + st.n + (F.buildable(st.n) ? ' fits the pattern.' : ' does not fit the pattern.') + '</p>'; })
  };
  g.TPF_CH4_KIT = { explain: EX, goal: GOAL };
})(window.TPFStage, window);
