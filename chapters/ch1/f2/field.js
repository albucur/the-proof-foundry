/* Lesson I.2 · Forge Job · The Prime-Sieve Code Audit (no multiple choice) */
(function (g) {
  'use strict';
  var BANK = [{ id: 'a', t: 'No finite list of primes is complete:' }, { id: 'b', t: 'N leaves remainder 1 for every listed prime,' }, { id: 'c', t: 'so its prime factors are missing from the list.' }, { id: 'x1', t: 'The list just needs a few more primes,' }, { id: 'x2', t: 'so N must be prime.' }];
  var rem = [2, 3, 5, 7, 11, 13].map(function (p) { return { id: 'f2_r' + p, label: 'N mod ' + p + ' =', answer: 1 }; });
  g.TPF_FIELDDEF = {
    visual: function (el) { el.innerHTML = '<pre class="code-block">// lockcodes.js (junior dev)\n// "complete, so codes built from it can\'t collide"\nconst PRIMES = [2, 3, 5, 7, 11, 13];\n// audit lists: A = {2, 3, 5} · B = {3, 5, 7} · C = {2, 3, 5, 7, 11, 13}</pre>'; },
    tasks: [
      { n: '1', inputs: [{ id: 'f2_na', label: 'List A: N =', answer: 31 }, { id: 'f2_nb', label: 'List B: N =', answer: 106 }, { id: 'f2_nc', label: 'List C: N =', answer: 30031 }] },
      { n: '2', inputs: [{ id: 'f2_ma', label: 'A: missing prime', answer: [31] }, { id: 'f2_mb', label: 'B: missing prime', answer: [2, 53] }, { id: 'f2_mc', label: 'C: missing prime', answer: [59, 509] }] },
      { n: '3', inputs: rem },
      { n: '4', tiles: { id: 'f2_bug', bank: BANK, answer: ['a', 'b', 'c'], seed: 9 } }
    ],
    stars: [['f2_na', 'f2_nb', 'f2_nc'], ['f2_ma', 'f2_mb', 'f2_mc'], rem.map(function (r) { return r.id; }).concat(['f2_bug'])],
    labels: { f2_na: 'N for A', f2_nb: 'N for B', f2_nc: 'N for C', f2_ma: 'missing prime A', f2_mb: 'missing prime B (List B\'s trap)', f2_mc: 'missing prime C', f2_bug: 'bug report' },
    hint: 'Multiply the list, add 1, then factor.'
  };
  var ans = { f2_na: 31, f2_nb: 106, f2_nc: 30031, f2_ma: 31, f2_mb: 2, f2_mc: 59, f2_bug: ['a', 'b', 'c'] };
  rem.forEach(function (r) { ans[r.id] = 1; });
  g.TPF_QZ = g.TPF_QZ || {}; g.TPF_QZ.field = { answers: ans };
})(window);
