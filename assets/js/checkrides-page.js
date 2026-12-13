/* ALL CHECKRIDES shortcut page */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function draw() {
    var S = TPF.store, el = document.getElementById('rides');
    el.innerHTML = '<h1>All Checkrides</h1><p class="muted small">IRIS ASKS, tier by tier. The Back button brings you right back here.</p>' +
      '<section class="card"><div class="kicker">Chapter I · The Liar\'s Workshop</div><div class="grid c2 tier-grid">' + TPF.TIERS.map(function (t) {
        var open = TPF.req('ch1.ride.' + t.key), r = S.ride(t.key), cloak = t.cloaked && !open;
        return '<div class="card tier-card' + (cloak ? ' cloaked' : '') + '"><div class="row"><b>' + (cloak ? '▒▒▒ ▒▒▒▒' : t.name) + '</b>' + (r.passed ? '<span class="tag green">PASSED</span>' : '') + (r.perfect ? '<span class="tag gold">PERFECT</span>' : '') + '</div>' +
          '<p class="small">' + (cloak ? 'CLOAKED. Something sealed waits behind a perfect Theorem run.' : 'Pool ' + t.pool + ' · draw ' + t.draw + ' · pass ' + t.pass + (r.best != null ? ' · best ' + r.best + '/' + t.draw : '')) + '</p>' +
          (open ? '<a class="btn primary" href="chapters/ch1/ride.html?tier=' + t.key + '&from=checkrides">' + TPF.icon('ride') + 'START ' + t.name.toUpperCase() + '</a>' : '<button class="btn" type="button" disabled>LOCKED</button><p class="small muted">' + TPF.esc(TPF.REQ['ch1.ride.' + t.key].label) + '</p>') + '</div>';
      }).join('') + '</div></section>' +
      '<section class="card" style="margin-top:14px"><div class="kicker">Chapter 0</div><p class="small">Bench Check arrives in the next build.</p></section>';
  }
  TPF.ready(function () { draw(); TPF.restoreHere(); g.addEventListener('tpf:mode', draw); });
})(window);
