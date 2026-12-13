/* The Proof Foundry · CODEX renderer: encrypted cards, live decrypt, LITE/DEEP, symbol explainers, ƒ math tools, strict badge audit */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var ALLOWED = { 1: ['CONTRADICTION', 'INVARIANT', 'PIGEONHOLE'] };
  var SYM = {
    'n': 'n: a whole number we can choose freely (0, 1, 2, …). A claim “for every n” must survive every choice.',
    'k': 'k: another whole number, often used to write a multiple, e.g. n = 41k or a = 2k.',
    '²': '²: “squared”. n² means n × n.',
    '√': '√: square root. √x is the positive number whose square is x. √2 · √2 = 2.',
    'a': 'a: the top of a fraction a/b.', 'b': 'b: the bottom of a fraction a/b (never 0).',
    'N': 'N: Euclid\'s number, the product of the listed primes plus 1.',
    'p': 'p: a prime number. pᵢ means “the i-th prime on the list”.', 'pᵢ': 'pᵢ: the i-th prime on the list.',
    'mod': 'mod: the remainder. 30,031 mod 7 = 1 means 7 goes into 30,031 with 1 left over.',
    '∣': '∣: “divides”. 3 ∣ 12 means 12 is a multiple of 3.', '|': '|: “divides”. 3 | 12 means 12 is a multiple of 3.',
    'C(n,k)': 'C(n,k): the number of ways to choose k things from n. C(6,2) = 15, C(6,4) = 15.',
    '÷': '÷: divide. Never by zero.', '0': '0: the one number you can never divide by.', '×': '×: multiply.'
  };
  function audit(card) {
    var ok = ALLOWED[card.ch] || [];
    return (card.badges || []).filter(function (b) { return ok.indexOf(b) >= 0; });
  }
  function scramble(s, R) { var G = '█▓▒░#%&@$§¤'; return String(s).replace(/[^\s]/g, function () { return G[Math.floor(R() * G.length)]; }); }
  function symButtons(card) {
    var raw = (card.sym_raw || '').split(',').map(function (s) { return s.replace(/\x60/g, '').trim(); }).filter(Boolean);
    if (!raw.length) return '';
    return '<div class="syms"><span class="kicker">Symbols</span>' + raw.map(function (s) { return '<button type="button" class="chip sym" data-sym="' + TPF.esc(s) + '">' + TPF.esc(s) + '</button>'; }).join('') + '</div>';
  }
  function cardHTML(card, mode) {
    var open = TPF.store.cardOpen(card);
    var badges = audit(card);
    var kindCls = card.kind.replace(/\s+/g, '-').toLowerCase();
    var head = '<div class="cx-head"><span class="cx-kind tag">' + card.kind + '</span>' + badges.map(function (b) { return '<span class="badge" data-badge="' + b + '">' + b + '</span>'; }).join('') + '<span class="cx-id small muted">' + card.id + '</span></div>';
    if (!open) {
      var R = TPF.rng(card.id.length * 977 + card.sub);
      return '<article class="cx card enc ' + kindCls + '" id="' + card.id + '" data-card="' + card.id + '">' + head + '<h3 class="cx-title">' + scramble(card.title, R) + '</h3><p class="cx-scr" aria-hidden="true">' + scramble(card.plain_raw.slice(0, 120), R) + '</p>' +
        '<p class="small"><span class="tag">ENCRYPTED</span> Finish Lesson I.' + card.sub + ' (toy missions M1–M3) to decrypt.</p></article>';
    }
    var body = '<p class="cx-plain">' + card.plain + '</p>' + (card.eq ? '<div class="cx-eq">' + card.eq + '</div>' : '') +
      '<p class="cx-lite"><b>' + (mode === 'deep' ? 'LITE' : 'LITE CODEX') + ':</b> ' + card.lite + '</p>';
    if (mode === 'deep') {
      body += '<p class="cx-deep"><b>DEEP CODEX:</b> ' + card.deep + '</p>' +
        '<dl class="cx-meta">' + (card.who ? '<dt>Who</dt><dd>' + card.who + '</dd>' : '') + (card.when ? '<dt>When</dt><dd>' + card.when + '</dd>' : '') + (card.limits ? '<dt>Limits</dt><dd>' + card.limits + '</dd>' : '') + '</dl>' +
        (card.bonus ? '<p class="cx-bonus">' + card.bonus + '</p>' : '');
    }
    if (card.stack) body += '<p class="cx-stack"><b>STACK LINK →</b> ' + card.stack + '</p>';
    return '<article class="cx card ' + kindCls + '" id="' + card.id + '" data-card="' + card.id + '">' + head + '<h3 class="cx-title">' + TPF.esc(card.title) + '</h3>' + body + symButtons(card) + '</article>';
  }
  function decryptAnim(root) {
    var ui = TPF.ui.get(); ui.dec = ui.dec || [];
    root.querySelectorAll('.cx:not(.enc)').forEach(function (el) {
      var id = el.getAttribute('data-card'); if (ui.dec.indexOf(id) >= 0 || TPF.isOpen()) return;
      ui.dec.push(id); var t = el.querySelector('.cx-title'); var real = t.textContent; var R = TPF.rng(7); var step = 0;
      el.classList.add('decrypting');
      var iv = setInterval(function () { step++; var n = Math.floor(real.length * step / 12); t.textContent = real.slice(0, n) + scramble(real.slice(n), R); if (step >= 12) { clearInterval(iv); t.textContent = real; el.classList.remove('decrypting'); } }, 60);
    });
    TPF.ui.set(ui);
  }
  /* symbol explainer popover */
  function explain(btn) {
    var old = document.getElementById('sym-pop'); if (old) old.remove();
    var s = btn.getAttribute('data-sym'); var p = document.createElement('div'); p.id = 'sym-pop'; p.className = 'sym-pop card'; p.setAttribute('role', 'dialog');
    p.innerHTML = '<p>' + TPF.esc(SYM[s] || (s + ': a symbol used on this card.')) + '</p><button type="button" class="btn sm" id="sym-close">OK</button>';
    btn.parentNode.appendChild(p); p.querySelector('#sym-close').onclick = function () { p.remove(); };
  }
  /* draggable ƒ math-tool popup (√, mod, n!) */
  function toolPop() {
    var old = document.getElementById('f-tools'); if (old) { old.remove(); return; }
    var p = document.createElement('div'); p.id = 'f-tools'; p.className = 'f-tools card'; p.setAttribute('role', 'dialog'); p.setAttribute('aria-label', 'Math tools');
    p.innerHTML = '<div class="f-drag drag" title="Drag me">ƒ MATH TOOLS · drag</div>' +
      '<div class="row"><span>√</span><input class="num" id="ft-sq" inputmode="decimal" value="2" aria-label="square root input"><b id="ft-sqo"></b></div>' +
      '<div class="row"><input class="num" id="ft-ma" inputmode="numeric" value="30031" aria-label="number"><span>mod</span><input class="num" id="ft-mb" inputmode="numeric" value="7" aria-label="modulus"><b id="ft-mo"></b></div>' +
      '<div class="row"><input class="num" id="ft-f" inputmode="numeric" value="6" aria-label="factorial input"><span>!</span><b id="ft-fo"></b></div>' +
      '<button type="button" class="btn sm" id="ft-close">Close</button>';
    document.body.appendChild(p);
    function upd() {
      var x = +p.querySelector('#ft-sq').value; p.querySelector('#ft-sqo').textContent = '= ' + (x >= 0 ? Math.sqrt(x).toFixed(6) : '—');
      var a = Math.round(+p.querySelector('#ft-ma').value), b = Math.round(+p.querySelector('#ft-mb').value); p.querySelector('#ft-mo').textContent = '= ' + (b > 0 ? ((a % b) + b) % b : '—');
      var n = Math.round(+p.querySelector('#ft-f').value), f = 1n; if (n >= 0 && n <= 30) { for (var i = 2; i <= n; i++) f *= BigInt(i); p.querySelector('#ft-fo').textContent = '= ' + f.toString(); } else p.querySelector('#ft-fo').textContent = '(0–30)';
    }
    p.addEventListener('input', upd); upd();
    p.querySelector('#ft-close').onclick = function () { p.remove(); };
    var h = p.querySelector('.f-drag'), d = null;
    h.addEventListener('pointerdown', function (e) { var b = p.getBoundingClientRect(); d = { x: e.clientX - b.left, y: e.clientY - b.top }; try { h.setPointerCapture(e.pointerId); } catch (er) { } });
    h.addEventListener('pointermove', function (e) { if (!d) return; var x = Math.max(0, Math.min(innerWidth - p.offsetWidth, e.clientX - d.x)), y = Math.max(0, Math.min(innerHeight - 60, e.clientY - d.y)); p.style.left = x + 'px'; p.style.top = y + 'px'; p.style.right = 'auto'; });
    h.addEventListener('pointerup', function () { d = null; });
  }
  function toolbar() {
    var m = TPF.scmode.get();
    return '<div class="row cx-bar"><div class="tool-seg" role="group" aria-label="CODEX depth"><button type="button" class="btn sm' + (m === 'lite' ? ' on' : '') + '" data-sc="lite" aria-pressed="' + (m === 'lite') + '">LITE CODEX</button><button type="button" class="btn sm' + (m === 'deep' ? ' on' : '') + '" data-sc="deep" aria-pressed="' + (m === 'deep') + '">DEEP CODEX</button></div><button type="button" class="btn sm" data-ftools aria-label="Open math tools">ƒ</button></div>';
  }
  function render(root, cards) {
    var m = TPF.scmode.get();
    root.innerHTML = toolbar() + '<div class="grid c2 cx-grid">' + cards.map(function (c) { return cardHTML(c, m); }).join('') + '</div>';
    root.querySelectorAll('[data-sc]').forEach(function (b) { b.onclick = function () { TPF.scmode.set(b.getAttribute('data-sc')); render(root, cards); }; });
    root.querySelector('[data-ftools]').onclick = toolPop;
    root.querySelectorAll('[data-sym]').forEach(function (b) { b.onclick = function () { explain(b); }; });
    decryptAnim(root);
  }
  TPF.deck = { render: render, audit: audit, cards: function () { return g.TPF_DECK || []; }, ALLOWED: ALLOWED };
})(window);
