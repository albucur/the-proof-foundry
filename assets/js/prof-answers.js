/* The Proof Foundry · SHOW ANSWERS + PLUG THEM IN (Professor / Demo only). Reads window.TPF_QZ mission specs and drives the real test hooks. */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  function run(H, steps) {
    var last = null;
    steps.forEach(function (s) { var m = s[0], args = s.slice(1); if (typeof H[m] !== 'function') throw new Error('hook has no ' + m); last = H[m].apply(H, args); });
    return last;
  }
  function mount(box, kind) {
    if (!box) return;
    if (!TPF.isOpen() || !g.TPF_QZ || !g.TPF_QZ[kind]) { box.innerHTML = ''; return; }
    var spec = g.TPF_QZ[kind], L = g.TPF_LESSON;
    var list = kind === 'toy' ? Object.keys(spec.missions).map(function (id) { return '<li><b>' + id + '</b> · ' + TPF.esc(spec.missions[id].answer) + '</li>'; }).join('')
      : (L ? L.forge.tasks.map(function (t) { return '<li><b>Task ' + t.n + '</b> · ' + t.a + '</li>'; }).join('') : '');
    box.innerHTML = '<div class="answer-ribbon" role="region" aria-label="Professor answers"><span class="tag red">' + TPF.mode().toUpperCase() + '</span><b>' + (kind === 'toy' ? 'Toy' : 'Forge Job') + ' answers</b>' +
      '<button class="btn sm" type="button" data-ans="show" aria-expanded="false">SHOW ANSWERS</button><button class="btn sm gold" type="button" data-ans="plug">PLUG THEM IN</button><span class="small" data-ans="msg"></span>' +
      '<ol class="answer-list" data-ans="list" hidden>' + list + '</ol></div>';
    var ol = box.querySelector('[data-ans=list]'), msg = box.querySelector('[data-ans=msg]');
    box.querySelector('[data-ans=show]').onclick = function () { ol.hidden = !ol.hidden; this.setAttribute('aria-expanded', String(!ol.hidden)); };
    box.querySelector('[data-ans=plug]').onclick = function () {
      try {
        if (kind === 'toy') {
          var H = g[spec.hook]; if (!H) throw new Error('toy not ready');
          var done = [];
          Object.keys(spec.missions).forEach(function (id) { run(H, spec.missions[id].steps); if (H.mission(id).done) done.push(id); });
          msg.textContent = 'Plugged: ' + done.join(', ') + ' complete (read-only, nothing saved).';
        } else {
          var F = g.TPF_FIELD; if (!F) throw new Error('Forge Job not ready');
          Object.keys(spec.answers).forEach(function (id) { F.set(id, spec.answers[id]); });
          var r = F.check(); msg.textContent = 'Plugged: ' + r.stars + ' ★ (read-only, nothing saved).';
        }
      } catch (e) { msg.textContent = 'Could not plug: ' + e.message; }
    };
  }
  TPF.answers = { mount: mount, run: run };
})(window);
