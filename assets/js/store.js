/* The Proof Foundry · progress store (tpf.v1), UI prefs (tpf.ui.v1), CODEX mode (tpf.scmode), Bench hook (tpf.bench.v1) */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var KEY = 'tpf.v1', UIKEY = 'tpf.ui.v1', SC = 'tpf.scmode', BENCH = 'tpf.bench.v1';
  function blank() { return { v: 1, build: TPF.BUILD, ch1: { f1: {}, f2: {}, f3: {}, f4: {} }, ride: {}, cups: [], seen: {}, updated: 0 }; }
  function norm(d) {
    var b = blank(); d = d && typeof d === 'object' ? d : {};
    b.ch1 = d.ch1 || b.ch1; ['f1', 'f2', 'f3', 'f4'].forEach(function (f) { b.ch1[f] = b.ch1[f] || {}; b.ch1[f].toy = b.ch1[f].toy || {}; });
    b.ride = d.ride || {}; b.cups = d.cups || []; b.seen = d.seen || {}; b.updated = d.updated || 0; b.book = !!d.book;
    /* other shelves (ch2, ch3, ... and ch0): kept as they are, shaped like ch1 plus their own ride table */
    Object.keys(d).forEach(function (key) {
      if (!/^ch([0-9]+|F)$/.test(key) || key === 'ch1' || !d[key] || typeof d[key] !== 'object') return;
      var c = d[key]; c.ride = c.ride || {};
      Object.keys(c).forEach(function (f) { if (/^f[0-9]+$/.test(f)) { c[f] = c[f] || {}; c[f].toy = c[f].toy || {}; } });
      b[key] = c;
    });
    return b;
  }
  function readLS(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function writeLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  function sid(shelf) { return shelf === 'F' ? 'F' : typeof shelf === 'string' && /^[0-9]+$/.test(shelf) ? shelf : '1'; } /* 'F': the Finale, saved as chF (M15a) */
  function slot(d, k, shelf) {
    var key = 'ch' + sid(shelf), c = d[key] = d[key] || { ride: {} }, f = c['f' + k] = c['f' + k] || { toy: {} };
    f.toy = f.toy || {}; return f;
  }
  var mem = null; // in-memory overlay used while Professor/Demo mode is on (writes OFF)
  function readOnly() { return !!(TPF.mode && TPF.mode() !== 'student'); }
  var S = TPF.store = {
    KEY: KEY, readOnly: readOnly,
    data: function () { if (readOnly()) { if (!mem) mem = norm(readLS(KEY)); return mem; } return norm(readLS(KEY)); },
    raw: function () { return norm(readLS(KEY)); },
    replace: function (d) { d = norm(d); d.updated = Date.now(); if (readOnly()) { mem = d; return false; } writeLS(KEY, d); fire(); return true; },
    update: function (fn) { var d = S.data(); fn(d); d.updated = Date.now(); if (readOnly()) { mem = d; fire(); return false; } writeLS(KEY, d); fire(); return true; },
    resetOverlay: function () { mem = null; },
    /* every progress call takes an optional shelf id ('1' when omitted; a non-string such as a filter index also means '1') */
    lesson: function (k, shelf) { var c = S.data()['ch' + sid(shelf)]; return (c && c['f' + k]) || { toy: {} }; },
    mission: function (k, id, res, shelf) {
      S.update(function (d) {
        var t = slot(d, k, shelf).toy; var o = t[id] || {};
        o.done = true; o.stars = Math.max(o.stars || 0, res.stars || 1);
        if (res.moves != null) o.moves = o.moves == null ? res.moves : Math.min(o.moves, res.moves);
        t[id] = o;
      });
    },
    missionDone: function (k, id, shelf) { var m = S.lesson(k, shelf).toy[id]; return !!(m && m.done); },
    field: function (k, stars, shelf) { S.update(function (d) { var f = slot(d, k, shelf); f.field = Math.max(f.field || 0, stars); }); },
    fieldStars: function (k, shelf) { return S.lesson(k, shelf).field || 0; },
    storySeen: function (k, n, shelf) { S.update(function (d) { var f = slot(d, k, shelf); f.story = Math.max(f.story || 0, n); }); },
    lessonDone: function (k, shelf) { return ['M1', 'M2', 'M3'].every(function (m) { return S.missionDone(k, m, shelf); }); },
    lessonNumbers: function (shelf) { var r = g.TPF_SHELVES && g.TPF_SHELVES[sid(shelf)]; return r ? r.lessons.map(function (l) { return l.k; }) : [1, 2, 3, 4]; },
    lessonsDone: function (shelf) { return S.lessonNumbers(shelf).filter(function (k) { return S.lessonDone(k, shelf); }).length; },
    ride: function (t, shelf) { var id = sid(shelf), d = S.data(); return (id === '1' ? d.ride[t] : d['ch' + id] && d['ch' + id].ride[t]) || {}; },
    ridePassed: function (t, shelf) { return !!S.ride(t, shelf).passed; },
    ridePerfect: function (t, shelf) { return !!S.ride(t, shelf).perfect; },
    rideResult: function (t, r, shelf) {
      var id = sid(shelf);
      S.update(function (d) {
        var table = id === '1' ? d.ride : (d['ch' + id] = d['ch' + id] || { ride: {} }).ride;
        var o = table[t] || {}; o.runs = (o.runs || 0) + 1; o.best = Math.max(o.best || 0, r.score);
        o.passed = o.passed || r.passed; o.perfect = o.perfect || r.perfect; o.at = Date.now(); table[t] = o;
        if (id === '1' && t === 'T3' && r.perfect) d.book = true;
      });
    },
    cup: function (id) { S.update(function (d) { if (d.cups.indexOf(id) < 0) d.cups.push(id); }); },
    hasCup: function (id) { return S.data().cups.indexOf(id) >= 0; },
    /* Scrap Heap pins earned, per the Vault ledger */
    pins: function (shelf) {
      var id = sid(shelf), p = [];
      if (id !== '1') { var r = g.TPF_SHELVES && g.TPF_SHELVES[id]; return r ? r.pins.filter(function (x) { return x.got(S); }).map(function (x) { return x.n; }) : []; }
      if (S.missionDone(1, 'M1')) p.push(1);
      if (S.missionDone(1, 'M3')) p.push(2);
      if (S.missionDone(2, 'M1')) p.push(3);
      if (S.lessonDone(3) || S.missionDone(3, 'M4')) p.push(4);
      if (S.missionDone(4, 'M2')) p.push(5);
      if (S.lessonDone(4)) p.push(6);
      return p;
    },
    cardOpen: function (card) { return (TPF.isOpen && TPF.isOpen()) || S.lessonDone(card.sub, card.shelf); },
    recordOpen: function (rec) {
      if (TPF.isOpen && TPF.isOpen()) return true;
      var q = rec.req || {}; var k = q.lesson, id = sid(rec.shelf);
      if (q.kind === 'toy') return S.missionDone(k, q.mission, id);
      if (q.kind === 'field') return S.fieldStars(k, id) > 0;
      if (q.kind === 'cup') return S.hasCup(rec.cup || 'ch1/f1/p8');
      return S.lessonDone(k, id);
    },
    /* Chapter 0 · Bench Check backfill hook (read-only until Ch 0 ships) */
    bench: function () { return readLS(BENCH); },
    BENCH_KEY: BENCH
  };
  function fire() { try { g.dispatchEvent(new CustomEvent('tpf:store')); } catch (e) { } }
  TPF.ui = {
    get: function () { return readLS(UIKEY) || {}; },
    set: function (v) { writeLS(UIKEY, v); }
  };
  TPF.scmode = {
    get: function () { try { return localStorage.getItem(SC) === 'deep' ? 'deep' : 'lite'; } catch (e) { return 'lite'; } },
    set: function (m) { try { localStorage.setItem(SC, m === 'deep' ? 'deep' : 'lite'); } catch (e) { } }
  };
  TPF.blankSave = blank; TPF.normSave = norm;
})(window);
