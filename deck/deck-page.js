/* CODEX page: all Chapter I cards */
(function (g) {
  'use strict';
  var TPF = g.TPF, filt = 0;
  function draw() {
    var el = document.getElementById('deck'), cards = (g.TPF_DECK || []).filter(function (c) { return !filt || c.sub === filt; });
    var open = (g.TPF_DECK || []).filter(function (c) { return TPF.store.cardOpen(c); }).length;
    el.innerHTML = '<h1>CODEX</h1><p class="small muted">' + open + ' of ' + (g.TPF_DECK || []).length + ' Chapter I cards decrypted. Cards decrypt when their lesson\'s plate is vaulted.</p>' +
      '<div class="row lesson-filter">' + [0, 1, 2, 3, 4].map(function (k) { return '<button type="button" class="chip' + (filt === k ? ' on' : '') + '" data-f="' + k + '">' + (k ? 'Lesson I.' + k : 'All') + '</button>'; }).join('') + '</div><div id="deck-body"></div>';
    el.querySelectorAll('[data-f]').forEach(function (b) { b.onclick = function () { filt = +b.getAttribute('data-f'); draw(); }; });
    TPF.deck.render(el.querySelector('#deck-body'), cards);
  }
  TPF.pageStage = function () { return { filt: filt }; };
  TPF.ready(function () { var r = TPF.restoreHere(); if (r && r.stage) filt = r.stage.filt || 0; draw(); g.addEventListener('tpf:mode', draw); });
})(window);
