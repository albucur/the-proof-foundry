/* The Proof Foundry · Professor Mode & Demo Mode
   - Passcodes are NEVER stored: only salted SHA-256 hashes (assets/js/admin-hashes.js, generated from env at build time).
   - Wrong-passcode lockout 2/4/8/16/30 s; read-only progress while a mode is on; ResizeObserver keeps --banner-h exact.
   - ?demo=<passcode> magic link is stripped from the URL immediately via history.replaceState. */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var MODEKEY = 'tpf.mode';
  /* compact SHA-256 (fallback when crypto.subtle is unavailable, e.g. plain-http LAN testing) */
  function sha256js(ascii) {
    function rr(v, a) { return (v >>> a) | (v << (32 - a)); }
    var bytes = new TextEncoder().encode(ascii), words = [], i, j;
    var K = [], H = [], primeCounter = 0, isComposite = {};
    for (var cand = 2; primeCounter < 64; cand++) { if (!isComposite[cand]) { for (i = 0; i < 313; i += cand) isComposite[i] = cand; H[primeCounter] = (Math.pow(cand, .5) * 4294967296) | 0; K[primeCounter++] = (Math.pow(cand, 1 / 3) * 4294967296) | 0; } }
    H = H.slice(0, 8);
    var l = bytes.length * 8; var arr = Array.from(bytes); arr.push(0x80); while (arr.length % 64 - 56) arr.push(0);
    for (i = 0; i < arr.length; i++) words[i >> 2] |= arr[i] << ((3 - i) % 4) * 8;
    words[words.length] = (l / 4294967296) | 0; words[words.length] = l;
    for (j = 0; j < words.length;) {
      var w = words.slice(j, j += 16), oldH = H.slice(0); H = H.slice(0, 8);
      for (i = 0; i < 64; i++) {
        var w15 = w[i - 15], w2 = w[i - 2], a = H[0], e = H[4];
        var t1 = H[7] + (rr(e, 6) ^ rr(e, 11) ^ rr(e, 25)) + ((e & H[5]) ^ ((~e) & H[6])) + K[i] + (w[i] = (i < 16) ? w[i] : (w[i - 16] + (rr(w15, 7) ^ rr(w15, 18) ^ (w15 >>> 3)) + w[i - 7] + (rr(w2, 17) ^ rr(w2, 19) ^ (w2 >>> 10))) | 0);
        var t2 = (rr(a, 2) ^ rr(a, 13) ^ rr(a, 22)) + ((a & H[1]) ^ (a & H[2]) ^ (H[1] & H[2]));
        H = [(t1 + t2) | 0].concat(H); H[4] = (H[4] + t1) | 0; H.length = 8;
      }
      for (i = 0; i < 8; i++) H[i] = (H[i] + oldH[i]) | 0;
    }
    var hex = ''; for (i = 0; i < 8; i++) for (j = 3; j + 1; j--) { var b = (H[i] >> (j * 8)) & 255; hex += (b < 16 ? '0' : '') + b.toString(16); }
    return hex;
  }
  function sha256(s) {
    if (g.crypto && g.crypto.subtle && g.isSecureContext) {
      return g.crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)).then(function (buf) { return Array.from(new Uint8Array(buf)).map(function (b) { return ('0' + b.toString(16)).slice(-2); }).join(''); });
    }
    return Promise.resolve(sha256js(s));
  }
  function hashFor(role, pass) { return sha256('tpf|' + role + '|' + String(pass).trim()); }
  function getMode() { try { return sessionStorage.getItem(MODEKEY) || 'student'; } catch (e) { return 'student'; } }
  TPF.mode = function () { var m = getMode(); return m === 'prof' || m === 'demo' ? m : 'student'; };
  TPF.isOpen = function () { return TPF.mode() !== 'student'; };
  function setMode(m) {
    try { if (m === 'student') sessionStorage.removeItem(MODEKEY); else sessionStorage.setItem(MODEKEY, m); } catch (e) { }
    if (TPF.store) TPF.store.resetOverlay();
    banner();
    g.dispatchEvent(new CustomEvent('tpf:mode', { detail: { mode: TPF.mode() } }));
  }
  function check(role, pass) {
    var H = g.TPF_HASHES || {};
    var want = role === 'prof' ? H.admin : H.demo;
    if (!want) return Promise.resolve(false);
    return hashFor(role === 'prof' ? 'admin' : 'demo', pass).then(function (h) { return h === want; });
  }
  /* lockout */
  function lockState() { var ui = TPF.ui ? TPF.ui.get() : {}; return ui.lock || { n: 0, until: 0 }; }
  function setLock(l) { if (!TPF.ui) return; var ui = TPF.ui.get(); ui.lock = l; TPF.ui.set(ui); }
  function lockLeft() { return Math.max(0, Math.ceil((lockState().until - Date.now()) / 1000)); }
  function fail() { var l = lockState(); l.n = (l.n || 0) + 1; var secs = Math.min(30, Math.pow(2, l.n)); l.until = Date.now() + secs * 1000; setLock(l); return secs; }
  /* passcode modal */
  function ask(role) {
    if (TPF.mode() === role) { banner(); return; }
    var bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = 'pass-modal';
    var title = role === 'prof' ? 'Professor Mode' : 'Demo Mode';
    bg.innerHTML = '<form class="modal" role="dialog" aria-modal="true" aria-labelledby="pass-h">' +
      '<h2 id="pass-h">' + title + '</h2><p class="small muted">' + (role === 'prof' ? 'For Alex Bucur: every shelf open, answers visible, progress writes off.' : 'Every shelf open for a walkthrough. Progress writes are off.') + '</p>' +
      '<label class="kicker" for="pass-in">Passcode</label><div class="row"><input id="pass-in" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" style="flex:1">' +
      '<button class="btn primary" type="submit" id="pass-go">Unlock</button><button class="btn ghost" type="button" id="pass-cancel">Cancel</button></div>' +
      '<div class="feedback info" id="pass-msg" role="status"></div></form>';
    document.body.appendChild(bg);
    var inp = bg.querySelector('#pass-in'), msg = bg.querySelector('#pass-msg'), go = bg.querySelector('#pass-go');
    var tick = null;
    function show() { var s = lockLeft(); if (s > 0) { go.disabled = true; msg.className = 'feedback bad'; msg.textContent = 'Locked for ' + s + ' s.'; } else { go.disabled = false; if (/Locked/.test(msg.textContent)) { msg.className = 'feedback info'; msg.textContent = 'Try again.'; } } }
    tick = setInterval(show, 250); show();
    function closeM() { clearInterval(tick); bg.remove(); }
    bg.querySelector('#pass-cancel').onclick = closeM;
    bg.querySelector('form').addEventListener('submit', function (e) {
      e.preventDefault(); if (lockLeft() > 0) return;
      check(role, inp.value).then(function (ok) {
        if (ok) { setLock({ n: 0, until: 0 }); closeM(); setMode(role); }
        else { var s = fail(); inp.value = ''; msg.className = 'feedback bad'; msg.textContent = 'Wrong passcode. Locked for ' + s + ' s.'; show(); }
      });
    });
    setTimeout(function () { inp.focus(); }, 30);
  }
  /* banner */
  var ro = null;
  function setBH() { var b = document.getElementById('mode-banner'); document.documentElement.style.setProperty('--banner-h', (b ? Math.ceil(b.getBoundingClientRect().height) : 0) + 'px'); }
  function banner() {
    var m = TPF.mode(), b = document.getElementById('mode-banner');
    if (m === 'student') { if (b) b.remove(); setBH(); return; }
    if (!b) { b = document.createElement('div'); b.id = 'mode-banner'; document.body.insertBefore(b, document.body.firstChild); }
    b.className = 'mode-banner' + (m === 'demo' ? ' demo' : ''); b.setAttribute('role', 'status');
    b.innerHTML = '<span>' + (m === 'prof' ? 'PROFESSOR MODE' : 'DEMO MODE') + ' · every shelf open · answers visible · progress writes OFF (read-only)</span><span class="grow"></span>' +
      (m === 'prof' ? '<a class="btn" href="' + TPF.url('admin/') + '">ADMIN CONSOLE</a>' : '') + '<button class="btn" type="button" id="mode-exit">EXIT ' + (m === 'prof' ? 'PROFESSOR' : 'DEMO') + '</button>';
    b.querySelector('#mode-exit').onclick = function () { setMode('student'); };
    if (g.ResizeObserver) { if (ro) ro.disconnect(); ro = new ResizeObserver(setBH); ro.observe(b); }
    setBH();
  }
  /* 3-second long-press on the corner build label opens Professor Mode */
  function longPress(el) {
    var t = null;
    function start(e) { if (e.button > 0) return; clear(); t = setTimeout(function () { t = null; ask('prof'); }, 3000); }
    function clear() { if (t) { clearTimeout(t); t = null; } }
    el.addEventListener('pointerdown', start); ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { el.addEventListener(ev, clear); });
    el.addEventListener('contextmenu', function (e) { e.preventDefault(); });
  }
  function magic() {
    var u = new URL(location.href), code = u.searchParams.get('demo');
    if (code == null) return;
    u.searchParams.delete('demo'); history.replaceState(history.state, '', u.pathname + u.search + u.hash);
    check('demo', code).then(function (ok) { if (ok) setMode('demo'); });
  }
  TPF.admin = {
    init: function () { var bl = document.getElementById('build-label'); if (bl) longPress(bl); magic(); banner(); },
    ask: ask, setMode: setMode, hashFor: hashFor, sha256js: sha256js, lockLeft: lockLeft
  };
  g.addEventListener('resize', setBH);
})(window);
