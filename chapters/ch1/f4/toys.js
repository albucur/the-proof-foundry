/* Lesson I.4 · TOY · BREAK-IT SANDBOX · Tiling mode · hook window.TPF_TOY_BREAKIT_TILES */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function dark(r, c) { return (r + c) % 2 === 0; } // (1,1) is dark
  function key(r, c) { return r + ',' + c; }
  var S, el, api;
  function fresh(seed) { return { seed: seed || 0, n: 4, removed: {}, tiles: [], colours: false, tool: 'place', sel: null, moves: 0, taps: 0, autotried: false, auto: null, proveMoves: 0, colourAt: null, stuck: 0, preset: 'm1', breakRule: false, proved: null, gomory: false, msg: '' }; }
  function cells() { var out = []; for (var r = 1; r <= S.n; r++) for (var c = 1; c <= S.n; c++) if (!S.removed[key(r, c)]) out.push([r, c]); return out; }
  function covered() { var m = {}; S.tiles.forEach(function (t) { m[key(t[0], t[1])] = 1; m[key(t[2], t[3])] = 1; }); return m; }
  function counts() { var d = 0, l = 0; cells().forEach(function (x) { if (dark(x[0], x[1])) d++; else l++; }); return { dark: d, light: l, squares: d + l, tiles: S.tiles.length }; }
  function adj(a, b) { var dr = Math.abs(a[0] - b[0]), dc = Math.abs(a[1] - b[1]); return (dr + dc === 1) || (S.breakRule && dr === 1 && dc === 1); }
  /* maximum matching (augmenting paths; general adjacency so it also works with diagonal dominoes on small boards) */
  function maxMatching(diag) {
    var cs = cells(), idx = {}; cs.forEach(function (x, i) { idx[key(x[0], x[1])] = i; });
    var nb = cs.map(function (x) { var o = []; [[1, 0], [-1, 0], [0, 1], [0, -1]].concat(diag ? [[1, 1], [1, -1], [-1, 1], [-1, -1]] : []).forEach(function (d) { var k = key(x[0] + d[0], x[1] + d[1]); if (k in idx) o.push(idx[k]); }); return o; });
    if (!diag) { // bipartite: dark -> light
      var match = {}, size = 0;
      function aug(u, seen) { for (var i = 0; i < nb[u].length; i++) { var v = nb[u][i]; if (seen[v]) continue; seen[v] = 1; if (match[v] == null || aug(match[v], seen)) { match[v] = u; return true; } } return false; }
      cs.forEach(function (x, u) { if (dark(x[0], x[1]) && aug(u, {})) size++; });
      var pairs = []; Object.keys(match).forEach(function (v) { var a = cs[match[v]], b = cs[+v]; pairs.push([a[0], a[1], b[0], b[1]]); });
      return { size: size, pairs: pairs, trapped: cs.filter(function (x, i) { return nb[i].length === 0; }) };
    }
    // non-bipartite (diagonal allowed): backtracking perfect tiling search
    var used = {}, pairs2 = [];
    function solve() { var u = -1; for (var i = 0; i < cs.length; i++) if (!used[i]) { u = i; break; } if (u < 0) return true; used[u] = 1; for (var j = 0; j < nb[u].length; j++) { var v = nb[u][j]; if (used[v]) continue; used[v] = 1; pairs2.push([cs[u][0], cs[u][1], cs[v][0], cs[v][1]]); if (solve()) return true; pairs2.pop(); used[v] = 0; } used[u] = 0; return false; }
    var ok = cs.length % 2 === 0 && solve(); return { size: ok ? cs.length / 2 : 0, pairs: ok ? pairs2 : [], trapped: [] };
  }
  function setSize(n) { n = Math.max(2, Math.min(8, Math.round(+n))); S.n = n; S.removed = {}; S.tiles = []; S.sel = null; S.moves = 0; S.taps = 0; S.preset = 'free'; S.gomory = false; draw(); return true; }
  function preset(p) {
    S.removed = {}; S.tiles = []; S.sel = null; S.moves = 0; S.taps = 0; S.autotried = false; S.proved = null; S.stuck = 0; S.gomory = false; S.preset = p; S.proveMoves = 0; S.colourAt = null;
    if (p === 'm1') { S.n = 4; S.removed[key(1, 1)] = 1; S.removed[key(4, 3)] = 1; }
    if (p === 'mutilated') { S.n = 8; S.removed[key(1, 1)] = 1; S.removed[key(8, 8)] = 1; }
    if (p === 'floor') { S.n = 6; }
    if (p === 'gomory') { S.n = 8; }
    draw(); return true;
  }
  function remove(r, c) {
    var k = key(r, c); if (r < 1 || c < 1 || r > S.n || c > S.n) return false;
    if (covered()[k]) { say('Lift the domino off that square first.', 'bad'); return false; }
    if (S.removed[k]) delete S.removed[k]; else S.removed[k] = 1;
    S.taps++; if (S.colours) S.proveMoves++; S.gomory = false; evalM3(); evalM4(); draw(); return true;
  }
  function place(r1, c1, r2, c2) {
    var a = [r1, c1], b = [r2, c2], cov = covered();
    if (S.removed[key(r1, c1)] || S.removed[key(r2, c2)] || cov[key(r1, c1)] || cov[key(r2, c2)] || r1 < 1 || r2 < 1 || c1 < 1 || c2 < 1 || r1 > S.n || r2 > S.n || c1 > S.n || c2 > S.n) { say('A domino needs two free squares.', 'bad'); return false; }
    if (!adj(a, b)) { say(S.breakRule ? 'Dominoes cover two touching squares.' : 'A domino covers two squares that share an edge.', 'bad'); return false; }
    S.tiles.push([r1, c1, r2, c2]); S.moves++;
    var cn = counts();
    if (S.tiles.length * 2 === cn.squares) {
      if (S.preset === 'm1') api.win('M1', { stars: 1 + (S.moves <= 7 ? 1 : 0) + (!S.autotried ? 1 : 0), moves: S.moves });
      evalM4();
      say('Board tiled: ' + S.tiles.length + ' dominoes.', 'ok');
    } else if (S.preset === 'mutilated' && !S.breakRule && maxFree() === 0) { S.stuck++; say('Stuck. ' + (S.stuck >= 1 ? 'The leftover squares pulse: look at their colours. Both are always the same colour…' : ''), 'bad'); }
    draw(); return true;
  }
  function maxFree() { var cov = covered(), cs = cells().filter(function (x) { return !cov[key(x[0], x[1])]; }); var n = 0; cs.forEach(function (x) { cs.forEach(function (y) { if (adj(x, y)) n++; }); }); return n; }
  function lift(i) { if (i < 0 || i >= S.tiles.length) return false; S.tiles.splice(i, 1); draw(); return true; }
  function setColours(on) { S.colours = !!on; if (on && S.colourAt == null) { S.colourAt = S.moves; S.proveMoves = 1; } draw(); return true; }
  function autotry(n) {
    S.autotried = true; n = n || 1000; var R = TPF.rng(S.seed * 101 + 7), best = 0, found = null;
    if (S.breakRule) { var mm = maxMatching(true); if (mm.size * 2 === counts().squares && mm.size) { S.tiles = mm.pairs; S.auto = { tries: 1, found: true }; say('With diagonal dominoes the toy finds a full ' + mm.size + '-domino tiling in seconds. Iris: “The proof was only as strong as the rule it counted.”', 'bad'); draw(); return S.auto; } }
    var cs = cells();
    for (var t = 0; t < n; t++) {
      var used = {}, cnt = 0, order = TPF.shuffle(cs, R);
      for (var i = 0; i < order.length; i++) { var x = order[i], kx = key(x[0], x[1]); if (used[kx]) continue; var opts = [[0, 1], [1, 0], [0, -1], [-1, 0]].map(function (d) { return [x[0] + d[0], x[1] + d[1]]; }).filter(function (y) { return y[0] >= 1 && y[1] >= 1 && y[0] <= S.n && y[1] <= S.n && !S.removed[key(y[0], y[1])] && !used[key(y[0], y[1])]; }); if (!opts.length) continue; var y = opts[Math.floor(R() * opts.length)]; used[kx] = 1; used[key(y[0], y[1])] = 1; cnt++; }
      if (cnt > best) best = cnt; if (cnt * 2 === cs.length) { found = true; break; }
    }
    S.auto = { tries: n, found: !!found, best: best };
    say(found ? 'AUTO-TRY found a tiling (that only shows one exists; it proves nothing about other boards).' : 'AUTO-TRY ×' + n + ': no tiling found. Best attempt: ' + best + ' dominoes. That is not a proof.', found ? 'ok' : 'bad');
    draw(); return S.auto;
  }
  function prove(dk, lt, reason) {
    S.proveMoves++;
    var cn = counts(); var ok = (+dk === cn.dark && +lt === cn.light && cn.dark !== cn.light && reason === 'onedarkonelight');
    if (ok) {
      S.proved = true;
      if (S.preset === 'mutilated') api.win('M2', { stars: 1 + ((S.proveMoves) <= 3 ? 1 : 0) + (!S.autotried ? 1 : 0), moves: S.proveMoves });
      say('PROVED IMPOSSIBLE: every domino covers one dark and one light square, so 31 dominoes need 31 of each. The board has ' + cn.dark + ' dark and ' + cn.light + ' light. Scrap Heap pin #5.', 'ok');
    } else say(+dk !== cn.dark || +lt !== cn.light ? 'Recount: switch colours on and read the live counter.' : (cn.dark === cn.light ? 'The colours balance here, so this count proves nothing.' : 'Right counts; now pick the reason tile that makes the count matter.'), 'bad');
    draw(); return ok;
  }
  function evalM3() {
    if (S.preset !== 'floor' || S.n !== 6) return;
    var rem = Object.keys(S.removed); if (rem.length !== 4) return;
    var cn = counts(); if (cn.dark !== cn.light) return;
    var mm = maxMatching(false);
    if (mm.size < cn.squares / 2) { S.trapped = mm.trapped; api.win('M3', { stars: 1 + (S.taps <= 4 ? 1 : 0) + (!S.autotried ? 1 : 0), moves: S.taps }); say('Balanced (16 dark, 16 light) and still impossible: at most ' + mm.size + ' panels fit.' + (mm.trapped.length ? ' The boxed square is trapped: no free neighbour.' : '') + ' Balance is necessary, not sufficient.', 'ok'); }
  }
  function evalM4() {
    if (S.n !== 8) return; var rem = Object.keys(S.removed).map(function (k) { return k.split(',').map(Number); });
    if (rem.length !== 2 || dark(rem[0][0], rem[0][1]) === dark(rem[1][0], rem[1][1])) return;
    if (S.tiles.length === 31) api.win('M4', { stars: S.gomory ? 3 : 2, moves: S.tiles.length });
  }
  /* Gomory: Hamiltonian cycle through the 8x8 board; two opposite-colour holes cut it into two even paths. */
  function gomoryCycle() { var cyc = []; for (var c = 1; c <= 8; c++) cyc.push([1, c]); for (var r = 2; r <= 8; r++) { if (r % 2 === 0) for (var c2 = 8; c2 >= 2; c2--) cyc.push([r, c2]); else for (var c3 = 2; c3 <= 8; c3++) cyc.push([r, c3]); } for (var r2 = 8; r2 >= 2; r2--) cyc.push([r2, 1]); return cyc; }
  function gomory() {
    if (S.n !== 8) { say('The snake overlay needs the 8×8 board.', 'bad'); return false; }
    var rem = Object.keys(S.removed); if (rem.length !== 2) { say('Remove exactly one dark and one light square first.', 'bad'); return false; }
    var cyc = gomoryCycle(), live = cyc.filter(function (x) { return !S.removed[key(x[0], x[1])]; });
    var holes = cyc.map(function (x, i) { return S.removed[key(x[0], x[1])] ? i : -1; }).filter(function (i) { return i >= 0; });
    var start = (holes[0] + 1) % 64, seq = [], run = 0;
    for (var i = 0; i < 64; i++) { var x = cyc[(start + i) % 64]; if (S.removed[key(x[0], x[1])]) { if (run % 2) { say('Same-colour holes: the snake leaves an odd piece. Gomory needs one dark and one light.', 'bad'); return false; } seq.push(null); run = 0; continue; } seq.push(x); run++; }
    var tiles = [], buf = [];
    seq.forEach(function (x) { if (!x) { buf = []; return; } buf.push(x); if (buf.length === 2) { tiles.push([buf[0][0], buf[0][1], buf[1][0], buf[1][1]]); buf = []; } });
    if (tiles.length !== 31) { say('Same-colour holes: no snake tiling.', 'bad'); return false; }
    S.tiles = tiles; S.gomory = true; evalM4(); say('Gomory\'s snake: one closed path through all 64 squares. The two holes cut it into two even-length pieces, and each piece tiles itself. ★', 'ok'); draw(); return true;
  }
  function setBreak(on) { S.breakRule = !!on; S.tiles = []; say(on ? 'BREAK ONE RULE: diagonal dominoes allowed. A diagonal domino covers two squares of the SAME colour, so the dark–light counter stops being invariant. Press AUTO-TRY.' : 'Rule restored: dominoes cover edge-neighbours only.', on ? 'bad' : 'info'); draw(); }
  function say(t, c) { S.msg = t; var fb = el && el.querySelector('#t4-fb'); if (fb) { fb.className = 'feedback ' + (c || 'info'); fb.innerHTML = t; } }
  function state() { return { size: S.n, removed: Object.keys(S.removed), tiles: S.tiles.map(function (t) { return t.slice(); }), counts: counts(), colours: S.colours, preset: S.preset, autotry: S.auto, proved: S.proved, gomory: S.gomory, breakRule: S.breakRule, missions: { M1: mission('M1'), M2: mission('M2'), M3: mission('M3'), M4: mission('M4') } }; }
  function mission(id) { var m = TPF.store.lesson(4).toy[id] || {}; return { done: !!m.done, stars: m.stars || 0, par: { M1: 7, M2: 3, M3: 4, M4: 31 }[id], moves: m.moves == null ? null : m.moves }; }
  function boardSVG() {
    var n = S.n, cs = 52, W = n * cs + 4, cov = covered(), s = '<svg class="board-svg" id="t4-board" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="' + n + ' by ' + n + ' board">';
    var trapped = {}; (S.trapped || []).forEach(function (x) { trapped[key(x[0], x[1])] = 1; });
    for (var r = 1; r <= n; r++) for (var c = 1; c <= n; c++) {
      var k = key(r, c), x = 2 + (c - 1) * cs, y = 2 + (r - 1) * cs, rem = S.removed[k];
      var fill = rem ? '#FAF6EE' : (S.colours ? (dark(r, c) ? '#22355C' : '#F2EBD9') : '#E9DFC6');
      var sel = S.sel && S.sel[0] === r && S.sel[1] === c;
      s += '<rect data-sq="' + r + ',' + c + '" x="' + x + '" y="' + y + '" width="' + cs + '" height="' + cs + '" fill="' + fill + '" stroke="' + (sel ? '#D4A017' : '#B8860B') + '" stroke-width="' + (sel ? 4 : 1.5) + '"' + (rem ? ' stroke-dasharray="4 4"' : '') + '/>';
      if (trapped[k]) s += '<rect x="' + (x + 4) + '" y="' + (y + 4) + '" width="' + (cs - 8) + '" height="' + (cs - 8) + '" fill="none" stroke="#B3261E" stroke-width="4"/>';
    }
    S.tiles.forEach(function (t, i) {
      var x1 = 2 + (t[1] - 1) * cs + cs / 2, y1 = 2 + (t[0] - 1) * cs + cs / 2, x2 = 2 + (t[3] - 1) * cs + cs / 2, y2 = 2 + (t[2] - 1) * cs + cs / 2;
      s += '<line data-tile="' + i + '" x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#D4A017" stroke-width="30" stroke-linecap="round" opacity=".92"/><line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="#1B2A4A" stroke-width="2" pointer-events="none"/>';
    });
    return s + '</svg>';
  }
  function draw() {
    if (!el) return; var cn = counts();
    el.querySelector('#t4-body').innerHTML =
      '<div class="row"><span class="kicker">Board</span><button class="chip' + (S.preset === 'm1' ? ' on' : '') + '" type="button" data-preset="m1">M1 · 4×4</button><button class="chip' + (S.preset === 'mutilated' ? ' on' : '') + '" type="button" data-preset="mutilated">M2 · mutilated 8×8</button><button class="chip' + (S.preset === 'floor' ? ' on' : '') + '" type="button" data-preset="floor">M3 · 6×6 floor</button><button class="chip' + (S.preset === 'gomory' ? ' on' : '') + '" type="button" data-preset="gomory">M4 · 8×8 (Gomory)</button>' +
      '<span class="small">Size</span><button class="btn sm" type="button" id="t4-smaller">−</button><b>' + S.n + '×' + S.n + '</b><button class="btn sm" type="button" id="t4-bigger">+</button></div>' +
      '<div class="board-wrap" style="margin-top:8px"><div>' + boardSVG() + '</div><div style="flex:1;min-width:220px"><div class="tool-seg" role="group" aria-label="Tool"><button class="btn sm' + (S.tool === 'place' ? ' on' : '') + '" type="button" data-tool="place">PLACE DOMINO</button><button class="btn sm' + (S.tool === 'cut' ? ' on' : '') + '" type="button" data-tool="cut">CUT / RESTORE SQUARE</button></div>' +
      '<p class="small muted">Place: tap two neighbouring squares (or drag from one to the next). Tap a domino to lift it.</p>' +
      '<div class="row"><button type="button" class="switch" role="switch" id="t4-colours" aria-checked="' + S.colours + '" style="border-color:#1B2A4A;color:#1B2A4A;background:#eef2fa"><span class="knob"></span>COLOURS</button>' +
      (S.colours ? '<span class="counter" id="t4-counter">dark ' + cn.dark + ' · light ' + cn.light + '</span>' : '') + '</div>' +
      '<p class="small">Squares ' + cn.squares + ' · dominoes placed ' + cn.tiles + ' · moves ' + S.moves + '</p>' +
      '<div class="row"><button class="btn" type="button" id="t4-auto">AUTO-TRY ×1000</button><button class="btn" type="button" id="t4-clear">LIFT ALL</button>' + (S.n === 8 ? '<button class="btn gold" type="button" id="t4-gomory">GOMORY SNAKE</button>' : '') + '</div>' +
      '<div class="card" style="margin-top:8px"><div class="kicker">PROVE IMPOSSIBLE</div><div class="row"><label>dark <input class="num" id="t4-d" inputmode="numeric"></label><label>light <input class="num" id="t4-l" inputmode="numeric"></label></div><div id="t4-reason"></div><button class="btn primary" type="button" id="t4-prove">SUBMIT PROOF</button></div></div></div>';
    el.querySelector('#t4-break').setAttribute('aria-checked', S.breakRule ? 'true' : 'false');
    wire();
  }
  var REASON = [{ id: 'onedarkonelight', t: 'Each domino covers one dark and one light square' }, { id: 'tryharder', t: 'I tried really hard and it did not fit' }, { id: 'corners', t: 'Corners are always tricky' }];
  var reasonPick = null;
  function wire() {
    var q = function (s) { return el.querySelector(s); };
    el.querySelectorAll('[data-preset]').forEach(function (b) { b.onclick = function () { preset(b.getAttribute('data-preset')); }; });
    el.querySelectorAll('[data-tool]').forEach(function (b) { b.onclick = function () { S.tool = b.getAttribute('data-tool'); S.sel = null; draw(); }; });
    q('#t4-smaller').onclick = function () { setSize(S.n - 1); }; q('#t4-bigger').onclick = function () { setSize(S.n + 1); };
    q('#t4-colours').onclick = function () { setColours(!S.colours); };
    q('#t4-auto').onclick = function () { autotry(1000); };
    q('#t4-clear').onclick = function () { S.tiles = []; S.gomory = false; draw(); };
    if (q('#t4-gomory')) q('#t4-gomory').onclick = gomory;
    var rw = q('#t4-reason'); rw.innerHTML = '<div class="kicker">Reason tile</div>' + REASON.map(function (r) { return '<button type="button" class="tile' + (reasonPick === r.id ? '' : ' bank') + '" data-reason="' + r.id + '">' + r.t + '</button>'; }).join(' ');
    rw.querySelectorAll('[data-reason]').forEach(function (b) { b.onclick = function () { reasonPick = b.getAttribute('data-reason'); draw(); }; });
    q('#t4-prove').onclick = function () { prove(q('#t4-d').value, q('#t4-l').value, reasonPick); };
    var svg = q('#t4-board'); var down = null;
    svg.addEventListener('pointerdown', function (e) { var t = e.target.closest('[data-sq]'); down = t ? t.getAttribute('data-sq').split(',').map(Number) : null; });
    svg.addEventListener('pointerup', function (e) {
      var tl = e.target.closest('[data-tile]'); var el2 = document.elementFromPoint(e.clientX, e.clientY); var t = el2 && el2.closest ? el2.closest('[data-sq]') : null; var up = t ? t.getAttribute('data-sq').split(',').map(Number) : null;
      if (tl && !down) { lift(+tl.getAttribute('data-tile')); return; }
      if (S.tool === 'cut') { if (up) remove(up[0], up[1]); down = null; return; }
      if (tl && down && up && down[0] === up[0] && down[1] === up[1] && covered()[key(up[0], up[1])]) { lift(+tl.getAttribute('data-tile')); down = null; return; }
      if (down && up && (down[0] !== up[0] || down[1] !== up[1])) { place(down[0], down[1], up[0], up[1]); S.sel = null; down = null; return; }
      if (up) { if (covered()[key(up[0], up[1])]) { var i = S.tiles.findIndex(function (t2) { return (t2[0] === up[0] && t2[1] === up[1]) || (t2[2] === up[0] && t2[3] === up[1]); }); lift(i); } else if (S.sel) { var a = S.sel; S.sel = null; if (!place(a[0], a[1], up[0], up[1])) draw(); } else { S.sel = up; draw(); } }
      down = null;
    });
  }
  function hook() {
    var H = {
      ready: true,
      reset: function (seed) { S = fresh(seed || 0); preset('m1'); return state(); }, state: state,
      set: function (p, v) { if (p === 'size') setSize(v); else if (p === 'colours') setColours(v); else if (p === 'preset') preset(v); else if (p === 'breakRule') setBreak(v); else if (p === 'tool') { S.tool = v; draw(); } return state(); },
      act: function (name, p) {
        if (name === 'remove') return remove(p.r, p.c);
        if (name === 'place') return place(p.r1, p.c1, p.r2, p.c2);
        if (name === 'lift') return lift(p);
        if (name === 'autotry') return autotry(p);
        if (name === 'prove') return prove(p.dark, p.light, p.reason);
        if (name === 'gomory') return gomory();
        return false;
      },
      mission: mission,
      maxMatching: function () { return maxMatching(S.breakRule).size; }
    };
    if (TPF.isOpen()) H.solve = function (id) { TPF.answers.run(H, g.TPF_QZ.toy.missions[id].steps); return mission(id); };
    g.TPF_TOY_BREAKIT_TILES = H;
  }
  g.TPF_TOYDEF = {
    mount: function (stage, a) {
      el = stage; api = a; S = fresh(0);
      el.innerHTML = '<div class="row" style="justify-content:flex-end"><button type="button" class="switch" role="switch" aria-checked="false" id="t4-break"><span class="knob"></span>BREAK ONE RULE: allow diagonal dominoes</button></div><div id="t4-body"></div><div class="feedback info" id="t4-fb" role="status">Tile the board with dominoes. When it will not tile, prove it with a count instead of more attempts.</div>';
      el.querySelector('#t4-break').onclick = function () { setBreak(!S.breakRule); };
      preset('m1'); hook();
    },
    modeChanged: function () { hook(); if (el) draw(); }
  };
  function P(r1, c1, r2, c2) { return ['act', 'place', { r1: r1, c1: c1, r2: r2, c2: c2 }]; }
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.toy = {
    hook: 'TPF_TOY_BREAKIT_TILES',
    missions: {
      M1: { answer: '4×4 minus (1,1) and (4,3): 7 dominoes, e.g. (1,2)-(1,3), (1,4)-(2,4), (2,1)-(3,1), (2,2)-(2,3), (3,2)-(3,3), (3,4)-(4,4), (4,1)-(4,2).', steps: [['reset', 0], ['set', 'preset', 'm1'], P(1, 2, 1, 3), P(1, 4, 2, 4), P(2, 1, 3, 1), P(2, 2, 2, 3), P(3, 2, 3, 3), P(3, 4, 4, 4), P(4, 1, 4, 2)] },
      M2: { answer: 'Mutilated 8×8: 30 dark vs 32 light; each domino covers one dark and one light, so 31 dominoes would need 31 of each.', steps: [['set', 'preset', 'mutilated'], ['set', 'colours', true], ['act', 'prove', { dark: 30, light: 32, reason: 'onedarkonelight' }]] },
      M3: { answer: '6×6: remove (1,2), (2,1), (5,5), (6,6): balanced 16/16 but corner (1,1) is trapped; max 15 panels.', steps: [['set', 'preset', 'floor'], ['act', 'remove', { r: 1, c: 2 }], ['act', 'remove', { r: 2, c: 1 }], ['act', 'remove', { r: 5, c: 5 }], ['act', 'remove', { r: 6, c: 6 }]] },
      M4: { answer: 'Remove any dark + light square (e.g. (1,1) and (4,5)), then GOMORY SNAKE tiles the rest with 31 dominoes.', steps: [['set', 'preset', 'gomory'], ['act', 'remove', { r: 1, c: 1 }], ['act', 'remove', { r: 4, c: 5 }], ['act', 'gomory']] }
    }
  };
})(window);
