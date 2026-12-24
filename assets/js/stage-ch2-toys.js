/* The Proof Foundry · Shelf II toys (M6a): five exact SVG instruments, their "See it move" pop-ups and the Forge Job figures.
   Each toy: render(view, side, state, api); missions M1 to M3 vault the lesson. */
(function (S, g) {
  'use strict';
  var h = S.h, K = g.TPF_STAGE_KIT, el = K.el, svg = K.svg, txt = K.txt, btn = K.btn, T = K.T;

  function m1(s) { return String(s).replace(/-/g, '−'); }
  function num(v) { return Math.round(v * 100) / 100; }
  function fx(v) { return m1(num(v)); }
  function parse(v) { return K.num(String(v || '').replace(/[−–]/g, '-')); }
  function say(st, msg, cls) { st.msg = msg; st.cls = cls || ''; }
  function missions(side, st, api, list) {
    var m = st.m || 'M1';
    side.appendChild(h('div', { 'class': 'mrow', role: 'tablist' }, list.map(function (x) {
      var done = api.done(x[0]);
      return btn('mission-' + x[0], (done ? '✓ ' : '') + x[0], function () { st.m = x[0]; st.msg = ''; api.redraw(); },
        { role: 'tab', 'aria-selected': String(x[0] === m), 'aria-label': 'Mission ' + x[0] + (done ? ', done' : ''), 'class': done ? 'done' : '' });
    })));
    side.appendChild(T('p', 'task', list.filter(function (x) { return x[0] === m; })[0][1]));
    var box = h('div', { 'class': 'tctl' });
    side.appendChild(box);
    if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: S.formatPlayerText(st.msg) }));
    return box;
  }
  function field(st, key, label) {
    var f = K.field(key, label, st[key], function (v) { st[key] = v; });
    f.querySelector('input').setAttribute('inputmode', 'text'); /* minus signs must be typable on an iPad */
    return f;
  }
  function check(box, api, st, act, fields, right, win, wrong) {
    fields.forEach(function (f) { box.appendChild(field(st, f[0], f[1])); });
    box.appendChild(btn(act, 'COMMIT', function () {
      var bad = right();
      if (!bad) { say(st, win[1], 'ok'); api.win(win[0], 3); }
      else { say(st, typeof bad === 'string' ? bad : wrong, 'no'); api.redraw(); }
    }, { 'class': 'pri' }));
  }
  /* a labelled slider with − and + steps; live() redraws the figure while dragging, done() after release */
  function slider(obj, key, label, min, max, step, live, done, shown) {
    var out = h('b'), r = h('input', { type: 'range', min: String(min), max: String(max), step: String(step), 'data-act': 'sl-' + key, 'aria-label': label });
    function show() { out.textContent = label + ' = ' + (shown ? shown(obj[key]) : fx(obj[key])); }
    r.value = obj[key]; show();
    r.addEventListener('input', function () { obj[key] = +r.value; show(); live(); });
    r.addEventListener('change', done);
    var bump = function (d) { return function () { obj[key] = num(Math.max(min, Math.min(max, obj[key] + d * step))); r.value = obj[key]; show(); live(); done(); }; };
    return h('div', { 'class': 'sl' }, [out, btn('sl-' + key + '-m', '−', bump(-1), { 'aria-label': label + ' down' }), r, btn('sl-' + key + '-p', '+', bump(1), { 'aria-label': label + ' up' })]);
  }
  function row(kids) { return h('div', { 'class': 'lrow' }, kids); }
  /* pointer drag on a figure: fn gets viewBox coordinates */
  function drag(pic, w, hh, fn, done) {
    var on = false;
    function at(e) { var s = pic.querySelector('svg'), b = s.getBoundingClientRect(); fn((e.clientX - b.left) / b.width * w, (e.clientY - b.top) / b.height * hh); }
    pic.classList.add('drag');
    pic.addEventListener('pointerdown', function (e) { on = true; try { pic.setPointerCapture(e.pointerId); } catch (x) { /* synthetic events */ } at(e); });
    pic.addEventListener('pointermove', function (e) { if (on) at(e); });
    pic.addEventListener('pointerup', function () { if (on) { on = false; done(); } });
    pic.addEventListener('pointercancel', function () { on = false; });
  }
  function figure(draw) { var pic = h('div', { 'class': 'pic' }); pic.draw = function () { pic.innerHTML = draw(); }; pic.draw(); return pic; }
  function R(x, y, w, hh, c) { return el('rect', { x: x, y: y, width: Math.max(0, w), height: Math.max(0, hh), 'class': c }); }
  function L(x1, y1, x2, y2, c) { return el('line', { x1: x1, y1: y1, x2: x2, y2: y2, 'class': c }); }
  function C(x, y, r, c) { return el('circle', { cx: x, cy: y, r: r, 'class': c }); }
  function path(f, x0, x1, X, Y, top, bot, c) {
    var d = '', pen = false;
    for (var i = 0; i <= 200; i++) { var x = x0 + (x1 - x0) * i / 200, y = Y(f(x)); if (y < top || y > bot) { pen = false; continue; } d += (pen ? 'L' : 'M') + num(X(x)) + ' ' + num(y); pen = true; }
    return el('path', { d: d, 'class': c });
  }

  /* ================= II.1 Tile Slider: square of a sum, difference of squares ================= */
  function squareSVG(a, b, bare, w, hh) {
    var u = Math.min(44, 300 / (a + b)), side = u * (a + b), x = (w - side) / 2, y = 52, s = '';
    s += R(x, y, a * u, a * u, 'a1') + R(x + a * u, y, b * u, a * u, bare ? 'bare' : 'a4f') + R(x, y + a * u, a * u, b * u, bare ? 'bare' : 'a4f') + R(x + a * u, y + a * u, b * u, b * u, 'a3');
    for (var i = 1; i < a + b; i++) s += L(x + i * u, y, x + i * u, y + side, 'grid') + L(x, y + i * u, x + side, y + i * u, 'grid');
    s += R(x, y, side, side, 'frame') + C(x + a * u, y + a * u, 11, 'handle') + C(x + a * u, y + a * u, 28, 'hit');
    s += txt(x + a * u / 2, 38, 'a = ' + a) + txt(x + a * u + b * u / 2 + 6, 38, 'b = ' + b, '', 'start');
    s += txt(x - 16, y + a * u / 2, 'a² = ' + a * a, 'mono', 'end') + txt(x + side + 16, y + a * u / 2, 'ab = ' + a * b, 'mono', 'start');
    s += txt(x - 16, y + a * u + b * u / 2 + 7, 'ab = ' + a * b, 'mono', 'end') + txt(x + side + 16, y + a * u + b * u / 2 + 7, 'b² = ' + b * b, 'mono', 'start');
    s += txt(w / 2, hh - 12, bare ? 'a² + b² = ' + (a * a + b * b) + ', but the floor is ' + (a + b) * (a + b) : '(a + b)² = ' + (a + b) * (a + b), 'big');
    return svg(w, hh, 'Square of side ' + (a + b) + ' cut into ' + a * a + ', ' + a * b + ', ' + a * b + ' and ' + b * b + ' unit squares', s);
  }
  function slideSVG(a, b, t, w, hh) {
    var u = Math.min(40, 600 / (a + b), 260 / a), x = (w - u * (a + b)) / 2, y = 56, d = a - b, s = '';
    s += R(x, y, a * u, d * u, 'a1');
    var c0 = [x + d * u / 2, y + d * u + b * u / 2], c1 = [x + a * u + b * u / 2, y + d * u / 2], cx = c0[0] + (c1[0] - c0[0]) * t, cy = c0[1] + (c1[1] - c0[1]) * t;
    s += '<g transform="translate(' + num(cx) + ' ' + num(cy) + ') rotate(' + num(90 * t) + ')">' + R(-d * u / 2, -b * u / 2, d * u, b * u, 'a4f') + '</g>';
    if (t < 0.98) s += R(x + d * u, y + d * u, b * u, b * u, 'hole') + txt(x + d * u + b * u + 12, y + d * u + b * u / 2 + 7, 'b² cut away', 'dim', 'start');
    s += txt(x + a * u / 2, 38, 'a = ' + a);
    s += txt(w / 2, hh - 56, t >= 0.98 ? 'width a + b = ' + (a + b) + ' · height a − b = ' + d : 'slide the gold strip to the side', 'mono');
    s += txt(w / 2, hh - 12, 'a² − b² = ' + (a * a - b * b) + (t >= 0.98 ? ' = ' + d + ' × ' + (a + b) : ''), 'big');
    return svg(w, hh, 'An a by a square with a b by b corner removed, the strip sliding to form a rectangle', s);
  }
  function mentalSVG(a, b) {
    var s = R(180, 50, 260, 260, 'a1') + R(440, 50, 34, 260, 'a4f') + R(180, 276, 260, 34, 'bare');
    s += txt(310, 36, 'a = ' + a) + txt(486, 36, '+ b = ' + b, '', 'start') + txt(164, 182, 'a − b', '', 'end') + txt(490, 182, 'a + b wide', 'dim', 'start');
    s += txt(310, 184, a + '² − ' + b + '²', 'big') + txt(310, 340, 'strip moved: not to scale', 'dim') + txt(340, 384, (a - b) + ' × ' + (a + b) + ' = ' + a + '² − ' + b + '²', 'big');
    return svg(680, 400, 'Rectangle of sides a minus b and a plus b built from an a square less a b square', s);
  }
  function toy1(view, side, st, api) {
    var m = st.m || 'M1';
    st.a = st.a || 4; st.b = st.b || 2; st.a2 = st.a2 || 6; st.b2 = st.b2 || 2; st.t = st.t || 0; st.a3 = st.a3 || 20; st.b3 = st.b3 || 3;
    var box = missions(side, st, api, [['M1', 'Kit ordered a² + b² of flooring. Set a = 5 and b = 3. How many square units stay bare?'],
      ['M2', 'Set a = 7, b = 3 and slide the strip all the way. Commit the rectangle’s two sides.'],
      ['M3', 'Mental ice: choose a and b so the tiles read 49 × 51, then commit the product.']]);
    if (m === 'M1') {
      var p = figure(function () { return squareSVG(st.a, st.b, true, 680, 400); });
      view.appendChild(p);
      view.appendChild(row([slider(st, 'a', 'a', 2, 8, 1, p.draw, api.redraw), slider(st, 'b', 'b', 1, 6, 1, p.draw, api.redraw)]));
      drag(p, 680, 400, function (px) { var total = st.a + st.b, u = Math.min(44, 300 / total), a = Math.round((px - (680 - u * total) / 2) / u); a = Math.max(2, Math.min(total - 1, Math.min(8, a))); if (total - a <= 6) { st.a = a; st.b = total - a; p.draw(); } }, api.redraw);
      check(box, api, st, 'c-m1', [['bare', 'bare square units']], function () { return st.a !== 5 || st.b !== 3 ? 'Set a = 5 and b = 3 first.' : parse(st.bare) !== 30; },
        ['M1', 'Thirty bare squares: two rectangles of 15. Kit owes the floor 2ab.'], 'Count the two hatched rectangles.');
    } else if (m === 'M2') {
      if (st.b2 >= st.a2) st.b2 = st.a2 - 1;
      var q = figure(function () { return slideSVG(st.a2, Math.min(st.b2, st.a2 - 1), st.t / 100, 680, 400); });
      view.appendChild(q);
      view.appendChild(row([slider(st, 'a2', 'a', 4, 9, 1, q.draw, api.redraw), slider(st, 'b2', 'b', 1, 5, 1, q.draw, api.redraw)]));
      view.appendChild(row([slider(st, 't', 'slide', 0, 100, 5, q.draw, api.redraw, function (v) { return v + '%'; })]));
      check(box, api, st, 'c-m2', [['s1', 'short side'], ['s2', 'long side']], function () {
        return st.a2 !== 7 || st.b2 !== 3 || st.t !== 100 ? 'Set a = 7, b = 3 and slide to 100%.' : !(parse(st.s1) === 4 && parse(st.s2) === 10);
      }, ['M2', '4 by 10: a − b by a + b. Nothing added, nothing lost.'], 'Read the sides off the finished rectangle.');
    } else {
      var z = figure(function () { return mentalSVG(st.a3, st.b3); });
      view.appendChild(z);
      view.appendChild(row([slider(st, 'a3', 'a', 10, 100, 10, z.draw, api.redraw), slider(st, 'b3', 'b', 1, 9, 1, z.draw, api.redraw)]));
      check(box, api, st, 'c-m3', [['prod', '49 × 51 =']], function () { return st.a3 !== 50 || st.b3 !== 1 ? 'Which a sits halfway between 49 and 51? Set it, and b.' : parse(st.prod) !== 2499; },
        ['M3', '2,500 − 1 = 2,499. Party trick, with a proof attached.'], '50 squared, then take away 1 squared.');
    }
  }

  /* ================= II.2 Tile Slider: completing the square ================= */
  function completeSVG(b, t, c, w, hh) {
    var X = 170, k = Math.min(24, (hh - 106 - X) / (b / 2)), half = b / 2 * k, x = (w - X - half * 2) / 2 + 20, y = 62, s = '';
    s += R(x, y, X, X, 'a1') + R(x + X, y, half, X, 'a4f');
    var c0 = [x + X + half + half / 2, y + X / 2], c1 = [x + X / 2, y + X + half / 2], cx = c0[0] + (c1[0] - c0[0]) * t, cy = c0[1] + (c1[1] - c0[1]) * t;
    s += '<g transform="translate(' + num(cx) + ' ' + num(cy) + ') rotate(' + num(90 * t) + ')">' + R(-half / 2, -X / 2, half, X, 'a4f') + '</g>';
    var fit = t >= 0.98 && c === b / 2;
    if (t >= 0.98) {
      s += R(x + X, y + X, half, half, 'corner' + (fit ? ' filled' : ''));
      if (c > 0 && !fit) s += R(x + X, y + X, c * k, c * k, 'bare');
    }
    s += txt(x + X / 2, y + X / 2 + 9, 'x²', 'big') + txt(x + X / 2, 44, 'x') + txt(x + X + half / 2, 44, fx(b / 2), '');
    if (fit) s += txt(x + X + half / 2, y + X + half / 2 + 7, fx(b * b / 4), 'mono');
    s += txt(w / 2, hh - 12, fit ? 'x² + ' + b + 'x + ' + b * b / 4 + ' = (x + ' + b / 2 + ')²' : 'x² + ' + b + 'x' + (t >= 0.98 ? ': one corner is missing' : ': split the strip'), 'big');
    return svg(w, hh, 'A square of side x with a strip of ' + b + ' roots, half moved below, and a corner tile', s);
  }
  var PROOF = [['p1', 'a ≠ 0, so divide: x² + (b/a)x = −c/a'], ['p2', 'add (b/2a)² to both sides'], ['p3', '(x + b/2a)² = (b² − 4ac)/4a²'], ['p4', 'take both square roots: x = (−b ± √(b² − 4ac))/2a'],
    ['d1', 'x² = −c/a − b/a'], ['d2', 'one square root only: x + b/2a is positive']];
  function toy2(view, side, st, api) {
    var m = st.m || 'M1';
    if (st.bb === undefined) { st.bb = 6; st.t = 0; st.c = 0; }
    var box = missions(side, st, api, [['M1', 'Al-Khwarizmi: x² + 10x = 39. Set ten roots, move half below, size the corner tile to fit, then commit x.'],
      ['M2', 'The tiles forgot one. Commit the other number with x² + 10x = 39.'],
      ['M3', 'The general case, ax² + bx + c = 0. Build the proof strip. Two tiles are traps.']]);
    var p = figure(function () { return completeSVG(st.bb, st.t / 100, st.c, 680, 390); });
    view.appendChild(p);
    view.appendChild(row([slider(st, 'bb', 'roots', 2, 12, 2, p.draw, api.redraw), slider(st, 't', 'move', 0, 100, 10, p.draw, api.redraw, function (v) { return v + '%'; })]));
    view.appendChild(row([slider(st, 'c', 'corner side', 0, 7, 1, p.draw, api.redraw)]));
    if (m === 'M1') check(box, api, st, 'c-m1', [['x1', 'x =']], function () {
      return st.bb !== 10 || st.t !== 100 || st.c !== 5 ? 'First build it: 10 roots, moved 100%, corner tile that fits.' : parse(st.x1) !== 3;
    }, ['M1', '(x + 5)² = 39 + 25 = 64, so x + 5 = 8 and x = 3.'], 'The whole square is 64. How long is its side?');
    else if (m === 'M2') check(box, api, st, 'c-m2', [['x2', 'other root =']], function () { return parse(st.x2) !== -13; },
      ['M2', 'x + 5 = −8 also squares to 64: x = −13. The tiles had no way to draw it.'], 'Which other number squares to 64?');
    else K.builder(box, st, { redraw: api.redraw }, 'strip', PROOF, ['p1', 'p2', 'p3', 'p4'], function () { say(st, 'Derived. Now you may call it the quadratic formula.', 'ok'); api.win('M3', 3); }, 'Tap the four proof lines in order.');
  }

  /* ================= II.3 Balance Flip ================= */
  function lineSVG(k, p, q) {
    var X = function (v) { return 340 + v * 40; }, a = p * k, b = q * k, s = L(20, 110, 660, 110, 'axis') + L(20, 270, 660, 270, 'axis');
    for (var i = -8; i <= 8; i++) s += L(X(i), 102, X(i), 118, 'axis') + L(X(i), 262, X(i), 278, 'axis') + (i % 2 === 0 ? txt(X(i), 300, fx(i), 'dim') : '');
    s += L(X(p), 110, X(a), 270, 'gold') + L(X(q), 110, X(b), 270, 'chalk');
    s += C(X(p), 110, 13, 'pin') + C(X(q), 110, 13, 'pin2') + C(X(a), 270, 13, 'pin') + C(X(b), 270, 13, 'pin2');
    s += txt(340, 42, fx(p) + ' < ' + fx(q), 'big') + txt(340, 74, 'the original line', 'dim');
    s += txt(340, 348, '× (' + fx(k) + ')', 'mono') + txt(340, 388, fx(a) + (a < b ? ' < ' : a > b ? ' > ' : ' = ') + fx(b), 'big');
    return svg(680, 404, 'Two points on a number line and their images after multiplying by ' + k, s);
  }
  function testSVG(x) {
    var X = function (v) { return 340 + (v + 2) * 52; }, v = 7 - 3 * x, ok = v >= 19, s = L(20, 200, 660, 200, 'axis');
    for (var i = -8; i <= 4; i++) s += L(X(i), 192, X(i), 208, 'axis') + txt(X(i), 242, fx(i), 'dim');
    s += txt(340, 60, '7 − 3x ≥ 19', 'huge') + C(X(x), 200, 16, ok ? 'pin' : 'pin2') + C(X(x), 200, 30, 'hit') + L(X(x), 140, X(x), 182, 'gold');
    s += txt(340, 320, 'x = ' + fx(x) + ' gives 7 − 3x = ' + fx(v), 'mono') + txt(340, 370, ok ? 'holds: this x is a solution' : 'fails: not a solution', ok ? 'good' : 'bad');
    return svg(680, 404, 'Number line with a test point at ' + x, s);
  }
  var PAIRS = [[36, 1], [18, 2], [12, 3], [9, 4], [6, 6], [4, 9], [3, 12], [2, 18], [1, 36]];
  function wheelSVG(a, b) {
    var u = 340 / 37, A = a * u, B = b * u, side = A + B, x = (680 - side) / 2, y = 24, big = Math.max(a, b), sm = Math.min(a, b), s = '';
    var p = big * u, q = sm * u;
    s += R(x, y, p, q, 'a4f') + R(x + p, y, q, p, 'a2') + R(x + q, y + p, p, q, 'a4f') + R(x, y + q, q, p, 'a2') + R(x + q, y + q, p - q, p - q, 'hole') + R(x, y, side, side, 'frame');
    s += txt(x - 16, y + 30, 'a = ' + a, '', 'end') + txt(x - 16, y + 64, 'b = ' + b, '', 'end') + txt(x + side + 16, y + 30, 'ab = 36', '', 'start') + txt(x + side + 16, y + 64, 'hole ' + (a - b) * (a - b), '', 'start');
    s += txt(340, 396, 'a + b = ' + (a + b) + ' · (a + b)² = ' + (a + b) * (a + b) + ' = 144 + ' + (a - b) * (a - b), 'mono');
    return svg(680, 404, 'Four rectangles of area 36 around a square hole of side ' + Math.abs(a - b), s);
  }
  function toy3(view, side, st, api) {
    var m = st.m || 'M1';
    if (st.k === undefined) { st.k = 1; st.x = 0; st.i = 2; }
    var box = missions(side, st, api, [['M1', 'Pull the lever to ×(−1). Then tap the sign that belongs between −3 and −5.'],
      ['M2', 'Drag or step the test point along 7 − 3x ≥ 19. Commit the boundary and which side works.'],
      ['M3', 'Four rectangles, each of area 36. Make the hole vanish and commit the smallest possible a + b.']]);
    if (m === 'M1') {
      var p = figure(function () { return lineSVG(st.k, 3, 5); });
      view.appendChild(p);
      view.appendChild(row([slider(st, 'k', 'lever', -1, 1, 0.5, p.draw, api.redraw)]));
      box.appendChild(h('div', { 'class': 'row' }, [['lt', '−3 < −5'], ['gt', '−3 > −5']].map(function (o) {
        return btn('sign-' + o[0], o[1], function () {
          if (st.k !== -1) say(st, 'Pull the lever all the way to −1 first.', 'no');
          else if (o[0] === 'gt') { say(st, 'Flipped: −3 is to the right of −5. The mirror did it, not a rule.', 'ok'); return api.win('M1', 3); }
          else say(st, 'Look at the lower line. Which pin is further right?', 'no');
          api.redraw();
        });
      })));
    } else if (m === 'M2') {
      var q = figure(function () { return testSVG(st.x); });
      view.appendChild(q);
      view.appendChild(row([slider(st, 'x', 'x', -8, 4, 1, q.draw, api.redraw)]));
      drag(q, 680, 404, function (px) { st.x = Math.max(-8, Math.min(4, Math.round((px - 340) / 52 - 2))); q.draw(); }, api.redraw);
      box.appendChild(field(st, 'edge', 'boundary x ='));
      box.appendChild(h('div', { 'class': 'row' }, [['le', 'x ≤ boundary'], ['ge', 'x ≥ boundary']].map(function (o) {
        return btn('dir-' + o[0], o[1], function () { st.dir = o[0]; api.redraw(); }, { 'aria-pressed': String(st.dir === o[0]) });
      })));
      box.appendChild(btn('c-m2', 'COMMIT', function () {
        if (parse(st.edge) === -4 && st.dir === 'le') { say(st, 'x ≤ −4. Test −5: 22, good. Test 0: 7, no.', 'ok'); return api.win('M2', 3); }
        say(st, 'Test one number on each side of your boundary.', 'no'); api.redraw();
      }, { 'class': 'pri' }));
    } else {
      var w = figure(function () { return wheelSVG(PAIRS[st.i][0], PAIRS[st.i][1]); });
      view.appendChild(w);
      view.appendChild(row([slider(st, 'i', 'pair', 0, 8, 1, w.draw, api.redraw, function (v) { return PAIRS[v][0] + ' × ' + PAIRS[v][1]; })]));
      check(box, api, st, 'c-m3', [['minsum', 'smallest a + b']], function () { return PAIRS[st.i][0] !== PAIRS[st.i][1] ? 'The hole is still there. Make it vanish.' : parse(st.minsum) !== 12; },
        ['M3', '12, at 6 and 6. The hole is (a − b)², and it can never go below zero.'], 'Add the two sides at the moment the hole vanishes.');
    }
  }

  /* ================= II.4 Root Finder ================= */
  function P4(x) { return x * x * x - 2 * x * x - 5 * x + 6; }
  var X4 = function (x) { return 340 + (x - 0.5) * 84; }, Y4 = function (y) { return 150 - y * 8; };
  function rootSVG(r, pins) {
    var v = P4(r), q1 = r - 2, q0 = r * q1 - 5, s = txt(340, 28, 'p(x) = x³ − 2x² − 5x + 6', 'big');
    s += L(24, Y4(0), 656, Y4(0), 'axis') + L(X4(0), 40, X4(0), 262, 'axis');
    for (var i = -3; i <= 4; i++) s += L(X4(i), Y4(0) - 6, X4(i), Y4(0) + 6, 'axis') + (i ? txt(X4(i), Y4(0) + 28, fx(i), 'dim') : '');
    s += path(P4, -3.2, 4.2, X4, Y4, 40, 264, 'curve');
    (pins || []).forEach(function (x) { s += C(X4(x), Y4(0), 18, 'halo') + C(X4(x), Y4(0), 9, 'pin'); });
    var yc = Math.max(44, Math.min(262, Y4(v)));
    s += L(X4(r), Y4(0), X4(r), yc, 'drop') + C(X4(r), yc, 10, 'handle') + C(X4(r), yc, 30, 'hit');
    /* synthetic division of p(x) by (x − r) */
    var top = [1, -2, -5, 6], mid = ['', r, r * q1, r * q0], bot = [1, q1, q0, v];
    s += R(116, 280, 448, 118, 'plate') + txt(160, 336, 'r = ' + fx(r), 'mono');
    for (var c = 0; c < 4; c++) { var cx = 270 + c * 88; s += txt(cx, 310, fx(top[c]), 'mono') + txt(cx, 342, c ? fx(mid[c]) : '', 'dim') + txt(cx, 384, fx(bot[c]), c === 3 ? (v === 0 ? 'good' : 'bad') : 'mono'); }
    s += L(230, 354, 550, 354, 'axis') + L(490, 360, 490, 392, 'axis');
    return svg(680, 402, 'Curve of the cubic, point at r = ' + r + ' with remainder ' + v, s);
  }
  function bracket(r) { return r < 0 ? '(x + ' + (-r) + ')' : '(x − ' + r + ')'; }
  function toy4(view, side, st, api) {
    var m = st.m || 'M1';
    if (st.r === undefined) { st.r = 0; st.pins = []; }
    var box = missions(side, st, api, [['M1', 'Slide r until the remainder on dividing by (x − r) is zero. Pin that root.'],
      ['M2', 'Pin all three roots. Each pin earns its bracket.'],
      ['M3', 'Without adding your pins: read the sum and the product of the roots off the coefficients.']]);
    var p = figure(function () { return rootSVG(st.r, st.pins); });
    view.appendChild(p);
    view.appendChild(row([slider(st, 'r', 'r', -3, 4, 0.5, p.draw, api.redraw)]));
    drag(p, 680, 402, function (px) { st.r = Math.max(-3, Math.min(4, Math.round(((px - 340) / 84 + 0.5) * 2) / 2)); p.draw(); }, api.redraw);
    view.appendChild(h('p', { 'class': 'tally', role: 'status', text: 'p(r) = remainder = ' + fx(P4(st.r)) }));
    if (m !== 'M3') {
      box.appendChild(btn('pin', 'PIN THIS ROOT', function () {
        if (P4(st.r) !== 0) { say(st, 'Remainder ' + fx(P4(st.r)) + ': not a root yet.', 'no'); return api.redraw(); }
        if (st.pins.indexOf(st.r) < 0) st.pins.push(st.r);
        say(st, 'Pinned: ' + bracket(st.r) + ' is a factor.', 'ok');
        if (st.m === 'M2' && st.pins.length === 3) { say(st, 'Three pins: (x + 2)(x − 1)(x − 3). A cubic has room for no more.', 'ok'); return api.win('M2', 3); }
        if (st.m !== 'M2') return api.win('M1', 3);
        api.redraw();
      }, { 'class': 'pri' }));
      box.appendChild(T('p', 'small', st.pins.length ? 'Pinned factors: ' + st.pins.map(bracket).join(' ') : 'No pins yet.'));
    } else check(box, api, st, 'c-m3', [['sum', 'sum of roots'], ['pr', 'product of roots']], function () { return !(parse(st.sum) === 2 && parse(st.pr) === -6); },
      ['M3', 'Sum 2, product −6: minus the x² coefficient, and minus the constant. Vieta.'], 'Expand (x − r)(x − s)(x − t) and compare.');
  }

  /* ================= II.5 Duel Clock ================= */
  var EVENTS = [['duel', '1535', 'The duel'], ['oath', '1539', 'Poem and oath'], ['book', '1545', 'Ars Magna'], ['bomb', '1572', 'Bombelli']];
  var SHUFFLED = [2, 0, 3, 1];
  function clockSVG(open) {
    var s = L(30, 250, 650, 250, 'gold') + txt(340, 56, 'DUEL CLOCK', 'big') + txt(340, 92, 'open the envelopes in the order they happened', 'dim');
    for (var i = 0; i < 4; i++) {
      var x = 92 + i * 165, on = i < open;
      s += C(x, 250, 10, on ? 'pin' : 'cell0') + R(x - 66, 130, 132, 86, 'parch') + el('path', { d: on ? 'M' + (x - 66) + ' 130L' + x + ' 104L' + (x + 66) + ' 130' : 'M' + (x - 66) + ' 132L' + x + ' 182L' + (x + 66) + ' 132', 'class': 'inkline' });
      if (on) s += txt(x, 184, EVENTS[i][1], 'ink') + txt(x, 300, EVENTS[i][2], 'mono'); else s += C(x, 182, 13, 'seal') + txt(x, 300, '?', 'dim');
    }
    return svg(680, 330, 'Timeline of the cubic duel, ' + open + ' of 4 envelopes opened', s);
  }
  function tableSVG(u, v, shown, title) {
    /* (u0 + u1 i)(v0 + v1 i) as a 2 by 2 area table */
    function term(c, unit) { return unit === 2 ? fx(c) + 'i²' : unit ? fx(c) + 'i' : fx(c); }
    var cols = [term(v[0], 0), term(v[1], 1)], rows = [term(u[0], 0), term(u[1], 1)], s = txt(340, 40, title, 'big');
    for (var j = 0; j < 2; j++) s += txt(250 + j * 180, 90, cols[j], 'mono') + txt(130, 152 + j * 92, rows[j], 'mono', 'end');
    for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) s += R(160 + b * 180, 108 + a * 92, 180, 92, a && b ? 'a3' : a || b ? 'a2' : 'a1') + txt(250 + b * 180, 162 + a * 92, term(u[a] * v[b], a + b), 'big');
    s += txt(340, 330, 'declared rule of the game: i² = −1', 'dim') + txt(340, 376, shown, 'mono');
    return svg(680, 396, title + ' as a two by two multiplication table', s);
  }
  function toy5(view, side, st, api) {
    var m = st.m || 'M1';
    st.open = st.open || 0;
    var box = missions(side, st, api, [['M1', 'Four sealed envelopes. Open them in the order they happened.'],
      ['M2', 'Multiply out (2 + i)², using i² = −1. Commit both parts.'],
      ['M3', 'Now (2 + i)³. Then add the mirror term (2 − i) to (2 + i): what does the formula really say x is?']]);
    if (m === 'M1') {
      view.appendChild(figure(function () { return clockSVG(st.open); }));
      view.appendChild(h('div', { 'class': 'chips env' }, SHUFFLED.map(function (i) {
        var b = btn('env-' + EVENTS[i][0], EVENTS[i][2], function () {
          if (i !== st.open) { st.open = 0; say(st, 'Out of order. The envelopes reseal.', 'no'); return api.redraw(); }
          st.open++; say(st, EVENTS[i][1] + ': ' + EVENTS[i][2] + '.', 'ok');
          if (st.open === 4) { say(st, '1535, 1539, 1545, 1572. A duel, an oath, a book, a leap.', 'ok'); return api.win('M1', 3); }
          api.redraw();
        });
        b.disabled = i < st.open; return b;
      })));
    } else if (m === 'M2') {
      view.appendChild(figure(function () { return tableSVG([2, 1], [2, 1], 'collect the plain numbers and the i terms', '(2 + i)(2 + i)'); }));
      check(box, api, st, 'c-m2', [['re2', 'plain part'], ['im2', 'i part']], function () { return !(parse(st.re2) === 3 && parse(st.im2) === 4); },
        ['M2', '(2 + i)² = 4 + 4i + i² = 3 + 4i.'], 'Remember i² = −1 before you collect.');
    } else {
      view.appendChild(figure(function () { return tableSVG([3, 4], [2, 1], api.done('M3') ? '2 + 11i, and 11i = √(−121)' : 'one more multiplication', '(3 + 4i)(2 + i)'); }));
      check(box, api, st, 'c-m3', [['re3', 'plain part of the cube'], ['im3', 'i part of the cube'], ['x', '(2 + i) + (2 − i) =']], function () { return !(parse(st.re3) === 2 && parse(st.im3) === 11 && parse(st.x) === 4); },
        ['M3', '(2 + i)³ = 2 + 11i, so the two cube roots are 2 + i and 2 − i, and x = 4.'], 'Collect the four boxes, then add the mirror pair.');
    }
  }

  /* ================= "See it move": interactive explanation pop-ups ================= */
  function explain(cols, st, draw, read, controls, onDrag) {
    var fig = h('div', { 'class': 'pic' }), out = h('div', { 'class': 'xread' });
    function update() { fig.innerHTML = draw(st); out.innerHTML = read(st); S.tex(out); }
    cols.appendChild(h('div', { 'class': 'xfig' }, [fig].concat(controls(update).map(row))));
    cols.appendChild(h('div', {}, [out]));
    if (onDrag) drag(fig, onDrag.w, onDrag.h, function (x, y) { onDrag.at(x, y); update(); var sl = cols.querySelector('[data-act="sl-' + onDrag.key + '"]'); if (sl) { sl.value = st[onDrag.key]; sl.parentNode.querySelector('b').textContent = onDrag.key + ' = ' + fx(st[onDrag.key]); } }, function () { });
    update();
  }
  function tx(t) { return '<div class="formula"><span data-tex="' + t + '" data-display></span></div>'; }
  function noop() { }
  var EX = {
    1: { title: 'Cut, slide, and the factoring falls out', st: { a: 7, b: 3, t: 0 }, render: function (cols) {
      var st = EX[1].st;
      explain(cols, st, function () { return slideSVG(st.a, st.b, st.t / 100, 660, 400); }, function () {
        return '<p>Drag <b>slide</b>. The gold strip turns and docks. No area is added or lost.</p>' + tx('a^2-b^2=' + st.a * st.a + '-' + st.b * st.b + '=' + (st.a * st.a - st.b * st.b)) + tx('\\begin{aligned}&(a-b)(a+b)\\\\&=' + (st.a - st.b) + '\\cdot ' + (st.a + st.b) + '=' + (st.a - st.b) * (st.a + st.b) + '\\end{aligned}') + '<p>Try any a and b. The two lines never disagree.</p>';
      }, function (u) { return [[slider(st, 't', 'slide', 0, 100, 2, u, noop, function (v) { return v + '%'; })], [slider(st, 'a', 'a', 5, 9, 1, u, noop), slider(st, 'b', 'b', 1, 4, 1, u, noop)]]; });
    } },
    2: { title: 'The missing corner, and how many roots there are', st: { b: -2, c: -3 }, render: function (cols) {
      var st = EX[2].st;
      explain(cols, st, function () {
        var f = function (x) { return x * x + st.b * x + st.c; }, X = function (x) { return 330 + x * 50; }, Y = function (y) { return 250 - y * 18; }, D = st.b * st.b - 4 * st.c, v = -st.b / 2, s = L(20, 250, 640, 250, 'axis') + L(330, 40, 330, 392, 'axis');
        for (var i = -6; i <= 6; i += 2) if (i) s += L(X(i), 244, X(i), 256, 'axis') + txt(X(i), 278, fx(i), 'dim');
        s += path(f, -6.4, 6.4, X, Y, 40, 392, 'curve') + L(X(v), 40, X(v), 392, 'glassline');
        if (D >= 0) [(-st.b - Math.sqrt(D)) / 2, (-st.b + Math.sqrt(D)) / 2].forEach(function (r) { s += C(X(r), 250, 16, 'halo') + C(X(r), 250, 8, 'pin'); });
        s += txt(330, 28, D > 0 ? 'two real roots' : D === 0 ? 'one real root: the curve just kisses' : 'no real root: a square cannot be negative', D < 0 ? 'bad' : 'good');
        return svg(660, 400, 'Parabola with ' + (D > 0 ? 2 : D === 0 ? 1 : 0) + ' real roots', s);
      }, function () {
        var D = st.b * st.b - 4 * st.c, bs = st.b < 0 ? '-' + (-st.b) : '+' + st.b, cs = st.c < 0 ? '-' + (-st.c) : '+' + st.c;
        return tx('x^2' + bs + 'x' + cs + '=0') + tx('\\left(x+\\tfrac{' + st.b + '}{2}\\right)^2=\\tfrac{' + D + '}{4}') + tx('\\Delta=b^2-4c=' + D) + '<p>The right side decides everything. A square can reach a positive number two ways, zero one way, a negative number never.</p>';
      }, function (u) { return [[slider(st, 'b', 'b', -6, 6, 1, u, noop)], [slider(st, 'c', 'c', -6, 9, 1, u, noop)]]; });
    } },
    3: { title: 'Multiply the line and watch the order', st: { k: 1 }, render: function (cols) {
      var st = EX[3].st;
      explain(cols, st, function () { return lineSVG(st.k, -2, 3); }, function () {
        var k = st.k, rel = k > 0 ? '<' : k < 0 ? '>' : '=';
        return tx('-2<3') + tx('(' + k + ')(-2)' + rel + '(' + k + ')(3)') + '<p>' + (k > 0 ? 'Positive multiplier: the line stretches. Order survives.' : k < 0 ? 'Negative multiplier: the line passes through zero and comes out mirrored. The lines cross, so the order flips.' : 'Times zero: both points land together. The inequality is destroyed.') + '</p>';
      }, function (u) { return [[slider(st, 'k', 'k', -1.5, 1.5, 0.5, u, noop)]]; });
    } },
    4: { title: 'The remainder is the height of the curve', st: { r: 2 }, render: function (cols) {
      var st = EX[4].st;
      explain(cols, st, function () { return rootSVG(st.r, P4(st.r) === 0 ? [st.r] : []); }, function () {
        var r = st.r, q1 = r - 2, q0 = r * q1 - 5, v = P4(r);
        var sg = function (c) { return c < 0 ? '-' + num(-c) : '+' + num(c); }, br = r < 0 ? '(x+' + (-r) + ')' : '(x-' + r + ')';
        return '<p>Drag the point. Divide by (x − r), live:</p>' + tx('\\begin{gathered}p(x)=' + br + '\\,q(x)' + sg(v) + '\\\\ q(x)=x^2' + sg(q1) + 'x' + sg(q0) + '\\end{gathered}') + tx('p(' + num(r) + ')=' + num(v)) + '<p>' + (v === 0 ? 'Remainder 0: (x − r) is a factor. The point sits on the axis.' : 'The leftover equals the height of the curve above (or below) r.') + '</p>';
      }, function (u) { return [[slider(st, 'r', 'r', -3, 4, 0.5, u, noop)]]; }, { w: 680, h: 402, key: 'r', at: function (px) { st.r = Math.max(-3, Math.min(4, Math.round(((px - 340) / 84 + 0.5) * 2) / 2)); } });
    } },
    5: { title: 'Why the formula walks through the fog', st: { q: 4 }, render: function (cols) {
      var st = EX[5].st;
      explain(cols, st, function () {
        var f = function (x) { return x * x * x - 15 * x - st.q; }, X = function (x) { return 330 + x * 62; }, Y = function (y) { return 220 - y * 3.4; }, D = st.q * st.q / 4 - 125, s = L(20, 220, 640, 220, 'axis') + L(330, 40, 330, 392, 'axis');
        for (var i = -5; i <= 5; i++) if (i) s += L(X(i), 214, X(i), 226, 'axis') + txt(X(i), 250, fx(i), 'dim');
        s += path(f, -5.1, 5.1, X, Y, 40, 392, 'curve');
        var prev = f(-5.2);
        for (var x = -5.19; x <= 5.2; x += 0.01) { var y = f(x); if ((y > 0) !== (prev > 0)) s += C(X(x), 220, 15, 'halo') + C(X(x), 220, 8, 'pin'); prev = y; }
        s += txt(330, 28, D < 0 ? 'D < 0: square root of a negative, yet the roots are real' : 'D ≥ 0: the formula stays on solid ground', D < 0 ? 'bad' : 'good');
        return svg(660, 400, 'Curve y equals x cubed minus 15 x minus ' + st.q, s);
      }, function () {
        var D = st.q * st.q / 4 - 125;
        return tx('x^3=15x' + (st.q < 0 ? '-' + (-st.q) : '+' + st.q)) + tx('D=\\left(\\tfrac{' + st.q + '}{2}\\right)^2-5^3=' + num(D)) + (st.q === 4 ? tx('(2\\pm i)^3=2\\pm 11i') + tx('x=(2+i)+(2-i)=4') : '<p>Slide q back to 4 to see the passage worked in full.</p>') + '<p>Three pins on the axis are real answers. The fog is only on the road the formula takes.</p>';
      }, function (u) { return [[slider(st, 'q', 'q', -30, 30, 1, u, noop)]]; });
    } }
  };

  /* ================= Forge Job figures: the situation, never the answer ================= */
  function forgeSVG(k) {
    var s = '';
    if (k === 1) {
      s = R(180, 50, 250, 250, 'a2') + R(180, 50, 250, 250, 'frame') + R(430, 50, 30, 250, 'corner') + L(180, 284, 460, 284, 'drop');
      s += txt(305, 36, '30 m') + txt(164, 182, '30 m', '', 'end') + txt(474, 182, '+2 m', '', 'start') + txt(305, 340, '−2 m on the other side') + txt(305, 182, 'synthetic ice', 'dim');
    } else if (k === 2) {
      var X = function (t) { return 90 + t * 320; }, Y = function (v) { return 330 - v * 74; };
      s = L(90, 330, 640, 330, 'axis') + L(90, 30, 90, 330, 'axis') + L(90, Y(2.4), 640, Y(2.4), 'glassline') + txt(640, Y(2.4) - 12, 'glass 2.4 m', '', 'end') + path(function (t) { return 8 * t - 5 * t * t; }, 0, 1.6, X, Y, 20, 331, 'curve') + C(90, 330, 10, 'puck') + txt(70, 46, 'h', '', 'end') + txt(640, 362, 't', '', 'end') + txt(340, 362, 'h = 8t − 5t²', 'mono');
    } else if (k === 3) {
      s = R(90, 40, 500, 34, 'rock') + txt(340, 64, 'WALL') + R(200, 74, 280, 200, 'a2') + el('path', { d: 'M200 74V274H480V74', 'class': 'gold' }) + txt(178, 182, 'x', 'big') + txt(504, 182, 'x', 'big') + txt(340, 312, '40 − 2x', 'big') + txt(340, 362, '40 m of boards, three sides', 'dim');
    } else if (k === 4) {
      s = R(90, 40, 500, 300, 'plate') + txt(340, 100, 'p(x) = x³ − 4x² − 7x + 10', 'big');
      [0, 1, 2].forEach(function (i) { s += C(210 + i * 130, 220, 48, 'rim') + txt(210 + i * 130, 236, '?', 'huge'); });
      s += txt(340, 318, 'reads zero at three numbers', 'dim');
    } else {
      s = txt(340, 46, 'x³ − 15x − 4 = 0', 'huge') + R(60, 230, 140, 110, 'rock') + R(480, 230, 140, 110, 'rock lit') + el('path', { d: 'M200 232Q340 90 480 232', 'class': 'gold' }) + el('ellipse', { cx: 340, cy: 212, rx: 130, ry: 66, 'class': 'fog' }) + txt(340, 214, '√(−121)', 'big') + txt(550, 292, 'x = 4', 'big') + txt(130, 292, '? , ?', 'big') + txt(340, 372, 'two more are hiding on this side', 'dim');
    }
    return h('div', { 'class': 'pic', html: svg(680, 380, 'Figure for Forge Job II.' + k, s) });
  }

  g.TPF_TOYS['2'] = {
    1: { name: 'Tile Slider: Square & Difference', render: toy1 },
    2: { name: 'Tile Slider: Complete the Square', render: toy2 },
    3: { name: 'Balance Flip', render: toy3 },
    4: { name: 'Root Finder', render: toy4 },
    5: { name: 'Duel Clock', render: toy5 }
  };
  g.TPF_CH2_KIT = { explain: EX, forgeVisual: forgeSVG, squareSVG: squareSVG, completeSVG: completeSVG, lineSVG: lineSVG, rootSVG: rootSVG, tableSVG: tableSVG };
})(window.TPFStage, window);
