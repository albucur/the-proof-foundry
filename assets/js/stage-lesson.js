/* The Proof Foundry · Chapter I lesson stage (M3): #/shelf/1/1 to #/shelf/1/4.
   Beats: story panels, toy, Bench Demo, Forge Job, with the chapter opening before I.1 and the closing after I.4.
   Reads stage-ch1-data.js, stage-ch1-toys.js, stage-ch1-bench.js. Progress goes through TPF.store only.
   Load after stage-shell.js and before stage-hub.js (the hub starts the stage). */
(function (S, g) {
  'use strict';
  var h = S.h, TPF = g.TPF, store = TPF.store, DATA = g.TPF_STAGE_CH1, TOYS = g.TPF_STAGE_TOYS, BENCH = g.TPF_STAGE_BENCH, K = g.TPF_STAGE_KIT;
  var btn = K.btn, T = K.T, P = S.formatPlayerText;
  var SECTIONS = [['story', 'STORY'], ['toy', 'TOY'], ['bench', 'BENCH DEMO'], ['forge', 'FORGE JOB']];
  var pending = null, news = null;

  function beats(k) {
    var L = DATA.lessons[k], list = L.panels.map(function (p, i) { return { t: i === 0 && k === 1 ? 'opening' : 'story', p: p }; });
    list.push({ t: 'toy' }, { t: 'bench' }, { t: 'forge' });
    if (k === 4) list.push({ t: 'closing' });
    return list;
  }
  function sectionOf(t) { return t === 'opening' ? 'story' : t === 'closing' ? 'forge' : t; }

  /* ---------- what a save change opened ---------- */
  function cards() { return (g.TPF_DECK && g.TPF_DECK.cards) || g.TPF_DECK || []; }
  function snapshot() {
    return { card: cards().filter(store.cardOpen).map(function (c) { return 'CODEX: ' + c.title; }),
      note: (g.TPF_RECORDS || []).filter(store.recordOpen).map(function (r) { return 'Margin Note: ' + r.title; }),
      pin: store.pins().map(function (n) { return 'Scrap Heap pin ' + n; }), plate: [1, 2, 3, 4].filter(store.lessonDone).map(function (k) { return 'Plate I.' + k + ' vaulted'; }) };
  }
  function clean(s) { return s.replace(/iris asks/gi, 'The Assay').replace(/check ?rides?/gi, 'Assay'); }
  function record(write) {
    var before = snapshot(); write(); var after = snapshot(), got = [];
    ['plate', 'pin', 'card', 'note'].forEach(function (key) { after[key].forEach(function (x) { if (before[key].indexOf(x) < 0) got.push(clean(x)); }); });
    if (got.length) news = got;
    S.refresh();
    if (got.length) S.toast('Unlocked: ' + got[0] + (got.length > 1 ? ' and ' + (got.length - 1) + ' more' : '') + '.');
  }

  /* ---------- Forge Job ---------- */
  function exact(s) { return String(s || '').toLowerCase().replace(/[\s*×·]/g, '').replace(/sqrt\(?2\)?|√\(2\)|r2$/g, '√2'); }
  function right(part, v) {
    if (part.type === 'tiles') return (v || []).join() === part.answer.join();
    if (part.type === 'tap' || part.type === 'pick') return v === part.answer;
    if (part.expr) return exact(v) === part.answer || exact(v) === '√9800';
    var n = K.num(String(v || '').replace(/\$/g, ''));
    return (Array.isArray(part.answer) ? part.answer : [part.answer]).some(function (a) { return Math.abs(n - a) <= (part.tol || 1e-9); });
  }
  function grade(F, vals) {
    var ok = {}; F.tasks.forEach(function (t) { t.parts.forEach(function (p) { ok[p.id] = right(p, vals[p.id]); }); });
    var stars = 0;
    while (stars < F.stars.length && F.stars[stars].every(function (id) { return ok[id]; })) stars++;
    return { ok: ok, stars: stars };
  }
  function starText(n) { return '★★★'.slice(0, n) + '☆☆☆'.slice(n); }

  function windowSVG(degs, label, x) {
    var cx = x + 160, cy = 190, R = 140, s = K.el('circle', { cx: cx, cy: cy, r: R, 'class': 'rim' });
    var pts = degs.map(function (d) { var a = d * Math.PI / 180; return [cx + R * Math.cos(a), cy + R * Math.sin(a)]; });
    for (var i = 0; i < 6; i++) for (var j = i + 1; j < 6; j++) s += K.el('line', { x1: pts[i][0], y1: pts[i][1], x2: pts[j][0], y2: pts[j][1], 'class': 'chord' });
    pts.forEach(function (p) { s += K.el('circle', { cx: p[0], cy: p[1], r: 9, 'class': 'pin' }); });
    return s + K.txt(cx, 372, label, 'mono');
  }
  function forgeVisual(k) {
    var s = '';
    if (k === 1) return h('div', { 'class': 'pic', html: K.svg(680, 400, 'Two round windows with six pins: irregular and evenly spaced', windowSVG([8, 52, 118, 176, 228, 305], 'Irregular pins', 10) + windowSVG([0, 60, 120, 180, 240, 300], 'Even pins', 350)) });
    if (k === 2) return h('pre', { 'class': 'code', text: '// lockcodes.js\n// "complete, so codes built\n//  from it can\'t collide"\nconst PRIMES = [2, 3, 5, 7, 11, 13];\n\n// audit lists\nA = {2, 3, 5}\nB = {3, 5, 7}\nC = {2, 3, 5, 7, 11, 13}' });
    if (k === 3) {
      s += K.el('rect', { x: 180, y: 30, width: 320, height: 320, 'class': 'plate' }) + K.el('line', { x1: 180, y1: 350, x2: 500, y2: 30, 'class': 'gold' });
      s += K.txt(340, 386, '70 cm', 'big') + K.txt(90, 196, '70 cm', 'big') + K.txt(360, 160, 'brace ?', 'big', 'end');
      return h('div', { 'class': 'pic', html: K.svg(680, 400, 'Square frame 70 by 70 centimeters with one diagonal brace', s) });
    }
    var maps = [['A', ['0,0', '5,5']], ['B', ['0,0', '0,5']], ['C', ['0,1', '1,0', '4,4', '5,5']]];
    maps.forEach(function (m, i) {
      var x = 16 + i * 224;
      for (var r = 0; r < 6; r++) for (var c = 0; c < 6; c++) s += K.el('rect', { x: x + c * 33, y: 60 + r * 33, width: 33, height: 33, 'class': m[1].indexOf(r + ',' + c) >= 0 ? 'hole' : K.dark(r, c) ? 'dk' : 'lt' });
      s += K.txt(x + 99, 300, 'Map ' + m[0], 'big');
    });
    s += K.txt(340, 350, 'Rows and columns count from 1, top left', 'dim');
    return h('div', { 'class': 'pic', html: K.svg(680, 380, 'Three damaged 6 by 6 floor maps, A, B and C', s) });
  }
  function forge(k, side, st, redraw) {
    var F = DATA.lessons[k].forge, i = Math.min(st.task || 0, F.tasks.length - 1), task = F.tasks[i];
    st.vals = st.vals || {};
    side.appendChild(h('div', { 'class': 'mrow', role: 'tablist' }, F.tasks.map(function (t, n) {
      var full = st.graded && t.parts.every(function (p) { return st.graded[p.id]; });
      return btn('task-' + (n + 1), (full ? '✓ ' : '') + (n + 1), function () { st.task = n; redraw(); }, { role: 'tab', 'aria-selected': String(n === i), 'aria-label': 'Task ' + (n + 1), 'class': full ? 'done' : '' });
    })));
    side.appendChild(T('p', 'task', task.q));
    var nums = h('div', { 'class': 'nums' });
    side.appendChild(nums);
    task.parts.forEach(function (p) {
      var mark = st.graded && p.id in st.graded ? (st.graded[p.id] ? ' ✓' : ' ✕') : '';
      var box = h('div', { 'class': 'part' + (mark ? (st.graded[p.id] ? ' ok' : ' no') : ''), 'data-part': p.id });
      var touch = function () { if (st.graded) delete st.graded[p.id]; };
      if (p.type === 'num') {
        var f = K.field(p.id, p.label + mark, st.vals[p.id], function (v) { st.vals[p.id] = v; touch(); });
        if (p.expr) { var input = f.querySelector('input'); input.setAttribute('inputmode', 'text'); box.appendChild(h('div', { 'class': 'row' }, [f, btn('root', '√', function () { st.vals[p.id] = (st.vals[p.id] || '') + '√2'; touch(); redraw(); }, { 'aria-label': 'Insert square root of 2' })])); }
        else box.appendChild(f);
      } else if (p.type === 'tiles') {
        if (mark) box.appendChild(T('p', 'small', p.label + mark));
        st.vals[p.id] = st.vals[p.id] || [];
        K.builder(box, st.vals, { redraw: function () { touch(); redraw(); } }, p.id, p.bank, p.answer, null, p.label);
      } else {
        box.appendChild(T('p', 'small', p.label + mark));
        var opts = p.type === 'tap' ? p.lines.map(function (l, n) { return [n, (n + 1) + '. ' + l]; }) : p.options;
        box.appendChild(h('div', { 'class': p.type === 'tap' ? 'bank' : 'row' }, opts.map(function (o) {
          return btn(p.id + '-' + String(o[0]).replace(',', '-'), o[1], function () { st.vals[p.id] = o[0]; touch(); redraw(); }, { 'aria-pressed': String(st.vals[p.id] === o[0]) });
        })));
      }
      (p.type === 'num' && !p.expr ? nums : side).appendChild(box);
    });
  }
  function check(k, st) {
    var F = DATA.lessons[k].forge, r = grade(F, st.vals || {});
    st.graded = r.ok;
    var wrong = Object.keys(r.ok).filter(function (id) { return !r.ok[id]; }).length;
    st.cls = r.stars ? 'ok' : 'no';
    st.msg = r.stars === 3 ? 'Job scored ★★★. Every answer holds, {{PLAYER}}.' : r.stars ? 'Job scored ' + starText(r.stars) + '. ' + wrong + ' answer(s) still open.' : 'No star yet. Hint: ' + F.hint;
    if (r.stars) record(function () { store.field(k, r.stars); }); else S.refresh();
  }

  /* ---------- story, bench and closing text ---------- */
  function line(l) {
    if (l[0] === 'console') return T('p', 'line console', l[2]);
    return h('p', { 'class': 'line ' + l[0] }, [h('span', { 'class': 'who', text: P(l[1]) }), P(l[2])]);
  }
  function art(src, alt, extra) {
    return h('div', { 'class': 'artbox' }, [h('img', { 'class': 'lart', src: src, alt: P(alt), width: '576', height: '432' }), extra || null]);
  }

  function render(k) {
    return function (body, view, redraw) {
      var L = DATA.lessons[k], list = beats(k);
      if (pending && pending.k === k) {
        if (pending.section) view.beat = list.map(function (b) { return b.t; }).indexOf(pending.section);
        pending = null;
      }
      var i = Math.min(Math.max(view.beat || 0, 0), list.length - 1), beat = list[i];
      var stage = h('div', { 'class': 'lview' }), side = [], head = {}, controls = [], mid = null;
      var go = function (n) {
        return function () {
          view.beat = n; news = null;
          var seen = Math.min(n + 1, L.panels.length);
          if ((store.lesson(k).story || 0) < seen) store.storySeen(k, seen);
          redraw();
        };
      };
      var holder = h('div', { 'class': 'lside' });
      var api = {
        redraw: redraw,
        done: function (m) { return store.missionDone(k, m); },
        win: function (m, stars) { record(function () { store.mission(k, m, { stars: stars }); }); }
      };
      if (beat.t === 'opening' || beat.t === 'story') {
        var p = beat.p, cup = null;
        if (p.cup) {
          var found = store.hasCup(p.id);
          cup = btn('cup', '☕', function () { record(function () { store.cup(p.id); }); S.toast('Coffee cup found. Margin Notes updated.'); }, { 'class': 'cup' + (found ? ' found' : ''), 'aria-label': found ? 'Coffee cup, found' : 'A tiny coffee cup on a high ledge' });
        }
        stage.appendChild(art(p.img, p.alt, cup));
        if (beat.t === 'opening') head = { kicker: DATA.opening.kicker, title: DATA.opening.title, sub: DATA.opening.claim };
        else head = { kicker: 'Story · picture ' + (L.panels.indexOf(p) + 1) + ' of ' + L.panels.length, title: L.title };
        p.lines.forEach(function (l) { holder.appendChild(line(l)); });
        S.board({ mode: 'hint', text: 'Read the scene, then NEXT.' });
      } else if (beat.t === 'toy') {
        view.toy = view.toy || {};
        head = { kicker: 'Toy · M1 to M3 vault it', title: TOYS[k].name };
        TOYS[k].render(stage, holder, view.toy, api);
        S.board({ mode: 'action', text: store.lessonDone(k) ? 'Plate I.' + k + ' is vaulted. Play on, or open the Bench Demo.' : 'Work the toy: missions M1, M2 and M3.' });
      } else if (beat.t === 'bench') {
        view.bench = view.bench || { step: 0 };
        var b = view.bench, step = Math.min(b.step || 0, BENCH.steps - 1);
        head = { kicker: 'Bench Demo · step ' + (step + 1) + ' of ' + BENCH.steps, title: BENCH.title[k] };
        BENCH.visual(k, stage, b, step, api);
        holder.appendChild(h('div', { 'class': 'formula' }, [h('span', { 'data-tex': BENCH.tex[k][step], 'data-display': true })]));
        BENCH.say[k][step].forEach(function (l) { holder.appendChild(line(l)); });
        var turn = function (d) { return function () { b.step = step + d; if (k === 2) b.d = b.step >= 2 ? 3 : 2; redraw(); }; };
        var less = btn('bench-back', '‹ STEP', turn(-1)), more = btn('bench-next', 'NEXT STEP ›', turn(1), { 'class': 'pri' });
        less.disabled = step === 0; more.disabled = step === BENCH.steps - 1;
        side.push(h('div', { 'class': 'bsteps' }, [less, more]));
        S.board({ mode: 'hint', text: 'A worked sample, not scored. Your own Forge Job comes next.' });
      } else if (beat.t === 'forge') {
        view.forge = view.forge || {};
        head = { kicker: 'Forge Job · best ' + starText(store.fieldStars(k)), title: L.forge.title };
        stage.appendChild(forgeVisual(k));
        stage.appendChild(T('p', 'brief', L.forge.brief));
        forge(k, holder, view.forge, redraw);
        if (view.forge.msg) side.push(h('p', { 'class': 'feed ' + (view.forge.cls || ''), role: 'status', text: P(view.forge.msg) }));
        mid = btn('forge-check', 'CHECK WORK', function () { check(k, view.forge); }, { 'class': 'pri' });
        S.board({ mode: 'action', text: 'Fill in the tasks, then CHECK MY WORK.' });
      } else {
        var C = DATA.closing, n = store.lessonsDone();
        stage.appendChild(art(C.img, C.alt));
        head = { kicker: C.kicker, title: C.title, sub: n + ' of 4 plates vaulted' };
        C.lines.forEach(function (l) { holder.appendChild(line(l)); });
        S.board({ mode: 'hint', text: n === 4 ? 'Chapter I is on the shelf.' : 'Plates still open. The toys wait for you.' });
      }
      if (news && beat.t !== 'story' && beat.t !== 'opening') holder.appendChild(h('div', { 'class': 'unlock', role: 'status' }, [h('b', { text: 'New in the Vault' }), h('span', { text: P(news.join(' · ')) })]));

      var back = btn('beat-back', '← BACK', go(i - 1));
      back.disabled = i === 0;
      var nb = list[i + 1], label, onNext;
      if (nb) { label = nb.t === 'toy' ? 'OPEN TOY ▸' : nb.t === 'bench' ? 'BENCH DEMO ▸' : nb.t === 'forge' ? 'FORGE JOB ▸' : 'NEXT ▸'; onNext = go(i + 1); }
      else if (k < 4) { label = 'LESSON I.' + (k + 1) + ' ▸'; onNext = function () { news = null; open(k + 1); }; }
      else { label = 'VAULT HOME ▸'; onNext = function () { news = null; S.go('#/home'); }; }
      controls = [back, mid, btn('beat-next', label, onNext, { 'class': mid ? '' : 'pri' })].filter(Boolean);

      var rail = h('div', { 'class': 'rail' }, [
        h('div', { 'class': 'count' }, [h('span', { 'class': 'dots', 'aria-hidden': 'true' }, list.map(function (x, n) { return h('i', { 'class': n === i ? 'on' : '' }); })), h('span', { 'class': 'step', text: 'Beat ' + (i + 1) + ' of ' + list.length })]),
        h('nav', { 'class': 'sections', 'aria-label': 'Lesson sections' }, SECTIONS.map(function (s) {
          var to = list.map(function (x) { return sectionOf(x.t); }).indexOf(s[0]);
          return btn('sec-' + s[0], s[1], go(to), { 'aria-current': String(sectionOf(beat.t) === s[0]) });
        }))
      ]);
      var sc = S.scroller([holder]);
      var plate = btn('term', 'PLATE I.' + k, function () { S.openModal('plate-' + k); }, { 'class': 'term' });
      body.appendChild(h('section', { 'class': 'lsn', 'data-kind': beat.t, 'data-lesson': String(k) }, [
        h('div', { 'class': 'lleft' }, [stage, rail]),
        h('div', { 'class': 'panel lright' }, [
          h('div', { 'class': 'panel-head' }, [h('div', {}, [T('p', 'kicker', head.kicker), T('h2', null, head.title), head.sub ? T('p', 'sub', head.sub) : null]), plate]),
          sc.node, h('div', { 'class': 'lctl' }, side.concat([h('div', { 'class': 'bsteps' }, controls)]))
        ])
      ]));
      var key = i + ':' + (beat.t === 'bench' ? view.bench.step : beat.t === 'toy' ? view.toy.m : beat.t === 'forge' ? view.forge.task : ''), same = view.key === key;
      view.key = key;
      return function (keep) {
        var fits = sc.box.scrollHeight <= sc.box.clientHeight + 1;
        if (fits) sc.node.classList.add('fits');
        sc.box.scrollTop = same ? (view.top || 0) || keep : 0;
        sc.box.addEventListener('scroll', function () { view.top = sc.box.scrollTop; });
        if (!same) view.top = 0;
        sc.update();
      };
    };
  }

  function open(k, section) {
    pending = { k: k, section: section };
    var hash = '#/shelf/1/' + k, t = S.trail();
    if (t[t.length - 1].h === hash && !t[t.length - 1].modal) S.refresh(); else S.go(hash);
  }

  [1, 2, 3, 4].forEach(function (k) {
    var L = DATA.lessons[k];
    S.route('#/shelf/1/' + k, { label: 'Lesson I.' + k, kicker: 'Shelf I · Lesson I.' + k, title: L.title, render: render(k) });
    S.modal('plate-' + k, {
      label: 'Plate I.' + k, kicker: 'Plate I.' + k + ' · Shelf I', title: L.plate.title,
      render: function (cols) {
        var done = store.lessonDone(k);
        cols.appendChild(h('div', {}, [h('h3', { text: 'The statement' }), h('p', { html: L.plate.stmt.replace(/\x60([^\x60]+)\x60/g, '$1') })]));
        cols.appendChild(h('div', {}, [h('h3', { text: done ? 'Vaulted' : 'Not yet vaulted' }),
          T('p', null, done ? 'This one held. It is on {{PLAYER}}’s shelf.' : 'Toy missions M1, M2 and M3 put it on {{PLAYER}}’s shelf. Forge Job: ' + starText(store.fieldStars(k)) + '.')]));
      }
    });
  });
  g.TPFStageLesson = { open: open, grade: grade, data: DATA };
})(window.TPFStage, window);
