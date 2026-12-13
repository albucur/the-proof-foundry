/* Lesson I.3 · Forge Job · The Rink Carpenter's Brace & the √4 Test (no multiple choice) */
(function (g) {
  'use strict';
  var T3 = [{ id: 'a', t: 'No:' }, { id: 'b', t: 'a whole-number diagonal over a whole-number side' }, { id: 'c', t: 'would make √2 a fraction,' }, { id: 'd', t: 'which Plate I.3 forbids.' }, { id: 'x', t: 'if you measure carefully enough.' }];
  var T4 = [{ id: 'a', t: '“Even” becomes “multiple of 3”:' }, { id: 'b', t: 'a = 3k gives b² = 3k²,' }, { id: 'c', t: 'so b is a multiple of 3 too: contradiction.' }, { id: 'x', t: '“Even” stays “even”.' }];
  var LINES = ['Suppose √4 = a/b in lowest terms.', 'Then a² = 4b².', 'So a² is even, so a is even.', 'Write a = 2k: 4k² = 4b², so b² = k².', 'So b is even.', 'Both even: contradiction, so √4 is irrational.'];
  g.TPF_FIELDDEF = {
    visual: function (el) { el.innerHTML = '<svg viewBox="0 0 260 200" width="260" height="200" role="img" aria-label="Square bench frame 70 by 70 centimetres with a diagonal brace" style="display:block;margin:0 auto"><rect x="40" y="20" width="160" height="160" fill="#F6E7B0" stroke="#1B2A4A" stroke-width="5"/><line x1="40" y1="180" x2="200" y2="20" stroke="#B8860B" stroke-width="8"/><text x="120" y="196" text-anchor="middle" font-size="14" fill="#1B2A4A">70 cm</text><text x="214" y="104" font-size="14" fill="#1B2A4A">70 cm</text><text x="98" y="92" font-size="14" fill="#7a5a00" transform="rotate(-45 98 92)">brace ?</text></svg>'; },
    tasks: [
      { n: '1', inputs: [{ id: 'f3_exact', label: 'Exact diagonal (use the keypad: e.g. 70√2)', kind: 'expr', answer: '70√2', aria: 'Exact diagonal' }, { id: 'f3_dec', label: 'To 0.01 cm', unit: 'cm', answer: 98.99, tol: 0.0051 }] },
      { n: '2', inputs: [{ id: 'f3_99sq', label: '99² =', answer: 9801 }, { id: 'f3_2x70', label: '2 · 70² =', answer: 9800 }, { id: 'f3_over', label: 'Overshoot', unit: 'cm', answer: 0.005, tol: 0.0011 }] },
      { n: '3', tiles: { id: 'f3_t3', bank: T3, answer: ['a', 'b', 'c', 'd'], seed: 5 } },
      { n: '4', inputs: [{ id: 'f3_coef', label: 'b² = ? · k² (enter the coefficient)', answer: 3 }], tiles: { id: 'f3_t4', bank: T4, answer: ['a', 'b', 'c'], seed: 6 } },
      { n: '5', tap: { id: 'f3_tap', label: 'Kit\'s √4 run: tap the exact line that fails', lines: LINES, answer: 4 } }
    ],
    stars: [['f3_exact', 'f3_dec', 'f3_99sq', 'f3_2x70', 'f3_over'], ['f3_t3'], ['f3_coef', 'f3_t4', 'f3_tap']],
    labels: { f3_exact: 'exact diagonal', f3_dec: 'diagonal to 0.01 cm', f3_99sq: '99²', f3_2x70: '2·70²', f3_over: 'overshoot', f3_t3: 'task 3 sentence', f3_coef: 'task 4 coefficient', f3_t4: 'task 4 sentence', f3_tap: 'task 5 line' },
    hint: 'The diagonal of a square with side s is s√2.'
  };
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.field = { answers: { f3_exact: '70√2', f3_dec: 98.99, f3_99sq: 9801, f3_2x70: 9800, f3_over: 0.005, f3_t3: ['a', 'b', 'c', 'd'], f3_coef: 3, f3_t4: ['a', 'b', 'c'], f3_tap: 4 } };
})(window);
