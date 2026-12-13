/* ALL TOYS & FORGE JOBS shortcut page */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function draw() {
    var S = TPF.store, el = document.getElementById('toys');
    el.innerHTML = '<h1>All Toys &amp; Forge Jobs</h1><p class="muted small">Jump straight into any toy or Forge Job. The Back button brings you right back here.</p>' +
      '<section class="grid c2">' + TPF.CH1.lessons.map(function (l) {
        var L = S.lesson(l.k), m = ['M1', 'M2', 'M3', 'M4'].map(function (x) { var o = L.toy[x] || {}; return '<span class="tag ' + (o.done ? 'green' : '') + '">' + x + (o.done ? ' ✓' : '') + '</span>'; }).join(' ');
        return '<article class="card"><div class="kicker">Lesson ' + l.code + ' · ' + TPF.esc(l.title) + '</div><h3>TOY · ' + TPF.esc(l.toy) + '</h3><p>' + m + '</p><a class="btn primary" href="chapters/ch1/f' + l.k + '/?from=toys#toy">' + TPF.icon('toy') + 'Open toy</a>' +
          '<h3 style="margin-top:14px">Forge Job · ' + TPF.esc(l.field) + '</h3><p>' + TPF.starsHTML(S.fieldStars(l.k)) + '</p><a class="btn" href="chapters/ch1/f' + l.k + '/?from=toys#field">' + TPF.icon('forge') + 'Open Forge Job</a></article>';
      }).join('') + '</section>';
  }
  TPF.ready(function () { draw(); TPF.restoreHere(); g.addEventListener('tpf:mode', draw); });
})(window);
