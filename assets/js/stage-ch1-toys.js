/* The Proof Foundry · Chapter I toys on the stage (M3). Four exact SVG / grid instruments.
   Each toy: render(view, side, state, api). "state" is plain JSON kept with the lesson view; missions M1 to M3
   vault the lesson (the same rule the save file has always used), M4 is a stretch. No rule switches. */
(function (S, g) {
  'use strict';
  var h = S.h;
  function T(tag, cls, text) { return h(tag, { 'class': cls, text: S.formatPlayerText(text) }); }
  function btn(act, text, onclick, attrs) {
    var a = { type: 'button', 'data-act': act, text: S.formatPlayerText(text), onclick: onclick };
    Object.keys(attrs || {}).forEach(function (k) { a[k] = attrs[k]; });
    return h('button', a);
  }
  function field(act, label, value, oninput) {
    var i = h('input', { type: 'text', inputmode: 'decimal', autocomplete: 'off', 'data-act': act, 'aria-label': label });
    i.value = value || ''; i.addEventListener('input', function () { oninput(i.value); });
    return h('label', { 'class': 'fld' }, [h('span', { text: label }), i]);
  }
  function n2(v) { return Math.round(v * 100) / 100; }
  function el(name, a, text) {
    var s = '<' + name;
    Object.keys(a).forEach(function (k) { s += ' ' + k + '="' + (typeof a[k] === 'number' ? n2(a[k]) : a[k]) + '"'; });
    return s + (text === undefined ? '/>' : '>' + text + '</' + name + '>');
  }
  function svg(w, hh, label, inner) { return '<svg class="geo" viewBox="0 0 ' + w + ' ' + hh + '" width="' + w + '" height="' + hh + '" role="img" aria-label="' + label + '">' + inner + '</svg>'; }
  function txt(x, y, s, cls, anchor) { return el('text', { x: x, y: y, 'class': cls || '', 'text-anchor': anchor || 'middle' }, s); }
  function factor(x) { var out = [], d = 2; while (d * d <= x) { while (x % d === 0) { out.push(d); x /= d; } d++; } if (x > 1) out.push(x); return out; }
  function fmt(x) { return String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function num(s) { s = String(s || '').replace(/[,\s]/g, ''); return /^-?\d+(\.\d+)?$/.test(s) ? +s : NaN; }
  function shuffle(list, seed) { var a = list.slice(), s = seed; for (var i = a.length - 1; i > 0; i--) { s = (s * 1103515245 + 12345) % 2147483648; var j = Math.floor(s / 65536) % (i + 1); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  /* shared side column: mission picker, task, controls, feedback, plain note */
  function missions(side, st, api, list, note) {
    var m = st.m || 'M1';
    side.appendChild(h('div', { 'class': 'mrow', role: 'tablist' }, list.map(function (x) {
      var done = api.done(x[0]);
      return btn('mission-' + x[0], (done ? '✓ ' : '') + x[0], function () { st.m = x[0]; st.msg = ''; api.redraw(); },
        { role: 'tab', 'aria-selected': String(x[0] === m), 'aria-label': 'Mission ' + x[0] + (done ? ', done' : ''), 'class': done ? 'done' : '' });
    })));
    var cur = list.filter(function (x) { return x[0] === m; })[0];
    side.appendChild(T('p', 'task', cur[1]));
    var box = h('div', { 'class': 'tctl' });
    side.appendChild(box);
    if (st.msg) side.appendChild(h('p', { 'class': 'feed ' + (st.cls || ''), role: 'status', text: S.formatPlayerText(st.msg) }));
    if (note) side.appendChild(h('div', { 'class': 'note', 'data-note': note[0] }, [T('b', null, note[0]), T('span', null, note[1])]));
    return box;
  }
  function say(st, msg, cls) { st.msg = msg; st.cls = cls || ''; }

  /* ================= I.1 Prime Machine and Circle ================= */
  var TILES = [['t1', 'If n = 41k,'], ['t2', 'then n² + n + 41 = 41(41k² + k + 1),'], ['t3', 'so 41 divides it,'], ['t4', 'the other factor is at least 43,'], ['t5', 'so the output is composite.'], ['d1', 'It worked forty times,'], ['d2', 'so it is probably prime.']];
  function prime(n) { return n * n + n + 41; }
  function isPrime(x) { return x > 1 && factor(x).length === 1; }
  function regions(degs) {
    var P = degs.map(function (d) { var a = d * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; });
    var chords = [], pts = [], i, j;
    for (i = 0; i < P.length; i++) for (j = i + 1; j < P.length; j++) chords.push([i, j]);
    chords.forEach(function (c1, a) {
      chords.slice(a + 1).forEach(function (c2, b0) {
        var b = a + 1 + b0;
        if (c1[0] === c2[0] || c1[0] === c2[1] || c1[1] === c2[0] || c1[1] === c2[1]) return;
        var p = P[c1[0]], q = P[c1[1]], r = P[c2[0]], s = P[c2[1]], d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]);
        if (Math.abs(d) < 1e-12) return;
        var t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d, u = ((r[0] - p[0]) * (q[1] - p[1]) - (r[1] - p[1]) * (q[0] - p[0])) / d;
        if (t <= 1e-9 || t >= 1 - 1e-9 || u <= 1e-9 || u >= 1 - 1e-9) return;
        var x = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
        var hit = pts.filter(function (z) { return Math.hypot(z.x[0] - x[0], z.x[1] - x[1]) < 1e-6; })[0];
        if (!hit) { hit = { x: x, ch: {} }; pts.push(hit); }
        hit.ch[a] = hit.ch[b] = 1;
      });
    });
    return 1 + chords.length + pts.reduce(function (s, p) { return s + Object.keys(p.ch).length - 1; }, 0);
  }
  var SCATTER = [8, 52, 118, 176, 228, 305, 340], EVEN = [0, 60, 120, 180, 240, 300];
  function machineSVG(n) {
    var v = prime(n), f = factor(v), ok = f.length === 1, s = '';
    s += el('rect', { x: 10, y: 10, width: 660, height: 150, rx: 14, 'class': 'plate' });
    s += txt(340, 50, 'n² + n + 41 at n = ' + n, 'mono');
    s += txt(340, 108, fmt(v), 'huge');
    s += txt(340, 144, ok ? 'PRIME: no divisor but 1 and itself' : 'COMPOSITE: ' + fmt(v) + ' = ' + f.join(' × '), ok ? 'good' : 'bad');
    /* one cell per input 0..120: filled = prime, crossed = composite */
    for (var i = 0; i <= 120; i++) {
      var x = 20 + (i % 21) * 30.5, y = 182 + Math.floor(i / 21) * 27, p = isPrime(prime(i));
      if (i <= n) {
        s += el('rect', { x: x, y: y, width: 24, height: 21, rx: 3, 'class': p ? 'cprime' : 'ccomp' });
        if (!p) s += el('path', { d: 'M' + (x + 5) + ' ' + (y + 4) + 'l14 13M' + (x + 19) + ' ' + (y + 4) + 'l-14 13', 'class': 'cross' });
      } else s += el('rect', { x: x, y: y, width: 24, height: 21, rx: 3, 'class': 'cell0' });
    }
    s += txt(340, 362, 'Cells 0 to n: solid = prime, crossed = composite', 'dim');
    return svg(680, 372, 'Prime machine at n = ' + n + ' prints ' + v, s);
  }
  function circleSVG(pins, show) {
    var cx = 340, cy = 205, R = 180, s = el('circle', { cx: cx, cy: cy, r: R, 'class': 'rim' });
    var P = pins.map(function (d) { var a = d * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) s += el('line', { x1: P[i][0], y1: P[i][1], x2: P[j][0], y2: P[j][1], 'class': 'chord' });
    P.forEach(function (p, i) { s += el('circle', { cx: p[0], cy: p[1], r: 11, 'class': 'pin' }) + el('circle', { cx: p[0], cy: p[1], r: 27, 'class': 'grab', 'data-i': i }); });
    s += txt(14, 34, 'Pins: ' + pins.length, 'mono', 'start') + txt(666, 34, 'Panes: ' + (show ? regions(pins) : '?'), 'mono', 'end');
    return svg(680, 410, 'Circle with ' + pins.length + ' pins and every chord drawn', s);
  }
  function toy1(view, side, st, api) {
    st.n = st.n || 0; st.pins = st.pins || []; st.tiles = st.tiles || [];
    var m = st.m || 'M1', circle = m === 'M3' || m === 'M4';
    var list = [['M1', 'Find the first n where the machine prints a composite, then pin it.'],
      ['M2', 'Reach a positive multiple of 41. Give its second factor, then build the reason every such n fails.'],
      ['M3', 'Commit your pane count for 6 pins before the toy counts. Then place them.'],
      ['M4', 'Stretch: move 6 pins until the count drops to 30. What happened at the center?']];
    var box = missions(side, st, api, list, null);
    if (!circle) {
      var pic = h('div', { 'class': 'pic', html: machineSVG(st.n) }), slider = h('input', { type: 'range', min: '0', max: '120', step: '1', 'data-act': 'n-slider', 'aria-label': 'Input n' });
      slider.value = st.n;
      slider.addEventListener('input', function () { st.n = +slider.value; pic.innerHTML = machineSVG(st.n); });
      slider.addEventListener('change', function () { say(st, ''); api.redraw(); });
      var step = function (d) { return function () { st.n = Math.max(0, Math.min(120, st.n + d)); say(st, ''); api.redraw(); }; };
      view.appendChild(pic);
      view.appendChild(h('div', { 'class': 'vctl' }, [btn('n-m10', '−10', step(-10)), btn('n-m1', '−1', step(-1)), slider, btn('n-p1', '+1', step(1)), btn('n-p10', '+10', step(10))]));
    }
    if (m === 'M1') {
      var pinB = btn('pin', 'PIN TO SCRAP HEAP', function () {
        if (st.n === 40) { say(st, 'Pinned: 1,681 = 41 × 41. Forty wins, one killer.', 'ok'); api.win('M1', 3); }
        else { say(st, 'That one is composite, but it is not the first.', 'no'); api.redraw(); }
      }, { 'class': 'pri' });
      pinB.disabled = isPrime(prime(st.n));
      box.appendChild(pinB);
    } else if (m === 'M2') {
      var on = st.n > 0 && st.n % 41 === 0;
      if (!on) box.appendChild(T('p', 'small', 'Scrub the machine to n = 41 or 82.'));
      else if (!st.factorOk) {
        box.appendChild(field('factor', fmt(prime(st.n)) + ' = 41 × ?', st.factor, function (v) { st.factor = v; }));
        box.appendChild(btn('factor-check', 'CHECK FACTOR', function () {
          if (num(st.factor) === prime(st.n) / 41) { st.factorOk = true; say(st, 'Factor confirmed. Now say why.', 'ok'); } else say(st, 'Multiply it back: 41 × your number is not the output.', 'no');
          api.redraw();
        }, { 'class': 'pri' }));
      } else builder(box, st, api, 'tiles', TILES, ['t1', 't2', 't3', 't4', 't5'], function () { say(st, 'Holds: 41 divides every term when n = 41k.', 'ok'); api.win('M2', 3); });
    } else {
      var committed = st.guess !== undefined && st.guess !== null;
      var pic2 = h('div', { 'class': 'pic drag', html: circleSVG(st.pins, committed || api.done('M3')) });
      var drag = -1;
      var at = function (e) { var r = pic2.firstChild.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * 680 - 340, y = (e.clientY - r.top) / r.height * 410 - 205; return (Math.round(Math.atan2(y, x) * 180 / Math.PI) + 360) % 360; };
      pic2.addEventListener('pointerdown', function (e) { var i = e.target.getAttribute('data-i'); if (i === null) return; drag = +i; pic2.setPointerCapture(e.pointerId); });
      pic2.addEventListener('pointermove', function (e) { if (drag < 0) return; st.pins[drag] = at(e); pic2.innerHTML = circleSVG(st.pins, committed || api.done('M3')); });
      pic2.addEventListener('pointerup', function () { if (drag < 0) return; drag = -1; settle(); });
      pic2.addEventListener('pointercancel', function () { drag = -1; });
      view.appendChild(pic2);
      var settle = function () {
        if (st.pins.length !== 6) return api.redraw();
        var r = regions(st.pins);
        if (m === 'M3' && committed) {
          if (r === 31) { say(st, 'You committed ' + st.guess + '. Count: 31. The doubling law said 32.', 'ok'); return api.win('M3', 3); }
          say(st, 'Count: ' + r + '. These pins are specially placed; scatter them.', 'no');
        }
        if (m === 'M4') { if (r === 30) { say(st, '30: three long chords met at one point, so one pane vanished.', 'ok'); return api.win('M4', 3); } say(st, 'Count: ' + r + '. Try spacing them evenly.', ''); }
        api.redraw();
      };
      var place = function (arr) { return function () { st.pins = arr.slice(); settle(); }; };
      var row = [btn('pin-add', 'ADD PIN', function () { st.pins.push(SCATTER[st.pins.length]); settle(); }), btn('pin-clear', 'CLEAR PINS', function () { st.pins = []; say(st, ''); api.redraw(); }),
        btn('pin-even', 'EVEN SPACING', place(EVEN)), btn('pin-scatter', 'SCATTER', place(SCATTER.slice(0, 6)))];
      row[0].disabled = st.pins.length >= 7 || (m === 'M3' && !committed);
      if (m === 'M3' && !committed) { row[2].disabled = row[3].disabled = true; }
      view.appendChild(h('div', { 'class': 'vctl' }, row));
      if (m === 'M3' && !committed) {
        box.appendChild(field('guess', 'Panes for 6 pins?', st.draft, function (v) { st.draft = v; }));
        box.appendChild(btn('commit', 'COMMIT', function () { var v = num(st.draft); if (isNaN(v)) say(st, 'Type a whole number first.', 'no'); else { st.guess = v; st.pins = []; say(st, 'Committed: ' + v + '. Now place 6 pins.', 'ok'); } api.redraw(); }, { 'class': 'pri' }));
      } else box.appendChild(T('p', 'small', 'Drag any brass pin around the rim.'));
    }
  }

  /* tap tiles in order; used by the toys and the Forge Jobs */
  function builder(box, st, api, key, bank, answer, onRight, label) {
    var chosen = st[key] = st[key] || [];
    var text = function (id) { return bank.filter(function (b) { return b[0] === id; })[0][1]; };
    box.appendChild(h('div', { 'class': 'sentence', 'data-sentence': key }, [T('span', chosen.length ? null : 'dim', chosen.length ? chosen.map(text).join(' ') : (label || 'Tap the tiles in order.'))]));
    var rest = shuffle(bank, 7).filter(function (b) { return chosen.indexOf(b[0]) < 0; });
    box.appendChild(h('div', { 'class': 'bank' }, rest.map(function (b) {
      return btn(key + '-' + b[0], b[1], function () {
        chosen.push(b[0]);
        if (onRight && chosen.length === answer.length) {
          if (chosen.join() === answer.join()) return onRight();
          say(st, 'Not yet: each piece must follow from the one before. Undo and retry.', 'no');
        }
        api.redraw();
      });
    })));
    var undo = btn(key + '-undo', '↶ UNDO', function () { chosen.pop(); say(st, ''); api.redraw(); });
    undo.disabled = !chosen.length;
    box.appendChild(undo);
  }

  /* ================= I.2 Euclid's Prime Machine ================= */
  var PR = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31];
  var PROOF = [['p0', 'Suppose p₁, p₂, …, pₖ is every prime.', []], ['p1', 'Build N = p₁ · p₂ ⋯ pₖ + 1.', ['p0']], ['p2', 'Each listed prime leaves remainder 1 in N.', ['p1']],
    ['p3', 'N > 1, so some prime q divides N.', ['p1']], ['p4', 'q leaves remainder 0, so q is not listed.', ['p2', 'p3']], ['p5', 'So the list was not complete: contradiction.', ['p0', 'p4']]];
  var DECOY = ['decoy', 'Ouro: “Primes never run out, so there is another.”'];
  function euclid(list) {
    var N = list.reduce(function (a, p) { return a * p; }, 1) + 1, f = factor(N);
    return { N: N, factors: f, missing: f.filter(function (q, i) { return list.indexOf(q) < 0 && f.indexOf(q) === i; }) };
  }
  function toy2(view, side, st, api) {
    st.list = st.list || []; st.order = st.order || [];
    var m = st.m || 'M1';
    var list = [['M1', 'List 2, 3, 5, 7, 11 and 13. Build N and find a prime that is not on the list.'],
      ['M2', 'Build a list whose missing prime is smaller than every prime on it.'],
      ['M3', 'Order Euclid’s proof, line by line. One line is Ouro’s decoy: tap it to reject it.'],
      ['M4', 'Stretch: list every prime up to 17 and factor the Euclid number.']];
    var why = ['Why 1 isn\'t prime', 'If 1 counted, it would sit on every list and divide every N, so “a prime you missed” would find nothing new. And 6 = 2·3 = 1·2·3 = 1·1·2·3: factorization would never be unique.'];
    var box = missions(side, st, api, list, null);
    var noteNode = h('div', { 'class': 'note wide', 'data-note': why[0] }, [T('b', null, why[0]), T('span', null, why[1])]);
    if (m === 'M3') {
      var bank = shuffle(PROOF.concat([DECOY]), 11);
      view.appendChild(h('div', { 'class': 'strips' }, bank.map(function (l) {
        var at = st.order.indexOf(l[0]), out = l[0] === 'decoy' && st.rejected;
        var b = btn('line-' + l[0], (at >= 0 ? (at + 1) + '. ' : out ? '✕ ' : '') + l[1], function () {
          if (l[0] === 'decoy') { st.rejected = true; say(st, 'Rejected: it assumes the very thing it claims to prove.', 'ok'); }
          else {
            var need = l[2].filter(function (n) { return st.order.indexOf(n) < 0; });
            if (need.length) { say(st, 'Too early: that line leans on one you have not placed.', 'no'); return api.redraw(); }
            st.order.push(l[0]); say(st, 'Placed as line ' + st.order.length + '.', 'ok');
          }
          if (st.order.length === 6 && st.rejected) { say(st, 'Proof complete: there is no last prime.', 'ok'); return api.win('M3', 3); }
          if (st.order.length === 6) say(st, 'Proof placed. Now deal with Ouro’s line.', '');
          api.redraw();
        }, { 'class': at >= 0 ? 'placed' : out ? 'out' : '' });
        b.disabled = at >= 0 || out;
        return b;
      })));
      box.appendChild(btn('proof-clear', 'START OVER', function () { st.order = []; st.rejected = false; say(st, ''); api.redraw(); }));
      side.appendChild(noteNode);
      return;
    }
    var chips = h('div', { 'class': 'chips' }, PR.map(function (p) {
      var on = st.list.indexOf(p) >= 0;
      return btn('prime-' + p, String(p), function () { var i = st.list.indexOf(p); if (i < 0) st.list.push(p); else st.list.splice(i, 1); st.list.sort(function (a, b) { return a - b; }); st.built = false; say(st, ''); api.redraw(); }, { 'aria-pressed': String(on) });
    }));
    view.appendChild(chips);
    var s = '', ls = st.list;
    s += el('rect', { x: 10, y: 8, width: 660, height: 90, rx: 14, 'class': 'plate' });
    s += txt(340, 40, ls.length ? 'N = ' + ls.join(' · ') + ' + 1' : 'Tap brass tags to make your list', 'mono');
    var e = euclid(ls);
    s += txt(340, 80, st.built ? 'N = ' + fmt(e.N) + (e.factors.length > 1 ? ' = ' + e.factors.join(' × ') : ' (prime)') : 'N = ?', 'big');
    if (st.built) {
      ls.forEach(function (p, i) {
        var x = 14 + (i % 6) * 110, y = 112 + Math.floor(i / 6) * 70;
        s += el('rect', { x: x, y: y, width: 102, height: 62, rx: 8, 'class': 'cell0' }) + txt(x + 51, y + 25, '÷ ' + p, 'mono') + txt(x + 51, y + 52, 'rem 1', 'bad');
      });
      s += txt(340, 280, 'Not on your list: ' + e.missing.join(', '), 'good');
    } else s += txt(340, 190, 'Every listed prime will be tested against N', 'dim');
    view.appendChild(h('div', { 'class': 'pic', html: svg(680, 296, 'Euclid machine: list, N and remainders', s) }));
    view.appendChild(noteNode);
    var go = btn('build', 'BUILD N', function () {
      st.built = true; var r = euclid(st.list);
      say(st, 'Remainder 1 on every listed prime, so ' + r.missing.join(' and ') + ' was missing.', 'ok');
      if (st.list.join() === '2,3,5,7,11,13') { if (m === 'M1') return api.win('M1', 3); }
      if (m === 'M2') { if (r.missing.some(function (q) { return q < st.list[0]; })) return api.win('M2', 3); say(st, 'The missing prime is ' + r.missing.join(', ') + ': not smaller than every listed one.', 'no'); }
      if (m === 'M4' && st.list.join() === '2,3,5,7,11,13,17') return api.win('M4', 3);
      api.redraw();
    }, { 'class': 'pri' });
    go.disabled = !st.list.length;
    box.appendChild(h('div', { 'class': 'row' }, [go, btn('list-clear', 'CLEAR LIST', function () { st.list = []; st.built = false; say(st, ''); api.redraw(); })]));
  }

  /* ================= I.3 descent strips ================= */
  var DIV = { 2: 2, 3: 3, 4: 2 };
  function strips(k) {
    var d = DIV[k], word = d === 2 ? 'even' : 'a multiple of 3';
    return [['s0', 'Suppose √' + k + ' = a/b in lowest terms.', []], ['s1', 'Square both sides: a² = ' + k + 'b².', ['s0']],
      ['s2', 'So a² is ' + word + ', so a is ' + word + '.', ['s1']], ['s3', 'Write a = ' + d + 'j.', ['s2']],
      ['s4', k === 4 ? 'Then 4j² = 4b², so b² = j².' : 'Then ' + (d * d) + 'j² = ' + k + 'b², so b² = ' + d + 'j².', ['s3']],
      ['s5', 'So b is ' + word + '.', ['s4']], ['s6', 'Both a and b are ' + word + ': contradiction!', ['s0', 's2', 's5']]];
  }
  function nearSVG(a, b) {
    var a2 = a * a, kb = 2 * b * b, gap = a2 - kb, s = '';
    /* a square of side b with its diagonal, and the claimed length a/b beside sqrt(2) */
    s += el('rect', { x: 30, y: 30, width: 200, height: 200, 'class': 'plate' });
    s += el('line', { x1: 30, y1: 230, x2: 230, y2: 30, 'class': 'gold' });
    s += txt(130, 260, 'side b = ' + b, 'mono') + txt(130, 288, 'diagonal b√2 ≈ ' + (b * Math.SQRT2).toFixed(3), 'mono');
    s += txt(470, 50, 'a² = ' + fmt(a2), 'big') + txt(470, 92, '2b² = ' + fmt(kb), 'big');
    s += txt(470, 140, 'a² − 2b² = ' + fmt(gap), Math.abs(gap) === 1 ? 'good' : 'bad');
    s += txt(470, 190, 'a/b = ' + (a / b).toFixed(7), 'mono') + txt(470, 222, '√2 = 1.4142136…', 'mono');
    var x = function (v) { return 340 + (v - 1.38) / 0.07 * 620 - 300; };
    s += el('line', { x1: 40, y1: 340, x2: 640, y2: 340, 'class': 'axis' });
    s += el('line', { x1: x(Math.SQRT2), y1: 322, x2: x(Math.SQRT2), y2: 358, 'class': 'gold' }) + txt(x(Math.SQRT2), 384, '√2', 'mono');
    var r = Math.max(40, Math.min(640, x(a / b)));
    s += el('circle', { cx: r, cy: 340, r: 8, 'class': 'pin' }) + txt(r, 310, a + '/' + b, 'mono');
    return svg(680, 396, 'Fraction ' + a + ' over ' + b + ' compared with the square root of two', s);
  }
  function toy3(view, side, st, api) {
    var m = st.m || 'M1', k = m === 'M2' ? 3 : m === 'M3' ? 4 : 2;
    st.chains = st.chains || {}; var chain = st.chains[k] = st.chains[k] || [];
    var list = [['M1', 'Assemble the proof that √2 is not a fraction.'], ['M2', 'Turn the dial to 3 and rebuild with “multiple of 3”.'],
      ['M3', 'Now √4: find the strip that refuses to snap, then give a fraction that equals √4.'],
      ['M4', 'Stretch: after 41/29, find the next a/b where a² and 2b² differ by exactly 1.']];
    var box = missions(side, st, api, list, ['Lowest terms is what stops the descent', 'Without it you could halve a and b and start again, forever. Positive whole numbers cannot keep shrinking, so starting from lowest terms is what makes “both even” a contradiction.']);
    if (m === 'M4') {
      st.a = st.a || 41; st.b = st.b || 29;
      view.appendChild(h('div', { 'class': 'pic', html: nearSVG(st.a, st.b) }));
      var step = function (key, d) { return function () { st[key] = Math.max(1, Math.min(200, st[key] + d)); say(st, ''); if (Math.abs(st.a * st.a - 2 * st.b * st.b) === 1 && st.b > 29) { say(st, st.a + '/' + st.b + ': off by exactly 1. Close, never equal.', 'ok'); return api.win('M4', 3); } api.redraw(); }; };
      view.appendChild(h('div', { 'class': 'vctl' }, [['a', -10], ['a', -1], ['a', 1], ['a', 10], ['b', -10], ['b', -1], ['b', 1], ['b', 10]].map(function (x) {
        return btn(x[0] + (x[1] < 0 ? '-m' : '-p') + Math.abs(x[1]), x[0] + (x[1] < 0 ? ' −' : ' +') + Math.abs(x[1]), step(x[0], x[1]));
      })));
      return;
    }
    view.appendChild(h('p', { 'class': 'dial', text: 'Dial: √' + k + (chain.length ? ' · ' + chain.length + ' of 7 snapped' : '') }));
    view.appendChild(h('div', { 'class': 'strips' }, shuffle(strips(k), k * 5 + 3).map(function (l) {
      var at = chain.indexOf(l[0]);
      var b = btn('strip-' + l[0], (at >= 0 ? (at + 1) + '. ' : '') + l[1], function () {
        var need = l[2].filter(function (n) { return chain.indexOf(n) < 0; });
        if (need.length) { say(st, 'Too early: it needs an earlier strip above it.', 'no'); return api.redraw(); }
        if (k === 4 && l[0] === 's5') { st.refused = true; say(st, 'Refuses to snap: b² = j² says nothing about b being even. Try b = 1.', 'ok'); return api.redraw(); }
        chain.push(l[0]); say(st, 'Snapped.', 'ok');
        if (chain.length === 7) { say(st, 'Chain complete: √' + k + ' is not a fraction.', 'ok'); return api.win(k === 2 ? 'M1' : 'M2', 3); }
        api.redraw();
      }, { 'class': at >= 0 ? 'placed' : (k === 4 && st.refused && l[0] === 's5') ? 'out' : '' });
      b.disabled = at >= 0;
      return b;
    })));
    if (k === 4 && st.refused) {
      box.appendChild(h('div', { 'class': 'row' }, [field('wit-a', 'a', st.wa, function (v) { st.wa = v; }), field('wit-b', 'b', st.wb, function (v) { st.wb = v; })]));
      box.appendChild(btn('witness', 'CHECK WITNESS', function () {
        var a = num(st.wa), b = num(st.wb);
        if (b > 0 && a === 2 * b && a % 2 === 0 && !(b % 2 === 0)) { say(st, '√4 = ' + a + '/' + b + ' and b is odd. The proof had to break.', 'ok'); return api.win('M3', 3); }
        say(st, 'Find a/b equal to √4, in lowest terms.', 'no'); api.redraw();
      }, { 'class': 'pri' }));
    }
    box.appendChild(btn('strip-clear', 'START OVER', function () { st.chains[k] = []; if (k === 4) st.refused = false; say(st, ''); api.redraw(); }));
  }

  /* ================= I.4 boards ================= */
  function dark(r, c) { return (r + c) % 2 === 0; }
  function matching(n, removed) {
    var match = {}, size = 0;
    function free(r, c) { return r >= 0 && c >= 0 && r < n && c < n && !removed[r + ',' + c]; }
    function aug(r, c, seen) {
      return [[1, 0], [0, 1], [-1, 0], [0, -1]].some(function (d) {
        var y = r + d[0], x = c + d[1], k = y + ',' + x;
        if (!free(y, x) || seen[k]) return false; seen[k] = 1;
        if (!match[k] || aug(match[k][0], match[k][1], seen)) { match[k] = [r, c]; return true; }
        return false;
      });
    }
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (free(r, c) && dark(r, c) && aug(r, c, {})) size++;
    return { size: size, pairs: Object.keys(match).map(function (k) { var v = k.split(',').map(Number); return [match[k][0], match[k][1], v[0], v[1]]; }) };
  }
  /* an exact grid of buttons with the dominoes drawn over it */
  function board(n, o) {
    var cell = Math.min(112, Math.floor(480 / n)), W = cell * n, grid = h('div', { 'class': 'board-grid' + (o.colours ? ' colours' : ''), style: 'grid-template-columns:repeat(' + n + ',' + cell + 'px);grid-auto-rows:' + cell + 'px' });
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) (function (r, c) {
      var k = r + ',' + c, gone = !!o.removed[k];
      var b = h(o.onCell ? 'button' : 'div', { type: o.onCell ? 'button' : null, 'data-act': o.onCell ? 'sq-' + r + '-' + c : null, 'class': 'sq ' + (dark(r, c) ? 'dk' : 'lt') + (gone ? ' gone' : '') + (o.sel === k ? ' sel' : ''),
        'aria-label': o.onCell ? 'Row ' + (r + 1) + ' column ' + (c + 1) + ', ' + (dark(r, c) ? 'dark' : 'light') + (gone ? ', cut' : '') : null });
      if (o.onCell) b.addEventListener('click', function () { o.onCell(r, c); });
      grid.appendChild(b);
    })(r, c);
    var s = (o.tiles || []).map(function (t) {
      var x = Math.min(t[1], t[3]), y = Math.min(t[0], t[2]), w = Math.abs(t[1] - t[3]) + 1, hh = Math.abs(t[0] - t[2]) + 1;
      return el('rect', { x: x * cell + 7, y: y * cell + 7, width: w * cell - 14, height: hh * cell - 14, rx: 9, 'class': 'domino' });
    }).join('');
    return h('div', { 'class': 'board-wrap', style: 'width:' + W + 'px;height:' + W + 'px' }, [grid, h('div', { 'class': 'over', html: svg(W, W, (o.tiles || []).length + ' dominoes placed', s) })]);
  }
  var SIZE = { M1: 4, M2: 8, M3: 6, M4: 8 }, CUT = { M1: { '0,0': 1, '3,2': 1 }, M2: { '0,0': 1, '7,7': 1 }, M3: {}, M4: {} };
  function toy4(view, side, st, api) {
    var m = st.m || 'M1', n = SIZE[m];
    st.b = st.b || {}; var b = st.b[m] = st.b[m] || { removed: JSON.parse(JSON.stringify(CUT[m])), tiles: [], sel: null };
    var list = [['M1', 'Cover the 4×4 with 7 dominoes: tap two neighboring squares.'],
      ['M2', 'The mutilated 8×8. When you are stuck, color it and count both colors.'],
      ['M3', 'Cut 4 squares (2 dark, 2 light) so the colors balance but no tiling exists.'],
      ['M4', 'Stretch: cut any one dark and one light square. Then let the tiling appear.']];
    var box = missions(side, st, api, list, ['Edge-sharing dominoes always cross colors', 'Two squares that share an edge always differ in color. Squares that only touch at a corner match, and then counting colors proves nothing.']);
    var cutting = m === 'M3' || m === 'M4';
    var covered = function (k) { return b.tiles.some(function (t) { return t[0] + ',' + t[1] === k || t[2] + ',' + t[3] === k; }); };
    var onCell = function (r, c) {
      var k = r + ',' + c;
      say(st, '');
      if (cutting) { b.tiles = []; if (b.removed[k]) delete b.removed[k]; else b.removed[k] = 1; return api.redraw(); }
      if (covered(k)) { b.tiles = b.tiles.filter(function (t) { return !(t[0] + ',' + t[1] === k || t[2] + ',' + t[3] === k); }); b.sel = null; return api.redraw(); }
      if (b.removed[k]) return;
      if (!b.sel || b.sel === k) { b.sel = b.sel === k ? null : k; return api.redraw(); }
      var p = b.sel.split(',').map(Number);
      if (Math.abs(p[0] - r) + Math.abs(p[1] - c) !== 1) { b.sel = k; say(st, 'A domino covers two squares that share an edge.', 'no'); return api.redraw(); }
      b.tiles.push([p[0], p[1], r, c]); b.sel = null;
      if (m === 'M1' && b.tiles.length === 7) { say(st, '7 dominoes, 14 squares: tiled.', 'ok'); return api.win('M1', 3); }
      api.redraw();
    };
    var d = 0, l = 0;
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (!b.removed[r + ',' + c]) { if (dark(r, c)) d++; else l++; }
    view.appendChild(board(n, { removed: b.removed, tiles: b.tiles, sel: b.sel, colours: st.colours || cutting, onCell: onCell }));
    view.appendChild(h('div', { 'class': 'vctl' }, [
      btn('colours', st.colours || cutting ? 'COLORS ON' : 'COLOR THE BOARD', function () { st.colours = !st.colours; api.redraw(); }, { 'aria-pressed': String(!!(st.colours || cutting)) }),
      btn('board-reset', 'RESET BOARD', function () { delete st.b[m]; say(st, ''); api.redraw(); }),
      h('span', { 'class': 'tally', text: b.tiles.length + ' dominoes placed' })
    ]));
    if (m === 'M2') {
      box.appendChild(h('div', { 'class': 'row' }, [field('dark', 'Dark squares', st.dk, function (v) { st.dk = v; }), field('light', 'Light squares', st.lt, function (v) { st.lt = v; })]));
      box.appendChild(btn('prove', 'PROVE IMPOSSIBLE', function () {
        if (!st.colours) say(st, 'Color the board first: the argument is about colors.', 'no');
        else if (num(st.dk) === 30 && num(st.lt) === 32) { say(st, '31 dominoes need 31 dark squares. There are 30. Never.', 'ok'); return api.win('M2', 3); }
        else say(st, 'Recount. Both cut corners are the same color.', 'no');
        api.redraw();
      }, { 'class': 'pri' }));
    } else if (cutting) {
      box.appendChild(T('p', 'small', 'Left on the board: ' + d + ' dark, ' + l + ' light.'));
      box.appendChild(btn('check-board', m === 'M3' ? 'CHECK THE TRAP' : 'LAY THE TILING', function () {
        var cut = Object.keys(b.removed), dk = cut.filter(function (k) { var p = k.split(',').map(Number); return dark(p[0], p[1]); }).length, r = matching(n, b.removed);
        if (m === 'M3') {
          if (cut.length !== 4 || dk !== 2) say(st, 'Cut exactly 2 dark and 2 light squares.', 'no');
          else if (r.size * 2 === n * n - 4) { b.tiles = r.pairs; say(st, 'It still tiles. Try walling one square in.', 'no'); }
          else { say(st, 'Balanced colors, and still impossible. Counting is not enough.', 'ok'); return api.win('M3', 3); }
        } else {
          if (cut.length !== 2 || dk !== 1) say(st, 'Cut exactly 1 dark and 1 light square.', 'no');
          else { b.tiles = r.pairs; say(st, 'Tiled. Gomory: one of each color can always be repaired.', 'ok'); return api.win('M4', 3); }
        }
        api.redraw();
      }, { 'class': 'pri' }));
    } else box.appendChild(T('p', 'small', 'Tap a placed domino to lift it.'));
  }

  g.TPF_STAGE_TOYS = {
    1: { name: 'Prime Machine & Circle', render: toy1 },
    2: { name: 'Euclid’s Prime Machine', render: toy2 },
    3: { name: '√2 Descent & Parity', render: toy3 },
    4: { name: 'Mutilated Chessboard', render: toy4 }
  };
  g.TPF_STAGE_KIT = { el: el, svg: svg, txt: txt, btn: btn, T: T, field: field, fmt: fmt, num: num, builder: builder, board: board, dark: dark, factor: factor, regions: regions };
})(window.TPFStage, window);
