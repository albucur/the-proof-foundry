#!/usr/bin/env node
/* Export the Chapter I item bank for tests/verify_math.py.
   Loads chapters/ch1/ride-data.js (30 Assay items) and every lesson's field.js / toys.js answer spec in a sandbox,
   draws 200 seeded instances per Assay item and self-grades each against its stored answer.
   Usage: node tools/export_items.js [out.json]  (default tools/items.json) */
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..');
const SEEDS = 200;
function stub() {
  const f = function () { return P; };
  const P = new Proxy(f, { get: (t, k) => (k === Symbol.toPrimitive ? () => '' : k === 'isOpen' ? () => false : P), apply: () => P });
  return P;
}
function sandbox() { const w = { console, Math, JSON, BigInt, Number, String, Array, Object, Date }; w.window = w; w.self = w; w.TPF = stub(); w.document = stub(); return vm.createContext(w); }
function load(ctx, rel) { vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel }); }
const out = { seeds: SEEDS, tiers: [], items: [], fields: {}, toys: {} };
const ctx = sandbox(); load(ctx, 'chapters/ch1/ride-data.js');
const D = ctx.TPF_RIDE_DATA;
out.tiers = JSON.parse(JSON.stringify(D.TIERS));
let fails = 0;
for (const it of D.ITEMS) {
  const rec = { id: it.id, tier: it.tier, tierName: D.TIERS[Number(it.tier.slice(1)) - 1].name, fmt: it.fmt, heavy: !!it.heavy, adv: !!it.adv, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D.inst(it, s);
    const g = D.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  out.items.push(rec);
}
for (const k of [1, 2, 3, 4]) {
  const c = sandbox(); load(c, 'chapters/ch1/f' + k + '/field.js');
  out.fields['f' + k] = JSON.parse(JSON.stringify(c.TPF_QZ.field.answers));
  const c2 = sandbox();
  try { load(c2, 'chapters/ch1/f' + k + '/toys.js'); } catch (e) { /* toy script needs a DOM only on mount */ }
  const m = c2.TPF_QZ && c2.TPF_QZ.toy;
  out.toys['f' + k] = m ? { hook: m.hook, missions: JSON.parse(JSON.stringify(m.missions)) } : null;
}
out.self_grade_failures = fails;

/* ---------- Shelf II (M6a): item bank, Forge Job keys, cards, pins, Bench Demo TeX ---------- */
const c2 = sandbox();
load(c2, 'chapters/ch1/ride-data.js'); load(c2, 'chapters/ch2/ride-data.js'); load(c2, 'assets/js/stage-ch2-data.js');
const D2 = c2.TPF_ASSAYS['2'], CH2 = c2.TPF_STAGE_CH2;
let fails2 = 0;
const ch2 = { tiers: JSON.parse(JSON.stringify(D2.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH2.cards)), records: JSON.parse(JSON.stringify(CH2.records)), pins: CH2.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })), panels: {} };
for (const it of D2.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D2.inst(it, s);
    const g = D2.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails2++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch2.items.push(rec);
}
for (const k of [1, 2, 3, 4, 5]) { ch2.forge['f' + k] = JSON.parse(JSON.stringify(CH2.lessons[k].forge)); ch2.panels['f' + k] = CH2.lessons[k].panels.map((x) => x.id); }
c2.TPFStage = stub(); c2.TPF_STAGE_KIT = stub(); c2.TPF_CH2_KIT = stub(); c2.TPF_CH2_ART = stub(); c2.TPF_BENCH = {}; c2.TPF_SHELVES = {};
load(c2, 'assets/js/stage-ch2-bench.js');
ch2.benchTex = JSON.parse(JSON.stringify(c2.TPF_BENCH['2'].tex));
ch2.self_grade_failures = fails2;
out.ch2 = ch2;
fails += fails2;
const file = process.argv[2] || path.join(ROOT, 'tools', 'items.json');
fs.writeFileSync(file, JSON.stringify(out));
/* every TeX string the Assay can show, for tools/check_tex.js */
const tex = new Set();
for (const m of JSON.stringify(out.items.map((i) => i.instances.map((x) => x.inst))).matchAll(/data-tex=\\"(.*?)\\"/g)) tex.add(JSON.parse('"' + m[1] + '"'));
const strings = [];
(function walk(v) { if (typeof v === 'string') strings.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch2.items, ch2.cards, ch2.records, CH2.lessons, CH2.opening, CH2.closing]);
for (const str of strings) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch2.benchTex)) list.forEach((t) => tex.add(t));
ch2.pins.forEach((x) => tex.add(x.tex_killer));
fs.writeFileSync(path.join(ROOT, 'tools', 'tex-assay.json'), JSON.stringify([...tex]));
console.log('export_items: ' + out.items.length + ' items x ' + SEEDS + ' seeds = ' + out.items.length * SEEDS + ' instances; self-grade failures ' + fails + '; fields ' + Object.keys(out.fields).length + '; toys ' + Object.values(out.toys).filter(Boolean).length);
console.log('export_items: Shelf II ' + ch2.items.length + ' items x ' + SEEDS + ' seeds = ' + ch2.items.length * SEEDS + ' instances; self-grade failures ' + fails2 + '; forge ' + Object.keys(ch2.forge).length + '; TeX strings ' + tex.size);
process.exit(fails ? 1 : 0);
