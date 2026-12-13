/* Lesson I.3 · TOY · DESCENT STRIP · hook window.TPF_TOY_DESCENT_STRIP */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  var KS = [2, 3, 4, 5, 6, 8, 9];
  var DIV = { 2: 2, 4: 2, 8: 2, 3: 3, 9: 3, 5: 5, 6: 6 };
  function word(d) { return d === 2 ? 'even' : 'a multiple of ' + d; }
  function strips(k, lowest) {
    var d = DIV[k], c = (d * d) / k, cInt = Number.isInteger(c);
    var s5ok = cInt && c % d === 0;
    var rk = '√' + k;
    var S = [
      { id: 's0', t: 'Suppose ' + rk + ' = a/b' + (lowest ? ' in lowest terms' : '') + ' (b ≠ 0).', needs: [] },
      { id: 's1', t: 'Square both sides: a² = ' + k + '·b².', needs: ['s0'] },
      { id: 's2', t: 'So a² is ' + word(d) + ', so a is ' + word(d) + (d === 2 ? ' (Parity Lemma).' : '.'), needs: ['s1'] },
      { id: 's3', t: 'Write a = ' + d + 'j.', needs: ['s2'] },
      { id: 's4', t: 'Then ' + (d * d) + 'j² = ' + k + 'b², so ' + (cInt ? 'b² = ' + (c === 1 ? '' : c) + 'j².' : 'j² = ' + (k / (d * d)) + 'b².'), needs: ['s3'] },
      { id: 's5', t: 'So b is ' + word(d) + '.', needs: ['s4'], refuse: s5ok ? null : (cInt ? 'b² = j² says nothing about b being ' + word(d) + ' (try b = 1).' : 'From j² = ' + (k / (d * d)) + 'b² we learn about j, not b.') },
      { id: 's6', t: 'Both a and b are ' + word(d) + ': not lowest terms. Contradiction!', needs: ['s0', 's2', 's5'], refuse: lowest ? null : 'No contradiction without “lowest terms”: just divide a and b by ' + d + ' and keep going… forever.' }
    ];
    return S;
  }
  var S, el, api;
  function fresh(seed) { return { seed: seed || 0, k: 2, chain: [], moves: 0, early: 0, hint: false, lowest: true, flagged: null, tests: 0, last: null, witness: null, m3taps: 0, bad: null, breakRule: false }; }
  function bank() { var all = strips(S.k, !S.breakRule); var R = TPF.rng(S.seed * 7 + S.k); return TPF.shuffle(all, R).filter(function (s) { return S.chain.indexOf(s.id) < 0; }); }
  function byId(id) { return strips(S.k, !S.breakRule).filter(function (s) { return s.id === id; })[0]; }
  function place(id, slot) {
    var s = byId(id); if (!s || S.chain.indexOf(id) >= 0) return false; S.moves++;
    var missing = s.needs.filter(function (n) { return S.chain.indexOf(n) < 0; });
    if (missing.length) { S.early++; S.bad = { id: id, why: 'needs ' + missing.map(function (m) { return '“' + byId(m).t + '”'; }).join(' and ') + ' above it first.' }; say('<b>Too early.</b> This strip ' + S.bad.why, 'bad'); draw(); return false; }
    if (s.refuse) { S.bad = { id: id, why: s.refuse }; S.flagged = id; S.m3taps++; say('<b>Refuses to snap.</b> ' + s.refuse, 'bad'); checkM3(); draw(); return false; }
    S.chain.push(id); S.bad = null;
    if (S.chain.length === 7) {
      if (S.k === 2) api.win('M1', { stars: 1 + (S.moves <= 7 ? 1 : 0) + (!S.hint ? 1 : 0), moves: S.moves });
      if (S.k === 3) api.win('M2', { stars: 1 + (S.moves <= 7 ? 1 : 0) + (!S.hint ? 1 : 0), moves: S.moves });
      say('Chain complete: √' + S.k + ' is not a fraction. ' + (S.k === 2 ? 'Plate I.3 is within reach.' : ''), 'ok');
    } else say('Snapped.', 'ok');
    draw(); return true;
  }
  function flag(id) { var s = byId(id); S.m3taps++; if (s && s.refuse) { S.flagged = id; say('Found it: “' + s.t + '” ' + s.refuse, 'ok'); checkM3(); draw(); return true; } say('That strip is fine for √' + S.k + '.', 'bad'); return false; }
  function test(a, b) {
    a = Math.round(+a); b = Math.round(+b); if (!(b > 0) || !(a > 0)) return null; S.tests++;
    var gap = a * a - S.k * b * b; S.last = { a: a, b: b, a2: a * a, kb2: S.k * b * b, gap: gap };
    if (gap === 0) { S.witness = [a, b]; say(a + '/' + b + ' works exactly: √' + S.k + ' = ' + a + '/' + b + '. The theorem would be false here; the proof must break.', 'ok'); }
    else if (Math.abs(gap) === 1) say('Gap ' + gap + ': close, never equal. ' + a + '² = ' + a * a + ' vs ' + S.k + '·' + b + '² = ' + S.k * b * b + '.', 'info');
    else say('Gap ' + gap + '.', 'info');
    if (S.k === 2 && a === 99 && b === 70) api.win('M4', { stars: 1 + (S.tests <= 3 ? 1 : 0) + 1, moves: S.tests });
    checkM3(); draw(); return S.last;
  }
  function checkM3() { if (S.k === 4 && S.flagged === 's5' && S.witness && S.witness[0] === 2 * S.witness[1]) api.win('M3', { stars: 1 + (S.m3taps <= 1 && S.tests <= 2 ? 1 : 0) + (!S.hint ? 1 : 0), moves: S.m3taps + S.tests }); }
  function setK(k) { k = +k; if (KS.indexOf(k) < 0) return false; S.k = k; S.chain = []; S.moves = 0; S.early = 0; S.flagged = null; S.witness = null; S.bad = null; S.m3taps = 0; S.tests = 0; S.last = null; draw(); say('Radicand set to ' + k + '. The strips rewrote themselves.', 'info'); return true; }
  function setBreak(on) { S.breakRule = !!on; S.chain = []; S.moves = 0; draw(); say(on ? 'BREAK ONE RULE: “lowest terms” dropped. Watch the descent viewer: the halving never stops. Iris: “Somebody has to stop the halving. That\'s what lowest terms (well-ordering) does.”' : 'Lowest terms restored: the descent has a floor again.', on ? 'bad' : 'info'); }
  function say(t, c) { var fb = el && el.querySelector('#t3-fb'); if (fb) { fb.className = 'feedback ' + (c || 'info'); fb.innerHTML = t; } }
  function state() { return { k: S.k, chain: S.chain.slice(), snapped: S.chain.slice(), bank: bank().map(function (s) { return s.id; }), moves: S.moves, gap: S.last ? S.last.gap : null, last: S.last, flagged: S.flagged, witness: S.witness, breakRule: S.breakRule, missions: { M1: mission('M1'), M2: mission('M2'), M3: mission('M3'), M4: mission('M4') } }; }
  function mission(id) { var m = TPF.store.lesson(3).toy[id] || {}; return { done: !!m.done, stars: m.stars || 0, par: { M1: 7, M2: 7, M3: 3, M4: 3 }[id], moves: m.moves == null ? null : m.moves }; }
  function draw() {
    if (!el) return;
    var all = strips(S.k, !S.breakRule);
    var desc = '';
    if (S.breakRule) { desc = '<div class="descent" id="t3-descent">'; var a = 'a', b = 'b'; var rows = ['a/b', '= 2a′/2b′', '= 4a″/4b″', '= 8a‴/8b‴', '= 16a⁗/16b⁗', '= …', '(halving forever: no floor, no contradiction)']; desc += rows.map(function (r) { return '<div>' + r + '</div>'; }).join('') + '</div>'; }
    el.querySelector('#t3-body').innerHTML =
      '<div class="row"><span class="kicker">Radicand dial</span>' + KS.map(function (k) { return '<button type="button" class="chip' + (S.k === k ? ' on' : '') + '" data-k="' + k + '">√' + k + '</button>'; }).join('') + '</div>' +
      '<div class="grid c2" style="margin-top:8px"><div><div class="kicker">Strip bank · tap a strip then tap the chain, or drag it</div><div class="bank">' + bank().map(function (s) { return '<div class="strip drag' + (S.bad && S.bad.id === s.id ? ' refuse' : '') + '" data-drag="' + s.id + '" role="button" tabindex="0">' + s.t + '</div>'; }).join('') + '</div>' +
      '<div class="row" style="margin-top:6px"><button class="btn sm ghost" type="button" id="t3-hint">Hint</button><button class="btn sm" type="button" id="t3-undo">Send last strip back</button><button class="btn sm" type="button" id="t3-flag">Flag selected strip as broken</button></div></div>' +
      '<div><div class="kicker">Proof chain for √' + S.k + ' · moves ' + S.moves + '</div><div class="chain" data-drop="end" data-drop-onitem>' + S.chain.map(function (id, i) { return '<div class="strip">' + (i + 1) + '. ' + byId(id).t + '</div>'; }).join('') + '<div class="drop-end" data-drop="end">drop the next strip here</div></div>' + desc + '</div></div>' +
      '<div class="card" style="margin-top:10px"><div class="kicker">Fraction tester · √' + S.k + ' = a/b ?</div><div class="row"><label>a <input class="num" id="t3-a" inputmode="numeric" value="' + (S.last ? S.last.a : '') + '"></label><label>b <input class="num" id="t3-b" inputmode="numeric" value="' + (S.last ? S.last.b : '') + '"></label><button class="btn" type="button" id="t3-test">TEST</button></div>' +
      (S.last ? '<p>a² = <b>' + S.last.a2.toLocaleString('en-US') + '</b> · ' + S.k + '·b² = <b>' + S.last.kb2.toLocaleString('en-US') + '</b> · gap <b id="t3-gap" style="color:' + (Math.abs(S.last.gap) === 1 ? '#B8860B' : 'inherit') + '">' + S.last.gap + '</b></p>' : '<p class="small muted">Try 7/5, 41/29 … can you find the next near-miss?</p>') + '</div>';
    el.querySelector('#t3-break').setAttribute('aria-checked', S.breakRule ? 'true' : 'false');
    var q = function (s) { return el.querySelector(s); };
    el.querySelectorAll('[data-k]').forEach(function (b) { b.onclick = function () { setK(b.getAttribute('data-k')); }; });
    q('#t3-test').onclick = function () { test(q('#t3-a').value, q('#t3-b').value); };
    q('#t3-hint').onclick = function () { S.hint = true; var next = all.filter(function (s) { return S.chain.indexOf(s.id) < 0 && s.needs.every(function (n) { return S.chain.indexOf(n) >= 0; }); })[0]; say(next ? 'Hint: the next legal strip is “' + next.t + '”.' : 'Hint: nothing else can snap. Look for a strip that refuses.', 'info'); };
    q('#t3-undo').onclick = function () { S.chain.pop(); draw(); };
    q('#t3-flag').onclick = function () { var id = dnd && dnd.selected(); if (id) flag(id); else say('Tap a strip in the bank first, then flag it.', 'info'); };
  }
  var dnd = null;
  function hook() {
    var H = {
      ready: true,
      reset: function (seed) { S = fresh(seed || 0); draw(); return state(); }, state: state,
      set: function (p, v) { if (p === 'k') setK(v); else if (p === 'breakRule') setBreak(v); return state(); },
      act: function (name, p) {
        if (name === 'place') return place(p.strip, p.slot);
        if (name === 'test') return test(p.a, p.b);
        if (name === 'flag') return flag(p);
        if (name === 'undo') { S.chain.pop(); draw(); return true; }
        return false;
      },
      mission: mission
    };
    if (TPF.isOpen()) H.solve = function (id) { TPF.answers.run(H, g.TPF_QZ.toy.missions[id].steps); return mission(id); };
    g.TPF_TOY_DESCENT_STRIP = H;
  }
  g.TPF_TOYDEF = {
    mount: function (stage, a) {
      el = stage; api = a; S = fresh(0);
      el.innerHTML = '<div class="row" style="justify-content:flex-end"><button type="button" class="switch" role="switch" aria-checked="false" id="t3-break"><span class="knob"></span>BREAK ONE RULE: drop “lowest terms”</button></div><div id="t3-body"></div><div class="feedback info" id="t3-fb" role="status">Assemble the even/odd proof that √2 is no fraction.</div>';
      el.querySelector('#t3-break').onclick = function () { setBreak(!S.breakRule); };
      dnd = TPF.dnd(el, { drop: function (id) { place(id); } });
      draw(); hook();
    },
    modeChanged: function () { hook(); if (el) draw(); },
    strips: strips
  };
  var CH = ['s0', 's1', 's2', 's3', 's4', 's5', 's6'];
  function placeSteps() { return CH.map(function (id, i) { return ['act', 'place', { strip: id, slot: i }]; }); }
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.toy = {
    hook: 'TPF_TOY_DESCENT_STRIP',
    missions: {
      M1: { answer: 'Lowest terms → a² = 2b² → a even → a = 2j → b² = 2j² → b even → contradiction.', steps: [['reset', 0], ['set', 'k', 2]].concat(placeSteps()) },
      M2: { answer: 'a² = 3b² → 3 | a → a = 3j → b² = 3j² → 3 | b → contradiction.', steps: [['set', 'k', 3]].concat(placeSteps()) },
      M3: { answer: 'For √4 the strip “so b is even” refuses (b² = j² says nothing about parity); witness 2/1.', steps: [['set', 'k', 4], ['act', 'flag', 's5'], ['act', 'test', { a: 2, b: 1 }]] },
      M4: { answer: '99/70: 99² = 9,801 and 2·70² = 9,800, gap 1.', steps: [['set', 'k', 2], ['act', 'test', { a: 99, b: 70 }]] }
    }
  };
})(window);
