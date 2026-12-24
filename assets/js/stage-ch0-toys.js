/* The Proof Foundry · Shelf 0 toys (M7a): nine exact SVG instruments and their "See it move" pop-ups.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. Figures come from TPF_CH0_ART.fig. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, F = g.TPF_CH0_ART.fig, btn = K.btn, T = K.T, fx = F.fx, svg = F.svg, Tx = F.Tx;
  function num(v) { return Math.round(v * 100) / 100; }
  /* whole numbers, decimals and fractions such as -1/3; either minus sign */
  function parse(v) {
    var s = String(v === undefined ? '' : v).replace(/[−–]/g, '-').replace(/\s/g, ''), p = s.split('/');
    if (p.length === 2) return K.num(p[0]) / K.num(p[1]);
    return K.num(s);
  }
  function is(v, want) { return Math.abs(parse(v) - want) < 1e-9; }
  function all(st, map) { return Object.keys(map).every(function (k) { return is(st[k], map[k]); }); }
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
  function syncSliders(root, st, specs) {
    specs.forEach(function (row) { row.forEach(function (sp) {
      var el = root.querySelector('[data-sl="' + sp[0] + '"]'); if (!el) return;
      el.querySelector('input').value = st[sp[0]]; el.querySelector('b').textContent = sp[1] + ' = ' + (sp[5] ? sp[5](st[sp[0]]) : fx(st[sp[0]]));
    }); });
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
      var mi = spec.missions.map(function (x) { return x[0]; }).indexOf(m), task = spec.missions[mi];
      side.appendChild(T('p', 'task', task[1]));
      var box = h('div', { 'class': 'tctl' }); side.appendChild(box);
      if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: S.formatPlayerText(st.msg) }));
      var pic = h('div', { 'class': 'pic' });
      var draw = function () { pic.innerHTML = svg(680, 400, spec.label, spec.fig(st)); };
      draw(); view.appendChild(pic);
      var rows = spec.sliders(st);
      rows.forEach(function (row) { view.appendChild(h('div', { 'class': 'lrow' }, row.map(function (sp) { return slider(st, sp, draw, api.redraw); }))); });
      if (spec.drag) drag(pic, function (x, y) { spec.drag(st, x, y); draw(); syncSliders(view, st, rows); }, api.redraw);
      var c = task[2];
      (c.fields || []).forEach(function (f) {
        var el = K.field(f[0], f[1], st[f[0]], function (v) { st[f[0]] = v; });
        el.querySelector('input').setAttribute('inputmode', 'text'); /* minus and / must be typable on an iPad */
        box.appendChild(el);
      });
      if (c.choices) box.appendChild(h('div', { 'class': 'bank' }, c.choices.map(function (o) {
        return btn('ch-' + o[0], o[1], function () { st[m + 'pick'] = o[0]; st.msg = ''; api.redraw(); }, { 'aria-pressed': String(st[m + 'pick'] === o[0]) });
      })));
      box.appendChild(btn('c-' + m.toLowerCase(), 'COMMIT', function () {
        var r = c.right(st);
        if (r === true) { st.msg = c.win; st.cls = 'ok'; api.win(m, 3); }
        else { st.msg = typeof r === 'string' ? r : c.wrong; st.cls = 'no'; api.redraw(); }
      }, { 'class': 'pri' }));
    };
  }
  function M(id, text, check) { return [id, text, check]; }
  function fields(list, right, win, wrong) { return { fields: list, right: right, win: win, wrong: wrong }; }
  function choose(id, list, want, win, wrong) { return { choices: list, right: function (st) { return st[id + 'pick'] === want; }, win: win, wrong: wrong }; }

  var SPEC = {
    1: { name: 'TWO MACHINES · Sign Gauge', label: 'Two machines: square then flip, and flip then square', init: { x: 2 },
      fig: function (st) { return F.machines(st.x); }, sliders: function () { return [[['x', 'input', -5, 5, 1]]]; },
      missions: [
        M('M1', 'Feed both machines 3. Commit what each one prints.', fields([['sq', 'left: −3²'], ['br', 'right: (−3)²']], function (st) { return st.x !== 3 ? 'Set the input to 3 first.' : all(st, { sq: -9, br: 9 }); }, 'Same input, opposite answers. The brackets decide what gets squared.', 'Follow each machine one box at a time.')),
        M('M2', 'Odd powers: commit (−2)³, then cancel honestly: (2 + 4) ÷ 2.', fields([['cube', '(−2)³ ='], ['frac', '(2 + 4) ÷ 2 =']], function (st) { return all(st, { cube: -8, frac: 3 }); }, 'Three minus signs leave one over. And the 2 divides the whole sum: 3, not 5.', 'Multiply three times. A fraction bar is a pair of brackets.')),
        M('M3', 'Now repair Kit’s line: −3² + (−2)³ ÷ 4 = ?', fields([['fix', 'value =']], function (st) { return is(st.fix, -11); }, '−9 + (−8 ÷ 4) = −9 − 2 = −11.', 'Powers first, then divide, then add.'))
      ] },
    2: { name: 'BEAT SIEVE · Prime Sieve', label: 'Two rows of drum beats with shared beats lit', init: { a: 12, b: 18 },
      fig: function (st) { return F.beats(st.a, st.b); }, sliders: function () { return [[['a', 'a', 2, 18, 1], ['b', 'b', 2, 18, 1]]]; },
      missions: [
        M('M1', 'Loops of 12 and 18 beats. Set them and commit the first shared beat.', fields([['meet', 'first shared beat']], function (st) { return st.a !== 12 || st.b !== 18 ? 'Set a = 12 and b = 18.' : is(st.meet, 36); }, '36: three turns of 12, two turns of 18.', 'Find where a gold bar first joins the rows.')),
        M('M2', '36 = 2 to the p, times 3 to the q. Then use it: 1/12 + 1/18 = how many thirty-sixths?', fields([['p', 'p'], ['q', 'q'], ['sum', '__ / 36']], function (st) { return all(st, { p: 2, q: 2, sum: 5 }); }, '3/36 + 2/36 = 5/36. Never add the bottoms.', '12 = 2·2·3 and 18 = 2·3·3. Each fraction needs 36ths first.')),
        M('M3', 'Find two loops from 4 to 9 that first meet at their product. Commit that beat.', fields([['prod', 'first shared beat']], function (st) { return st.a < 4 || st.a > 9 || st.b < 4 || st.b > 9 ? 'Keep both loops from 4 to 9.' : F.gcd(st.a, st.b) !== 1 ? 'These two share a factor, so they meet early.' : is(st.prod, st.a * st.b); }, 'No shared factor, so nothing is counted twice: the product is the first meeting.', 'Read the first gold bar.'))
      ] },
    3: { name: 'DOUBLING DIAL · Power Dial', label: 'A staircase of powers of two', init: { n: 3 },
      fig: function (st) { return F.ladder(st.n); }, sliders: function () { return [[['n', 'n', -3, 9, 1]]]; },
      drag: function (st, x) { st.n = clamp(Math.floor((x - 30) / 48) - 3, -3, 9); },
      missions: [
        M('M1', '(2³)² is 2⁶. 2^(3²) is 2⁹. Commit how many times bigger the second is.', fields([['fac', 'times bigger']], function (st) { return is(st.fac, 8); }, '512 = 8 × 64: three extra doublings.', 'Count the doublings between 2⁶ and 2⁹.')),
        M('M2', 'Turn the dial to 0 and commit 2⁰.', fields([['zero', '2⁰ =']], function (st) { return st.n !== 0 ? 'Turn the dial to n = 0.' : is(st.zero, 1); }, 'Halve 2 once: 1. Zero doublings leaves you at 1.', 'Halve the step above it.')),
        M('M3', 'Keep halving: set n = −3 and commit 2⁻³.', fields([['neg', '2⁻³ =']], function (st) { return st.n !== -3 ? 'Turn the dial to n = −3.' : is(st.neg, 0.125); }, '1/8. Negative exponents count halvings.', 'Halve 1 three times. A fraction is fine.'))
      ] },
    4: { name: 'MIRROR BEAM · Balance Beam', label: 'Number lines: a test point and the mirror at zero', init: { k: 1, x: 0 },
      fig: function (st) { return st.m === 'M1' || !st.m ? F.flipLine(st.k) : st.m === 'M2' ? F.testLine(5, 2, '>', 11, st.x, -10, 6) : F.testLine(3, 1, '<=', 8, st.x, -10, 6); },
      sliders: function (st) { return !st.m || st.m === 'M1' ? [[['k', 'multiply by', -1, 1, 0.5]]] : [[['x', 'x', -10, 6, 1]]]; },
      drag: function (st, px) { if (st.m === 'M2' || st.m === 'M3') st.x = clamp(Math.round((px - 60) / (560 / 16)) - 10, -10, 6); },
      missions: [
        M('M1', 'Pull the multiplier to −1. Which sign belongs between −3 and −5?', choose('M1', [['gt', '−3 > −5'], ['lt', '−3 < −5']], 'gt', 'The mirror swapped left and right: −3 > −5.', 'Look which dot sits further right.')),
        M('M2', 'Solve 5 − 2x > 11. Test points, then commit the answer.', choose('M2', [['a', 'x > −3'], ['b', 'x < −3'], ['c', 'x < 3'], ['d', 'x > 3']], 'b', 'x < −3. At −4 it holds; at 0 it fails.', 'Put your claim on trial: slide x inside it.')),
        M('M3', 'Now 3 − x ≤ 8. Commit the boundary number and the side.', { fields: [['edge', 'boundary']], choices: [['ge', 'x ≥ boundary'], ['le', 'x ≤ boundary']], right: function (st) { return is(st.edge, -5) && st.M3pick === 'ge'; }, win: 'x ≥ −5. Dividing by −1 flipped the arrow.', wrong: 'Test one value on each side of your boundary.' })
      ] },
    5: { name: 'SLOPE TRIANGLE · Slope Level', label: 'A slope triangle on a grid', init: { bx: 3, by: 5, deg: 0 },
      fig: function (st) { return st.m === 'M2' || st.m === 'M3' ? F.turn(st.deg) : F.slope(1, 2, st.bx, st.by); },
      sliders: function (st) { return st.m === 'M2' || st.m === 'M3' ? [[['deg', 'turn', 0, 90, 5, function (v) { return v + '°'; }]]] : [[['bx', 'B across', 2, 9, 1], ['by', 'B up', 0, 12, 1]]]; },
      drag: function (st, x, y) { if (st.m === 'M2' || st.m === 'M3') return; st.bx = clamp(Math.round((x - F.SX(0)) / 34), 2, 9); st.by = clamp(Math.round((F.SY(0) - y) / 32), 0, 12); },
      missions: [
        M('M1', 'A is (1, 2). Drag B to (4, 11) and commit the slope.', fields([['slope', 'slope']], function (st) { return st.bx !== 4 || st.by !== 11 ? 'Put B at (4, 11).' : is(st.slope, 3); }, 'Rise 9 over run 3: slope 3.', 'Rise divided by run.')),
        M('M2', 'Turn the triangle 90°. Commit the new run and rise.', fields([['run', 'new run'], ['rise', 'new rise']], function (st) { return st.deg !== 90 ? 'Turn it all the way to 90°.' : all(st, { run: -9, rise: 3 }); }, 'Run −9, rise 3: slope −1/3.', 'The old rise now runs backwards.')),
        M('M3', 'Multiply the two slopes, 3 and −1/3.', fields([['prod', 'product']], function (st) { return is(st.prod, -1); }, '−1. That is the right-angle signature.', 'Three times minus one third.'))
      ] },
    6: { name: 'SCALE PRESS', label: 'A square and a cube scaled by the same factor', init: { sc: 1 },
      fig: function (st) { return F.scale(st.sc); }, sliders: function () { return [[['sc', 'k', 1, 4, 1]]]; },
      missions: [
        M('M1', 'Press the model to k = 3. How many unit squares on one face?', fields([['face', 'squares per face']], function (st) { return st.sc !== 3 ? 'Set k = 3.' : is(st.face, 9); }, '3 × 3 = 9. Paint × 9.', 'Count one face.')),
        M('M2', 'Same k = 3. How many unit cubes in the block?', fields([['cubes', 'unit cubes']], function (st) { return st.sc !== 3 ? 'Set k = 3.' : is(st.cubes, 27); }, '3 layers of 9: clay × 27.', 'Count layers.')),
        M('M3', 'Find k that makes the volume 8 times bigger. What happens to the paint?', fields([['paint', 'paint multiplies by']], function (st) { return st.sc !== 2 ? 'Which k gives 8 times the volume?' : is(st.paint, 4); }, 'k = 2: clay × 8, paint × 4.', 'Look at one face.'))
      ] },
    7: { name: 'TORN CORNERS · Angle Square', label: 'A triangle whose base corners slide up to a parallel line', init: { A: 50, B: 50, t: 0 },
      fig: function (st) { return st.m === 'M3' ? F.quad() : F.triangle(st.A, st.B, st.t / 100); },
      sliders: function (st) { return st.m === 'M3' ? [] : [[['A', 'left', 30, 80, 5, function (v) { return v + '°'; }], ['B', 'right', 30, 80, 5, function (v) { return v + '°'; }]], [['t', 'slide', 0, 100, 10, function (v) { return v + '%'; }]]]; },
      missions: [
        M('M1', 'Slide both corners all the way up. Commit what the three make.', fields([['sum', 'degrees']], function (st) { return st.t !== 100 ? 'Slide to 100%.' : is(st.sum, 180); }, 'A straight line: 180°.', 'What does a straight line measure?')),
        M('M2', 'Angles 2 : 3 : 4. Set the left to 40° and the right to 60°. Commit the largest.', fields([['big', 'largest angle']], function (st) { return st.A !== 40 || st.B !== 60 ? 'Set left 40° and right 60°.' : is(st.big, 80); }, 'Nine equal parts of 20°: 40, 60, 80.', 'What is left of 180?')),
        M('M3', 'Four corners now. Commit their total.', fields([['four', 'degrees']], function (st) { return is(st.four, 360); }, 'Two triangles: 360°.', 'Count the triangles.'))
      ] },
    8: { name: 'NOTCH PUSHER · Cutting Template', label: 'A rectangle with a notch whose edges can be pushed out', init: { w: 1, hh: 1, push: 0 },
      fig: function (st) { return F.notch(st.w, st.hh, st.push / 100, st.m === 'M3'); },
      sliders: function (st) { var cut = [['w', 'notch wide', 1, 4, 1], ['hh', 'deep', 1, 4, 1]]; return st.m === 'M3' ? [cut] : [cut, [['push', 'push edges', 0, 100, 10, function (v) { return v + '%'; }]]]; },
      missions: [
        M('M1', 'Cut a corner notch 2 wide and 3 deep. Commit the area left.', fields([['area', 'area, cm²']], function (st) { return st.w !== 2 || st.hh !== 3 ? 'Set the notch to 2 wide, 3 deep.' : is(st.area, 42); }, '48 − 6 = 42 cm².', 'Whole minus hole.')),
        M('M2', 'Push the notch edges all the way out. Commit the perimeter of the notched piece.', fields([['per', 'perimeter, cm']], function (st) { return st.push !== 100 ? 'Push to 100%.' : is(st.per, 28); }, '28 cm, the same as the full rectangle.', 'The pushed edges rebuild the outline.')),
        M('M3', 'Now the notch is mid-side: 2 wide, 3 deep. Commit the perimeter.', fields([['mid', 'perimeter, cm']], function (st) { return st.w !== 2 || st.hh !== 3 ? 'Set the notch to 2 wide, 3 deep.' : is(st.mid, 34); }, '28 + 3 + 3 = 34 cm. Two new walls.', 'Which edges have nowhere to go?'))
      ] },
    9: { name: 'ODDS GRID & SEESAW · Odds Meter', label: 'Dice grid and a data seesaw', init: { s: 4, v: 10 },
      fig: function (st) { return st.m === 'M3' ? F.seesaw(st.v) : F.dice(st.s); },
      sliders: function (st) { return st.m === 'M3' ? [[['v', 'fifth value', 5, 100, 5]]] : [[['s', 'sum', 2, 12, 1]]]; },
      drag: function (st, x) { if (st.m === 'M3') st.v = clamp(Math.round((x - 40) / 30) * 5, 5, 100); },
      missions: [
        M('M1', 'Light the sum 7. Commit its chance as a fraction.', fields([['p7', 'P(7) =']], function (st) { return st.s !== 7 ? 'Set the sum to 7.' : is(st.p7, 1 / 6); }, '6 of 36 = 1/6.', 'Lit boxes over all boxes.')),
        M('M2', 'Set the sum to 12. How many of the 36 boxes make it?', fields([['n12', 'boxes']], function (st) { return st.s !== 12 ? 'Set the sum to 12.' : is(st.n12, 1); }, 'One box. Totals are not equally likely.', 'Count the lit boxes.')),
        M('M3', 'Push the fifth value to 100. Commit the median and the mean.', fields([['med', 'median'], ['mean', 'mean']], function (st) { return st.v !== 100 ? 'Push the fifth value to 100.' : all(st, { med: 3, mean: 22.4 }); }, 'Median 3, mean 22.4: one outlier drags the balance point.', 'Middle value; total over five.'))
      ] }
  };
  var TOYS = {};
  Object.keys(SPEC).forEach(function (k) { TOYS[k] = { name: SPEC[k].name, render: toy(SPEC[k]) }; });
  g.TPF_TOYS['0'] = TOYS;

  /* ---------- "See it move": interactive explanation pop-ups ---------- */
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display></span></div>'; }
  function r2(v) { return Math.round(v * 100) / 100; }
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
  var deg = function (v) { return v + '°'; }, pct = function (v) { return v + '%'; };
  var EX = {
    1: ex('Where the minus sign goes', { x: 3 }, [[['x', 'x', -5, 5, 0.25]]], function (st) { return F.signGraph(st.x); }, function (st) {
      var q = r2(st.x * st.x);
      return '<p>Drag across the figure. The gold curve squares after the flip; the dashed one flips after the square.</p>' + tx('(-x)^2=x^2=' + q) + tx('-x^2=' + (q ? -q : 0)) + '<p>They are mirror images. They agree only at x = 0.</p>';
    }, function (st, px) { st.x = clamp(Math.round((px - 330) / 14) / 4, -5, 5); }),
    2: ex('Two loops, one downbeat', { t: 0 }, [[['t', 'beat', 0, 72, 1]]], function (st) { return F.loops(st.t, 12, 18); }, function (st) {
      return '<p>Slide the beat. Each hand is home only on its own multiples.</p>' + tx(st.t + '=12\\cdot ' + Math.floor(st.t / 12) + '+' + (st.t % 12)) + tx(st.t + '=18\\cdot ' + Math.floor(st.t / 18) + '+' + (st.t % 18)) + '<p>Both remainders are 0 first at 36, then 72.</p>';
    }),
    3: ex('The undo curve: exponent in, exponent out', { x: 1 }, [[['x', 'x', -3, 2.75, 0.25]]], function (st) { return F.mirror(st.x); }, function (st) {
      var y = r2(Math.pow(2, st.x));
      return '<p>The gold dot says: give me an exponent, I give a size.</p>' + tx('2^{' + st.x + '}' + (Number.isInteger(st.x) && st.x >= 0 ? '=' : '\\approx ') + y) + '<p>Its mirror across the diagonal asks the question backwards: give me the size, which exponent?</p>' + tx('\\log_2(' + y + ')' + (Number.isInteger(st.x) && st.x >= 0 ? '=' : '\\approx ') + st.x) + '<p>That undo machine has Shelf VI to itself.</p>';
    }, function (st, px) { st.x = clamp(Math.round((px - 190) / 10) / 4, -3, 2.75); }),
    4: ex('Watch the order reverse', { k: 1 }, [[['k', 'multiply by', -1, 1, 0.1]]], function (st) { return F.flipLine(st.k); }, function (st) {
      return '<p>Slide from 1 down to −1. The two images squeeze together, collide at 0, then come out swapped.</p>' + tx('3\\cdot(' + st.k + ')=' + r2(3 * st.k)) + tx('5\\cdot(' + st.k + ')=' + r2(5 * st.k)) + '<p>' + (st.k > 0 ? 'Positive factor: order kept.' : st.k < 0 ? 'Negative factor: order flipped.' : 'Zero: both land on 0.') + '</p>';
    }),
    5: ex('A quarter turn makes a perpendicular', { deg: 0 }, [[['deg', 'turn', 0, 90, 1, deg]]], function (st) { return F.turn(st.deg); }, function (st) {
      var t = st.deg * Math.PI / 180, run = r2(3 * Math.cos(t) - 9 * Math.sin(t)), rise = r2(3 * Math.sin(t) + 9 * Math.cos(t));
      return '<p>The dashed triangle stays. The solid one swings about the point (1, 2).</p>' + tx('\\text{run}=' + run) + tx('\\text{rise}=' + rise) + (st.deg === 90 ? tx('3\\cdot\\left(-\\tfrac13\\right)=-1') : '<p>Turn to 90° and compare with the start.</p>');
    }),
    6: ex('Length, area, volume', { k: 1 }, [[['k', 'k', 1, 4, 0.1]]], function (st) { return F.scale(st.k); }, function (st) {
      return '<p>Grow the press smoothly and watch three numbers race.</p>' + tx('\\text{length}\\times ' + r2(st.k)) + tx('\\text{area}\\times ' + r2(st.k * st.k)) + tx('\\text{volume}\\times ' + r2(st.k * st.k * st.k)) + '<p>Volume wins. Ask any giant’s knees.</p>';
    }),
    7: ex('Every triangle lines up', { A: 40, B: 60, t: 0 }, [[['t', 'slide', 0, 100, 2, pct]], [['A', 'left', 30, 80, 1, deg], ['B', 'right', 30, 80, 1, deg]]], function (st) { return F.triangle(st.A, st.B, st.t / 100); }, function (st) {
      var c = 180 - st.A - st.B;
      return '<p>Change the shape, then slide the corners up. The parallel line catches them every time.</p>' + tx(st.A + '+' + st.B + '+' + c + '=180') + '<p>The top angle is whatever the base angles leave over.</p>';
    }),
    8: ex('Push the edges back out', { w: 2, hh: 3, push: 0 }, [[['push', 'push', 0, 100, 2, pct]], [['w', 'wide', 1, 4, 1], ['hh', 'deep', 1, 4, 1]]], function (st) { return F.notch(st.w, st.hh, st.push / 100, false); }, function (st) {
      return '<p>The dashed lines are the two new edges, sliding home.</p>' + tx('\\text{area}=48-' + st.w * st.hh + '=' + (48 - st.w * st.hh)) + tx('\\text{perimeter}=2(8+6)=28') + '<p>Area changes with the notch. The perimeter never does.</p>';
    }),
    9: ex('One value drags the balance', { v: 5 }, [[['v', 'fifth value', 5, 100, 1]]], function (st) { return F.seesaw(st.v); }, function (st) {
      return '<p>Drag the far weight. The wedge is the mean; the dashed line is the median.</p>' + tx('\\text{mean}=\\dfrac{12+' + st.v + '}{5}=' + r2((12 + st.v) / 5)) + tx('\\text{median}=3') + '<p>The mean follows the outlier. The median does not care.</p>';
    }, function (st, x) { st.v = clamp(Math.round((x - 40) / 6), 5, 100); })
  };
  g.TPF_CH0_KIT = { explain: EX, parse: parse };
})(window.TPFStage, window);
