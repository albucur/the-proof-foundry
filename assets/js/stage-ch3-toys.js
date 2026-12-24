/* The Proof Foundry · Shelf III toys (M8a): four exact SVG instruments and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. III.3 adds a BONUS: taxicab tab (saved as M4, never required). */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, F = g.TPF_CH3_ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
  function num(v) { return Math.round(v * 100) / 100; }
  /* whole numbers, decimals and fractions; either minus sign */
  function parse(v) {
    var s = String(v === undefined ? '' : v).replace(/[−–]/g, '-').replace(/\s/g, ''), p = s.split('/');
    if (p.length === 2) return K.num(p[0]) / K.num(p[1]);
    return K.num(s);
  }
  function is(v, want) { return Math.abs(parse(v) - want) < 1e-9; }
  function slider(st, spec, live, done) {
    var key = spec[0], label = spec[1], min = spec[2], max = spec[3], step = spec[4], shown = spec[5];
    var out = h('b'), r = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), 'data-act': 'sl-' + key, 'aria-label': label });
    function show() { out.textContent = label + ' = ' + (shown ? shown(st[key]) : fx(st[key])); }
    r.value = st[key]; show();
    r.addEventListener('input', function () { st[key] = +r.value; show(); live(); });
    r.addEventListener('change', done);
    var bump = function (d) { return function () { st[key] = num(Math.max(min, Math.min(max, st[key] + d * step))); r.value = st[key]; show(); live(); done(); }; };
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
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function syncSliders(root, st, rows) {
    rows.forEach(function (row) { row.forEach(function (sp) {
      var el = root.querySelector('[data-sl="' + sp[0] + '"]'); if (!el) return;
      el.querySelector('input').value = st[sp[0]]; el.querySelector('b').textContent = sp[1] + ' = ' + (sp[5] ? sp[5](st[sp[0]]) : fx(st[sp[0]]));
    }); });
  }

  function toy(spec) {
    return function (view, side, st, api) {
      Object.keys(spec.init).forEach(function (k) { if (st[k] === undefined) st[k] = spec.init[k]; });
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
      var rows = spec.sliders(st, m);
      rows.forEach(function (row) { view.appendChild(h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, draw, api.redraw); }))); });
      var c = task[2], fields = h('div', { 'class': c.fields.length > 1 ? 'nums' : 'one' });
      c.fields.forEach(function (f) {
        var el = K.field(f[0], f[1], st[f[0]], function (v) { st[f[0]] = v; });
        el.querySelector('input').setAttribute('inputmode', 'text'); /* minus and / must be typable on an iPad */
        fields.appendChild(el);
      });
      box.appendChild(fields);
      box.appendChild(btn('c-' + m.toLowerCase(), 'COMMIT', function () {
        var r = c.right(st);
        if (r === true) { st.msg = c.win; st.cls = 'ok'; api.win(m, 3); }
        else { st.msg = typeof r === 'string' ? r : c.wrong; st.cls = 'no'; api.redraw(); }
      }, { 'class': 'pri' }));
      if (spec.extra) spec.extra(box, m);
    };
  }
  function M(id, text, check) { return [id, text, check]; }
  function fields(list, right, win, wrong) { return { fields: list, right: right, win: win, wrong: wrong }; }
  function pct(v) { return v + '%'; }

  var SPEC = {
    1: { name: 'DUAL PANE · Letters and Picture', label: 'Letters on the left, a line and a circle of radius 5 on the right', init: { s: 2 },
      fig: function (st) { return F.dual(st.s); }, sliders: function () { return [[['s', 'sum s', -9, 9, 1]]]; },
      missions: [
        M('M1', 'Set the sum to 7. Commit the x of both crossing points.', fields([['lo', 'smaller x'], ['hi', 'larger x']], function (st) { return st.s !== 7 ? 'Set the sum to 7 first.' : is(st.lo, 3) && is(st.hi, 4); }, 'Two points: (3, 4) and (4, 3). Both panes agree.', 'Read both gold dots, not only the first.')),
        M('M2', 'For x + y = 7 and x² + y² = 25, commit the product xy without using the dots.', fields([['prod', 'xy =']], function (st) { return is(st.prod, 12); }, '49 = 25 + 2xy, so xy = 12.', 'Square the sum. What is left after 25?')),
        M('M3', 'Set the sum to 9. Commit how many points the line and circle share.', fields([['count', 'points']], function (st) { return st.s !== 9 ? 'Set the sum to 9 first.' : is(st.count, 0); }, 'None. The line misses, and the letters say the same: no real pair.', 'Count the dots in the picture.'))
      ] },
    2: { name: 'SHEAR LAB', label: 'Squares on a right triangle that shear or slide without stretching', init: { t: 0, dx: 3, dy: 4 },
      fig: function (st, m) { return m === 'M1' ? F.gougu(st.t / 100, 3, 4) : m === 'M2' ? F.shear(st.t / 100) : F.dist(st.dx, st.dy); },
      sliders: function (st, m) { return m === 'M3' ? [[['dx', 'Δx', 0, 8, 1], ['dy', 'Δy', 0, 8, 1]]] : [[['t', 'slide', 0, 100, m === 'M2' ? 1 : 5, pct]]]; },
      missions: [
        M('M1', 'The Gougu four. Slide all the way, then commit the empty area.', fields([['left', 'empty area']], function (st) { return st.t !== 100 ? 'Slide to 100% first.' : is(st.left, 25); }, '9 + 16 = 25, and the tilted hole was 25 too. So c = 5.', 'The frame and the triangles never changed size.')),
        M('M2', 'Euclid’s way. Shear to the end. Commit each rectangle’s area.', fields([['ra', 'left, from 3'], ['rb', 'right, from 4']], function (st) { return st.t !== 100 ? 'Slide to 100% first.' : is(st.ra, 9) && is(st.rb, 16); }, '9 and 16 fill the big square: 25.', 'A shear keeps area. What was each square?')),
        M('M3', 'On the grid, set Δx = 6 and Δy = 8. Commit the distance.', fields([['d', 'distance d']], function (st) { return st.dx !== 6 || st.dy !== 8 ? 'Set Δx to 6 and Δy to 8.' : is(st.d, 10); }, '36 + 64 = 100, so d = 10.', 'd² is on the board. d is not.'))
      ] },
    3: { name: 'DUAL PANE · Slider and Root Counter', label: 'A face-off circle and a sliding line x + y = s with a count of meeting points', init: { s: 0, p: 2 },
      fig: function (st, m) { return m === 'M4' ? F.taxi(st.p) : F.kiss(st.s, 8); },
      sliders: function (st, m) { return m === 'M4' ? [[['p', 'p', 1, 2, 0.05]]] : [[['s', 'line s', -6, 6, 1]]]; },
      missions: [
        M('M1', 'Circle x² + y² = 8. Find the positive s with exactly one point, and commit that point.', fields([['px', 'x ='], ['py', 'y =']], function (st) { return st.s !== 4 ? 'Slide until the counter says 1, with s positive.' : is(st.px, 2) && is(st.py, 2); }, 'One point, (2, 2). The two roots became one.', 'Where exactly is the single gold dot?')),
        M('M2', 'Set s = 5. Commit the discriminant Δ.', fields([['disc', 'Δ =']], function (st) { return st.s !== 5 ? 'Set s to 5 first.' : is(st.disc, -36); }, 'Δ = 4(16 − 25) = −36. Negative: the line misses.', 'Δ = 4(2·8 − s²). Keep the sign.')),
        M('M3', 'Find the other grazing line. Commit its s and the x where it touches.', fields([['gs', 's ='], ['gx', 'x =']], function (st) { return st.s !== -4 ? 'Slide to the other line with one point.' : is(st.gs, -4) && is(st.gx, -2); }, 's = −4, touching at (−2, −2). Two tangents, ±r√2.', 'The circle is symmetric. So are its grazing lines.')),
        M('M4', 'BONUS: slide p down to 1, the taxicab distance. Commit around ÷ across.', fields([['pie', 'around ÷ across']], function (st) { return st.p !== 1 ? 'Slide p all the way to 1.' : is(st.pie, 4); }, 'Exactly 4: four sides of length 2r, over a diameter of 2r.', 'Read the big number on the board.'))
      ],
      extra: function (box, m) { if (m === 'M4') box.appendChild(btn('explain-taxi', '◈ SEE IT MOVE: TAXICAB', function () { S.openModal('explain-3-taxi'); })); } },
    4: { name: 'GRAPH PRESS', label: 'The parabola y = x squared pressed by sliders h, k and a, with a function machine', init: { a: 1, h: 0, k: 0 },
      fig: function (st) { return F.press(st.a, st.h, st.k); },
      sliders: function () { return [[['h', 'h', -2, 8, 1], ['k', 'k', -5, 5, 0.5]], [['a', 'stretch a', -1, 1, 0.05]]]; },
      missions: [
        M('M1', 'Press y = x² into y = (x − 3)² − 4. Commit where it crosses zero.', fields([['z1', 'smaller x'], ['z2', 'larger x']], function (st) { return st.a !== 1 || st.h !== 3 || st.k !== -4 ? 'Press it first: a = 1, h = 3, k = −4.' : is(st.z1, 1) && is(st.z2, 5); }, 'Right 3, down 4, zeros at 1 and 5.', 'Where does the gold curve cut the axis?')),
        M('M2', 'Match the arc from (0, 0) with peak (4, 4). Commit where it lands.', fields([['land', 'lands at x =']], function (st) { return st.a !== -0.25 || st.h !== 4 || st.k !== 4 ? 'Put the peak at (4, 4), then stretch until it starts at (0, 0).' : is(st.land, 8); }, 'a = −1/4, and it lands at x = 8.', 'A parabola is symmetric about its peak.')),
        M('M3', 'Set a = −0.5, h = 2, k = 3. Commit the largest output and its input.', fields([['top', 'largest y'], ['at', 'at x =']], function (st) { return st.a !== -0.5 || st.h !== 2 || st.k !== 3 ? 'Set a = −0.5, h = 2, k = 3.' : is(st.top, 3) && is(st.at, 2); }, 'Any x goes in; nothing above 3 comes out.', 'Which point of the curve is highest?'))
      ] }
  };
  g.TPF_TOYS['3'] = {};
  [1, 2, 3, 4].forEach(function (k) { g.TPF_TOYS['3'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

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
  function neg(v) { return v < 0 ? '(' + num(v) + ')' : String(num(v)); }
  var EX = {
    1: ex('One system, two languages', { s: 7 }, [[['s', 'sum s', -8, 8, 0.5]]], function (st) { return F.dual(st.s); }, function (st) {
      var p = num((st.s * st.s - 25) / 2), d = num(50 - st.s * st.s);
      return '<p>Drag the line. The letters on the left keep step with the dots.</p>' + tx('xy=\\dfrac{' + neg(st.s) + '^2-25}{2}=' + p) + tx('\\Delta=50-' + neg(st.s) + '^2=' + d) + '<p>' + (d > 0 ? 'Positive: two points, two pairs.' : d < 0 ? 'Negative: the line misses. No real pair.' : 'Zero: one point.') + '</p>';
    }, function (st, x, y) { st.s = clamp(Math.round(((x - 490) / 23 + (200 - y) / 23) * 2) / 2, -8, 8); }),
    2: ex('Shear, shear, slide', { t: 0 }, [[['t', 'slide', 0, 100, 1, pct]]], function (st) { return F.shear(st.t / 100); }, function (st) {
      return '<p>Drag across the figure. Each shear keeps one side fixed and slides the other along its own line.</p>' + tx('\\text{left}=1.8\\times 5=3^2') + tx('\\text{right}=3.2\\times 5=4^2') + '<p>' + (st.t >= 100 ? 'The two rectangles fill the square on the hypotenuse.' : 'Base and height never change, so area never changes.') + '</p>';
    }, function (st, x) { st.t = clamp(Math.round((x - 40) / 3.8), 0, 100); }),
    3: ex('Two dots become one', { s: 0 }, [[['s', 'line s', -6, 6, 0.25]]], function (st) { return F.kiss(st.s, 8); }, function (st) {
      var pts = F.meet(st.s, 8), d = num(4 * (16 - st.s * st.s));
      return '<p>Drag the line toward the edge and watch the dots close in.</p>' + tx('2x^2-2sx+s^2-8=0') + tx('\\Delta=4(16-' + neg(st.s) + '^2)=' + d) + '<p>' + (pts.length === 2 ? 'Gap in x: ' + num(Math.abs(pts[1][0] - pts[0][0])) + '.' : pts.length ? 'Gap zero. A double root: the tangent.' : 'No real point. No mistake either.') + '</p>';
    }, function (st, x, y) { st.s = clamp(Math.round(((x - 340) / 40 + (200 - y) / 40) * 4) / 4, -6, 6); }),
    4: ex('Press any parabola', { a: -0.25, h: 4, k: 4, x: 2 }, [[['x', 'input x', -2, 8, 0.5], ['a', 'a', -1, 1, 0.05]], [['h', 'h', -2, 8, 0.5], ['k', 'k', -5, 5, 0.5]]], function (st) { return F.press(st.a, st.h, st.k, st.x); }, function (st) {
      var y = num(st.a * (st.x - st.h) * (st.x - st.h) + st.k);
      return '<p>Follow one input through the machine. The dashed curve is plain y = x².</p>' + tx('y=a(x-h)^2+k') + tx('y=' + neg(st.a) + '(' + num(st.x) + '-' + neg(st.h) + ')^2+' + neg(st.k)) + tx('y=' + y) + (st.a ? tx('h=-\\dfrac{b}{2a}') + '<p>Outputs stop at k = ' + fx(st.k) + (st.a > 0 ? ': nothing lower.' : ': nothing higher.') + '</p>' : '<p>a = 0 flattens it: no longer a parabola.</p>');
    }),
    taxi: ex('From round to square', { p: 2 }, [[['p', 'p', 1, 2, 0.01]]], function (st) { return F.taxi(st.p); }, function (st) {
      return '<p>BONUS: one slider changes how distance is measured. Every point on the gold curve is 3 from the centre.</p>' + tx('\\left(|x|^{p}+|y|^{p}\\right)^{1/p}=3') + tx('\\dfrac{\\text{around}}{\\text{across}}\\approx ' + F.ratio(st.p).toFixed(3)) + '<p>' + (st.p >= 1.999 ? 'p = 2 is ordinary distance: the ratio is π.' : st.p <= 1.001 ? 'p = 1 is taxicab: a square on a corner, ratio exactly 4.' : 'In between: the corners are sharpening.') + '</p>';
    }, function (st, x) { st.p = clamp(1 + Math.round((x - 74) / 2.76) / 100, 1, 2); })
  };
  g.TPF_CH3_KIT = { explain: EX, parse: parse };
})(window.TPFStage, window);
