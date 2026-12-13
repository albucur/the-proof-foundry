/* Lesson I.2 · TOY · EUCLID SCRUBBER · hook window.TPF_TOY_EUCLID_SCRUBBER */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  var PRIMES = []; (function () { for (var n = 2; n <= 113; n++) { var p = true; for (var d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) PRIMES.push(n); } })();
  /* BigInt factoring: trial division + Miller–Rabin + Pollard rho (Brent) */
  function mulmod(a, b, m) { return (a * b) % m; }
  function powmod(b, e, m) { var r = 1n; b %= m; while (e > 0n) { if (e & 1n) r = mulmod(r, b, m); b = mulmod(b, b, m); e >>= 1n; } return r; }
  function isPrimeBig(n) {
    if (n < 2n) return false; var small = [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n];
    for (var i = 0; i < small.length; i++) { if (n === small[i]) return true; if (n % small[i] === 0n) return false; }
    var d = n - 1n, s = 0; while ((d & 1n) === 0n) { d >>= 1n; s++; }
    outer: for (var j = 0; j < small.length; j++) { var x = powmod(small[j], d, n); if (x === 1n || x === n - 1n) continue; for (var r = 1; r < s; r++) { x = mulmod(x, x, n); if (x === n - 1n) continue outer; } return false; }
    return true;
  }
  function gcd(a, b) { while (b) { var t = a % b; a = b; b = t; } return a < 0n ? -a : a; }
  function rho(n) { if (n % 2n === 0n) return 2n; for (var c = 1n; c < 50n; c++) { var x = 2n, y = 2n, d = 1n; var f = function (v) { return (v * v + c) % n; }; while (d === 1n) { x = f(x); y = f(f(y)); d = gcd(x > y ? x - y : y - x, n); } if (d !== n) return d; } return n; }
  function factorBig(n) {
    var out = []; [2n, 3n, 5n, 7n, 11n, 13n, 17n, 19n, 23n, 29n, 31n, 37n, 41n, 43n, 47n].forEach(function (p) { while (n % p === 0n) { out.push(p); n /= p; } });
    (function rec(m) { if (m === 1n) return; if (isPrimeBig(m)) { out.push(m); return; } var d = rho(m); rec(d); rec(m / d); })(n);
    return out.sort(function (a, b) { return a < b ? -1 : a > b ? 1 : 0; });
  }
  var LINES = [
    { id: 0, t: 'Suppose p₁, p₂, …, pₖ is a complete list of all the primes.', tag: 'assume', needs: [] },
    { id: 1, t: 'Build N = p₁ · p₂ · … · pₖ + 1.', tag: 'defN', needs: [0] },
    { id: 2, t: 'Each listed prime leaves remainder 1 when it divides N.', tag: 'rem1', needs: [1] },
    { id: 3, t: 'N > 1, so N has at least one prime factor q.', tag: 'hasfactor', needs: [1] },
    { id: 4, t: 'q is not on the list (a listed prime leaves remainder 1, not 0).', tag: 'notlisted', needs: [2, 3] },
    { id: 5, t: 'So the list was not complete: contradiction. There is no largest prime.', tag: 'contra', needs: [0, 4] }
  ];
  var DECOY = { id: 'decoy', t: 'Ouro: “Primes never run out, so there is always another one.”' };
  var TAGS = [{ id: 'defN', t: 'definition of N' }, { id: 'rem1', t: 'remainder 1' }, { id: 'hasfactor', t: 'every number > 1 has a prime factor' }, { id: 'notlisted', t: 'that factor is not listed' }, { id: 'contra', t: 'contradiction' }];
  var S, el, api;
  function fresh(seed) { return { seed: seed || 0, list: [], built: null, taps: 0, claims: 0, badClaims: 0, line: 0, tags: {}, wrongTags: 0, tagDrops: 0, decoyRejected: false, hintUsed: false, breakRule: false, m4: null, m4entries: 0, mission: 'M1' }; }
  function build() {
    S.taps++;
    var list = S.list.slice().sort(function (a, b) { return a - b; }); if (!list.length) { say('Tap at least one prime first.', 'bad'); return null; }
    var prod = list.reduce(function (a, p) { return a * BigInt(p); }, 1n), N = prod + 1n;
    var fs = factorBig(N); var rem = {}; list.forEach(function (p) { rem[p] = Number(N % BigInt(p)); });
    var missing = Array.from(new Set(fs.map(String))).map(Number).filter(function (q) { return list.indexOf(q) < 0; });
    S.built = { list: list, product: prod.toString(), N: N.toString(), factors: fs.map(String), remainders: rem, missing: missing, prime: fs.length === 1 };
    if (S.breakRule) S.built.remainders[1] = 0;
    // M2: missing prime smaller than every listed prime
    if (Math.min.apply(null, missing) < list[0]) api.win('M2', { stars: 1 + (S.taps <= 4 ? 1 : 0) + (S.claims === 0 || S.badClaims === 0 ? 1 : 0), moves: S.taps });
    say('N = ' + fmt(S.built.N) + '. Every listed prime leaves remainder 1. ' + (S.built.prime ? 'N is itself prime, and it is not on the list.' : 'N is composite; tap a factor that is missing from your list.'), 'info');
    draw(); return S.built;
  }
  function fmt(s) { return String(s).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }
  function claim(q) {
    S.claims++; if (!S.built) return false; q = String(q);
    if (q === S.built.N && !S.built.prime) { S.badClaims++; say('The Pattern-Jumper cheers: N = ' + fmt(S.built.N) + ' splits into ' + S.built.factors.map(fmt).join(' × ') + '. N is not the new prime; the line “N has a prime factor” does the real work.', 'bad'); draw(); return false; }
    var ok = (S.built.factors.indexOf(q) >= 0 || (q === S.built.N && S.built.prime)) && S.built.list.indexOf(+q) < 0;
    if (!ok) { S.badClaims++; say(q + ' is on your list or does not divide N.', 'bad'); return false; }
    var target = JSON.stringify(S.built.list) === JSON.stringify([2, 3, 5, 7, 11, 13]);
    if (target) api.win('M1', { stars: 1 + (S.taps <= 7 ? 1 : 0) + (S.badClaims === 0 ? 1 : 0), moves: S.taps });
    say('Missing prime found: ' + q + ' divides N but is not on the list.' + (target ? ' M1 done.' : ' (M1 wants the list {2, 3, 5, 7, 11, 13}.)'), 'ok');
    return true;
  }
  function toggle(p) {
    p = +p; if (PRIMES.indexOf(p) < 0) return false; var i = S.list.indexOf(p);
    if (i >= 0) S.list.splice(i, 1); else { if (S.list.length >= 10) { say('Ten primes is plenty.', 'bad'); return false; } S.list.push(p); }
    S.taps++; S.built = null; draw(); return true;
  }
  function tag(line, t) {
    S.tagDrops++; line = +line; var L = LINES[line];
    if (line === 'decoy' || !L) return false;
    if (L.tag === t) { S.tags[line] = t; } else { S.wrongTags++; say('That tag does not justify line ' + (line + 1) + '. Which earlier fact does it lean on?', 'bad'); draw(); return false; }
    checkM3(); draw(); return true;
  }
  function rejectDecoy() { S.decoyRejected = true; say('Rejected: Ouro assumed the conclusion. "Primes never run out" is what we are proving. Circular.', 'ok'); checkM3(); draw(); return true; }
  function tagDecoy() { S.wrongTags++; say('Ouro bites his tail: that line assumes the very thing we are proving. Reject it instead.', 'bad'); draw(); return false; }
  function checkM3() {
    var all = [1, 2, 3, 4, 5].every(function (i) { return S.tags[i] === LINES[i].tag; });
    if (all && S.decoyRejected) api.win('M3', { stars: 1 + (S.tagDrops <= 5 && S.wrongTags === 0 ? 1 : 0) + (!S.hintUsed ? 1 : 0), moves: S.tagDrops });
  }
  function m4entry(fs) {
    S.m4entries++; var want = ['19', '97', '277'];
    var got = (fs || []).map(String).sort(function (a, b) { return a - b; });
    var listOK = S.built && S.built.N === '510511';
    if (JSON.stringify(got) === JSON.stringify(want) && listOK) { S.m4 = got; api.win('M4', { stars: 1 + (S.m4entries <= 2 ? 1 : 0) + 1, moves: S.m4entries }); say('510,511 = 19 × 97 × 277. Three new primes, none on the list. ★', 'ok'); draw(); return true; }
    say(listOK ? 'Not the factorisation yet. Try small primes from 19 upward.' : 'First build N for {2, 3, 5, 7, 11, 13, 17}.', 'bad'); return false;
  }
  function setBreak(on) { S.breakRule = !!on; say(on ? 'BREAK ONE RULE: 1 counts as prime. Now 1 is on every list and divides every N, so “N has a prime factor not on the list” collapses: 1 always qualifies. Iris: “That\'s why 1 isn\'t prime. Definitions are load-bearing.”' : 'Rule restored: 1 is not prime.', on ? 'bad' : 'info'); if (S.built) build(); draw(); }
  function say(t, c) { var fb = el && el.querySelector('#t2-fb'); if (fb) { fb.className = 'feedback ' + (c || 'info'); fb.innerHTML = t; } }
  function state() { return { list: S.list.slice().sort(function (a, b) { return a - b; }), N: S.built ? S.built.N : null, product: S.built ? S.built.product : null, remainders: S.built ? S.built.remainders : {}, factors: S.built ? S.built.factors : [], missing: S.built ? S.built.missing : [], line: S.line, tags: Object.assign({}, S.tags), decoyRejected: S.decoyRejected, taps: S.taps, breakRule: S.breakRule, m4: S.m4, missions: { M1: mission('M1'), M2: mission('M2'), M3: mission('M3'), M4: mission('M4') } }; }
  function mission(id) { var m = TPF.store.lesson(2).toy[id] || {}; return { done: !!m.done, stars: m.stars || 0, par: { M1: 7, M2: 4, M3: 5, M4: 2 }[id], moves: m.moves == null ? null : m.moves }; }
  function draw() {
    if (!el) return; var b = S.built;
    var grid = (S.breakRule ? '<button type="button" class="chip on" disabled>1</button>' : '') + PRIMES.map(function (p) { return '<button type="button" class="chip' + (S.list.indexOf(p) >= 0 ? ' on' : '') + '" data-p="' + p + '" aria-pressed="' + (S.list.indexOf(p) >= 0) + '">' + p + '</button>'; }).join('');
    var hideTree = S.mission === 'M4' && !S.m4 && !TPF.isOpen();
    var res = b ? '<div class="card indigo"><div class="kicker" style="color:#F6E7B0">Euclid\'s number</div><p>Product of {' + b.list.join(', ') + '} = ' + fmt(b.product) + '</p><p style="font-size:1.4rem"><b>N = ' + fmt(b.N) + '</b></p>' +
      '<div class="row small">' + (S.breakRule ? '<span class="tag red">N mod 1 = 0</span>' : '') + b.list.map(function (p) { return '<span class="tag gold">N mod ' + p + ' = ' + b.remainders[p] + '</span>'; }).join(' ') + '</div>' +
      (hideTree ? '<p class="small">M4: factor N yourself below.</p>' : '<p>Factor tree: ' + b.factors.map(function (f) { var miss = b.missing.indexOf(+f) >= 0; return '<button type="button" class="chip' + (miss ? ' good' : '') + '" data-claim="' + f + '">' + fmt(f) + (miss ? ' · missing' : '') + '</button>'; }).join(' × ') + '</p>') +
      (b.prime ? '' : '<button type="button" class="btn sm" data-claim="' + b.N + '">Claim N itself is the new prime</button>') + '</div>' : '';
    var proof = '<div class="kicker" style="margin-top:12px">Proof scrubber · tap a tag, then tap the line it justifies (or drag it)</div>' +
      '<div class="row"><button class="btn sm" type="button" id="t2-prev">◀ line</button><span class="small">Line <b id="t2-line">' + (S.line + 1) + '</b> of 6</span><button class="btn sm" type="button" id="t2-next">line ▶</button><button class="btn sm ghost" type="button" id="t2-hint">Hint</button></div>' +
      '<div class="row" id="t2-tags">' + TAGS.map(function (t) { return '<button type="button" class="chip drag" data-drag="' + t.id + '">' + t.t + '</button>'; }).join('') + '</div>' +
      '<div class="proof-lines">' + LINES.map(function (L, i) {
        var rely = LINES[S.line].needs.indexOf(i) >= 0;
        return '<div class="pline' + (i === S.line ? ' cur' : '') + (rely ? ' rely' : '') + '"><span>' + (i + 1) + '. ' + L.t + '</span>' + (i === 0 ? '<span class="slot filled">assumption</span>' : '<span class="slot' + (S.tags[i] ? ' filled' : '') + '" data-drop="' + i + '">' + (S.tags[i] ? TAGS.filter(function (t) { return t.id === S.tags[i]; })[0].t : 'drop tag') + '</span>') + '</div>';
      }).join('') + '<div class="pline decoy"><span>' + DECOY.t + '</span>' + (S.decoyRejected ? '<span class="slot wrong">REJECTED · circular</span>' : '<span class="slot" data-drop="decoy">drop tag</span><button type="button" class="btn sm danger" id="t2-reject">REJECT</button>') + '</div></div>';
    var m4 = '<div class="card" style="margin-top:10px"><div class="kicker">M4 · STRETCH · BONUS</div><p class="small">Build N for {2, 3, 5, 7, 11, 13, 17}, then enter its prime factors.</p><div class="row"><input class="num" id="t2-f1" inputmode="numeric" aria-label="factor 1"><input class="num" id="t2-f2" inputmode="numeric" aria-label="factor 2"><input class="num" id="t2-f3" inputmode="numeric" aria-label="factor 3"><button class="btn" type="button" id="t2-m4">CHECK</button></div></div>';
    el.querySelector('#t2-body').innerHTML = '<div class="kicker">Prime grid (tap 1–10 primes)</div><div class="prime-grid">' + grid + '</div><div class="row" style="margin:8px 0"><button class="btn primary" type="button" id="t2-build">BUILD N</button><button class="btn" type="button" id="t2-clear">CLEAR LIST</button><span class="small muted">Taps: ' + S.taps + '</span>' +
      '<span class="grow"></span><span class="small">Mission focus:</span>' + ['M1', 'M2', 'M3', 'M4'].map(function (m) { return '<button type="button" class="chip' + (S.mission === m ? ' on' : '') + '" data-focus="' + m + '">' + m + '</button>'; }).join('') + '</div>' + res + proof + m4;
    el.querySelector('#t2-break').setAttribute('aria-checked', S.breakRule ? 'true' : 'false');
    wire();
  }
  var dnd = null;
  function wire() {
    var q = function (s) { return el.querySelector(s); };
    el.querySelectorAll('[data-p]').forEach(function (b) { b.onclick = function () { toggle(b.getAttribute('data-p')); }; });
    el.querySelectorAll('[data-claim]').forEach(function (b) { b.onclick = function () { claim(b.getAttribute('data-claim')); }; });
    el.querySelectorAll('[data-focus]').forEach(function (b) { b.onclick = function () { S.mission = b.getAttribute('data-focus'); draw(); }; });
    q('#t2-build').onclick = build; q('#t2-clear').onclick = function () { S.list = []; S.built = null; draw(); };
    q('#t2-prev').onclick = function () { S.line = Math.max(0, S.line - 1); draw(); }; q('#t2-next').onclick = function () { S.line = Math.min(5, S.line + 1); draw(); };
    q('#t2-hint').onclick = function () { S.hintUsed = true; say('Hint: line ' + (S.line + 1) + ' leans on line(s) ' + LINES[S.line].needs.map(function (n) { return n + 1; }).join(', ') + ' (highlighted).', 'info'); };
    var rj = q('#t2-reject'); if (rj) rj.onclick = rejectDecoy;
    q('#t2-m4').onclick = function () { m4entry([q('#t2-f1').value, q('#t2-f2').value, q('#t2-f3').value]); };
  }
  function hook() {
    var H = {
      ready: true,
      reset: function (seed) { S = fresh(seed || 0); draw(); return state(); },
      state: state,
      set: function (p, v) { if (p === 'line') { S.line = Math.max(0, Math.min(5, +v)); draw(); } else if (p === 'breakRule') setBreak(v); else if (p === 'mission') { S.mission = v; draw(); } return state(); },
      act: function (name, p) {
        if (name === 'toggle') return toggle(p);
        if (name === 'build') return build();
        if (name === 'claim') return claim(p);
        if (name === 'tag') return p.line === 'decoy' ? tagDecoy() : tag(p.line, p.tag);
        if (name === 'reject') return rejectDecoy();
        if (name === 'factor') return m4entry(p);
        if (name === 'list') { S.list = []; p.forEach(function (x) { S.list.push(+x); }); S.taps += p.length; S.built = null; draw(); return true; }
        return false;
      },
      mission: mission
    };
    if (TPF.isOpen()) H.solve = function (id) { TPF.answers.run(H, g.TPF_QZ.toy.missions[id].steps); return mission(id); };
    g.TPF_TOY_EUCLID_SCRUBBER = H;
  }
  g.TPF_TOYDEF = {
    mount: function (stage, a) {
      el = stage; api = a; S = fresh(0);
      el.innerHTML = '<div class="row" style="justify-content:flex-end"><button type="button" class="switch" role="switch" aria-checked="false" id="t2-break"><span class="knob"></span>BREAK ONE RULE: allow 1 to be prime</button></div><div id="t2-body"></div><div class="feedback info" id="t2-fb" role="status">Hand the machine a finite list of primes and build N.</div>';
      el.querySelector('#t2-break').onclick = function () { setBreak(!S.breakRule); };
      dnd = TPF.dnd(el, { drop: function (tagId, line) { if (line === 'decoy') tagDecoy(); else tag(line, tagId); } });
      draw(); hook();
    },
    modeChanged: function () { hook(); if (el) draw(); },
    factorBig: factorBig
  };
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.toy = {
    hook: 'TPF_TOY_EUCLID_SCRUBBER',
    missions: {
      M1: { answer: 'List {2, 3, 5, 7, 11, 13} → N = 30,031 = 59 × 509; claim 59 (or 509).', steps: [['reset', 0], ['act', 'list', [2, 3, 5, 7, 11, 13]], ['act', 'build'], ['act', 'claim', '59']] },
      M2: { answer: 'List {3, 5, 7} → N = 106 = 2 × 53; the missing 2 is smaller than every listed prime.', steps: [['act', 'list', [3, 5, 7]], ['act', 'build']] },
      M3: { answer: 'Tags: line 2 definition of N · line 3 remainder 1 · line 4 every number > 1 has a prime factor · line 5 that factor is not listed · line 6 contradiction; reject Ouro\'s decoy (circular).', steps: [['act', 'tag', { line: 1, tag: 'defN' }], ['act', 'tag', { line: 2, tag: 'rem1' }], ['act', 'tag', { line: 3, tag: 'hasfactor' }], ['act', 'tag', { line: 4, tag: 'notlisted' }], ['act', 'tag', { line: 5, tag: 'contra' }], ['act', 'reject']] },
      M4: { answer: '2·3·5·7·11·13·17 + 1 = 510,511 = 19 × 97 × 277.', steps: [['act', 'list', [2, 3, 5, 7, 11, 13, 17]], ['act', 'build'], ['act', 'factor', [19, 97, 277]]] }
    }
  };
})(window);
