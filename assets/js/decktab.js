/* The Proof Foundry · CODEX tab inside a lesson */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  TPF.deckTab = {
    mount: function (el, k) {
      var cards = (g.TPF_DECK || []).filter(function (c) { return c.sub === k; });
      el.innerHTML = '<div class="row"><h2 style="margin-right:auto">CODEX · Lesson I.' + k + '</h2><a class="btn sm" href="../../../deck/?from=ch1f' + k + '">' + TPF.icon('codex') + 'Open the full CODEX</a></div><div id="decktab-body"></div>';
      TPF.deck.render(el.querySelector('#decktab-body'), cards);
    }
  };
})(window);
