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
/* ---------- Shelf 0 (M7a): item bank, Forge Job keys, cards, pins, Bench Demo TeX ---------- */
const c0 = sandbox();
load(c0, 'chapters/ch1/ride-data.js'); load(c0, 'chapters/ch0/ride-data.js'); load(c0, 'assets/js/stage-ch0-data.js');
const D0 = c0.TPF_ASSAYS['0'], CH0 = c0.TPF_STAGE_CH0;
let fails0 = 0;
const ch0 = { tiers: JSON.parse(JSON.stringify(D0.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH0.cards)), records: JSON.parse(JSON.stringify(CH0.records)), pins: CH0.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D0.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D0.inst(it, s);
    const g = D0.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails0++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch0.items.push(rec);
}
for (let k = 1; k <= 9; k++) ch0.forge['f' + k] = JSON.parse(JSON.stringify(CH0.lessons[k].forge));
c0.TPFStage = stub(); c0.TPF_CH0_KIT = stub(); c0.TPF_CH0_ART = stub(); c0.TPF_BENCH = {}; c0.TPF_SHELVES = {};
load(c0, 'assets/js/stage-ch0-bench.js');
ch0.benchTex = JSON.parse(JSON.stringify(c0.TPF_BENCH['0'].tex));
ch0.self_grade_failures = fails0;
out.ch0 = ch0;
fails += fails0;
/* ---------- Shelf III (M8a): item bank, Forge Job keys, cards, pins, Bench Demo TeX ---------- */
const c3 = sandbox();
load(c3, 'chapters/ch1/ride-data.js'); load(c3, 'chapters/ch3/ride-data.js'); load(c3, 'assets/js/stage-ch3-data.js');
const D3 = c3.TPF_ASSAYS['3'], CH3 = c3.TPF_STAGE_CH3;
let fails3 = 0;
const ch3 = { tiers: JSON.parse(JSON.stringify(D3.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH3.cards)), records: JSON.parse(JSON.stringify(CH3.records)), pins: CH3.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D3.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D3.inst(it, s);
    const g = D3.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails3++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch3.items.push(rec);
}
for (let k = 1; k <= 4; k++) ch3.forge['f' + k] = JSON.parse(JSON.stringify(CH3.lessons[k].forge));
c3.TPFStage = stub(); c3.TPF_CH3_KIT = stub(); c3.TPF_CH3_ART = stub(); c3.TPF_BENCH = {}; c3.TPF_SHELVES = {};
load(c3, 'assets/js/stage-ch3-bench.js');
ch3.benchTex = JSON.parse(JSON.stringify(c3.TPF_BENCH['3'].tex));
ch3.self_grade_failures = fails3;
out.ch3 = ch3;
fails += fails3;
/* ---------- Shelf IV (M9a): item bank, Forge Job keys, cards, pins, Bench Demo TeX ---------- */
const c4 = sandbox();
load(c4, 'chapters/ch1/ride-data.js'); load(c4, 'chapters/ch4/ride-data.js'); load(c4, 'assets/js/stage-ch4-data.js');
const D4 = c4.TPF_ASSAYS['4'], CH4 = c4.TPF_STAGE_CH4;
let fails4 = 0;
const ch4 = { tiers: JSON.parse(JSON.stringify(D4.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH4.cards)), records: JSON.parse(JSON.stringify(CH4.records)), pins: CH4.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D4.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D4.inst(it, s);
    const g = D4.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails4++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch4.items.push(rec);
}
for (let k = 1; k <= 5; k++) ch4.forge['f' + k] = JSON.parse(JSON.stringify(CH4.lessons[k].forge));
c4.TPFStage = stub(); c4.TPF_CH4_KIT = stub(); c4.TPF_CH4_ART = stub(); c4.TPF_BENCH = {}; c4.TPF_SHELVES = {};
load(c4, 'assets/js/stage-ch4-bench.js');
ch4.benchTex = JSON.parse(JSON.stringify(c4.TPF_BENCH['4'].tex));
ch4.self_grade_failures = fails4;
out.ch4 = ch4;
fails += fails4;
/* ---------- Shelf V (M10a): item bank, Forge Job keys, cards, pins, Bench Demo TeX ---------- */
const c5 = sandbox();
load(c5, 'chapters/ch1/ride-data.js'); load(c5, 'chapters/ch5/ride-data.js'); load(c5, 'assets/js/stage-ch5-data.js');
const D5 = c5.TPF_ASSAYS['5'], CH5 = c5.TPF_STAGE_CH5;
let fails5 = 0;
const ch5 = { tiers: JSON.parse(JSON.stringify(D5.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH5.cards)), records: JSON.parse(JSON.stringify(CH5.records)), pins: CH5.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D5.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D5.inst(it, s);
    const g = D5.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails5++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch5.items.push(rec);
}
for (let k = 1; k <= 5; k++) ch5.forge['f' + k] = JSON.parse(JSON.stringify(CH5.lessons[k].forge));
c5.TPFStage = stub(); c5.TPF_CH5_KIT = stub(); c5.TPF_CH5_ART = stub(); c5.TPF_BENCH = {}; c5.TPF_SHELVES = {};
load(c5, 'assets/js/stage-ch5-bench.js');
ch5.benchTex = JSON.parse(JSON.stringify(c5.TPF_BENCH['5'].tex));
ch5.self_grade_failures = fails5;
out.ch5 = ch5;
const c6 = sandbox();
load(c6, 'chapters/ch1/ride-data.js'); load(c6, 'chapters/ch6/ride-data.js'); load(c6, 'assets/js/stage-ch6-data.js');
const D6 = c6.TPF_ASSAYS['6'], CH6 = c6.TPF_STAGE_CH6;
let fails6 = 0;
const ch6 = { tiers: JSON.parse(JSON.stringify(D6.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH6.cards)), records: JSON.parse(JSON.stringify(CH6.records)), pins: CH6.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D6.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D6.inst(it, s);
    const g = D6.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails6++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch6.items.push(rec);
}
for (let k = 1; k <= 5; k++) ch6.forge['f' + k] = JSON.parse(JSON.stringify(CH6.lessons[k].forge));
c6.TPFStage = stub(); c6.TPF_CH6_KIT = stub(); c6.TPF_CH6_ART = stub(); c6.TPF_BENCH = {}; c6.TPF_SHELVES = {};
load(c6, 'assets/js/stage-ch6-bench.js');
ch6.benchTex = JSON.parse(JSON.stringify(c6.TPF_BENCH['6'].tex));
ch6.self_grade_failures = fails6;
out.ch6 = ch6;
const c7 = sandbox();
load(c7, 'chapters/ch1/ride-data.js'); load(c7, 'chapters/ch7/ride-data.js'); load(c7, 'assets/js/stage-ch7-data.js');
const D7 = c7.TPF_ASSAYS['7'], CH7 = c7.TPF_STAGE_CH7;
let fails7 = 0;
const ch7 = { tiers: JSON.parse(JSON.stringify(D7.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH7.cards)), records: JSON.parse(JSON.stringify(CH7.records)), pins: CH7.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D7.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D7.inst(it, s);
    const g = D7.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails7++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch7.items.push(rec);
}
for (let k = 1; k <= 4; k++) ch7.forge['f' + k] = JSON.parse(JSON.stringify(CH7.lessons[k].forge));
c7.TPFStage = stub(); c7.TPF_CH7_KIT = stub(); c7.TPF_CH7_ART = stub(); c7.TPF_BENCH = {}; c7.TPF_SHELVES = {};
load(c7, 'assets/js/stage-ch7-bench.js');
ch7.benchTex = JSON.parse(JSON.stringify(c7.TPF_BENCH['7'].tex));
ch7.self_grade_failures = fails7;
out.ch7 = ch7;
const c8 = sandbox();
load(c8, 'chapters/ch1/ride-data.js'); load(c8, 'chapters/ch8/ride-data.js'); load(c8, 'assets/js/stage-ch8-data.js');
const D8 = c8.TPF_ASSAYS['8'], CH8 = c8.TPF_STAGE_CH8;
let fails8 = 0;
const ch8 = { tiers: JSON.parse(JSON.stringify(D8.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH8.cards)), records: JSON.parse(JSON.stringify(CH8.records)), pins: CH8.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D8.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D8.inst(it, s);
    const g = D8.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails8++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch8.items.push(rec);
}
for (let k = 1; k <= 6; k++) ch8.forge['f' + k] = JSON.parse(JSON.stringify(CH8.lessons[k].forge));
c8.TPFStage = stub(); c8.TPF_CH8_KIT = stub(); c8.TPF_CH8_ART = stub(); c8.TPF_BENCH = {}; c8.TPF_SHELVES = {};
load(c8, 'assets/js/stage-ch8-bench.js');
ch8.benchTex = JSON.parse(JSON.stringify(c8.TPF_BENCH['8'].tex));
ch8.self_grade_failures = fails8;
out.ch8 = ch8;
const c9 = sandbox();
load(c9, 'chapters/ch1/ride-data.js'); load(c9, 'chapters/ch9/ride-data.js'); load(c9, 'assets/js/stage-ch9-data.js');
const D9 = c9.TPF_ASSAYS['9'], CH9 = c9.TPF_STAGE_CH9;
let fails9 = 0;
const ch9 = { tiers: JSON.parse(JSON.stringify(D9.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CH9.cards)), records: JSON.parse(JSON.stringify(CH9.records)), pins: CH9.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of D9.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = D9.inst(it, s);
    const g = D9.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) fails9++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  ch9.items.push(rec);
}
for (let k = 1; k <= 5; k++) ch9.forge['f' + k] = JSON.parse(JSON.stringify(CH9.lessons[k].forge));
c9.TPFStage = stub(); c9.TPF_CH9_KIT = stub(); c9.TPF_CH9_ART = stub(); c9.TPF_BENCH = {}; c9.TPF_SHELVES = {};
load(c9, 'assets/js/stage-ch9-bench.js');
ch9.benchTex = JSON.parse(JSON.stringify(c9.TPF_BENCH['9'].tex));
ch9.self_grade_failures = fails9;
out.ch9 = ch9;
const cF = sandbox();
load(cF, 'chapters/ch1/ride-data.js'); load(cF, 'chapters/chF/ride-data.js'); load(cF, 'assets/js/stage-chF-data.js');
const DF = cF.TPF_ASSAYS['F'], CHF = cF.TPF_STAGE_CHF;
let failsF = 0;
const chF = { tiers: JSON.parse(JSON.stringify(DF.TIERS)), items: [], forge: {}, cards: JSON.parse(JSON.stringify(CHF.cards)), records: JSON.parse(JSON.stringify(CHF.records)), pins: CHF.pins.map((x) => ({ n: x.n, lesson: x.lesson, claim: x.claim, tex_killer: x.tex_killer })) };
for (const it of DF.ITEMS) {
  const rec = { id: it.id, tier: it.tier, fmt: it.fmt, instances: [] };
  for (let s = 0; s < SEEDS; s++) {
    const o = DF.inst(it, s);
    const g = DF.grade(o, JSON.parse(JSON.stringify(o.answer)));
    if (!g.ok) failsF++;
    rec.instances.push({ seed: s, self_ok: !!g.ok, inst: JSON.parse(JSON.stringify(o)) });
  }
  chF.items.push(rec);
}
for (let k = 1; k <= 3; k++) chF.forge['f' + k] = JSON.parse(JSON.stringify(CHF.lessons[k].forge));
cF.TPFStage = stub(); cF.TPF_CHF_KIT = stub(); cF.TPF_FINALE_ART = stub(); cF.TPF_CH3_ART = { fig: stub() }; cF.TPF_BENCH = {}; cF.TPF_SHELVES = {};
load(cF, 'assets/js/stage-chF-bench.js');
chF.benchTex = JSON.parse(JSON.stringify(cF.TPF_BENCH['F'].tex));
cF.TPF_CH3_ART = { fig: {} };
load(cF, 'assets/js/stage-chF-art.js');
chF.map = cF.TPF_FINALE_ART.map.NODES.map((n) => ({ id: n.id, kind: n.kind, shelf: n.shelf, col: n.col, row: n.row, on: n.on, broken: n.broken || null, name: n.name }));
chF.self_grade_failures = failsF;
out.chF = chF;
fails += fails5 + fails6 + fails7 + fails8 + fails9 + failsF;
const file = process.argv[2] || path.join(ROOT, 'tools', 'items.json');
fs.writeFileSync(file, JSON.stringify(out));
/* every TeX string the Assay can show, for tools/check_tex.js */
const tex = new Set();
for (const m of JSON.stringify(out.items.map((i) => i.instances.map((x) => x.inst))).matchAll(/data-tex=\\"(.*?)\\"/g)) tex.add(JSON.parse('"' + m[1] + '"'));
const strings = [];
(function walk(v) { if (typeof v === 'string') strings.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch2.items, ch2.cards, ch2.records, CH2.lessons, CH2.opening, CH2.closing]);
for (const str of strings) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch2.benchTex)) list.forEach((t) => tex.add(t));
const strings0 = [];
(function walk(v) { if (typeof v === 'string') strings0.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch0.items, ch0.cards, ch0.records, CH0.lessons]);
for (const str of strings0) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch0.benchTex)) list.forEach((t) => tex.add(t));
ch0.pins.forEach((x) => tex.add(x.tex_killer));
ch2.pins.forEach((x) => tex.add(x.tex_killer));
const strings3 = [];
(function walk(v) { if (typeof v === 'string') strings3.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch3.items, ch3.cards, ch3.records, CH3.lessons, CH3.opening, CH3.closing]);
for (const str of strings3) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch3.benchTex)) list.forEach((t) => tex.add(t));
ch3.pins.forEach((x) => tex.add(x.tex_killer));
const strings4 = [];
(function walk(v) { if (typeof v === 'string') strings4.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch4.items, ch4.cards, ch4.records, CH4.lessons, CH4.opening, CH4.closing]);
for (const str of strings4) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch4.benchTex)) list.forEach((t) => tex.add(t));
ch4.pins.forEach((x) => tex.add(x.tex_killer));
const strings5 = [];
(function walk(v) { if (typeof v === 'string') strings5.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch5.items, ch5.cards, ch5.records, CH5.lessons, CH5.opening, CH5.closing]);
for (const str of strings5) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch5.benchTex)) list.forEach((t) => tex.add(t));
ch5.pins.forEach((x) => tex.add(x.tex_killer));
const strings6 = [];
(function walk(v) { if (typeof v === 'string') strings6.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch6.items, ch6.cards, ch6.records, CH6.lessons, CH6.opening, CH6.closing]);
for (const str of strings6) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch6.benchTex)) list.forEach((t) => tex.add(t));
ch6.pins.forEach((x) => tex.add(x.tex_killer));
const strings7 = [];
(function walk(v) { if (typeof v === 'string') strings7.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch7.items, ch7.cards, ch7.records, CH7.lessons, CH7.opening, CH7.closing]);
for (const str of strings7) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch7.benchTex)) list.forEach((t) => tex.add(t));
ch7.pins.forEach((x) => tex.add(x.tex_killer));
const strings8 = [];
(function walk(v) { if (typeof v === 'string') strings8.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch8.items, ch8.cards, ch8.records, CH8.lessons, CH8.opening, CH8.closing]);
for (const str of strings8) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch8.benchTex)) list.forEach((t) => tex.add(t));
ch8.pins.forEach((x) => tex.add(x.tex_killer));
const strings9 = [];
(function walk(v) { if (typeof v === 'string') strings9.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([ch9.items, ch9.cards, ch9.records, CH9.lessons, CH9.opening, CH9.closing]);
for (const str of strings9) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(ch9.benchTex)) list.forEach((t) => tex.add(t));
ch9.pins.forEach((x) => tex.add(x.tex_killer));
const stringsF = [];
(function walk(v) { if (typeof v === 'string') stringsF.push(v); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })([chF.items, chF.cards, chF.records, CHF.lessons, CHF.opening, CHF.closing]);
for (const str of stringsF) for (const m of str.matchAll(/data-tex="(.*?)"/g)) tex.add(m[1].replace(/&quot;/g, '"'));
for (const list of Object.values(chF.benchTex)) list.forEach((t) => tex.add(t));
chF.pins.forEach((x) => tex.add(x.tex_killer));
fs.writeFileSync(path.join(ROOT, 'tools', 'tex-assay.json'), JSON.stringify([...tex]));
console.log('export_items: ' + out.items.length + ' items x ' + SEEDS + ' seeds = ' + out.items.length * SEEDS + ' instances; self-grade failures ' + fails + '; fields ' + Object.keys(out.fields).length + '; toys ' + Object.values(out.toys).filter(Boolean).length);
console.log('export_items: Shelf II ' + ch2.items.length + ' items x ' + SEEDS + ' seeds = ' + ch2.items.length * SEEDS + ' instances; self-grade failures ' + fails2 + '; forge ' + Object.keys(ch2.forge).length + '; TeX strings ' + tex.size);
console.log('export_items: Shelf 0 ' + ch0.items.length + ' items x ' + SEEDS + ' seeds = ' + ch0.items.length * SEEDS + ' instances; self-grade failures ' + fails0 + '; forge ' + Object.keys(ch0.forge).length);
console.log('export_items: Shelf III ' + ch3.items.length + ' items x ' + SEEDS + ' seeds = ' + ch3.items.length * SEEDS + ' instances; self-grade failures ' + fails3 + '; forge ' + Object.keys(ch3.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf IV ' + ch4.items.length + ' items x ' + SEEDS + ' seeds = ' + ch4.items.length * SEEDS + ' instances; self-grade failures ' + fails4 + '; forge ' + Object.keys(ch4.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf V ' + ch5.items.length + ' items x ' + SEEDS + ' seeds = ' + ch5.items.length * SEEDS + ' instances; self-grade failures ' + fails5 + '; forge ' + Object.keys(ch5.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf VI ' + ch6.items.length + ' items x ' + SEEDS + ' seeds = ' + ch6.items.length * SEEDS + ' instances; self-grade failures ' + fails6 + '; forge ' + Object.keys(ch6.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf VII ' + ch7.items.length + ' items x ' + SEEDS + ' seeds = ' + ch7.items.length * SEEDS + ' instances; self-grade failures ' + fails7 + '; forge ' + Object.keys(ch7.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf VIII ' + ch8.items.length + ' items x ' + SEEDS + ' seeds = ' + ch8.items.length * SEEDS + ' instances; self-grade failures ' + fails8 + '; forge ' + Object.keys(ch8.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Shelf IX ' + ch9.items.length + ' items x ' + SEEDS + ' seeds = ' + ch9.items.length * SEEDS + ' instances; self-grade failures ' + fails9 + '; forge ' + Object.keys(ch9.forge).length + '; TeX strings (all shelves) ' + tex.size);
console.log('export_items: Finale (Master Stamp) ' + chF.items.length + ' items x ' + SEEDS + ' seeds = ' + chF.items.length * SEEDS + ' instances; self-grade failures ' + failsF + '; forge ' + Object.keys(chF.forge).length + '; TeX strings (all shelves) ' + tex.size);
process.exit(fails ? 1 : 0);
