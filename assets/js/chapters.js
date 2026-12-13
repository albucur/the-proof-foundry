/* The Proof Foundry · core registry, routing, header, return links, SW registration */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  g.TPF_BUILD = TPF.BUILD = 'build v1.1.1';
  var me = document.currentScript;
  TPF.ROOT = new URL('../../', me ? me.src : location.href).href;
  TPF.url = function (p) { return new URL(p, TPF.ROOT).href; };
  TPF.rel = function (p) { return TPF.url(p); };

  TPF.SHELVES = [
    { n: 1, roman: 'I', title: "The Liar's Workshop", sub: 'Contradiction & Invariants', live: true },
    { n: 2, roman: 'II', title: 'Algebra You Can See' }, { n: 3, roman: 'III', title: 'Line Meets Circle' },
    { n: 4, roman: 'IV', title: 'One Clever Line' }, { n: 5, roman: 'V', title: 'The Spinning Circle' },
    { n: 6, roman: 'VI', title: 'The Undo Machine' }, { n: 7, roman: 'VII', title: 'Clock Codes' },
    { n: 8, roman: 'VIII', title: 'Networks & Chance' }, { n: 9, roman: 'IX', title: 'Taming Infinity' }
  ];
  TPF.CH1 = {
    title: "The Liar's Workshop", lessons: [
      { k: 1, code: 'I.1', title: 'The Prime Machine Lies', plate: 'The Machine Is Mortal', toy: 'BREAK-IT SANDBOX · Prime Machine & Circle', field: 'The Stained-Glass Window', hook: 'TPF_TOY_BREAKIT_PRIMES' },
      { k: 2, code: 'I.2', title: "Euclid's Endless Primes", plate: 'Infinitely Many Primes', toy: 'EUCLID SCRUBBER', field: 'The Prime-Sieve Code Audit', hook: 'TPF_TOY_EUCLID_SCRUBBER' },
      { k: 3, code: 'I.3', title: 'The Drowned Number', plate: '√2 Is Irrational', toy: 'DESCENT STRIP', field: "The Rink Carpenter's Brace & the √4 Test", hook: 'TPF_TOY_DESCENT_STRIP' },
      { k: 4, code: 'I.4', title: 'The Mutilated Chessboard', plate: 'The Mutilated Board Cannot Be Tiled', toy: 'BREAK-IT SANDBOX · Tiling', field: 'The Damaged Bathroom Floor', hook: 'TPF_TOY_BREAKIT_TILES' }
    ]
  };
  TPF.TIERS = [
    { key: 'T1', name: 'Sketch', pool: 8, draw: 5, pass: 4, depth: 1 },
    { key: 'T2', name: 'Workbench', pool: 8, draw: 4, pass: 3, depth: 3 },
    { key: 'T3', name: 'Theorem', pool: 8, draw: 3, pass: 2, depth: 5 },
    { key: 'T4', name: 'The Book', pool: 6, draw: 3, pass: 2, depth: 7, cloaked: true }
  ];
  /* REQ map: every gate in one place. Evaluated by TPF.req(key). */
  TPF.REQ = {
    'ch1.ride.T1': { lessons: [1, 2, 3, 4], label: 'Finish lessons I.1–I.4 (toy missions M1–M3)' },
    'ch1.ride.T2': { ride: 'T1', label: 'Pass Sketch' },
    'ch1.ride.T3': { ride: 'T2', label: 'Pass Workbench' },
    'ch1.ride.T4': { perfect: 'T3', label: 'A perfect Theorem run (3/3, no hints)' },
    'ch1.stamp': { ride: 'T3', label: 'Pass the Theorem checkride' },
    'ch0.bench': { coming: true, label: 'Chapter 0 · Bench Check arrives in the next build' }
  };
  TPF.req = function (key) {
    var r = TPF.REQ[key]; if (!r) return true;
    if (TPF.isOpen && TPF.isOpen()) return !r.coming;
    var S = TPF.store; if (!S) return false;
    if (r.coming) return false;
    if (r.lessons) return r.lessons.every(function (k) { return S.lessonDone(k); });
    if (r.ride) return S.ridePassed(r.ride);
    if (r.perfect) return S.ridePerfect(r.perfect);
    return true;
  };

  TPF.rng = function (seed) { var a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  TPF.shuffle = function (arr, R) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* ---------- query / return links ---------- */
  TPF.q = function (k) { return new URLSearchParams(location.search).get(k); };
  TPF.pageKey = function () {
    var p = location.pathname.replace(TPF.ROOT.replace(location.origin, ''), '/');
    return p.replace(/index\.html$/, '');
  };
  var RETS = {
    toys: { href: 'toys.html', label: '← ALL TOYS & FORGE JOBS' },
    checkrides: { href: 'checkrides.html', label: '← ALL CHECKRIDES' },
    codex: { href: 'deck/', label: '← CODEX' },
    archive: { href: 'archive/', label: '← MARGIN NOTES' },
    hub: { href: '', label: '← THE VAULT' }
  };
  TPF.returnLink = function () {
    var f = TPF.q('from'); if (!f) return null;
    var m = /^ch(\d+)f(\d+)$/.exec(f);
    if (m) return { href: TPF.url('chapters/ch' + m[1] + '/f' + m[2] + '/?ret=1'), label: '← Back to Lesson ' + ['', 'I', 'II'][+m[1]] + '.' + m[2], key: f };
    var m2 = /^ch(\d+)$/.exec(f);
    if (m2) return { href: TPF.url('chapters/ch' + m2[1] + '/?ret=1'), label: '← Back to Chapter I', key: f };
    if (RETS[f]) return { href: TPF.url(RETS[f].href + (RETS[f].href.indexOf('?') < 0 ? '?ret=1' : '&ret=1')), label: RETS[f].label, key: f };
    return null;
  };
  /* Remember where we were (tab/stage/scroll) before following an internal link. */
  TPF.rememberHere = function (extra) {
    if (!TPF.ui) return;
    var ui = TPF.ui.get(); ui.ret = ui.ret || {};
    ui.ret[TPF.pageKey()] = Object.assign({ hash: location.hash, y: Math.round(g.scrollY || 0), t: Date.now() }, extra || {}, TPF.pageStage ? { stage: TPF.pageStage() } : {});
    TPF.ui.set(ui);
  };
  TPF.restoreHere = function (apply) {
    if (TPF.q('ret') !== '1' || !TPF.ui) return null;
    var ui = TPF.ui.get(); var r = ui.ret && ui.ret[TPF.pageKey()];
    var u = new URL(location.href); u.searchParams.delete('ret');
    history.replaceState(history.state, '', u.pathname + u.search + (r && r.hash ? r.hash : u.hash));
    if (!r) return null;
    if (apply) apply(r);
    setTimeout(function () { g.scrollTo(0, r.y || 0); }, 60);
    return r;
  };
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (a && a.origin === location.origin && !a.hasAttribute('data-noremember')) TPF.rememberHere();
  }, true);

  /* ---------- header & chrome ---------- */
  var LOGO = '<svg class="logo" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="#22355C" stroke="#D4A017" stroke-width="3"/><path d="M10 28 L20 9 L30 28 Z" fill="none" stroke="#F4F6FB" stroke-width="2.5"/><path d="M15 28 L20 19 L25 28 Z" fill="#D4A017"/></svg>';
  function ico(n) { return TPF.icon ? TPF.icon(n) : ''; }
  TPF.header = function (opts) {
    opts = opts || {};
    var titled = document.body.hasAttribute('data-hdr');
    var h = document.createElement('header'); h.className = 'topbar' + (titled ? ' has-title' : ''); h.id = 'topbar';
    var ret = TPF.returnLink();
    var back = ret ? '<a class="btn sm gold" id="return-link" href="' + ret.href + '" data-noremember>' + ico('back') + '<span class="lbl">' + ret.label.replace(/^\u2190\s*/, '') + '</span></a>' : '';
    h.innerHTML = '<div class="wrap">' +
      '<a class="brand" href="' + TPF.url('') + '" aria-label="The Proof Foundry: The Vault">' + LOGO + '<span>The Proof Foundry</span></a>' + back +
      '<span id="hdr-back-slot"></span><div class="hdr-title" id="hdr-title" hidden></div>' +
      '<span class="grow"></span><nav class="topnav" aria-label="Foundry">' +
      '<a class="navbtn" href="' + TPF.url('toys.html') + '" aria-label="All toys and Forge Jobs" title="All toys &amp; Forge Jobs">' + ico('toy') + '<span>TOYS</span></a>' +
      '<a class="navbtn" href="' + TPF.url('checkrides.html') + '" aria-label="All checkrides" title="All checkrides">' + ico('ride') + '<span>RIDES</span></a>' +
      '<a class="navbtn" href="' + TPF.url('deck/') + '" aria-label="CODEX" title="CODEX">' + ico('codex') + '<span>CODEX</span></a>' +
      '<a class="navbtn" href="' + TPF.url('archive/') + '" aria-label="Margin notes" title="Margin notes">' + ico('notes') + '<span>NOTES</span></a>' +
      '<button class="navbtn" type="button" id="btn-save" aria-label="Save or restore" title="Save / restore">' + ico('save') + '<span>SAVE</span></button>' +
      '<button class="navbtn" type="button" id="btn-demo" aria-label="Demo mode" title="Demo mode">' + ico('demo') + '<span>DEMO</span></button>' +
      '</nav><div class="build-label hold" id="build-label" role="note" title="' + TPF.BUILD + '">' + TPF.BUILD + '</div></div>';
    document.body.insertBefore(h, document.body.firstChild);
    h.querySelector('#btn-save').addEventListener('click', function () { TPF.savePanel && TPF.savePanel.open(); });
    h.querySelector('#btn-demo').addEventListener('click', function () { TPF.admin && TPF.admin.ask('demo'); });
    var bl = h.querySelector('#build-label'); bl.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    return h;
  };
  /* Fill the slim header's back button and kicker/title block (lesson and checkride pages). */
  TPF.setHeader = function (o) {
    var t = document.getElementById('hdr-title'), s = document.getElementById('hdr-back-slot'); if (!t) return;
    if (s) s.innerHTML = o.back ? '<a class="btn sm" id="hdr-back" href="' + o.back.href + '">' + ico('back') + '<span class="lbl">' + TPF.esc(o.back.label) + '</span></a>' : '';
    t.innerHTML = '<span class="kicker">' + TPF.esc(o.kicker || '') + '</span><span class="ttl"' + (o.h1 ? ' role="heading" aria-level="1"' : '') + '>' + TPF.esc(o.title || '') + '</span>'; t.hidden = false;
    t.title = (o.kicker || '') + ' · ' + (o.title || '');
  };
  TPF.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  TPF.starsHTML = function (n, of) { of = of || 3; var s = '<span class="stars" aria-label="' + n + ' of ' + of + ' stars">'; for (var i = 0; i < of; i++) s += i < n ? '★' : '<span class="off">★</span>'; return s + '</span>'; };
  TPF.online = function () { return navigator.onLine !== false; };

  /* ---------- boot ---------- */
  var readyFns = [];
  TPF.ready = function (fn) { readyFns.push(fn); };
  function boot() {
    if (!document.body.hasAttribute('data-noheader')) TPF.header();
    if (TPF.admin) TPF.admin.init();
    readyFns.forEach(function (fn) { try { fn(); } catch (e) { console.error(e); } });
    if (TPF.math) TPF.math.render(document.body);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else setTimeout(boot, 0);
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    g.addEventListener('load', function () { navigator.serviceWorker.register(TPF.url('sw.js')).catch(function () { }); });
  }
})(window);
