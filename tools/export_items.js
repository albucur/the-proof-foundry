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
const file = process.argv[2] || path.join(ROOT, 'tools', 'items.json');
fs.writeFileSync(file, JSON.stringify(out));
/* every TeX string the Assay can show, for tools/check_tex.js */
const tex = new Set();
for (const m of JSON.stringify(out.items.map((i) => i.instances.map((x) => x.inst))).matchAll(/data-tex=\\"(.*?)\\"/g)) tex.add(JSON.parse('"' + m[1] + '"'));
fs.writeFileSync(path.join(ROOT, 'tools', 'tex-assay.json'), JSON.stringify([...tex]));
console.log('export_items: ' + out.items.length + ' items x ' + SEEDS + ' seeds = ' + out.items.length * SEEDS + ' instances; self-grade failures ' + fails + '; fields ' + Object.keys(out.fields).length + '; toys ' + Object.values(out.toys).filter(Boolean).length);
process.exit(fails ? 1 : 0);
