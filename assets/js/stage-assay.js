/* The Proof Foundry · The Assay (M4, shelf-registry driven since M6a): the 4-tier assessment, route #/assay/<shelf>.
   Reads TPF_ASSAYS[shelf] (item bank, tier table, deterministic grading) and saves through TPF.store.
   Load after every shelf's files and before stage-hub.js (the hub starts the stage). */
(function (S, g) {
  'use strict';
  var h = S.h, TPF = g.TPF, store = TPF.store, P = S.formatPlayerText, SHELVES = g.TPF_SHELVES;
  /* the shelf being sat; one paused sitting is kept per shelf */
  var sid = '1', D = g.TPF_ASSAYS['1'], TIERS = D.TIERS, sittings = {};
  function use(id) {
    id = g.TPF_ASSAYS[id] ? id : '1'; if (id === sid) return;
    sittings[sid] = run; sid = id; D = g.TPF_ASSAYS[id]; TIERS = D.TIERS; run = sittings[id] || null;
  }
  function shelf() { return SHELVES[sid]; }
  function shelfName() { return sid === 'F' ? 'The Finale' : 'Shelf ' + shelf().roman; } /* M15a */
  function lessonCount() { return shelf().lessons.length; }
  var FUEL = 100, HINT_COST = 25, HINT_CAP = 0.5, STAMP = 'UNBREAKABLE ✓ (VAULT CERTIFIED)';
  var run = null, redrawNow = function () { S.refresh(); };

  /* ---------- tier state, read from the save ---------- */
  function num(t) { return Number(t.slice(1)); }
  function meta(t) { return TIERS[num(t) - 1]; }
  function pool(t) { return D.ITEMS.filter(function (i) { return i.tier === t; }); }
  function isOpen(t) {
    if (TPF.isOpen() || store.ridePassed(t, sid)) return true;
    if (t === 'T1') return store.lessonsDone(sid) === lessonCount();
    if (t === 'T4') return store.ridePerfect('T3', sid);
    return store.ridePassed('T' + (num(t) - 1), sid);
  }
  function lockWhy(t) {
    return t === 'T1' ? 'Vault all ' + lessonCount() + ' ' + (sid === 'F' ? 'Finale rooms' : shelfName()) + ' plates first' : t === 'T4' ? 'Sealed until a perfect Tier 3 run' : 'Pass Tier ' + (num(t) - 1) + ' first';
  }
  function stamped() { return ['T1', 'T2', 'T3'].every(function (t) { return store.ridePassed(t, sid); }); }
  function passedCount() { return TIERS.filter(function (t) { return store.ridePassed(t.id, sid); }).length; }
  function beginAt() {
    var next = TIERS.filter(function (t) { return !store.ridePassed(t.id, sid); })[0];
    if (!next) return 'T1';
    return isOpen(next.id) ? next.id : isOpen('T1') ? 'T1' : null;
  }
  function summary() {
    if (stamped()) return 'Stamped ✓';
    var n = passedCount();
    return n ? n + ' of 4 tiers passed' : D.ITEMS.length + ' items ready';
  }
  function score(n) { return String(Math.round(n * 10) / 10); }

  /* ---------- the sitting ---------- */
  function loadTier(t) {
    var R = D.rng(run.seed * 31 + num(t));
    run.tier = t; run.i = 0; run.fuel = FUEL; run.phase = 'item';
    run.items = D.shuffle(pool(t), R).slice(0, meta(t).show).map(function (it, i) {
      return { o: D.inst(it, run.seed * 10 + num(t) * 100 + i), r: {}, hinted: false, done: false, ok: false, partial: false, credit: 0 };
    });
  }
  function start(t, seed) {
    if (!t || !isOpen(t)) return false;
    run = { seed: seed === undefined || seed === null ? Date.now() % 100000 : seed, results: {} };
    loadTier(t); redrawNow(); return true;
  }
  function finishTier() {
    var m = meta(run.tier), total = run.items.reduce(function (a, x) { return a + x.credit; }, 0);
    var res = { score: total, total: run.items.length, passed: total >= m.pass, perfect: total === run.items.length, items: run.items };
    run.results[run.tier] = res;
    var next = num(run.tier) < 4 ? 'T' + (num(run.tier) + 1) : null;
    /* decide the screen before saving: the save event redraws the stage */
    run.next = null; run.phase = 'results';
    var willOpen = next && res.passed && (TPF.isOpen() || next !== 'T4' || res.perfect || store.ridePerfect('T3', sid));
    if (willOpen) { run.next = next; run.phase = 'tierdone'; }
    store.rideResult(run.tier, { score: res.score, passed: res.passed, perfect: res.perfect }, sid);
  }

  /* ---------- answering ---------- */
  function filled(v) { return v !== undefined && v !== null && String(v).trim() !== ''; }
  function ready(o, r) {
    var vals = r.values || [];
    var all = (o.fields || []).every(function (f, i) { return filled(vals[i]); });
    switch (o.fmt) {
      case 'break': return filled(r.n) && (!o.reason || r.reason !== undefined);
      case 'commit': return all;
      case 'mc': return r.choice !== undefined;
      case 'bug': case 'illegal': return r.line !== undefined && all;
      case 'tools': return !!(r.set && r.set.length);
      case 'plan': return !!(r.order && r.order.length === o.steps.length);
      case 'argue': return o.stages.every(function (s, i) { return r.picks && r.picks[i] !== undefined; });
      case 'proof_strip': return !!(r.chain && r.chain.length === o.answer.chain.length);
    }
    return false;
  }
  function submit() {
    var x = run.items[run.i]; if (x.done || !ready(x.o, x.r)) return;
    var res = D.grade(x.o, x.r);
    x.done = true; x.ok = !!res.ok; x.partial = !res.ok && !!res.partial; x.credit = x.ok ? (x.hinted ? HINT_CAP : 1) : 0;
    redrawNow();
  }

  /* ---------- small builders ---------- */
  function add(node, kids) { kids.forEach(function (k) { if (k) node.appendChild(k); }); return node; }
  function txt(tag, cls, s) { return h(tag, { 'class': cls, text: P(s) }); }
  function rich(tag, cls, html) { return h(tag, { 'class': cls, html: P(html) }); }
  function btn(act, content, onclick, attrs) {
    var a = { type: 'button', 'data-act': act, onclick: onclick };
    Object.keys(attrs || {}).forEach(function (k) { a[k] = attrs[k]; });
    return h('button', a, [typeof content === 'string' ? h('span', { text: P(content) }) : content]);
  }
  function label(html) { return rich('span', 'lbl', html); }
  function set(x, key, v) { x.r[key] = v; redrawNow(); }

  /* one answer control per format. After submit the same controls show the right answer. */
  function choices(x, act, options, picked, right, onPick, cls) {
    return h('div', { 'class': 'choices ' + (cls || ''), role: 'group' }, options.map(function (op, i) {
      var mark = !x.done ? (picked === i ? ' sel' : '') : right === i ? ' good' : picked === i ? ' bad' : '';
      var b = btn(act + '-' + i, label((x.done && right === i ? '✓ ' : x.done && picked === i ? '✕ ' : '') + (op.t || op)), function () { onPick(i); }, { 'class': 'choice' + mark, 'aria-pressed': String(picked === i) });
      b.disabled = x.done; return b;
    }));
  }
  function inputs(x, fields) {
    return h('div', { 'class': 'fields' }, fields.map(function (f, i) {
      var vals = x.r.values || (x.r.values = []);
      var input = h('input', { type: 'text', inputmode: sid === '1' ? 'numeric' : 'text', autocomplete: 'off', 'data-act': 'field-' + i, value: vals[i] || '' });
      input.value = vals[i] || ''; input.disabled = x.done;
      input.addEventListener('input', function () { vals[i] = input.value; syncSubmit(x); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
      var want = f.answer === null ? String(x.o.answer.values[i]) : String(f.answer);
      return h('label', { 'class': 'field' }, [label(f.label), input, x.done ? txt('span', x.ok ? 'key good' : 'key', (x.o.check === 'witness4' ? 'e.g. ' : 'key: ') + want) : null]);
    }));
  }
  function syncSubmit(x) { var b = document.querySelector('[data-act="submit"]'); if (b) b.disabled = !ready(x.o, x.r); }

  function answerArea(x) {
    var o = x.o, r = x.r;
    if (o.fmt === 'mc') return choices(x, 'opt-0', o.options, r.choice, o.answer.choice, function (i) { set(x, 'choice', i); }, 'one');
    if (o.fmt === 'argue') return h('div', { 'class': 'stages' }, o.stages.map(function (s, n) {
      var picks = r.picks || [];
      return h('div', {}, [rich('p', 'q', s.q), choices(x, 'opt-' + n, s.options, picks[n], o.answer.picks[n], function (i) { var p = picks.slice(); p[n] = i; set(x, 'picks', p); }, 'one tight')]);
    }));
    if (o.fmt === 'commit') return inputs(x, o.fields);
    if (o.fmt === 'break') {
      var input = h('input', { type: 'text', inputmode: 'numeric', autocomplete: 'off', 'data-act': 'num' });
      input.value = r.n || ''; input.disabled = x.done;
      input.addEventListener('input', function () { r.n = input.value; syncSubmit(x); });
      input.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
      return h('div', { 'class': 'stages' }, [
        h('div', { 'class': 'fields' }, [h('label', { 'class': 'field' }, [label('it breaks at ' + (o.ev === 'mersenne' ? '<i>p</i>' : '<i>n</i>') + ' ='), input, x.done ? txt('span', 'key', 'key: ' + o.answer.n) : null])]),
        o.reason ? h('div', {}, [txt('p', 'q', 'Why did it have to fail there?'), choices(x, 'opt-0', o.reason, r.reason, o.answer.reason, function (i) { set(x, 'reason', i); }, 'one tight')]) : null
      ]);
    }
    if (o.fmt === 'bug' || o.fmt === 'illegal') return h('div', { 'class': 'stages' }, [
      h('div', { 'class': 'choices one lines' }, o.lines.map(function (l, i) {
        var mark = !x.done ? (r.line === i ? ' sel' : '') : o.bad === i ? ' good' : r.line === i ? ' bad' : '';
        var b = btn('line-' + i, label('<b>' + (i + 1) + '.</b> ' + l), function () { set(x, 'line', i); }, { 'class': 'choice' + mark, 'aria-pressed': String(r.line === i) });
        b.disabled = x.done; return b;
      })),
      o.fields && o.fields.length ? inputs(x, o.fields) : null
    ]);
    if (o.fmt === 'tools') return h('div', { 'class': 'choices two' }, o.tools.map(function (t, i) {
      var on = (r.set || []).indexOf(i) >= 0;
      var mark = !x.done ? (on ? ' sel' : '') : t.ok ? ' good' : on ? ' bad' : '';
      var b = btn('tool-' + i, label((on ? '☑ ' : '☐ ') + t.t), function () { var s = (r.set || []).slice(), at = s.indexOf(i); if (at >= 0) s.splice(at, 1); else s.push(i); set(x, 'set', s); }, { 'class': 'choice' + mark, 'aria-pressed': String(on) });
      b.disabled = x.done; return b;
    }));
    if (o.fmt === 'plan') {
      var order = r.order || [];
      return h('div', { 'class': 'stages' }, [
        h('div', { 'class': 'choices one' }, o.steps.map(function (s, i) {
          var at = order.indexOf(i), want = o.answer.order.indexOf(i);
          var mark = !x.done ? (at >= 0 ? ' sel' : '') : at === want ? ' good' : ' bad';
          var b = btn('step-' + i, label('<span class="slot">' + (at >= 0 ? at + 1 : '·') + '</span> ' + s + (x.done && at !== want ? ' <em>belongs at ' + (want + 1) + '</em>' : '')), function () { var p = order.slice(), n = p.indexOf(i); if (n >= 0) p.splice(n, 1); else p.push(i); set(x, 'order', p); }, { 'class': 'choice' + mark, 'aria-pressed': String(at >= 0) });
          b.disabled = x.done; return b;
        }))
      ]);
    }
    /* proof_strip: tap a strip to add it to the chain, tap it in the chain to send it back */
    var chain = r.chain || [], byId = {};
    o.bank.forEach(function (s) { byId[s.id] = s; });
    return h('div', { 'class': 'strips2' }, [
      h('div', {}, [txt('p', 'q', 'Strip bank'), h('div', { 'class': 'choices one' }, o.bank.filter(function (s) { return chain.indexOf(s.id) < 0; }).map(function (s) {
        var b = btn('strip-' + s.id, label(s.t), function () { set(x, 'chain', chain.concat(s.id)); }, { 'class': 'choice' });
        b.disabled = x.done || chain.length >= o.answer.chain.length; return b;
      }))]),
      h('div', {}, [txt('p', 'q', 'Your chain · ' + chain.length + ' of ' + o.answer.chain.length), h('div', { 'class': 'choices one chain' }, chain.map(function (id, i) {
        var mark = !x.done ? ' sel' : o.answer.chain[i] === id ? ' good' : ' bad';
        var b = btn('chain-' + i, label('<b>' + (i + 1) + '.</b> ' + byId[id].t), function () { var c = chain.slice(); c.splice(i, 1); set(x, 'chain', c); }, { 'class': 'choice' + mark });
        b.disabled = x.done; return b;
      }))])
    ]);
  }

  /* the explanation shown the moment an answer is submitted */
  function feedback(x) {
    var o = x.o, out = [];
    out.push(txt('p', 'verdict ' + (x.ok ? 'ok' : 'no'), x.ok ? 'It holds. +' + score(x.credit) : x.partial ? 'Partly right. No credit yet.' : 'It broke. No credit.'));
    out.push(rich('p', 'explain', o.explain));
    if (o.fmt === 'mc') {
      if (x.r.choice !== o.answer.choice && o.options[x.r.choice].why) out.push(txt('p', 'why', o.options[x.r.choice].why));
      if (o.options[o.answer.choice].why) out.push(txt('p', 'why', o.options[o.answer.choice].why));
    }
    if (o.fmt === 'tools') o.tools.forEach(function (t, i) { if (!t.ok && x.r.set.indexOf(i) >= 0) out.push(txt('p', 'why', t.t + ': ' + t.why)); });
    if (o.fmt === 'proof_strip' && !x.ok) {
      var by = {}; o.bank.forEach(function (s) { by[s.id] = s; });
      out.push(h('ol', { 'class': 'key-chain' }, o.answer.chain.map(function (id) { return rich('li', '', by[id].t); })));
    }
    return out;
  }

  /* ---------- the frame: work area on the left, side panel on the right ---------- */
  function frame(body, phase, main, side, foot) {
    var sc = S.scroller(side);
    var panel = h('div', { 'class': 'panel asy-side' }, [sc.node, h('div', { 'class': 'asy-foot' }, foot)]);
    body.appendChild(h('section', { 'class': 'asy', 'data-phase': phase }, [h('div', { 'class': 'asy-main' }, main), panel]));
    return function () { if (sc.box.scrollHeight <= sc.box.clientHeight + 1) sc.node.classList.add('fits'); sc.update(); };
  }
  function irisNote(s) { return h('p', { 'class': 'irisnote' }, [h('b', { text: 'Iris: ' }), h('span', { text: P(s) })]); }

  function briefing(body) {
    var at = beginAt();
    var rows = TIERS.map(function (m) {
      var open = isOpen(m.id), saved = store.ride(m.id, sid), passed = !!saved.passed;
      var state = passed ? 'PASSED' : open ? 'OPEN' : m.id === 'T4' ? 'SEALED' : 'LOCKED';
      var note = passed ? 'Best ' + score(saved.best) + ' · tap to retake' : open ? (saved.runs ? 'Best ' + score(saved.best) + ' · tap to retry' : 'Tap to sit this tier') : lockWhy(m.id);
      var b = btn('tier-' + m.id, h('span', { 'class': 'rung' }, [
        h('span', { 'class': 'rnum', text: String(num(m.id)) }),
        h('span', { 'class': 'rtext' }, [h('b', { text: m.name }), h('span', { text: m.about }), h('span', { 'class': 'rmeta', text: m.show + ' questions · pass ' + m.pass + ' · target ' + m.target })]),
        h('span', { 'class': 'rstate' }, [h('b', { text: state }), h('span', { text: note })])
      ]), function () { start(m.id); }, { 'class': 'rungbtn ' + state.toLowerCase(), 'data-tier': m.id });
      b.disabled = !open; return b;
    });
    var side = [
      h('h2', { text: 'Before you sit' }),
      h('p', { text: 'Four tiers, climbed in order. Pass one and the next opens.' }),
      h('p', { text: 'Tank: 100 fuel per tier. A hint costs 25 and caps that question at half credit.' }),
      h('p', { text: 'Tier 4 stays sealed until a perfect Tier 3 run.' }),
      h('p', { 'class': stamped() ? 'stampline on' : 'stampline', text: stamped() ? shelfName() + ': ' + STAMP : 'Pass Tiers 1 to 3 to stamp ' + shelfName() + '.' }),
      store.ridePassed('T4', sid) ? h('p', { 'class': 'stampline on', text: '“Straight from The Book” seal' }) : null,
      irisNote('Nothing gets stamped on a feeling, {{PLAYER}}.')
    ].filter(Boolean);
    var foot = [];
    if (at) foot.push(btn('assay-begin', (stamped() && at === 'T1' ? 'SIT IT AGAIN ▸' : passedCount() ? 'CONTINUE: TIER ' + num(at) + ' ▸' : 'BEGIN THE ASSAY ▸'), function () { start(at); }, { 'class': 'pri' }));
    else foot.push(btn('assay-lessons', (sid === 'F' ? 'GO TO THE FINALE ▸' : 'GO TO SHELF ' + shelf().roman + ' ▸'), function () {
      var k = store.lessonNumbers(sid).filter(function (n) { return !store.lessonDone(n, sid); })[0] || 1; g.TPFStageLesson.open(k, 'toy', sid);
    }, { 'class': 'pri' }));
    S.board(at ? { mode: 'action', text: 'Read the ladder, then begin.' } : { mode: 'hint', text: 'The Assay opens when all ' + lessonCount() + ' ' + (sid === 'F' ? 'Finale rooms' : shelfName()) + ' plates are vaulted.' });
    return frame(body, 'brief', [h('p', { 'class': 'asy-claim', text: 'Test the metal before it gets stamped.' }), h('div', { 'class': 'ladder' }, rows)], side, foot);
  }

  function itemView(body, x, review) {
    var o = x.o, m = meta(o.tier), list = review ? review.list : run.items, i = review ? review.i : run.i;
    var head = h('div', { 'class': 'asy-head' }, [
      h('span', { 'class': 'badge t' + num(o.tier), 'data-badge': o.tier, text: 'TIER ' + num(o.tier) + ' · ' + m.name }),
      h('span', { 'class': 'qn', text: (review ? 'Review ' : 'Question ') + (i + 1) + ' of ' + list.length }),
      review ? null : h('span', { 'class': 'fuel', text: 'Fuel ' + run.fuel })
    ].filter(Boolean));
    var bar = h('div', { 'class': 'pbar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(list.length), 'aria-valuenow': String(i + (x.done ? 1 : 0)), 'aria-label': 'Progress in this tier' },
      list.map(function (y, n) { return h('i', { 'class': (y.done ? (y.ok ? 'ok' : 'no') : '') + (n === i ? ' now' : '') }); }));
    var side = [], foot = [];
    if (x.done) side = feedback(x);
    else {
      side.push(h('h2', { text: 'Commit, then check' }));
      side.push(x.hinted ? txt('p', 'hintline', 'Hint: ' + o.hint) : h('p', { text: 'Answer on the left. You see why the moment you submit.' }));
      side.push(irisNote(num(o.tier) === 4 ? 'No route is handed to you here. Make one.' : 'Say why, not only what.'));
    }
    if (review) {
      var turn = function (d) { return function () { run.review = review.i + d; redrawNow(); }; };
      var prev = btn('review-prev', '← PREV', turn(-1)), next = btn('review-next', 'NEXT ▸', turn(1));
      prev.disabled = i === 0; next.disabled = i === list.length - 1;
      foot = [h('div', { 'class': 'pair' }, [prev, next]), btn('review-done', 'BACK TO RESULTS', function () { run.phase = 'results'; redrawNow(); }, { 'class': 'pri' })];
      S.board({ mode: 'hint', text: 'Review: your answers, with the key.' });
    } else if (x.done) {
      var last = run.i === run.items.length - 1;
      foot = [btn('assay-next', last ? 'SCORE THIS TIER ▸' : 'NEXT QUESTION ▸', function () { if (last) finishTier(); else run.i++; redrawNow(); }, { 'class': 'pri' })];
      S.board({ mode: 'hint', text: 'Read the reason, then move on.' });
    } else {
      var hint = btn('hint', x.hinted ? 'HINT SHOWN' : 'HINT (−25 FUEL)', function () { run.fuel -= HINT_COST; x.hinted = true; redrawNow(); });
      hint.disabled = x.hinted || run.fuel < HINT_COST;
      var sub = btn('submit', 'SUBMIT', submit, { 'class': 'pri' }); sub.disabled = !ready(o, x.r);
      foot = [h('div', { 'class': 'pair' }, [hint, btn('assay-quit', 'END SITTING', function () { run = null; redrawNow(); })]), sub];
      S.board({ mode: 'action', text: 'Answer, then SUBMIT.' });
    }
    return frame(body, review ? 'review' : 'item', [head, bar, rich('div', 'prompt', o.prompt), h('div', { 'class': 'answers', 'data-item': o.id, 'data-fmt': o.fmt }, [answerArea(x)])], side, foot);
  }

  function breakdown() {
    return h('div', { 'class': 'results' }, TIERS.map(function (m) {
      var res = run.results[m.id], saved = store.ride(m.id, sid);
      var state = res ? (res.passed ? 'PASSED' : 'NOT YET') : saved.passed ? 'PASSED' : isOpen(m.id) ? 'NOT TAKEN' : m.id === 'T4' ? 'SEALED' : 'LOCKED';
      var pct = res ? res.score / res.total : 0;
      return h('div', { 'class': 'rrow' + (res ? (res.passed ? ' ok' : ' no') : ''), 'data-tier': m.id }, [
        h('span', { 'class': 'rnum', text: String(num(m.id)) }),
        h('span', { 'class': 'rtext' }, [h('b', { text: m.name }),
          h('span', { 'class': 'meter' }, [h('i', { style: 'width:' + Math.round(pct * 100) + '%' }), h('u', { style: 'left:' + Math.round(m.pass / m.show * 100) + '%' })]),
          h('span', { 'class': 'rmeta', text: (res ? 'This sitting ' + score(res.score) + ' of ' + res.total : saved.runs ? 'Earlier best ' + score(saved.best) : 'No score yet') + ' · pass ' + m.pass + ' of ' + m.show + ' · target ' + m.target })]),
        h('span', { 'class': 'rstate' }, [h('b', { text: state })])
      ]);
    }));
  }

  function tierDone(body) {
    var res = run.results[run.tier], next = run.next;
    var main = [h('p', { 'class': 'asy-claim', text: 'Tier ' + num(run.tier) + ' passed: ' + score(res.score) + ' of ' + res.total + '.' }), breakdown()];
    var side = [h('h2', { text: 'Next rung' }), h('p', { text: 'Tier ' + num(next) + ' · ' + meta(next).name }), h('p', { text: meta(next).about }), irisNote(res.perfect ? 'Clean. No scratches on it.' : 'It holds. Climb.')];
    S.board({ mode: 'action', text: 'Your score is saved. Climb to Tier ' + num(next) + ', or stop here.' });
    return frame(body, 'tierdone', main, side, [
      btn('assay-results', 'SEE RESULTS', function () { run.phase = 'results'; redrawNow(); }),
      btn('assay-continue', 'CONTINUE TO TIER ' + num(next) + ' ▸', function () { loadTier(next); redrawNow(); }, { 'class': 'pri' })
    ]);
  }

  function results(body) {
    var played = TIERS.filter(function (m) { return run.results[m.id]; });
    var failed = played.filter(function (m) { return !run.results[m.id].passed; })[0];
    var head = stamped() ? shelfName() + ': ' + STAMP : failed ? 'Not stamped yet. Tier ' + num(failed.id) + ' is still open.' : 'Saved. ' + passedCount() + ' of 4 tiers passed.';
    var side = [h('h2', { text: 'Results' }),
      h('p', { text: 'Your best scores and passes are in your save.' }),
      irisNote(failed ? 'A crack you can see is a crack you can fix, {{PLAYER}}.' : 'Stamp it.')];
    if (run.results.T3 && run.results.T3.passed && !run.results.T3.perfect && !isOpen('T4')) side.push(h('p', { text: 'Tier 4 opens on a perfect Tier 3 run: every question right, no hints.' }));
    if (store.ridePassed('T4', sid)) side.push(h('p', { 'class': 'stampline on', text: '“Straight from The Book” seal' }));
    var last = played[played.length - 1].id;
    var foot = [
      h('div', { 'class': 'pair' }, [
        btn('review', 'REVIEW', function () { run.phase = 'review'; run.review = 0; redrawNow(); }),
        btn('brief', 'BRIEFING', function () { run = null; redrawNow(); })
      ]),
      btn('retry', 'RETAKE TIER ' + num(failed ? failed.id : last) + ' ▸', function () { start(failed ? failed.id : last); }, { 'class': 'pri' })
    ];
    S.board({ mode: 'hint', text: 'The sitting is over. Review it, or take a tier again.' });
    return frame(body, 'results', [h('p', { 'class': 'asy-claim' + (stamped() ? ' stamped' : ''), text: head }), breakdown()], side, foot);
  }

  Object.keys(g.TPF_ASSAYS).forEach(function (id) {
  S.route('#/assay/' + id, {
    label: 'The Assay', kicker: id === 'F' ? 'The Master Stamp · The Finale' : 'The Assay · Shelf ' + SHELVES[id].roman, title: id === 'F' ? 'All nine shelves, one crucible' : 'Test the Metal',
    render: function (body, view, redraw) {
      use(id); redrawNow = redraw;
      var after;
      if (!run) after = briefing(body);
      else if (run.phase === 'item') after = itemView(body, run.items[run.i]);
      else if (run.phase === 'tierdone') after = tierDone(body);
      else if (run.phase === 'review') {
        var list = TIERS.reduce(function (a, m) { return run.results[m.id] ? a.concat(run.results[m.id].items) : a; }, []);
        var i = Math.min(run.review || 0, list.length - 1);
        after = itemView(body, list[i], { list: list, i: i });
      } else after = results(body);
      return after;
    }
  });
  });
  g.addEventListener('tpf:mode', function () { run = null; sittings = {}; });
  /* every public call takes an optional shelf id; without one it means Shelf I for summaries and the sitting on screen otherwise */
  function on(id, fn) { var was = sid; use(id || '1'); var out = fn(); use(was); return out; }
  g.TPFStageAssay = {
    start: function (t, seed, id) { if (id) use(id); return start(t, seed); },
    summary: function (id) { return on(id, summary); }, stamped: function (id) { return on(id, stamped); },
    state: function () { return run ? { phase: run.phase, tier: run.tier, index: run.i, fuel: run.fuel } : { phase: 'brief' }; },
    shelf: function () { return sid; },
    current: function () { return run && run.phase === 'item' ? JSON.parse(JSON.stringify(run.items[run.i].o)) : null; }
  };
})(window.TPFStage, window);
