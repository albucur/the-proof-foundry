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
    return b;
  }
  function readLS(k) { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (e) { return null; } }
  function writeLS(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } }
  var mem = null; // in-memory overlay used while Professor/Demo mode is on (writes OFF)
  function readOnly() { return !!(TPF.mode && TPF.mode() !== 'student'); }
  var S = TPF.store = {
    KEY: KEY, readOnly: readOnly,
    data: function () { if (readOnly()) { if (!mem) mem = norm(readLS(KEY)); return mem; } return norm(readLS(KEY)); },
    raw: function () { return norm(readLS(KEY)); },
    replace: function (d) { d = norm(d); d.updated = Date.now(); if (readOnly()) { mem = d; return false; } writeLS(KEY, d); fire(); return true; },
    update: function (fn) { var d = S.data(); fn(d); d.updated = Date.now(); if (readOnly()) { mem = d; fire(); return false; } writeLS(KEY, d); fire(); return true; },
    resetOverlay: function () { mem = null; },
    lesson: function (k) { return S.data().ch1['f' + k] || { toy: {} }; },
    mission: function (k, id, res) {
      S.update(function (d) {
        var t = d.ch1['f' + k].toy; var o = t[id] || {};
        o.done = true; o.stars = Math.max(o.stars || 0, res.stars || 1);
        if (res.moves != null) o.moves = o.moves == null ? res.moves : Math.min(o.moves, res.moves);
        t[id] = o;
      });
    },
    missionDone: function (k, id) { var m = S.lesson(k).toy[id]; return !!(m && m.done); },
    field: function (k, stars) { S.update(function (d) { var f = d.ch1['f' + k]; f.field = Math.max(f.field || 0, stars); }); },
    fieldStars: function (k) { return S.lesson(k).field || 0; },
    storySeen: function (k, n) { S.update(function (d) { var f = d.ch1['f' + k]; f.story = Math.max(f.story || 0, n); }); },
    lessonDone: function (k) { return ['M1', 'M2', 'M3'].every(function (m) { return S.missionDone(k, m); }); },
    lessonsDone: function () { return [1, 2, 3, 4].filter(S.lessonDone).length; },
    ride: function (t) { return S.data().ride[t] || {}; },
    ridePassed: function (t) { return !!S.ride(t).passed; },
    ridePerfect: function (t) { return !!S.ride(t).perfect; },
    rideResult: function (t, r) {
      S.update(function (d) {
        var o = d.ride[t] || {}; o.runs = (o.runs || 0) + 1; o.best = Math.max(o.best || 0, r.score);
        o.passed = o.passed || r.passed; o.perfect = o.perfect || r.perfect; o.at = Date.now(); d.ride[t] = o;
        if (t === 'T3' && r.perfect) d.book = true;
      });
    },
    cup: function (id) { S.update(function (d) { if (d.cups.indexOf(id) < 0) d.cups.push(id); }); },
    hasCup: function (id) { return S.data().cups.indexOf(id) >= 0; },
    /* Scrap Heap pins earned, per the Vault ledger */
    pins: function () {
      var p = [];
      if (S.missionDone(1, 'M1')) p.push(1);
      if (S.missionDone(1, 'M3')) p.push(2);
      if (S.missionDone(2, 'M1')) p.push(3);
      if (S.lessonDone(3) || S.missionDone(3, 'M4')) p.push(4);
      if (S.missionDone(4, 'M2')) p.push(5);
      if (S.lessonDone(4)) p.push(6);
      return p;
    },
    cardOpen: function (card) { return (TPF.isOpen && TPF.isOpen()) || S.lessonDone(card.sub); },
    recordOpen: function (rec) {
      if (TPF.isOpen && TPF.isOpen()) return true;
      var q = rec.req || {}; var k = q.lesson;
      if (q.kind === 'toy') return S.missionDone(k, q.mission);
      if (q.kind === 'field') return S.fieldStars(k) > 0;
      if (q.kind === 'cup') return S.hasCup('ch1/f1/p8');
      return S.lessonDone(k);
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
