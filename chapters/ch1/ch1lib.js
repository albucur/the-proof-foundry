/* The Proof Foundry · Chapter I lesson engine: tabs, STORY, TOY frame, CODEX tab, Forge Job framework, PROOF LOG */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var esc = function (s) { return TPF.esc(s); };
  /* ---------- seeded RNG ---------- */
  TPF.rng = function (seed) { var a = (seed >>> 0) || 1; return function () { a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  TPF.shuffle = function (arr, R) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(R() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; };
  /* ---------- drag & drop with tap fallback (touch-action:none on drag controls) ---------- */
  TPF.dnd = function (root, opts) {
    var drag = null, sel = null;
    function zoneAt(x, y) { var el = document.elementFromPoint(x, y); return el && el.closest ? el.closest('[data-drop]') : null; }
    root.addEventListener('pointerdown', function (e) {
      var src = e.target.closest('[data-drag]'); if (!src || !root.contains(src)) return;
      drag = { src: src, x: e.clientX, y: e.clientY, moved: false, ghost: null, id: e.pointerId };
      try { src.setPointerCapture(e.pointerId); } catch (er) { }
    });
    root.addEventListener('pointermove', function (e) {
      if (!drag) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) > 8) { drag.moved = true; drag.ghost = drag.src.cloneNode(true); drag.ghost.style.cssText = 'position:fixed;pointer-events:none;z-index:300;opacity:.9;left:0;top:0;max-width:80vw'; document.body.appendChild(drag.ghost); }
      if (drag.moved) { drag.ghost.style.transform = 'translate(' + (e.clientX - 20) + 'px,' + (e.clientY - 20) + 'px)'; e.preventDefault(); }
    });
    function end(e) {
      if (!drag) return; var d = drag; drag = null;
      if (d.ghost) d.ghost.remove();
      if (d.moved) { var z = zoneAt(e.clientX, e.clientY); if (z && root.contains(z)) opts.drop(d.src.getAttribute('data-drag'), z.getAttribute('data-drop'), z); clearSel(); }
      else { /* tap-select */ if (sel === d.src) { clearSel(); } else { clearSel(); sel = d.src; sel.classList.add('selected'); if (opts.select) opts.select(sel.getAttribute('data-drag')); } }
    }
    root.addEventListener('pointerup', end); root.addEventListener('pointercancel', function () { if (drag && drag.ghost) drag.ghost.remove(); drag = null; });
    root.addEventListener('click', function (e) {
      var z = e.target.closest('[data-drop]'); if (!z || !sel || !root.contains(z)) return;
      if (e.target.closest('[data-drag]') && !z.hasAttribute('data-drop-onitem')) return;
      var v = sel.getAttribute('data-drag'); clearSel(); opts.drop(v, z.getAttribute('data-drop'), z);
    });
    function clearSel() { if (sel) sel.classList.remove('selected'); sel = null; }
    return { clear: clearSel, selected: function () { return sel && sel.getAttribute('data-drag'); } };
  };
  /* ---------- sentence builder (snapped tiles; not multiple choice) ---------- */
  TPF.tiles = function (el, spec, onChange) {
    // spec: {id, bank:[{id,t}], answer:[ids]}
    var chosen = [];
    var R = TPF.rng(spec.seed || 7);
    var bank = TPF.shuffle(spec.bank, R);
    function draw() {
      el.innerHTML = '<div class="kicker">Build the sentence: tap tiles in order (tap a placed tile to send it back)</div>' +
        '<div class="tiles answer" data-tiles-answer="' + spec.id + '">' + (chosen.length ? chosen.map(function (id) { var t = spec.bank.find(function (b) { return b.id === id; }); return '<button type="button" class="tile" data-tid="' + id + '">' + t.t + '</button>'; }).join('') : '<span class="muted small" style="padding:10px">(empty)</span>') + '</div>' +
        '<div class="tiles" style="margin-top:6px">' + bank.filter(function (b) { return chosen.indexOf(b.id) < 0; }).map(function (b) { return '<button type="button" class="tile bank" data-tid="' + b.id + '">' + b.t + '</button>'; }).join('') + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tid]'); if (!b) return; var id = b.getAttribute('data-tid');
      var i = chosen.indexOf(id); if (i >= 0) chosen.splice(i, 1); else chosen.push(id);
      draw(); if (onChange) onChange(chosen.slice());
    });
    draw();
    return { get: function () { return chosen.slice(); }, set: function (ids) { chosen = ids.slice(); draw(); if (onChange) onChange(chosen.slice()); }, ok: function () { return JSON.stringify(chosen) === JSON.stringify(spec.answer); } };
  };
  /* ---------- expression entry with √ / π / fraction keypad ---------- */
  TPF.evalExpr = function (s) {
    s = String(s || '').trim(); if (!s) return NaN;
    var t = s.replace(/\s+/g, '').replace(/,/g, '').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/−/g, '-').replace(/π/g, '(PI)').replace(/\^/g, '**');
    t = t.replace(/√\(/g, 'SQ(').replace(/√(\d+(?:\.\d+)?)/g, 'SQ($1)');
    t = t.replace(/(\d|\))(SQ|\(PI\)|\()/g, '$1*$2');
    if (/[^0-9+\-*/().SQPI]/.test(t)) return NaN;
    try { return Function('SQ', 'PI', '"use strict";return (' + t + ');')(Math.sqrt, Math.PI); } catch (e) { return NaN; }
  };
  TPF.keypad = function (input) {
    var k = document.createElement('div'); k.className = 'keypad';
    ['7', '8', '9', '√', 'π', '⌫', '4', '5', '6', '/', '×', '(', '1', '2', '3', '−', '+', ')', '0', '.', '^', ',', 'CLR', '→'].forEach(function (c) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'btn sm'; b.textContent = c; b.setAttribute('data-key', c);
      b.onclick = function () { var v = input.value; if (c === '⌫') input.value = v.slice(0, -1); else if (c === 'CLR') input.value = ''; else if (c === '→') { input.dispatchEvent(new Event('change')); return; } else input.value = v + c; input.dispatchEvent(new Event('input')); };
      k.appendChild(b);
    });
    return k;
  };
  TPF.numOK = function (val, ans, tol) {
    if (Array.isArray(ans)) return ans.some(function (a) { return TPF.numOK(val, a, tol); });
    if (typeof ans === 'string' && !/^[-0-9.,]+$/.test(ans)) { // exact expression, e.g. "70√2"
      var nv = String(val).replace(/\s+/g, '').replace(/\*/g, '×'); var na = ans.replace(/\s+/g, '');
      if (nv === na) return true; var x = TPF.evalExpr(val), y = TPF.evalExpr(ans);
      return isFinite(x) && Math.abs(x - y) < 1e-9 && /√|π|\//.test(String(val));
    }
    var v = TPF.evalExpr(val); var a = typeof ans === 'number' ? ans : TPF.evalExpr(ans);
    if (!isFinite(v)) return false; return Math.abs(v - a) <= (tol || 1e-9);
  };

  /* ---------- lesson page ---------- */
  var L = null, K = 0;
  var TABS = [['story', 'STORY', 'story'], ['toy', 'TOY', 'toy'], ['code', 'CODEX', 'codex'], ['field', 'Forge Job', 'forge'], ['log', 'PROOF LOG', 'log']];
  var current = 'story', storyIdx = 0;
  TPF.pageStage = function () { return { tab: current, panel: storyIdx }; };
  function plateState() { return TPF.store.lessonDone(K); }
  function hero() {
    var done = plateState();
    var prev = K > 1 ? '<a class="btn sm" href="../f' + (K - 1) + '/" aria-label="Lesson I.' + (K - 1) + '">' + TPF.icon('back') + '<span class="lbl">I.' + (K - 1) + '</span></a>' : '';
    var next = K < 4 ? '<a class="btn sm" href="../f' + (K + 1) + '/" aria-label="Lesson I.' + (K + 1) + '"><span class="lbl">I.' + (K + 1) + '</span>' + TPF.icon('next') + '</a>' : '<a class="btn sm gold" href="../ride.html?from=ch1f4">' + TPF.icon('ride') + '<span class="lbl">IRIS ASKS</span></a>';
    return '<div class="hero-row"><span class="tag ' + (done ? 'gold' : '') + '" id="plate-tag">' + (done ? 'THEOREM VAULTED · ' + esc(L.plate.title) : 'Plate I.' + K + ' · not yet vaulted') + '</span><span class="grow"></span>' + prev + next + '</div>' +
      '<p class="hook small">' + L.hook + '</p>';
  }
  function tabsHTML() {
    return '<nav class="tabbar" role="tablist" aria-label="Lesson sections">' + TABS.map(function (t) {
      return '<a role="tab" class="tab" id="tab-' + t[0] + '" href="#' + t[0] + '" aria-controls="pane-' + t[0] + '" data-noremember>' + TPF.icon(t[2]) + '<span class="lbl">' + t[1] + '</span></a>';
    }).join('') + '</nav>';
  }
  function show(tab, noScroll) {
    if (!TABS.some(function (t) { return t[0] === tab; })) tab = 'story';
    current = tab;
    TABS.forEach(function (t) {
      var p = document.getElementById('pane-' + t[0]), b = document.getElementById('tab-' + t[0]);
      if (p) p.hidden = t[0] !== tab; if (b) { b.setAttribute('aria-selected', t[0] === tab ? 'true' : 'false'); b.classList.toggle('on', t[0] === tab); }
    });
    if (tab === 'toy') mountToy(); if (tab === 'field') mountField(); if (tab === 'code') mountCodex(); if (tab === 'log') drawLog();
    var hw = document.getElementById('lesson-hero-wrap'); if (hw) hw.hidden = (tab === 'story');
    if (!noScroll) { var hb = document.getElementById('topbar'), hh = hb ? hb.offsetHeight : 0; if (g.scrollY > hh) g.scrollTo(0, hh); }
  }
  /* STORY */
  var SPK = { n: 'CONSOLE', a: 'AVRAM', v: 'IRIS', f: 'KIT' };
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function drawStory(focus) {
    var el = document.getElementById('pane-story'); var p = L.panels[storyIdx]; var N = L.panels.length;
    var legend = (p.id === 'ch1/f3/p9'), hist = (p.sheet !== 'LAB');
    var last = storyIdx >= N - 1;
    el.innerHTML = '<div class="story"><div class="story-main">' +
      '<figure class="panel-fig"><div class="panel-img"><img id="panel-img" src="../../../' + p.img + '" alt="' + esc(p.alt) + '" width="576" height="432" decoding="async">' +
      '<span class="panel-chip' + (hist ? ' hist-tag' : '') + '">' + esc(L.code) + ' P' + pad2(p.n || storyIdx + 1) + ' · ' + esc(p.sheet) + '</span>' + (legend ? '<span class="legend-stamp">LEGEND</span>' : '') +
      (p.cup ? '<button type="button" class="cup-btn hold" id="coffee-cup" aria-label="A tiny coffee cup on a high ledge">☕</button>' : '') + '</div></figure>' +
      '<div class="story-nav"><button class="nav-sq" type="button" id="story-prev" aria-label="Previous panel"' + (storyIdx ? '' : ' disabled') + '>' + TPF.icon('back') + '</button>' +
      '<div class="dots" role="group" aria-label="Panels">' + L.panels.map(function (q, i) { return '<button type="button" class="dot' + (i === storyIdx ? ' on' : '') + '" data-i="' + i + '" aria-label="Panel ' + (i + 1) + '"' + (i === storyIdx ? ' aria-current="true"' : '') + '></button>'; }).join('') + '</div>' +
      (last ? '<a class="nav-sq fill" href="#toy" id="story-to-toy" data-noremember aria-label="To the TOY">' + TPF.icon('toy') + '</a>' : '<button class="nav-sq fill" type="button" id="story-next" aria-label="Next panel">' + TPF.icon('next') + '</button>') + '</div>' +
      '<div class="story-count" id="story-count" aria-live="polite">' + (storyIdx + 1) + ' / ' + N + '</div></div>' +
      '<div class="story-caps" role="group" aria-label="Dialogue">' + p.caps.map(function (c) { return '<p class="cap cap-' + c.s + '"><b>' + SPK[c.s] + '</b> ' + esc(c.t) + '</p>'; }).join('') + '</div></div>';
    el.querySelector('#story-prev').onclick = function () { go(storyIdx - 1, '#story-prev'); };
    var nx = el.querySelector('#story-next'); if (nx) nx.onclick = function () { go(storyIdx + 1, '#story-next'); };
    el.querySelectorAll('.dot').forEach(function (d) { d.onclick = function () { var i = +d.getAttribute('data-i'); go(i, '.dot[data-i="' + i + '"]'); }; });
    var cup = el.querySelector('#coffee-cup'); if (cup) cup.onclick = function () { TPF.store.cup(p.id); cup.classList.add('found'); toast('☕ Coffee cup ' + TPF.store.raw().cups.length + ' of 9 found. MARGIN NOTES updated.'); };
    var pi = el.querySelector('.panel-img'), sx = null, sy = null;
    pi.addEventListener('touchstart', function (e) { var t = e.touches[0]; sx = t.clientX; sy = t.clientY; }, { passive: true });
    pi.addEventListener('touchend', function (e) {
      if (sx == null) return; var t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > 2 * Math.abs(dy)) go(storyIdx + (dx < 0 ? 1 : -1));
    }, { passive: true });
    if (focus) { var fb = el.querySelector(focus); if (fb && !fb.disabled) fb.focus({ preventScroll: true }); }
    TPF.store.storySeen(K, storyIdx + 1);
  }
  function go(i, focus) { var j = Math.max(0, Math.min(L.panels.length - 1, i)); if (j === storyIdx && !focus) return; storyIdx = j; drawStory(focus); }
  function toast(t) { var d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(function () { d.remove(); }, 3200); }
  TPF.toast = toast;
  /* TOY frame */
  var toyMounted = false;
  function missionCards() {
    return L.toy.missions.map(function (m) {
      var st = TPF.store.lesson(K).toy[m.id] || {}; var open = TPF.isOpen() || st.done;
      return '<div class="mission card' + (st.done ? ' done' : '') + '" id="mcard-' + m.id + '"><div class="row"><b class="tag' + (st.done ? ' green' : '') + '">' + m.id + (m.id === 'M4' ? ' · STRETCH' : '') + '</b>' + TPF.starsHTML(st.stars || 0) + (st.done ? '<span class="small">✓ done' + (st.moves != null ? ' · ' + st.moves + ' moves' : '') + '</span>' : '') + '</div>' +
        '<div class="small">' + m.task + '</div>' + (open ? '<div class="small target"><b>Target:</b> ' + m.target + '</div>' : '') + '</div>';
    }).join('');
  }
  function drawMissions() { var m = document.getElementById('toy-missions'); if (m) { m.innerHTML = missionCards(); } }
  TPF.toyApi = {
    win: function (id, res) {
      var was = TPF.store.missionDone(K, id); TPF.store.mission(K, id, res || {}); drawMissions(); refreshHero();
      if (!was) toast(id + ' complete · ' + '★★★'.slice(0, res.stars || 1));
      if (!was && TPF.store.lessonDone(K) && ['M1', 'M2', 'M3'].indexOf(id) >= 0) setTimeout(function () { toast('THEOREM VAULTED · ' + L.plate.title); }, 400);
    },
    lesson: function () { return K; }
  };
  function refreshHero() { var w = document.getElementById('lesson-hero-wrap'); if (w) { w.innerHTML = hero(); if (TPF.math) TPF.math.render(w); } }
  function mountToy() {
    if (toyMounted) { drawMissions(); return; }
    toyMounted = true;
    var el = document.getElementById('pane-toy');
    el.innerHTML = '<div id="toy-ribbon"></div><div class="toy-head"><h2>' + L.toy.name + '</h2><p class="small muted">' + L.toy.goal + '</p></div>' +
      '<div class="toy-layout"><div class="toy-stage card" id="toy-stage"></div><aside class="toy-side"><div id="toy-missions">' + missionCards() + '</div>' +
      '<details class="card small"><summary class="btn ghost sm">How the toy scores</summary><p>' + L.toy.par + '</p><p><b>Failure that teaches:</b> ' + L.toy.failure + '</p></details></aside></div>';
    if (g.TPF_TOYDEF) g.TPF_TOYDEF.mount(document.getElementById('toy-stage'), TPF.toyApi);
    if (TPF.answers) TPF.answers.mount(document.getElementById('toy-ribbon'), 'toy');
  }
  /* Forge Job framework */
  var fieldMounted = false;
  TPF.forge = function (el, def) {
    var vals = {}, tileW = {}, tapW = {}, graded = {};
    var ids = [];
    el.innerHTML = '<div class="forge-head"><div class="kicker">Forge Job · ' + esc(L.forge.time) + ' · no multiple choice</div><h2>' + esc(L.forge.title) + '</h2>' +
      '<p>' + L.forge.setting + '</p><p class="small muted"><b>Inputs:</b> ' + L.forge.inputs + '</p></div><div id="forge-visual"></div><div id="forge-tasks"></div>' +
      '<div class="row"><button class="btn primary" type="button" id="forge-check">' + TPF.icon('check') + 'CHECK MY WORK</button><span id="forge-stars">' + TPF.starsHTML(TPF.store.fieldStars(K)) + '</span></div>' +
      '<div class="feedback info" id="forge-msg" role="status">Scoring: ' + L.forge.scoring + '</div>';
    if (def.visual) def.visual(el.querySelector('#forge-visual'));
    var box = el.querySelector('#forge-tasks');
    def.tasks.forEach(function (t, ti) {
      var c = document.createElement('div'); c.className = 'card task'; c.id = 'task-' + t.n;
      c.innerHTML = '<div class="row"><span class="tag">Task ' + t.n + '</span></div><p>' + (t.q || L.forge.tasks[ti].q) + '</p>';
      (t.inputs || []).forEach(function (f) {
        ids.push(f.id);
        var w = document.createElement('label'); w.className = 'field-in';
        w.innerHTML = '<span>' + f.label + '</span> <input type="text" inputmode="' + (f.kind === 'expr' ? 'text' : 'decimal') + '" class="num" id="in-' + f.id + '" autocomplete="off" aria-label="' + esc(f.aria || f.label.replace(/<[^>]+>/g, '')) + '">' + (f.unit ? ' <span>' + f.unit + '</span>' : '');
        c.appendChild(w);
        var inp = w.querySelector('input'); inp.addEventListener('input', function () { vals[f.id] = inp.value; inp.classList.remove('ok', 'bad'); });
        if (f.kind === 'expr') { var kp = TPF.keypad(inp); kp.style.margin = '6px 0'; c.appendChild(kp); }
      });
      if (t.tiles) { ids.push(t.tiles.id); var d = document.createElement('div'); d.className = 'tiles-wrap'; c.appendChild(d); tileW[t.tiles.id] = TPF.tiles(d, t.tiles); }
      if (t.tap) {
        ids.push(t.tap.id); var tp = document.createElement('div'); tp.className = 'tap-lines'; tp.setAttribute('data-tap', t.tap.id);
        tp.innerHTML = '<div class="kicker">' + (t.tap.label || 'Tap the exact line') + '</div>' + t.tap.lines.map(function (ln, i) { return '<button type="button" class="chip line" data-li="' + i + '">' + ln + '</button>'; }).join('');
        tapW[t.tap.id] = null;
        tp.addEventListener('click', function (e) { var b = e.target.closest('[data-li]'); if (!b) return; tapW[t.tap.id] = +b.getAttribute('data-li'); tp.querySelectorAll('.line').forEach(function (x) { x.classList.toggle('on', x === b); }); });
        c.appendChild(tp);
      }
      if (t.custom) { ids.push(t.custom.id); t.custom.mount(c); }
      box.appendChild(c);
    });
    function value(id) {
      if (tileW[id]) return tileW[id].get();
      if (id in tapW) return tapW[id];
      var cu = def.tasks.map(function (t) { return t.custom; }).filter(function (x) { return x && x.id === id; })[0]; if (cu) return cu.get();
      return vals[id];
    }
    function grade() {
      graded = {};
      def.tasks.forEach(function (t) {
        (t.inputs || []).forEach(function (f) { var ok = TPF.numOK(vals[f.id], f.answer, f.tol); graded[f.id] = ok; var inp = document.getElementById('in-' + f.id); if (inp && vals[f.id] != null && vals[f.id] !== '') { inp.classList.toggle('ok', ok); inp.classList.toggle('bad', !ok); } });
        if (t.tiles) graded[t.tiles.id] = tileW[t.tiles.id].ok();
        if (t.tap) graded[t.tap.id] = tapW[t.tap.id] === t.tap.answer;
        if (t.custom) graded[t.custom.id] = t.custom.ok();
      });
      var stars = 0;
      for (var s = 0; s < def.stars.length; s++) { if (def.stars[s].every(function (id) { return graded[id]; })) stars = s + 1; else break; }
      return stars;
    }
    function check() {
      var stars = grade(); var msg = el.querySelector('#forge-msg');
      var wrong = Object.keys(graded).filter(function (k) { return !graded[k]; });
      if (stars > 0) TPF.store.field(K, stars);
      el.querySelector('#forge-stars').innerHTML = TPF.starsHTML(Math.max(stars, TPF.store.fieldStars(K)));
      msg.className = 'feedback ' + (stars ? 'ok' : 'bad');
      msg.innerHTML = stars ? ('Job scored ' + '★★★'.slice(0, stars) + (stars < 3 ? ' · next star needs: ' + def.stars[stars].filter(function (id) { return !graded[id]; }).map(function (id) { return def.labels && def.labels[id] || id; }).join(', ') : ' · the customer signs off.')) : ('Not yet: check ' + wrong.slice(0, 4).map(function (id) { return def.labels && def.labels[id] || id; }).join(', ') + (def.hint ? '. ' + def.hint : ''));
      return { stars: stars, graded: graded };
    }
    el.querySelector('#forge-check').onclick = check;
    var hook = {
      ready: true, ids: ids.slice(),
      set: function (id, v) {
        if (tileW[id]) { tileW[id].set(v); return; }
        if (id in tapW) { tapW[id] = v; var tp = el.querySelector('[data-tap="' + id + '"]'); if (tp) tp.querySelectorAll('.line').forEach(function (x) { x.classList.toggle('on', +x.getAttribute('data-li') === v); }); return; }
        var cu = def.tasks.map(function (t) { return t.custom; }).filter(function (x) { return x && x.id === id; })[0]; if (cu) { cu.set(v); return; }
        var inp = document.getElementById('in-' + id); if (inp) { inp.value = v; vals[id] = String(v); }
      },
      check: check, state: function () { var o = {}; ids.forEach(function (id) { o[id] = value(id); }); return { values: o, graded: graded, stars: TPF.store.fieldStars(K) }; }
    };
    g.TPF_FIELD = hook;
    return hook;
  };
  function mountField() {
    if (fieldMounted) return; fieldMounted = true;
    var el = document.getElementById('pane-field');
    el.innerHTML = '<div id="field-ribbon"></div><div id="field-body"></div>';
    if (g.TPF_FIELDDEF) TPF.forge(document.getElementById('field-body'), g.TPF_FIELDDEF);
    if (TPF.answers) TPF.answers.mount(document.getElementById('field-ribbon'), 'field');
  }
  /* CODEX tab */
  function mountCodex() { var el = document.getElementById('pane-code'); if (TPF.deckTab) TPF.deckTab.mount(el, K); }
  /* PROOF LOG */
  function drawLog() {
    var el = document.getElementById('pane-log'); var done = plateState(); var off = !TPF.online();
    var cert = (K === 4 && TPF.store.ridePassed('T3'));
    el.innerHTML = '<div class="grid c2"><div><h2>PROOF LOG · v1.' + K + '</h2><table class="log"><thead><tr><th>Version</th><th>Tag</th><th>Entry</th></tr></thead><tbody>' +
      L.log.map(function (r) { return '<tr><td>' + r.v + '</td><td><span class="tag ' + (r.tag === 'DEPRECATED' || r.tag === 'ROLLED BACK' ? 'red' : r.tag === 'NEW FEATURE' ? 'green' : '') + '">' + r.tag + '</span></td><td>' + r.html + '</td></tr>'; }).join('') +
      (cert ? '<tr><td>v1.5</td><td><span class="tag gold">LEDGER</span></td><td>SHELF I CERTIFIED: UNBREAKABLE ✓ (VAULT CERTIFIED)</td></tr>' : '') + '</tbody></table></div>' +
      '<div><div class="plate-flip' + (done ? ' flipped' : '') + '" id="plate-card"><div class="plate-inner"><div class="plate-face front"><div class="kicker">Plate I.' + K + '</div><p class="big">SEALED</p><p class="small">Finish toy missions M1–M3 to vault this plate.</p></div>' +
      '<div class="plate-face back"><div class="kicker">THEOREM VAULTED</div><h3>' + esc(L.plate.title) + '</h3><p>' + L.plate.stmt_html + '</p><p class="small" id="plate-line">' + esc(off ? L.plate.offline : L.plate.online) + '</p></div></div></div>' +
      (cert ? '<figure class="card"><img src="../../../assets/art/ch1/f4/p10.jpg" alt="Iris\'s rare half-smile: Shelf I certified." width="576" height="432"><figcaption class="small">v1.5 · SHELF I CERTIFIED</figcaption></figure>' : '') + '</div></div>';
  }
  TPF.lessonPage = function (k) {
    K = k; L = g.TPF_LESSON;
    var main = document.getElementById('lesson');
    TPF.setHeader({ back: { href: '../', label: 'CHAPTER I' }, kicker: 'Shelf I · Lesson ' + L.code, title: L.title, h1: true });
    main.innerHTML = tabsHTML() + '<div id="lesson-hero-wrap" class="hero-strip" hidden>' + hero() + '</div>' + TABS.map(function (t) { return '<section class="pane" role="tabpanel" id="pane-' + t[0] + '" aria-labelledby="tab-' + t[0] + '" hidden></section>'; }).join('');
    drawStory();
    var r = TPF.restoreHere(function (r) { if (r.stage && r.stage.panel != null) { storyIdx = r.stage.panel; drawStory(); } });
    show((location.hash || '#story').slice(1), true);
    g.addEventListener('hashchange', function () { show((location.hash || '#story').slice(1)); });
    document.addEventListener('keydown', function (e) {
      if (current !== 'story' || e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
      var t = e.target, tag = t && t.tagName; if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || document.getElementById('pass-modal') || document.querySelector('.modal-bg')) return;
      if (e.key === 'ArrowLeft') { go(storyIdx - 1, storyIdx ? '#story-prev' : null); } else if (e.key === 'ArrowRight' && storyIdx < L.panels.length - 1) { go(storyIdx + 1, '#story-next'); }
    });
    g.addEventListener('tpf:mode', function () { drawMissions(); refreshHero(); if (current === 'log') drawLog(); if (current === 'code') mountCodex(); if (TPF.answers) { TPF.answers.mount(document.getElementById('toy-ribbon'), 'toy'); TPF.answers.mount(document.getElementById('field-ribbon'), 'field'); } if (g.TPF_TOYDEF && g.TPF_TOYDEF.modeChanged) g.TPF_TOYDEF.modeChanged(); });
    g.addEventListener('online', function () { if (current === 'log') drawLog(); }); g.addEventListener('offline', function () { if (current === 'log') drawLog(); });
    return r;
  };
})(window);
