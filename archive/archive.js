/* MARGIN NOTES archive (index + single record) */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function gateText(r) { return 'Unlocks: ' + r.unlock_text.toLowerCase() + ' in Lesson I.' + r.lesson + '.'; }
  function list() {
    var el = document.getElementById('archive'); var R = g.TPF_RECORDS || [];
    var n = R.filter(function (r) { return TPF.store.recordOpen(r); }).length;
    el.innerHTML = '<h1>MARGIN NOTES</h1><p class="small muted">Cold cases, myths busted, bonus files and easter eggs. ' + n + ' of ' + R.length + ' open.</p>' +
      [1, 2, 3, 4].map(function (k) {
        return '<section class="card" style="margin:12px 0"><div class="kicker">Lesson I.' + k + '</div><div class="grid c2">' + R.filter(function (r) { return r.lesson === k; }).map(function (r) {
          var open = TPF.store.recordOpen(r);
          return '<div><span class="tag ' + (r.tag === 'EASTER EGG' ? 'gold' : r.tag === 'MYTH BUSTED' ? 'red' : '') + '">' + TPF.esc(r.tag) + '</span> ' + (open ? '<a class="btn sm" href="record.html?id=' + r.id + '">' + r.title + '</a>' : '<span class="small muted">🔒 ' + gateText(r) + '</span>') + '</div>';
        }).join('') + '</div></section>';
      }).join('');
  }
  function one() {
    var el = document.getElementById('record'); var id = TPF.q('id'); var r = (g.TPF_RECORDS || []).filter(function (x) { return x.id === id; })[0];
    var back = '<a class="btn" href="./?ret=1" id="rec-back">← Back to MARGIN NOTES</a>';
    if (!r) { el.innerHTML = '<h1>Not found</h1>' + back; return; }
    var open = TPF.store.recordOpen(r);
    el.innerHTML = '<article class="card" style="margin:16px 0"><span class="tag">' + TPF.esc(r.tag) + '</span><h1>' + r.title + '</h1>' + (open ? '<p>' + r.html + '</p>' : '<p class="muted">🔒 Locked. ' + gateText(r) + '</p>') +
      '<p class="small muted">Lesson I.' + r.lesson + ' · ' + TPF.esc(r.unlock_text) + '</p><div class="row">' + back + '<a class="btn" href="../chapters/ch1/f' + r.lesson + '/">Open Lesson I.' + r.lesson + '</a></div></article>';
  }
  TPF.ready(function () { var f = document.getElementById('record') ? one : list; f(); if (!document.getElementById('record')) TPF.restoreHere(); g.addEventListener('tpf:mode', f); });
})(window);
