/* The Proof Foundry · shelf registry (M6a). Every shelf plugs into the same lesson, toy, bench, hub and Assay engine:
   TPF_SHELVES[id] = { id, roman, title, claim, data, lessons:[{k,title,toy,job}], pins, cards?, records?, forgeVisual?, plate?, thumb?, explain? }
   TPF_TOYS[id][k] = {name, render}; TPF_BENCH[id] = {title, say, tex, visual, steps}; TPF_ASSAYS[id] = {ITEMS, TIERS, inst, grade, rng, shuffle}.
   Load first, before any chapter data. */
(function (g) {
  'use strict';
  g.TPF_SHELVES = g.TPF_SHELVES || {};
  g.TPF_TOYS = g.TPF_TOYS || {};
  g.TPF_BENCH = g.TPF_BENCH || {};
  g.TPF_ASSAYS = g.TPF_ASSAYS || {};
})(window);
