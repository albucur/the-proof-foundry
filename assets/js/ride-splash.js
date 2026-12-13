/* IRIS ASKS · 2.5 s pure-Canvas splash: Sierpiński triangle, depth 1/3/5/7 per tier, indigo & gold. SKIP → / tap / Space / Enter / Esc. Reduced motion: one still frame. */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  TPF.splash = function (opts) {
    opts = opts || {}; var depth = opts.depth || 1, ms = opts.ms || 2500, title = opts.title || 'IRIS ASKS';
    return new Promise(function (resolve) {
      var wrap = document.createElement('div'); wrap.className = 'splash'; wrap.id = 'ride-splash'; wrap.setAttribute('role', 'dialog'); wrap.setAttribute('aria-label', title + ' splash');
      wrap.innerHTML = '<canvas id="splash-canvas" aria-hidden="true"></canvas><div class="splash-title"><div class="kicker">IRIS ASKS</div><div class="splash-name">' + TPF.esc(title) + '</div></div><button type="button" class="btn gold splash-skip" id="splash-skip">SKIP →</button>';
      document.body.appendChild(wrap);
      var cv = wrap.querySelector('canvas'), ctx = cv.getContext('2d'), done = false, raf = 0, t0 = performance.now();
      var reduce = g.matchMedia && g.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function size() { var r = Math.min(2, g.devicePixelRatio || 1); cv.width = Math.round(wrap.clientWidth * r); cv.height = Math.round(wrap.clientHeight * r); }
      function tri(x, y, s, d, lim) {
        if (d >= lim) { ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + s, y); ctx.lineTo(x + s / 2, y - s * 0.866); ctx.closePath(); ctx.fill(); ctx.stroke(); return; }
        var h = s / 2; tri(x, y, h, d + 1, lim); tri(x + h, y, h, d + 1, lim); tri(x + h / 2, y - h * 0.866, h, d + 1, lim);
      }
      function frame(now) {
        var p = reduce ? 1 : Math.min(1, (now - t0) / ms);
        ctx.fillStyle = '#1B2A4A'; ctx.fillRect(0, 0, cv.width, cv.height);
        var s = Math.min(cv.width * 0.8, cv.height * 0.9), x = (cv.width - s) / 2, y = cv.height * 0.5 + s * 0.38;
        var d = reduce ? depth : Math.min(depth, Math.floor(p * (depth + 1)));
        ctx.fillStyle = 'rgba(212,160,23,' + (0.35 + 0.55 * p) + ')'; ctx.strokeStyle = '#F6E7B0'; ctx.lineWidth = Math.max(1, cv.width / 900);
        tri(x, y, s, 0, d);
        if (!reduce && p < 1 && !done) raf = requestAnimationFrame(frame); else if (!done && !reduce) finish();
      }
      function finish() { if (done) return; done = true; cancelAnimationFrame(raf); document.removeEventListener('keydown', key); wrap.remove(); resolve(); }
      function key(e) { if (e.key === ' ' || e.key === 'Enter' || e.key === 'Escape') { e.preventDefault(); finish(); } }
      size(); g.addEventListener('resize', size, { once: true });
      wrap.addEventListener('click', finish); document.addEventListener('keydown', key);
      if (reduce) { frame(performance.now()); setTimeout(finish, ms); } else raf = requestAnimationFrame(frame);
      TPF.splash.skip = finish;
    });
  };
})(window);
