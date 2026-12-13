/* Admin console (Professor Mode only): progress, item bank with answers, badge audit, deep links. Never shows passcodes (none exist client-side). */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  function draw() {
    var el = document.getElementById('admin');
    if (TPF.mode() !== 'prof') {
      el.innerHTML = '<section class="card" style="margin:16px 0"><h1>Admin console</h1><p>Professor Mode is locked. Long-press the <b>build v1</b> label in the corner for 3 seconds, or:</p><button class="btn primary" type="button" id="adm-unlock">UNLOCK PROFESSOR MODE</button></section>';
      el.querySelector('#adm-unlock').onclick = function () { TPF.admin.ask('prof'); };
      return;
    }
    var S = TPF.store, D = g.TPF_RIDE_DATA;
    var prog = TPF.CH1.lessons.map(function (l) { var L = S.raw().ch1['f' + l.k]; return '<tr><td>' + l.code + '</td><td>' + ['M1', 'M2', 'M3', 'M4'].map(function (m) { var o = L.toy[m] || {}; return m + (o.done ? ' ✓' + (o.stars || 0) + '★' : ' ·'); }).join(' ') + '</td><td>' + (L.field || 0) + '★</td><td>' + (L.story || 0) + '/10</td></tr>'; }).join('');
    var bank = D.ITEMS.map(function (it) { var o = D.inst(it, 0); return '<tr><td>' + it.id + '</td><td>' + it.tier + '</td><td>' + it.fmt + '</td><td>' + (it.heavy ? 'heavy:1 ' : '') + (it.adv ? 'adv:1' : '') + '</td><td><code>' + TPF.esc(JSON.stringify(o.answer)) + '</code></td></tr>'; }).join('');
    var badges = (g.TPF_DECK || []).map(function (c) { return '<tr><td>' + c.id + '</td><td>' + c.kind + '</td><td>' + (c.badges.join(', ') || '—') + '</td><td>' + (TPF.deck.audit(c).length === c.badges.length ? 'OK' : 'STRIPPED') + '</td></tr>'; }).join('');
    el.innerHTML = '<h1>Admin console</h1><p class="small muted">Professor Mode · read-only. Progress shown is the learner\'s saved data on this device.</p>' +
      '<section class="card"><h2>Progress (tpf.v1)</h2><table class="log"><thead><tr><th>Lesson</th><th>Toy missions</th><th>Forge Job</th><th>Story</th></tr></thead><tbody>' + prog + '</tbody></table>' +
      '<p class="small">Checkrides: ' + ['T1', 'T2', 'T3', 'T4'].map(function (t) { var r = S.raw().ride[t] || {}; return t + ' ' + (r.passed ? 'passed' : '—') + (r.perfect ? ' (perfect)' : ''); }).join(' · ') + ' · cups ' + S.raw().cups.length + ' · Bench hook (tpf.bench.v1): ' + (S.bench() ? 'present' : 'empty (Ch 0 next build)') + '</p>' +
      '<div class="row"><button class="btn" type="button" id="adm-code">SHOW SAVE CODE</button></div><textarea id="adm-out" rows="3" hidden readonly></textarea></section>' +
      '<section class="card" style="margin-top:12px"><h2>IRIS ASKS item bank (seed 0)</h2><div class="scroll-x"><table class="log"><thead><tr><th>ID</th><th>Tier</th><th>Format</th><th>Flags</th><th>Answer</th></tr></thead><tbody>' + bank + '</tbody></table></div></section>' +
      '<section class="card" style="margin-top:12px"><h2>CODEX badge audit</h2><table class="log"><thead><tr><th>Card</th><th>Kind</th><th>Badges</th><th>Audit</th></tr></thead><tbody>' + badges + '</tbody></table></section>' +
      '<section class="card" style="margin-top:12px"><h2>Deep links</h2><div class="row">' + [1, 2, 3, 4].map(function (k) { return ['story', 'toy', 'code', 'field', 'log'].map(function (h) { return '<a class="btn sm" href="../chapters/ch1/f' + k + '/#' + h + '">I.' + k + ' #' + h + '</a>'; }).join(''); }).join('') + '<a class="btn sm" href="../chapters/ch1/ride.html?tier=T4">The Book</a></div></section>';
    el.querySelector('#adm-code').onclick = function () { var t = el.querySelector('#adm-out'); t.hidden = false; t.value = TPF.save.encode(S.raw()); };
  }
  TPF.ready(function () { draw(); g.addEventListener('tpf:mode', draw); });
})(window);
