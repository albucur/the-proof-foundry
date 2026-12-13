/* The Proof Foundry · Hub: THE VAULT */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function vaultSVG() {
    var S = TPF.store, V = g.TPF_VAULT, stamp = S.ridePassed('T3');
    var s = '<svg class="vault-svg" viewBox="0 0 900 640" role="img" aria-labelledby="vault-t vault-d"><title id="vault-t">The Vault: cross-section</title><desc id="vault-d">Nine brass shelves. Shelf I holds ' + S.lessonsDone() + ' of 4 plates.</desc>' +
      '<defs><linearGradient id="vg-gold" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6E7B0"/><stop offset=".55" stop-color="#D4A017"/><stop offset="1" stop-color="#B8860B"/></linearGradient>' +
      '<linearGradient id="vg-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22355C"/><stop offset="1" stop-color="#1B2A4A"/></linearGradient></defs>' +
      '<path d="M60 120 Q450 -40 840 120 Z" fill="#33508A" stroke="#D4A017" stroke-width="5"/>' +
      [140, 230, 320, 450, 580, 670, 760].map(function (x, i) { return '<circle cx="' + x + '" cy="' + (70 + (i % 3) * 14) + '" r="' + (2 + i % 2) + '" fill="#F4F6FB"/>'; }).join('') +
      '<rect x="60" y="120" width="780" height="505" rx="18" fill="url(#vg-wall)" stroke="#D4A017" stroke-width="5"/>';
    TPF.SHELVES.forEach(function (sh, i) {
      var y = 140 + i * 53, live = sh.live;
      s += '<g class="shelf' + (live ? ' live' : ' locked') + '" data-shelf="' + sh.n + '">';
      s += '<rect x="80" y="' + (y + 34) + '" width="740" height="10" rx="3" fill="' + (live ? '#D4A017' : '#7d6a3a') + '"/>';
      s += '<text x="96" y="' + (y + 26) + '" font-size="19" font-weight="800" fill="' + (live ? '#F6E7B0' : '#9aa6c2') + '" font-family="Georgia,serif">' + sh.roman + '</text>';
      s += '<text x="140" y="' + (y + 26) + '" font-size="16" fill="' + (live ? '#F4F6FB' : '#8d99b6') + '">' + TPF.esc(sh.title) + (live ? '' : ' · coming') + '</text>';
      if (live) {
        V.plates.forEach(function (p, j) {
          var on = S.lessonDone(p.lesson), x = 430 + j * 92;
          s += '<g class="plate' + (on ? ' on' : '') + '" data-plate="' + p.lesson + '"><title>Plate I.' + p.lesson + ' · ' + TPF.esc(p.title) + (on ? ' · THEOREM VAULTED' : ' · sealed') + '</title><rect x="' + x + '" y="' + (y + 4) + '" width="84" height="30" rx="5" fill="' + (on ? 'url(#vg-gold)' : '#3a4d78') + '" stroke="' + (on ? '#fff3c4' : '#5f72a0') + '" stroke-width="2"/>' +
            '<text x="' + (x + 42) + '" y="' + (y + 24) + '" text-anchor="middle" font-size="13" font-weight="800" fill="' + (on ? '#1B2A4A' : '#9aa6c2') + '">' + (on ? 'I.' + p.lesson + ' ✓' : 'I.' + p.lesson) + '</text></g>';
        });
        if (stamp) s += '<g class="stamp"><rect x="770" y="' + (y + 2) + '" width="62" height="34" rx="6" fill="none" stroke="#9be7b0" stroke-width="3" transform="rotate(-6 800 ' + (y + 18) + ')"/><text x="801" y="' + (y + 18) + '" text-anchor="middle" font-size="9" font-weight="900" fill="#9be7b0" transform="rotate(-6 800 ' + (y + 18) + ')">UNBREAKABLE</text><text x="801" y="' + (y + 31) + '" text-anchor="middle" font-size="12" font-weight="900" fill="#9be7b0" transform="rotate(-6 800 ' + (y + 30) + ')">✓</text></g>';
      } else {
        s += '<g transform="translate(780 ' + (y + 8) + ')"><rect x="0" y="8" width="20" height="16" rx="3" fill="#8d99b6"/><path d="M4 8 v-4 a6 6 0 0 1 12 0 v4" fill="none" stroke="#8d99b6" stroke-width="3"/></g>';
      }
      s += '</g>';
    });
    return s + '</svg>';
  }
  function scrapHeap() {
    var got = TPF.store.pins(); var V = g.TPF_VAULT;
    return V.pins.map(function (p) {
      var on = got.indexOf(p.n) >= 0 || TPF.isOpen();
      return '<div class="pin-card' + (on ? ' on' : '') + '" data-pin="' + p.n + '"><span class="pin-head" aria-hidden="true"></span><div class="kicker">PIN #' + p.n + '</div>' +
        (on ? '<p class="claim"><s><span data-tex="' + TPF.esc(p.tex_claim) + '"></span></s></p><p class="killer"><span class="tag red">KILLER</span> <span data-tex="' + TPF.esc(p.tex_killer) + '"></span></p>' : '<p class="claim muted">??? · not yet broken</p><p class="small muted">Lesson I.' + p.lesson + '</p>') + '</div>';
    }).join('');
  }
  function lessonsList() {
    return TPF.CH1.lessons.map(function (l) {
      var d = TPF.store.lessonDone(l.k);
      return '<li><a class="btn' + (d ? '' : ' ghost') + '" href="chapters/ch1/f' + l.k + '/">' + TPF.icon('story') + (d ? '✓ ' : '') + l.code + ' · ' + TPF.esc(l.title) + '</a></li>';
    }).join('');
  }
  function rideRow() {
    return TPF.TIERS.map(function (t) {
      var open = TPF.req('ch1.ride.' + t.key), r = TPF.store.ride(t.key); var cloak = t.cloaked && !open;
      return '<li class="small">' + (cloak ? '<span class="tag">CLOAKED</span> ▒▒▒▒▒▒' : '<b>' + t.name + '</b> · ' + (r.passed ? '<span class="tag green">PASSED</span>' : open ? 'open' : 'locked')) + '</li>';
    }).join('');
  }
  function draw() {
    var S = TPF.store, n = S.lessonsDone();
    var el = document.getElementById('hub');
    el.innerHTML =
      '<section class="hub-hero"><div class="hero-text"><div class="kicker">THE VAULT · ' + TPF.BUILD + '</div><h1>The Proof Foundry</h1><p>Patterns lie. Only proof survives. Break the Pattern-Jumper\'s laws, pin the wreckage to the Scrap Heap, and vault what can\'t be broken.</p>' +
      '<p class="vault-status"><b id="vault-count">' + n + ' of 4</b> plates on Shelf I · <b>' + S.pins().length + ' of 6</b> pins on the Scrap Heap' + (S.ridePassed('T3') ? ' · <span class="tag green">UNBREAKABLE ✓</span>' : '') + '</p>' +
      '<div class="row"><a class="btn primary" href="chapters/ch1/' + (n < 4 ? 'f' + (n + 1) + '/' : '') + '">' + TPF.icon('vault') + (n ? 'CONTINUE SHELF I' : 'ENTER SHELF I') + '</a><a class="btn" href="chapters/ch1/ride.html">' + TPF.icon('ride') + 'IRIS ASKS</a></div></div>' +
      '<div class="hero-vault card indigo">' + vaultSVG() + '<div class="plate-info small" id="plate-info" role="status">Tap a plate on Shelf I.</div></div></section>' +
      '<section class="grid c3 hub-tiles">' +
      '<article class="card tile-ch1"><div class="kicker">Shelf I · Chapter I</div><h2>The Liar\'s Workshop</h2><p class="small">Contradiction &amp; Invariants · 4 lessons · 4 toys · 4 Forge Jobs · 19 CODEX cards</p><ul class="plain-list">' + lessonsList() + '</ul><a class="btn primary" href="chapters/ch1/">' + TPF.icon('vault') + 'Chapter I overview</a></article>' +
      '<article class="card tile-bench"><div class="kicker">Chapter 0 · coming next</div><h2>Bench Check</h2><p class="small">Nine quick instruments calibrate the bench to where you are right now: no grades, just a starting point. Arrives in the next build; your Shelf I progress carries over.</p>' +
      '<div class="row"><button class="btn" type="button" disabled>' + TPF.icon('cog') + 'CALIBRATE THE BENCH</button><a class="btn" href="chapters/ch1/">' + TPF.icon('vault') + 'SKIP TO SHELF I</a></div></article>' +
      '<article class="card tile-ride"><div class="kicker">Chapter I checkride</div><h2>IRIS ASKS</h2><p class="small">Sketch → Workbench → Theorem → The Book. Pass Theorem to stamp Shelf I UNBREAKABLE.</p><ul class="plain-list">' + rideRow() + '</ul><a class="btn primary" href="checkrides.html">' + TPF.icon('ride') + 'ALL CHECKRIDES</a></article></section>' +
      '<section class="scrap card"><div class="row"><h2 style="margin-right:auto">The Scrap Heap</h2><span class="small muted">Broken conjectures, pinned with their killers</span></div><div class="pin-wall">' + scrapHeap() + '</div></section>' +
      '<p class="foot">The Proof Foundry · for Avram · by Alex Bucur · ' + TPF.BUILD + ' · works offline once loaded</p>';
    el.querySelectorAll('[data-plate]').forEach(function (p) {
      p.addEventListener('click', function () { var k = +p.getAttribute('data-plate'); var pl = g.TPF_VAULT.plates[k - 1]; var on = TPF.store.lessonDone(k); document.getElementById('plate-info').innerHTML = '<b>Plate I.' + k + ' · ' + TPF.esc(pl.title) + '</b> · ' + (on ? 'THEOREM VAULTED: ' + pl.stmt_html : 'sealed · <a href="chapters/ch1/f' + k + '/">open Lesson I.' + k + '</a>'); });
    });
    var sh = el.querySelector('[data-shelf="1"]'); if (sh) sh.addEventListener('dblclick', function () { location.href = 'chapters/ch1/'; });
  }
  TPF.ready(function () { draw(); g.addEventListener('tpf:mode', draw); g.addEventListener('tpf:store', draw); });
})(window);
