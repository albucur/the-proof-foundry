/* IRIS ASKS · configuration */
(function (g) {
  'use strict';
  g.TPF_RIDE_CONFIG = {
    fuel: 100, hintCost: 25, hintCap: 0.5, splashMs: 2500,
    tiers: {
      T1: { name: 'Sketch', zone: 'Sketch loft', draw: 5, pass: 4, depth: 1, stamp: 'Sketch stamp' },
      T2: { name: 'Workbench', zone: 'Workbench floor', draw: 4, pass: 3, depth: 3, stamp: 'Workbench stamp' },
      T3: { name: 'Theorem', zone: 'Theorem kiln', draw: 3, pass: 2, depth: 5, stamp: 'Shelf I UNBREAKABLE ✓ (VAULT CERTIFIED)' },
      T4: { name: 'The Book', zone: 'Sealed Book vault · Uncle Paul', draw: 3, pass: 2, depth: 7, stamp: '“Straight from The Book” seal from Uncle Paul', cloaked: true }
    },
    order: ['T1', 'T2', 'T3', 'T4']
  };
})(window);
