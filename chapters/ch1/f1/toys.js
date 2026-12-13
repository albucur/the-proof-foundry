/* Lesson I.1 · TOY · BREAK-IT SANDBOX · Prime Machine & Circle modes · hook window.TPF_TOY_BREAKIT_PRIMES */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function f(n) { return n * n + n + 41; }
  function factor(x) { var out = [], d = 2; while (d * d <= x) { while (x % d === 0) { out.push(d); x /= d; } d++; } if (x > 1) out.push(x); return out; }
  function isPrime(x) { return x > 1 && factor(x).length === 1; }
  /* exact-ish region count: R = 1 + chords + Σ(m_p − 1) over interior crossing points p (m_p chords through p) */
  function regions(degs) {
    var P = degs.map(function (d) { var a = d * Math.PI / 180; return [Math.cos(a), Math.sin(a)]; });
    var n = P.length, chords = [], i, j;
    for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) chords.push([i, j]);
    var pts = [];
    function inter(c1, c2) {
      var p = P[c1[0]], q = P[c1[1]], r = P[c2[0]], s = P[c2[1]];
      var d = (q[0] - p[0]) * (s[1] - r[1]) - (q[1] - p[1]) * (s[0] - r[0]); if (Math.abs(d) < 1e-12) return null;
      var t = ((r[0] - p[0]) * (s[1] - r[1]) - (r[1] - p[1]) * (s[0] - r[0])) / d, u = ((r[0] - p[0]) * (q[1] - p[1]) - (r[1] - p[1]) * (q[0] - p[0])) / d;
      if (t <= 1e-9 || t >= 1 - 1e-9 || u <= 1e-9 || u >= 1 - 1e-9) return null;
      return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
    }
    for (i = 0; i < chords.length; i++) for (j = i + 1; j < chords.length; j++) {
      var a = chords[i], b = chords[j]; if (a[0] === b[0] || a[0] === b[1] || a[1] === b[0] || a[1] === b[1]) continue;
      var x = inter(a, b); if (!x) continue;
      var hit = null; for (var k = 0; k < pts.length; k++) if (Math.hypot(pts[k].x[0] - x[0], pts[k].x[1] - x[1]) < 1e-6) { hit = pts[k]; break; }
      if (!hit) { hit = { x: x, ch: {} }; pts.push(hit); }
      hit.ch[i] = 1; hit.ch[j] = 1;
    }
    var R = 1 + chords.length; pts.forEach(function (p) { R += Object.keys(p.ch).length - 1; });
    return { R: R, points: pts.map(function (p) { return { x: p.x, m: Object.keys(p.ch).length }; }), chords: chords.length };
  }
  var S, el, api, R0;
  function fresh(seed) {
    return { seed: seed || 0, mode: 'primes', n: 0, moves: 0, pinned: [], bounced: 0, m2entries: 0, m2factor: null, tiles: [], committed: null, pins: [], cmoves: 0, commitBeforePins: false, revealed: false, breakRule: false, ex: [], reason: null, m4moves: 0, msg: '' };
  }
  var TILES = [
    { id: 't1', t: 'If n = 41k,' }, { id: 't2', t: 'then n² + n + 41 = 41(41k² + k + 1),' }, { id: 't3', t: 'so 41 divides the output,' },
    { id: 't4', t: 'and the other factor is at least 43,' }, { id: 't5', t: 'so the output is composite.' },
    { id: 'd1', t: 'It worked forty times,' }, { id: 'd2', t: 'so it is probably prime.' }
  ];
  var TILE_ANS = ['t1', 't2', 't3', 't4', 't5'];
  function out() { return f(S.n); }
  function state() {
    var o = out(), rg = S.pins.length ? regions(S.pins) : { R: 1, points: [] };
    return { mode: S.mode, n: S.n, output: o, prime: isPrime(o), factors: factor(o), moves: S.moves, pinned: S.pinned.slice(), m2entries: S.m2entries, m2factor: S.m2factor, tiles: S.tiles.slice(),
      committed: S.committed, pins: S.pins.slice(), regions: (S.committed != null || TPF.isOpen()) ? rg.R : null, breakRule: S.breakRule, exVault: S.ex.map(function (p) { return { label: p.label, status: p.status }; }),
      missions: { M1: mission('M1'), M2: mission('M2'), M3: mission('M3'), M4: mission('M4') } };
  }
  function mission(id) {
    var m = TPF.store.lesson(1).toy[id] || {}; var par = { M1: 8, M2: 2, M3: 7, M4: 12 }[id];
    return { done: !!m.done, stars: m.stars || 0, par: par, moves: m.moves == null ? null : m.moves };
  }
  function say(t, cls) { S.msg = t; var fb = el && el.querySelector('#t1-fb'); if (fb) { fb.className = 'feedback ' + (cls || 'info'); fb.innerHTML = t; } }
  function setN(v) {
    v = Math.max(0, Math.min(120, Math.round(+v || 0))); if (v === S.n) return; S.n = v; S.moves++;
    if (S.breakRule) breakCheck();
    draw();
  }
  function breakCheck() {
    if (!S.breakRule) return;
    if (S.n >= 40 && S.ex.some(function (p) { return p.status === 'vaulted'; })) { S.ex.forEach(function (p) { p.status = 'cracked'; }); say('CRACK. n = 40 broke the Prime Machine plate, and every plate vaulted by examples cracked in a chain. Scrap Heap: full. Iris: "Examples vault nothing."', 'bad'); }
  }
  function pin() {
    var o = out();
    if (S.mode !== 'primes') return false;
    if (isPrime(o)) { S.bounced++; say('<b>Clank.</b> ' + o + ' is prime: its factor tree is just itself, alone. The pin bounces off the wall.', 'bad'); draw(); return false; }
    if (S.pinned.indexOf(S.n) < 0) S.pinned.push(S.n);
    var smallest = S.n === 40, stars = 1 + (smallest ? 1 : 0) + (smallest && S.moves <= 8 ? 1 : 0);
    api.win('M1', { stars: stars, moves: S.moves });
    say('PINNED: n = ' + S.n + ' gives ' + o.toLocaleString('en-US') + ' = ' + factor(o).join(' × ') + '. ' + (smallest ? 'That is the first failure: Scrap Heap pin #1.' : 'A real counterexample, but not the smallest one. Scrub lower.'), 'ok');
    draw(); return true;
  }
  function factorEntry(a, b) {
    S.m2entries++; a = +a; b = +b; var o = out();
    var ok = S.n > 0 && S.n % 41 === 0 && a > 1 && b > 1 && a * b === o;
    if (ok) { S.m2factor = [a, b]; api.win('M2', { stars: 1 + (S.m2entries <= 2 ? 1 : 0), moves: S.m2entries }); say('Correct: ' + o.toLocaleString('en-US') + ' = ' + a + ' × ' + b + '. Now snap the tiles that explain why every n = 41k fails.', 'ok'); }
    else say(S.n % 41 || S.n === 0 ? 'Scrub n to a positive multiple of 41 first (41, 82, …).' : 'Not quite: ' + a + ' × ' + b + ' = ' + (a * b).toLocaleString('en-US') + ', not ' + o.toLocaleString('en-US') + '.', 'bad');
    draw(); return ok;
  }
  function setTiles(ids) {
    S.tiles = ids.slice(); var ok = JSON.stringify(ids) === JSON.stringify(TILE_ANS);
    if (ok && S.m2factor) { api.win('M2', { stars: S.m2entries <= 2 ? 3 : 2, moves: S.m2entries }); say('Explained: every n = 41k makes 41 a factor. ★★★', 'ok'); }
    else if (ok) say('Good sentence. Enter the factorisation too.', 'info');
    return ok;
  }
  function commit(v) {
    v = Math.round(+v); if (!isFinite(v)) return false; S.committed = v; S.cmoves++; S.commitBeforePins = S.pins.length === 0 || S.commitBeforePins;
    say('Committed: ' + v + '. Now place 6 pins and watch the count.', 'info'); circleCheck(); draw(); return true;
  }
  function addPin(deg) {
    if (S.pins.length >= 7) return false; deg = ((+deg % 360) + 360) % 360;
    if (S.pins.some(function (p) { return Math.abs(((p - deg + 540) % 360) - 180) < 2; })) return false;
    S.pins.push(deg); S.cmoves++; S.m4moves++; circleCheck(); draw(); return true;
  }
  function movePin(i, deg) { if (i < 0 || i >= S.pins.length) return false; deg = ((+deg % 360) + 360) % 360; S.pins[i] = Math.round(deg * 10) / 10; S.cmoves++; S.m4moves++; circleCheck(); draw(); return true; }
  function circleCheck() {
    if (S.pins.length !== 6 || S.committed == null) return;
    var r = regions(S.pins).R;
    if (r === 31) {
      var stars = 1 + (S.cmoves <= 7 ? 1 : 0) + (S.commitBeforePins ? 1 : 0);
      api.win('M3', { stars: stars, moves: S.cmoves });
      if (S.committed === 32) say('The regions light up one by one: 1, 2, 3 … 31. The 32nd light flickers and dies. Doubling was a pattern, not a law. Scrap Heap pin #2.', 'bad');
      else say('31 regions. ' + (S.committed === 31 ? 'You called it before the count.' : 'Your prediction was ' + S.committed + '.') + ' The doubling claim is dead.', 'ok');
    } else if (r === 30 && S.pins.length === 6) {
      api.win('M4', { stars: 2 + (S.reason ? 1 : 0), moves: S.m4moves });
      say('30! Three long chords now meet at one point, so two crossings merged into one and a region vanished. BONUS: tap the reason tile.', 'ok');
    }
  }
  function setReason(r) { S.reason = r; if (r === 'centre' && regions(S.pins).R === 30 && S.pins.length === 6) { api.win('M4', { stars: 3, moves: S.m4moves }); say('Exactly: when three chords pass through the centre, the crossings coincide and one region is lost. ★★★', 'ok'); return true; } return false; }
  function setBreak(on) {
    S.breakRule = !!on;
    if (on) { S.ex = [{ label: 'Prime Machine: always prime (40 checks)', status: 'vaulted' }, { label: 'Regions double (5 checks)', status: 'vaulted' }, { label: 'n² − n + 41: always prime (40 checks)', status: 'vaulted' }]; say('BREAK ONE RULE: "proof by 1,000 examples" allowed. Kit auto-vaulted three plates by checking. Now scrub to n = 40.', 'bad'); breakCheck(); }
    else { S.ex = []; say('Rule restored: only proof vaults. The Vault is clean again.', 'info'); }
    draw();
  }
  /* ---------- rendering ---------- */
  function drumHTML() {
    var o = out(), pr = isPrime(o), fs = factor(o);
    return '<div class="display-drum ' + (pr ? 'prime' : 'comp') + '"><div class="kicker" style="color:#F6E7B0">THE PRIME MACHINE</div><div><span data-tex="n^2+n+41"></span> at <b>n = ' + S.n + '</b></div>' +
      '<div class="out" id="t1-out">' + o.toLocaleString('en-US') + '</div><div class="tag ' + (pr ? 'green' : 'gold') + '" id="t1-verdict">' + (pr ? 'PRIME' : 'COMPOSITE') + '</div>' +
      '<div class="factor-tree" id="t1-factors">' + (pr ? 'factor tree: <b>' + o + '</b> (just itself)' : 'factor tree: <span data-tex="' + o + '=' + fs.join('\\times ') + '"></span>') + '</div></div>';
  }
  function circleSVG() {
    var cx = 200, cy = 200, r = 165, s = '<svg class="toy-svg" id="t1-circle" viewBox="0 0 400 400" role="img" aria-label="Circle with ' + S.pins.length + ' pins"><circle cx="200" cy="200" r="165" fill="#FAF6EE" stroke="#1B2A4A" stroke-width="3"/>';
    var P = S.pins.map(function (d) { var a = d * Math.PI / 180; return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; });
    for (var i = 0; i < P.length; i++) for (var j = i + 1; j < P.length; j++) s += '<line x1="' + P[i][0].toFixed(1) + '" y1="' + P[i][1].toFixed(1) + '" x2="' + P[j][0].toFixed(1) + '" y2="' + P[j][1].toFixed(1) + '" stroke="#B8860B" stroke-width="2"/>';
    if (S.committed != null || TPF.isOpen()) regions(S.pins).points.forEach(function (p) { s += '<circle cx="' + (cx + r * p.x[0]).toFixed(1) + '" cy="' + (cy + r * p.x[1]).toFixed(1) + '" r="' + (p.m > 2 ? 7 : 3.5) + '" fill="' + (p.m > 2 ? '#B3261E' : '#22355C') + '"/>'; });
    P.forEach(function (p, i) { s += '<circle class="pin" data-pin="' + i + '" cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="16" fill="#D4A017" stroke="#1B2A4A" stroke-width="3" style="cursor:grab"/>'; });
    return s + '</svg>';
  }
  function draw() {
    if (!el) return;
    var st = state();
    var body = '';
    if (S.mode === 'primes') {
      body = '<div class="machine">' + drumHTML() + '<div><label class="kicker" for="t1-n">n scrubber (0–120)</label><input type="range" id="t1-n" min="0" max="120" step="1" value="' + S.n + '" class="drag">' +
        '<div class="row"><button class="btn" type="button" id="t1-dec">−1</button><button class="btn" type="button" id="t1-inc">+1</button><input type="text" inputmode="numeric" class="num" id="t1-pad" value="' + S.n + '" aria-label="Type n"><button class="btn" type="button" id="t1-go">GO</button></div>' +
        '<p class="small muted">Scrubber moves: <b id="t1-moves">' + S.moves + '</b> (M1 par 8)</p>' +
        '<button class="btn gold" type="button" id="t1-pin">PIN TO SCRAP HEAP</button>' +
        (S.n > 0 && S.n % 41 === 0 ? '<div class="card" style="margin-top:10px"><div class="kicker">M2 · enter the factorisation</div><div class="row"><span>' + out().toLocaleString('en-US') + ' =</span><input class="num" id="t1-fa" inputmode="numeric" aria-label="first factor"><span>×</span><input class="num" id="t1-fb2" inputmode="numeric" aria-label="second factor"><button class="btn" type="button" id="t1-fac">CHECK</button></div><div id="t1-tiles"></div></div>' : '') +
        '</div></div>';
    } else {
      body = '<div class="machine"><div>' + circleSVG() + '</div><div><div class="kicker">Circle mode · every pair of pins joined</div>' +
        '<p>Pins: <b id="t1-pincount">' + S.pins.length + '</b> · Regions: <b class="counter" id="t1-regions">' + (st.regions == null ? '(commit first)' : st.regions) + '</b></p>' +
        '<div class="row"><label for="t1-commit" class="small">Prediction for 6 pins</label><input class="num" id="t1-commit" inputmode="numeric" value="' + (S.committed == null ? '' : S.committed) + '"><button class="btn primary" type="button" id="t1-commitb">COMMIT</button></div>' +
        '<div class="row" style="margin-top:6px"><button class="btn" type="button" id="t1-add">ADD PIN</button><button class="btn" type="button" id="t1-clear">CLEAR PINS</button></div>' +
        '<p class="small muted">Drag pins around the rim. 6 pins in general position, then try to make the count drop.</p>' +
        (S.pins.length === 6 && regions(S.pins).R === 30 ? '<div class="row"><span class="small">BONUS: why 30?</span><button class="chip" type="button" id="t1-reason">Three long chords meet at the centre</button></div>' : '') + '</div></div>';
    }
    el.querySelector('#t1-body').innerHTML = body;
    el.querySelector('#t1-ex').innerHTML = S.breakRule ? '<div class="kicker">Kit\'s Example Vault</div><div class="ex-vault">' + S.ex.map(function (p, i) { return '<span class="ex-plate ' + (p.status === 'cracked' ? 'cracked' : '') + '" style="animation-delay:' + (i * 0.25) + 's">' + TPF.esc(p.label) + '</span>'; }).join('') + '</div>' : '';
    el.querySelectorAll('[data-mode]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-mode') === S.mode); b.setAttribute('aria-pressed', b.getAttribute('data-mode') === S.mode); });
    var sw = el.querySelector('#t1-break'); sw.setAttribute('aria-checked', S.breakRule ? 'true' : 'false');
    wire();
  }
  function wire() {
    var q = function (s) { return el.querySelector(s); };
    if (S.mode === 'primes') {
      var rng = q('#t1-n'); rng.addEventListener('change', function () { setN(rng.value); }); rng.addEventListener('input', function () { q('#t1-pad').value = rng.value; });
      q('#t1-dec').onclick = function () { setN(S.n - 1); }; q('#t1-inc').onclick = function () { setN(S.n + 1); };
      q('#t1-go').onclick = function () { setN(q('#t1-pad').value); };
      q('#t1-pin').onclick = pin;
      if (q('#t1-fac')) { q('#t1-fac').onclick = function () { factorEntry(q('#t1-fa').value, q('#t1-fb2').value); }; TPF.tiles(q('#t1-tiles'), { id: 't1tiles', bank: TILES, answer: TILE_ANS, seed: 11 }, setTiles); }
    } else {
      q('#t1-commitb').onclick = function () { commit(q('#t1-commit').value); };
      q('#t1-add').onclick = function () { var R = TPF.rng(S.seed * 31 + S.pins.length + 1); var d; var tries = 0; do { d = Math.round(R() * 3600) / 10; tries++; } while (S.pins.some(function (p) { return Math.abs(((p - d + 540) % 360) - 180) < 12; }) && tries < 50); addPin(d); };
      q('#t1-clear').onclick = function () { S.pins = []; draw(); };
      if (q('#t1-reason')) q('#t1-reason').onclick = function () { setReason('centre'); };
      var svg = q('#t1-circle'); var drag = null;
      svg.addEventListener('pointerdown', function (e) { var p = e.target.closest('[data-pin]'); if (!p) return; drag = +p.getAttribute('data-pin'); try { svg.setPointerCapture(e.pointerId); } catch (er) { } e.preventDefault(); });
      svg.addEventListener('pointermove', function (e) { if (drag == null) return; var b = svg.getBoundingClientRect(); var x = (e.clientX - b.left) / b.width * 400 - 200, y = (e.clientY - b.top) / b.height * 400 - 200; S.pins[drag] = Math.round(((Math.atan2(y, x) * 180 / Math.PI) + 360) % 360 * 10) / 10; var pins = svg.querySelectorAll('[data-pin]'); var a = S.pins[drag] * Math.PI / 180; pins[drag].setAttribute('cx', 200 + 165 * Math.cos(a)); pins[drag].setAttribute('cy', 200 + 165 * Math.sin(a)); });
      svg.addEventListener('pointerup', function () { if (drag == null) return; var i = drag; drag = null; movePin(i, S.pins[i]); });
    }
  }
  function hook() {
    var H = {
      ready: true,
      reset: function (seed) { S = fresh(seed || 0); draw(); say('Reset (seed ' + (seed || 0) + ').'); return state(); },
      state: state,
      set: function (p, v) { if (p === 'mode') { S.mode = v === 'circle' ? 'circle' : 'primes'; draw(); } else if (p === 'n') setN(v); else if (p === 'breakRule') setBreak(v); return state(); },
      act: function (name, payload) {
        if (name === 'pin') return pin();
        if (name === 'commit') return commit(payload);
        if (name === 'placePin') return addPin(payload && payload.deg != null ? payload.deg : payload);
        if (name === 'movePin') return movePin(payload.i, payload.deg);
        if (name === 'clear') { S.pins = []; draw(); return true; }
        if (name === 'factor') return factorEntry(payload[0], payload[1]);
        if (name === 'tiles') return setTiles(payload);
        if (name === 'reason') return setReason(payload);
        return false;
      },
      mission: mission
    };
    if (TPF.isOpen()) H.solve = function (id) { var m = g.TPF_QZ.toy.missions[id]; if (!m) return false; TPF.answers.run(H, m.steps); return mission(id); };
    g.TPF_TOY_BREAKIT_PRIMES = H;
  }
  g.TPF_TOYDEF = {
    mount: function (stage, a) {
      el = stage; api = a; S = fresh(0);
      el.innerHTML = '<div class="row" style="justify-content:space-between"><div class="mode-tabs"><button class="btn" type="button" data-mode="primes">' + TPF.icon('cog') + 'PRIME MACHINE</button><button class="btn" type="button" data-mode="circle">' + TPF.icon('circle') + 'CIRCLE</button></div>' +
        '<button type="button" class="switch" role="switch" aria-checked="false" id="t1-break"><span class="knob"></span>BREAK ONE RULE: allow "proof by 1,000 examples"</button></div>' +
        '<div id="t1-body"></div><div id="t1-ex"></div><div class="feedback info" id="t1-fb" role="status">Scrub n. When the machine prints a composite, pin it.</div>';
      el.querySelectorAll('[data-mode]').forEach(function (b) { b.onclick = function () { S.mode = b.getAttribute('data-mode'); draw(); }; });
      el.querySelector('#t1-break').onclick = function () { setBreak(!S.breakRule); };
      draw(); hook();
    },
    modeChanged: function () { hook(); if (el) draw(); },
    regions: regions
  };
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.toy = {
    hook: 'TPF_TOY_BREAKIT_PRIMES',
    missions: {
      M1: { answer: 'n = 40: 40² + 40 + 41 = 1,681 = 41² (composite). Pin it.', steps: [['reset', 0], ['set', 'mode', 'primes'], ['set', 'n', 40], ['act', 'pin']] },
      M2: { answer: 'n = 41: 1,763 = 41 × 43; tiles: If n = 41k, then n² + n + 41 = 41(41k² + k + 1), so 41 divides the output, and the other factor is at least 43, so the output is composite.', steps: [['set', 'mode', 'primes'], ['set', 'n', 41], ['act', 'factor', [41, 43]], ['act', 'tiles', TILE_ANS]] },
      M3: { answer: 'Commit, then 6 pins in general position: 31 regions (pattern said 32).', steps: [['set', 'mode', 'circle'], ['act', 'clear'], ['act', 'commit', 31], ['act', 'placePin', { deg: 0 }], ['act', 'placePin', { deg: 50 }], ['act', 'placePin', { deg: 110 }], ['act', 'placePin', { deg: 170 }], ['act', 'placePin', { deg: 235 }], ['act', 'placePin', { deg: 300 }]] },
      M4: { answer: 'Evenly spaced pins (every 60°): three long chords meet at the centre → 30 regions.', steps: [['set', 'mode', 'circle'], ['act', 'clear'], ['act', 'commit', 30], ['act', 'placePin', { deg: 0 }], ['act', 'placePin', { deg: 60 }], ['act', 'placePin', { deg: 120 }], ['act', 'placePin', { deg: 180 }], ['act', 'placePin', { deg: 240 }], ['act', 'placePin', { deg: 300 }], ['act', 'reason', 'centre']] }
    }
  };
})(window);
