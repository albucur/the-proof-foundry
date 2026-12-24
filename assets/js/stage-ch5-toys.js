/* The Proof Foundry · Shelf V toys (M10a): five exact SVG instruments and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, ART = g.TPF_CH5_ART, F = ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg;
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

  var f2 = F.f2, at = F.at;
  function near(v, want, tol) { return Math.abs(parse(v) - want) <= (tol || 1e-9); }
  function angleAt(O, x, y, step) { return (snap(Math.atan2(O[1] - y, x - O[0]) * 180 / Math.PI, step) + 360) % 360; }

  /* ---------- V.5 · the dial ---------- */
  var START = { M1: [3, 1], M2: [3, 1], M3: [2, 1] };
  function dialState(st, m) { st.z = st.z || {}; return (st.z[m] = st.z[m] || { z: START[m].slice(), trail: [], turns: 0 }); }
  function dialButtons(view, st, m, api) {
    var d = dialState(st, m);
    function mul(a, b) { return function () { d.trail.push(d.z); if (d.trail.length > 3) d.trail.shift(); d.z = [d.z[0] * a - d.z[1] * b, d.z[0] * b + d.z[1] * a]; d.turns++; st.msg = ''; api.redraw(); }; }
    var go = m === 'M3' ? btn('mul-1i', '× (1 + i)', mul(1, 1)) : btn('mul-i', '× i', mul(0, 1));
    go.disabled = Math.abs(d.z[0]) + Math.abs(d.z[1]) > 4 && m === 'M3';
    view.appendChild(h('div', { 'class': 'lrow moves' }, [go, btn('dial-reset', 'Reset', function () { st.z[m] = null; st.msg = ''; api.redraw(); })]));
  }

  var SPEC = {
    1: { name: 'WAVE SPINNER', label: 'A spinning arm on a circle, throwing a wall shadow and a floor shadow', init: { th: 30 },
      fig: function (st) { return F.unit(st.th); },
      sliders: function () { return [[['th', 'angle', 0, 360, 5, deg]]]; },
      drag: function (st, x, y) { st.th = angleAt([220, 200], x, y, 5); },
      missions: [
        M('M1', 'Spin the tip to 150°. Commit the wall shadow (the sine).', fields([['s1', 'sin 150°']], function (st) { return st.th !== 150 ? 'Set the angle to 150° first.' : near(st.s1, 0.5); }, 'Half a radius up, same as at 30°.', 'Read the gold shadow on the wall.')),
        M('M2', 'Find the angle with floor shadow −0.50 and the tip above the pivot. Commit it.', fields([['a2', 'angle, degrees']], function (st) { return st.th !== 120 ? 'Set the tip: floor −0.50, wall above zero.' : near(st.a2, 120); }, '120°: the height is √3/2, about 0.87.', 'Read the angle from the board.')),
        M('M3', 'Spin to 210°. Commit sin² + cos² there.', fields([['one', 'sin² + cos²']], function (st) { return st.th !== 210 ? 'Set the angle to 210° first.' : near(st.one, 1); }, '1/4 + 3/4 = 1. The minus signs vanish when squared.', 'Square both shadows and add.'))
      ] },
    2: { name: 'UNROLL and GRAPH PRESS', label: 'A circle unrolling into a sine wave, with a slider that slides the wave onto cosine', init: { th: 45, slide: 0 },
      fig: function (st, m) { return m === 'M2' ? F.wave(360, st.slide, { all: true, cos: true, title: 'press sine onto cosine' }) : F.wave(st.th, 0, {}); },
      sliders: function (st, m) { return m === 'M2' ? [[['slide', 'slide left', 0, 180, 15, deg]]] : [[['th', 'angle', 0, 360, 15, deg]]]; },
      drag: function (st, x, y) { if (st.m !== 'M2') st.th = angleAt([120, 200], x, y, 15); },
      missions: [
        M('M1', 'Unroll one full turn of a radius 1 circle. The ribbon is kπ long. Commit k.', fields([['k', 'k']], function (st) { return st.th !== 360 ? 'Unroll to 360° first.' : near(st.k, 2); }, '2π: once round, about 6.28.', 'Circumference of a circle with radius 1.')),
        M('M2', 'Slide the sine wave left until it lands on cosine. Commit the slide.', fields([['sl', 'slide, degrees']], function (st) { return st.slide !== 90 ? 'The two waves do not match yet.' : near(st.sl, 90); }, 'cos θ = sin(θ + 90°).', 'Read the slide.')),
        M('M3', 'A skater rounds a circle of radius 3 m for half a turn (180°). The path is kπ metres. Commit k.', fields([['arc', 'k']], function (st) { return st.th !== 180 ? 'Set the angle to 180° first.' : near(st.arc, 3); }, 'Radius times radians: 3 × π.', 'Half a turn is π radians.'))
      ] },
    3: { name: 'HINGE BRIDGE', label: 'Two sides on a hinge with the third side across and the correction term', init: { ang: 70 },
      fig: function (st, m) { var p = m === 'M1' ? [3, 4] : m === 'M2' ? [3, 8] : [5, 3]; return F.cosine(p[0], p[1], st.ang, { ask: true, x: 170 }); },
      sliders: function () { return [[['ang', 'angle C', 30, 150, 5, deg]]]; },
      drag: function (st, x, y) { st.ang = clamp(angleAt([170, 300], x, y, 5), 30, 150); },
      missions: [
        M('M1', 'Sides 3 and 4. Set the angle where the correction is zero. Commit c.', fields([['c1', 'c']], function (st) { return st.ang !== 90 ? 'Make −2ab cos C equal zero first.' : near(st.c1, 5); }, 'Pythagoras: 9 + 16 = 25.', 'With no correction, add the squares.')),
        M('M2', 'Sides 3 and 8. Set 60°. Commit c.', fields([['c2', 'c']], function (st) { return st.ang !== 60 ? 'Set the angle to 60° first.' : near(st.c2, 7); }, '73 − 24 = 49, so 7.', 'a² + b², then add the correction.')),
        M('M3', 'Sides 5 and 3. Set 120°. Commit c.', fields([['c3', 'c']], function (st) { return st.ang !== 120 ? 'Set the angle to 120° first.' : near(st.c3, 7); }, '34 + 15 = 49: past 90° the correction adds.', 'The correction is positive here.'))
      ] },
    4: { name: 'GLOBE DRAFTER', label: 'A globe with a triangle from the North Pole to two points on the equator', init: { gap: 30, spin: 0 },
      fig: function (st) { return F.globe(st.gap, st.spin, { ask: true }); },
      sliders: function () { return [[['gap', 'apart', 10, 170, 10, deg]], [['spin', 'turn globe', -40, 40, 10, deg]]]; },
      drag: function (st, x) { st.gap = clamp(snap(2 * Math.asin(clamp((x - 220) / 164, 0, 1)) * 180 / Math.PI, 10), 10, 170); },
      missions: [
        M('M1', 'Pull the equator points 90° apart. Commit the angle sum.', fields([['sum1', 'angle sum, degrees']], function (st) { return st.gap !== 90 ? 'Set the points 90° apart first.' : near(st.sum1, 270); }, 'Three square corners: 270°.', 'Pole angle plus two right angles.')),
        M('M2', 'Set them 60° apart. Commit the angle sum.', fields([['sum2', 'angle sum, degrees']], function (st) { return st.gap !== 60 ? 'Set the points 60° apart first.' : near(st.sum2, 240); }, '60 + 90 + 90 = 240.', 'Each meridian meets the equator squarely.')),
        M('M3', 'Set them 90° apart on a globe of radius 2. The area is kπ. Commit k.', fields([['ar', 'k']], function (st) { return st.gap !== 90 ? 'Set the points 90° apart first.' : near(st.ar, 2); }, 'R² × excess = 4 × π/2 = 2π.', 'Excess is 90°, which is π/2.'))
      ] },
    5: { name: 'QUARTER-TURN DIAL', label: 'A marker on the number plane that turns when multiplied', init: {},
      fig: function (st, m) { var d = dialState(st, m); return F.dial(d.z, { trail: d.trail, ask: m === 'M1' && d.turns % 4 === 1 || m === 'M3' && d.turns === 1, mid: m === 'M3' ? 'stretch and turn' : 'turns: ' + d.turns, u: 40 }); },
      controls: dialButtons,
      missions: [
        M('M1', 'Turn 3 + i once with × i. Commit where it lands.', fields([['re', 'real part'], ['im', 'number of i']], function (st) { var d = dialState(st, 'M1'); return d.turns !== 1 ? 'Reset, then press × i exactly once.' : near(st.re, -1) && near(st.im, 3); }, '−1 + 3i: same length, a quarter turn on.', 'Read the grid: left is negative.')),
        M('M2', 'Turn 3 + i until it reads −3 − i. Commit the number of quarter turns.', fields([['turns', 'quarter turns']], function (st) { var d = dialState(st, 'M2'); return d.z[0] !== -3 || d.z[1] !== -1 ? 'Keep turning until the marker reads −3 − i.' : near(st.turns, d.turns) && d.turns % 4 === 2; }, 'Two quarter turns: multiply by −1.', 'Count the presses.')),
        M('M3', 'Multiply 2 + i by 1 + i once. Commit the result.', fields([['re3', 'real part'], ['im3', 'number of i']], function (st) { var d = dialState(st, 'M3'); return d.turns !== 1 ? 'Reset, then press × (1 + i) once.' : near(st.re3, 1) && near(st.im3, 3); }, '(2 + i)(1 + i) = 1 + 3i.', 'Expand and use i² = −1.'))
      ] }
  };
  g.TPF_TOYS['5'] = {};
  [1, 2, 3, 4, 5].forEach(function (k) { g.TPF_TOYS['5'][k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });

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
  function tri2(v) { return f2(v).replace('−', '-'); }
  var EX = {
    1: ex('Spin the two shadows', { th: 120 }, [[['th', 'angle', 0, 360, 5, deg]]],
      function (st) { return F.unit(st.th); },
      function (st) { var c = Math.cos(st.th * Math.PI / 180), s = Math.sin(st.th * Math.PI / 180); return '<p>The legs of the triangle are the two shadows. The radius stays 1.</p>' + tx('\\sin ' + st.th + '^\\circ\\approx ' + tri2(s)) + tx('\\cos ' + st.th + '^\\circ\\approx ' + tri2(c)) + tx('\\sin^2+\\cos^2=1'); },
      function (st, x, y) { st.th = angleAt([220, 200], x, y, 5); }),
    2: ex('Unroll the circle', { th: 150 }, [[['th', 'angle', 0, 360, 15, deg]]],
      function (st) { return F.wave(st.th, 0, {}); },
      function (st) { return '<p>The ribbon under the wave is the arc you have rolled out.</p>' + tx('\\theta=' + st.th + '^\\circ') + tx('\\text{arc}=\\tfrac{' + st.th + '}{180}\\pi\\,r') + '<p>' + (st.th === 360 ? 'One full turn: 2πr, and the wave starts again.' : 'Height of the wave = height of the tip.') + '</p>'; },
      function (st, x, y) { st.th = angleAt([120, 200], x, y, 15); }),
    3: ex('Open the hinge', { ang: 120 }, [[['ang', 'angle C', 30, 150, 5, deg]]],
      function (st) { return F.cosine(3, 8, st.ang, { x: 170 }); },
      function (st) { var k = -48 * Math.cos(st.ang * Math.PI / 180); return '<p>Sides 3 and 8 stay put. Only the correction moves.</p>' + tx('c^2=73-48\\cos ' + st.ang + '^\\circ') + tx('c^2\\approx ' + tri2(73 + k)) + '<p>' + (st.ang < 90 ? 'Acute: the correction subtracts.' : st.ang > 90 ? 'Obtuse: the correction adds.' : 'Right angle: Pythagoras.') + '</p>'; },
      function (st, x, y) { st.ang = clamp(angleAt([170, 300], x, y, 5), 30, 150); }),
    4: ex('Stretch the spherical triangle', { gap: 90, spin: 0 }, [[['gap', 'apart', 10, 170, 10, deg]], [['spin', 'turn globe', -40, 40, 10, deg]]],
      function (st) { return F.globe(st.gap, st.spin, {}); },
      function (st) { return '<p>Excess and area grow together.</p>' + tx('\\text{sum}=' + (180 + st.gap) + '^\\circ>180^\\circ') + tx('\\text{area}=R^2\\cdot\\tfrac{' + st.gap + '}{180}\\pi') + tx('\\text{share}=\\tfrac{' + st.gap + '}{720}') + '<p>' + (st.gap === 90 ? 'Three right angles: one eighth of the world.' : 'Each meridian meets the equator at 90°.') + '</p>'; }),
    5: ex('Spin the marker', { t: 90 }, [[['t', 'turn', 0, 360, 15, deg]]],
      function (st) { var c = Math.cos(st.t * Math.PI / 180), s = Math.sin(st.t * Math.PI / 180), r = function (v) { return Math.round(v * 100) / 100; }; return F.dial([r(3 * c - s), r(3 * s + c)], { trail: [[3, 1]], head: '3 + i, turned ' + st.t + '°', mid: 'same length', ask: st.t % 90 !== 0 }); },
      function (st) { var q = st.t / 90; return '<p>The length never changes. At every quarter turn you have multiplied by i once more.</p>' + tx('i(a+bi)=-b+ai') + tx('|3+i|=\\sqrt{10}') + '<p>' + (q === Math.floor(q) ? q + ' quarter turn(s): multiply by ' + ['1', 'i', '−1', '−i', '1'][q] + '.' : 'Between quarters: that needs cos θ + i sin θ.') + '</p>'; })
  };
  g.TPF_CH5_KIT = { explain: EX };
})(window.TPFStage, window);
