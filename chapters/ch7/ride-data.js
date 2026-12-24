/* The Proof Foundry · Chapter VII · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from with SymPy. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, rng = BASE.rng, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  /* options[0] is the right one; returns them shuffled with the matching answer index */
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  function o(t, v, why) { return { t: t, v: v, why: why }; }
  function num(v) { return T(String(v)); }
  function powmod(a, e, n) { var r = 1 % n, i; for (i = 0; i < e; i++) r = (r * a) % n; return r; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function cong(a, b, n) { return T(a + '\\equiv ' + b + '\\pmod{' + n + '}'); }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'What a remainder keeps, and what it forgets.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One rule from Chapter VII, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Two clocks, long cycles and keys.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Choose the clock and build the proof.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A7c1', 'T1', 'mc', function (R) {
    var q = pick([[6, 9], [4, 6], [6, 8], [10, 15], [3, 12]], R), k = q[0], m = q[1], y = 1 + m / gcd(k, m);
    return mc({ spec: { kind: 'cancel', k: k, m: m }, prompt: T(k + 'x\\equiv ' + k + 'y\\pmod{' + m + '}') + '. Must ' + T('x\\equiv y\\pmod{' + m + '}') + '?', hint: 'Look for two different places that give the same product.', explain: 'With x = 1 and y = ' + y + ' the products agree. Cancel only a factor that shares nothing with the modulus.' },
      [o('No: ' + T('x=1,\\ y=' + y) + '. The factor must share nothing with the modulus.', 'no'), o('Yes: divide both sides by ' + k + '.', 'yes', 'Division is not automatic on a clock.'), o('Yes, because ' + m + ' is not 0.', 'nonzero', 'That is not enough.'), o('No: a factor may never be cancelled.', 'never', 'It may, when it shares nothing with the modulus.')], R);
  });
  item('A7c2', 'T1', 'mc', function (R) {
    var n = int(5, 12, R), a = int(2, n - 2, R), k = int(3, 9, R);
    return mc({ spec: { kind: 'sameplace', n: n, a: a }, prompt: 'Which number stands on the same place as ' + num(a) + ' on a ' + n + '-clock?', hint: 'Differ by whole turns.', explain: 'The difference must be a multiple of ' + n + '.' },
      [o(num(a + k * n), a + k * n), o(num(a + k * n + 1), a + k * n + 1, 'One place too far.'), o(num(a * n), a * n, 'That lands on 0.'), (2 * a === n ? o(num(a + k * n - 1), a + k * n - 1, 'One place short.') : o(num(n - a), n - a, 'That mirrors the place; it does not repeat it.'))], R);
  });
  item('A7c3', 'T1', 'mc', function (R) {
    var n = pick([5, 7, 11], R), c = int(2, 4, R);
    return mc({ spec: { kind: 'respects', n: n, c: c }, prompt: 'Suppose ' + cong('a', 'b', n) + '. Which must be true?', hint: 'Which operation does congruence respect?', explain: 'Products respect congruence: n divides ac − bc.' },
      [o(cong(c + 'a', c + 'b', n), 'mul'), o(T(c + '^a\\equiv ' + c + '^b\\pmod{' + n + '}'), 'exp', 'Exponents do not live on the same clock.'), o(cong('a', 'b', 2 * n), 'dbl', 'a = 0 and b = ' + n + ' fail.'), o(cong('a+1', 'b', n), 'shift', 'One side moved alone.')], R);
  });
  item('A7c4', 'T1', 'mc', function (R) {
    var d = pick([234, 1458, 5211, 7002], R);
    return mc({ spec: { kind: 'why9', d: d }, prompt: 'Why does the digit sum of ' + num(d) + ' leave the same remainder on 9 as the number itself?', hint: 'What is 10 on a 9-clock?', explain: 'Every power of ten stands on 1.' },
      [o(cong(10, 1, 9) + ', so every power of ten is 1.', 'ten1'), o('Because 9 is the largest digit.', 'digit', 'That is not a reason.'), o(cong(10, 0, 9) + ', so places vanish.', 'ten0', '10 leaves 1, not 0.'), o('It only works for this number.', 'one', 'It works for every number.')], R);
  });
  item('A7c5', 'T1', 'mc', function (R) {
    var p = pick([5, 7, 11], R), a = int(2, p - 1, R);
    return mc({ spec: { kind: 'hypothesis', p: p, a: a }, prompt: 'For which base does ' + T('a^{' + (p - 1) + '}\\equiv 1\\pmod{' + p + '}') + ' fail?', hint: 'Read the condition in Fermat’s theorem.', explain: 'A multiple of p stays on 0 for ever.' },
      [o(T('a=' + 3 * p), 3 * p), o(T('a=1'), 1, '1 to any power is 1.'), o(T('a=' + a), a, p + ' does not divide it.'), o(T('a=' + (p + 1)), p + 1, 'It stands on 1.')], R);
  });
  item('A7c6', 'T1', 'mc', function (R) {
    var q = pick([[33, 3, 7], [55, 3, 27], [35, 5, 5]], R);
    return mc({ spec: { kind: 'public', n: q[0], e: q[1], d: q[2] }, prompt: 'A lock uses ' + T('n=' + q[0]) + ', lock power ' + T('e=' + q[1]) + ', open power ' + T('d=' + q[2]) + '. What may be shouted across the rink?', hint: 'Anyone may lock.', explain: 'n and e lock. d stays home.' },
      [o(T('n') + ' and ' + T('e'), 'ne'), o(T('n') + ' and ' + T('d'), 'nd', 'Then anyone can open it.'), o(T('d') + ' only', 'd', 'That gives away the opening key.'), o('The two primes inside ' + T('n'), 'pq', 'The primes let anyone cut the key.')], R);
  });
  item('A7c7', 'T1', 'bug', function (R) {
    var q = pick([[4, 6], [6, 9], [6, 8], [10, 15], [9, 12]], R), k = q[0], m = q[1], y = 1 + m / gcd(k, m);
    return { spec: { kind: 'cancelbug', k: k, m: m }, prompt: 'Someone solves ' + cong(k + 'x', k, m) + '. Tap the false line, then commit the smallest solution above 1.',
      lines: ['One solution is x = 1.', 'Both sides carry the factor ' + k + '.', 'So we may divide by ' + k + ' and keep the same clock.', 'Therefore x stands where 1 stands, and nowhere else.'],
      bad: 2, fields: [{ label: 'next solution', answer: y }], answer: { line: 2, values: [y] }, hint: 'What does the factor share with the clock?', explain: k + ' and ' + m + ' share ' + gcd(k, m) + ', so the clock shrinks to ' + (m / gcd(k, m)) + '.' };
  });
  item('A7c8', 'T1', 'bug', function (R) {
    var q = pick([[2, 100, 5], [2, 50, 7], [3, 100, 7], [2, 72, 11]], R), a = q[0], e = q[1], p = q[2], v = powmod(a, e, p);
    return { spec: { kind: 'fermatbug', a: a, e: e, p: p }, prompt: 'Someone finds ' + T(a + '^{' + e + '}\\pmod{' + p + '}') + '. Tap the false line, then commit the true remainder.',
      lines: ['The modulus ' + p + ' is prime and does not divide ' + a + '.', 'So ' + T(a + '^{' + (p - 1) + '}\\equiv 1') + '.', 'So the exponent may be reduced mod ' + p + '.', 'Then raise the base to the smaller exponent.'],
      bad: 2, fields: [{ label: 'true remainder', answer: v }], answer: { line: 2, values: [v] }, hint: 'How long is one block that equals 1?', explain: 'Reduce the exponent mod ' + (p - 1) + ': ' + e + ' leaves ' + (e % (p - 1)) + '.' };
  });
  item('A7c9', 'T1', 'mc', function (R) {
    var p = pick([5, 7, 11, 13], R), k = pick([100, 202, 1000, 2026], R);
    return mc({ spec: { kind: 'expclock', p: p, k: k }, prompt: 'To shrink ' + T('2^{' + k + '}\\pmod{' + p + '}') + ', the exponent should be reduced mod…', hint: 'Fermat’s block length.', explain: 'Blocks of ' + (p - 1) + ' hops are worth 1.' },
      [o(num(p - 1), p - 1), o(num(p), p, 'The base lives mod p; the exponent does not.'), o(num(2), 2, 'That is the base.'), o(num(p + 1), p + 1, 'Not a Fermat block.')], R);
  });

  /* ================= Tier 2 ================= */
  item('A7w1', 'T2', 'commit', function (R) {
    var e = pick([50, 53, 100, 2026], R);
    return commit({ spec: { kind: 'pow', a: 2, e: e, n: 7 }, prompt: 'Find ' + T('2^{' + e + '}\\pmod 7') + '.', hint: 'Find the cycle of 2 on a 7-clock.', explain: 'The cycle has length 3; ' + e + ' leaves ' + (e % 3) + '.' }, [['remainder', powmod(2, e, 7)]]);
  });
  item('A7w2', 'T2', 'commit', function (R) {
    var n = int(7, 12, R), a = int(40, 99, R), b = int(40, 99, R);
    return commit({ spec: { kind: 'sumprod', a: a, b: b, n: n }, prompt: 'On a ' + n + '-clock, commit the remainders of ' + T(a + '+' + b) + ' and ' + T(a + '\\cdot ' + b) + '.', hint: 'Shrink each number first.', explain: T(a + '\\equiv ' + (a % n)) + ' and ' + T(b + '\\equiv ' + (b % n)) + '.' }, [['sum', (a + b) % n], ['product', (a * b) % n]]);
  });
  item('A7w3', 'T2', 'commit', function (R) {
    var n = pick([11, 12, 13], R), a = int(21, 89, R), b = int(21, 89, R), c = int(21, 89, R);
    return commit({ spec: { kind: 'triple', a: a, b: b, c: c, n: n }, prompt: 'Find ' + T(a + '\\cdot ' + b + '\\cdot ' + c + '\\pmod{' + n + '}') + '.', hint: 'Reduce, multiply two, reduce again.', explain: 'Small numbers carry the same answer.' }, [['remainder', (a * b * c) % n]]);
  });
  item('A7w4', 'T2', 'commit', function (R) {
    var p = pick([11, 13, 17], R), a = int(2, 5, R), e = int(3, 8, R) * (p - 1) + int(1, 3, R);
    return commit({ spec: { kind: 'pow', a: a, e: e, n: p }, prompt: 'Find ' + T(a + '^{' + e + '}\\pmod{' + p + '}') + '.', hint: 'Fermat: drop blocks of p − 1.', explain: e + ' leaves ' + (e % (p - 1)) + ' on ' + (p - 1) + '.' }, [['remainder', powmod(a, e, p)]]);
  });
  item('A7w5', 'T2', 'commit', function (R) {
    var b = pick([3, 7, 8], R), e = int(101, 999, R);
    return commit({ spec: { kind: 'pow', a: b, e: e, n: 10 }, prompt: 'What is the last digit of ' + T(b + '^{' + e + '}') + '?', hint: 'Write the first few last digits.', explain: 'The last digits repeat every four powers.' }, [['last digit', powmod(b, e, 10)]]);
  });
  item('A7w6', 'T2', 'commit', function (R) {
    var a = int(1, 9, R), b = int(0, 9, R), c = int(0, 9, R), x = (9 - (a + b + c) % 9) % 9;
    if (x === 0) { a = a === 9 ? 8 : a + 1; x = (9 - (a + b + c) % 9) % 9; if (x === 0) x = 9; }
    return commit({ spec: { kind: 'missing', a: a, b: b, c: c }, prompt: 'The code ' + T('' + a + b + '\\square ' + c) + ' is divisible by 9, and the missing digit is not 0. Find it.', hint: 'The digit sum must be a multiple of 9.', explain: 'The known digits add to ' + (a + b + c) + '.' }, [['digit', x]]);
  });
  item('A7w7', 'T2', 'commit', function (R) {
    var v = int(10000, 99999, R);
    return commit({ spec: { kind: 'rem', v: v, n: 11 }, prompt: 'What remainder does ' + num(v) + ' leave on 11?', hint: 'Alternate from the right.', explain: 'Plus, minus, plus, minus, plus.' }, [['remainder', v % 11]]);
  });
  item('A7w8', 'T2', 'commit', function (R) {
    var q = pick([[7, 4], [5, 3], [8, 5], [9, 4], [11, 6]], R);
    return commit({ spec: { kind: 'meet', p: q[0], q: q[1] }, prompt: 'One lamp blinks every ' + q[0] + ' s and another every ' + q[1] + ' s. Both blink at second 0. When do they next blink together?', hint: 'Do the periods share a factor?', explain: 'With no shared factor they meet after the product of the periods.' }, [['seconds', q[0] * q[1]]]);
  });
  item('A7w9', 'T2', 'commit', function (R) {
    var m = int(2, 9, R);
    return commit({ spec: { kind: 'encrypt', m: m, e: 3, n: 33 }, prompt: 'Lock the message ' + num(m) + ' with ' + T('e=3') + ', ' + T('n=33') + '.', hint: 'Cube, then keep the remainder.', explain: T(m + '^3\\equiv ' + powmod(m, 3, 33) + '\\pmod{33}') + '.' }, [['locked', powmod(m, 3, 33)]]);
  });

  /* ================= Tier 3 ================= */
  item('A7s1', 'T3', 'plan', function (R) {
    var n = pick([7, 12, 100, 2027], R);
    return plan({ spec: { kind: 'n5', n: n }, prompt: 'Order a proof that ' + T('n^5-n') + ' is divisible by 30 for every whole n, so for ' + T('n=' + n) + ' too.' },
      ['Fermat: ' + T('n^5\\equiv n\\pmod 5') + ' (if 5 divides n, both are 0).', 'Factor: ' + T('n^5-n=(n-1)\\,n\\,(n+1)(n^2+1)') + '.', 'Three neighbours in a row include a multiple of 2 and a multiple of 3.', 'So 2, 3 and 5 each divide it.', 'They share no factor, so 30 divides it.'], R);
  });
  item('A7s2', 'T3', 'commit', function (R) {
    var a = pick([2, 3], R), e = int(20, 99, R);
    return commit({ spec: { kind: 'twoclocks', a: a, e: e }, prompt: 'Find ' + T(a + '^{' + e + '}') + ' on a 5-clock and on a 7-clock, then on a 35-clock.', hint: 'Fermat on 5 and on 7; then find the place below 35 that matches both.', explain: 'Block lengths 4 and 6. One place below 35 matches both remainders.' }, [['mod 5', powmod(a, e, 5)], ['mod 7', powmod(a, e, 7)], ['mod 35', powmod(a, e, 35)]]);
  });
  item('A7s3', 'T3', 'commit', function (R) {
    var q = pick([[7, 4], [5, 3], [9, 4], [11, 5]], R), r = int(1, q[0] - 1, R), s = int(1, q[1] - 1, R), t = 0;
    while (t % q[0] !== r || t % q[1] !== s) t++;
    return commit({ spec: { kind: 'crt', m1: q[0], r1: r, m2: q[1], r2: s }, prompt: 'Find the smallest ' + T('t\\ge 0') + ' with ' + cong('t', r, q[0]) + ' and ' + cong('t', s, q[1]) + '.', hint: 'Walk the places of the first clock and test each on the second.', explain: T('t=' + t) + ' fits both, and nothing smaller does.' }, [['t', t]]);
  });
  item('A7s4', 'T3', 'argue', function (R) {
    var v = pick([111, 4125, 7311, 90210], R);
    var s1 = shuffle(['Yes, 3 divides it.', 'No, 3 does not divide it.'], R), a = [s1.indexOf(v % 3 ? 'No, 3 does not divide it.' : 'Yes, 3 divides it.')];
    var why = [cong(10, 1, 3) + ', so the number and its digit sum share a remainder.', 'Its last digit decides for 3.', '10 is one more than 9, so only the tens digit matters.'], s2 = shuffle(why, R);
    a.push(s2.indexOf(why[0]));
    return { spec: { kind: 'three', v: v }, prompt: 'Is ' + num(v) + ' divisible by 3? Give the verdict and the reason.', hint: 'Extend the 9 test.', explain: '3 divides 9, so every power of ten stands on 1 on a 3-clock.', stages: [{ q: 'Verdict', options: s1 }, { q: 'Reason', options: s2 }], answer: { picks: a } };
  });
  item('A7s5', 'T3', 'commit', function (R) {
    var q = pick([[5, 11, 3], [3, 11, 7], [5, 7, 5], [7, 11, 7]], R), p = q[0], r = q[1], e = q[2], phi = (p - 1) * (r - 1), d = 1;
    while ((e * d) % phi !== 1) d++;
    return commit({ spec: { kind: 'key', p: p, q: r, e: e }, prompt: 'A lock has ' + T('n=' + p * r) + ' and ' + T('e=' + e) + '. Factor n, then give the smallest ' + T('d>0') + ' with ' + T('ed\\equiv 1\\pmod{(p-1)(q-1)}') + '.', hint: 'Factor first.', explain: T('(p-1)(q-1)=' + phi) + ' and ' + T(e + '\\cdot ' + d + '=' + e * d) + '.' }, [['d', d]]);
  });
  item('A7s6', 'T3', 'commit', function (R) {
    var m = int(2, 9, R), c = powmod(m, 3, 33);
    return commit({ spec: { kind: 'decrypt', c: c, d: 7, n: 33 }, prompt: 'A locked number ' + num(c) + ' arrives. With ' + T('n=33') + ' and ' + T('d=7') + ', open it.', hint: 'Square and reduce as you go.', explain: 'The seventh power of ' + c + ' returns ' + m + '.' }, [['message', m]]);
  });
  item('A7s7', 'T3', 'argue', function (R) {
    var q = pick([[341, 11, 31], [561, 3, 187], [1105, 5, 221]], R), n = q[0];
    var s1 = shuffle(['It is not prime.', 'It must be prime.'], R), why = [T(n + '=' + q[1] + '\\times ' + q[2]) + '. The test can only rule numbers out.', 'Fermat’s theorem also runs backwards.', 'Any odd number passing the test is prime.'], s2 = shuffle(why, R);
    return { spec: { kind: 'pseudo', n: n, f: q[1], g: q[2] }, prompt: T('2^{' + (n - 1) + '}\\equiv 1\\pmod{' + n + '}') + '. What does that tell us about ' + num(n) + '?', hint: 'Try to factor it.', explain: 'Fermat goes one way only.', stages: [{ q: 'Verdict', options: s1 }, { q: 'Reason', options: s2 }], answer: { picks: [s1.indexOf('It is not prime.'), s2.indexOf(why[0])] } };
  });

  /* ================= Tier 4 ================= */
  item('A7b1', 'T4', 'plan', function (R) {
    var n = pick([2027, 1003, 4003, 8675307], R);
    return plan({ spec: { kind: 'squares', n: n }, prompt: 'Are there whole numbers with ' + T('x^2+y^2=' + n) + '? Order the proof.' },
      ['Choose the clock: work mod 4.', 'Every square is 0 or 1 mod 4.', 'So a sum of two squares is 0, 1 or 2 mod 4.', 'But ' + cong(n, 3, 4) + '.', 'So no such whole numbers exist.'], R);
  });
  item('A7b2', 'T4', 'proof_strip', function (R) {
    var p = pick([5, 7, 11, 13], R);
    return strip({ spec: { kind: 'flt', p: p }, prompt: 'Prove ' + T('a^{' + (p - 1) + '}\\equiv 1\\pmod{' + p + '}') + ' when ' + p + ' does not divide a. Two strips are traps.', hint: 'Multiply the whole list by a.', explain: 'Shuffle, multiply, cancel.' },
      ['Multiply each of 1 to ' + (p - 1) + ' by a.', 'No two results agree mod ' + p + ', and none is 0.', 'So they are 1 to ' + (p - 1) + ' in a new order.', 'Then ' + T('a^{' + (p - 1) + '}\\cdot ' + (p - 1) + '!\\equiv ' + (p - 1) + '!') + '.', 'Cancel the factorial, factor by factor.'],
      [['It works for a = 2 and a = 3, so it works.', 'Pattern-Jumper'], ['Divide both sides by 0 mod ' + p + ' to finish.', 'Zero-Divider']], R);
  });
  item('A7b3', 'T4', 'plan', function (R) {
    var v = pick([4725, 5832, 7146, 9081], R);
    return plan({ spec: { kind: 'digitproof', v: v }, prompt: 'Order a proof that ' + num(v) + ' is divisible by 9 exactly when its digit sum is.' },
      ['Write the number as digits times powers of ten.', T('10\\equiv 1\\pmod 9') + '.', 'So every power of ten is 1 mod 9.', 'So the number is congruent to its digit sum.', 'Hence 9 divides one exactly when it divides the other.'], R);
  });
  item('A7b4', 'T4', 'proof_strip', function (R) {
    var p = pick([7, 11, 13, 17], R), a = int(2, 5, R);
    return strip({ spec: { kind: 'inverse', p: p, a: a }, prompt: 'Prove that ' + T(a + 'x\\equiv ' + a + 'y\\pmod{' + p + '}') + ' forces ' + T('x\\equiv y') + '. Two strips are traps.', hint: 'Bezout gives an undo number.', explain: 'Build the inverse, then multiply both sides by it.' },
      [T('\\gcd(' + a + ',' + p + ')=1') + '.', 'So by Bezout ' + T(a + 'u+' + p + 'v=1') + ' for some whole u, v.', 'So ' + T(a + 'u\\equiv 1\\pmod{' + p + '}') + '.', 'Multiply both sides by u: ' + T('x\\equiv y') + '.'],
      [['The ' + a + 's look alike, so cross them out.', 'Diagram-Faker'], ['Every number cancels on every clock.', 'Zero-Divider']], R);
  });
  item('A7b5', 'T4', 'proof_strip', function (R) {
    var m = int(2, 32, R);
    return strip({ spec: { kind: 'toylock', m: m }, prompt: 'Prove ' + T('m^{21}\\equiv m\\pmod{33}') + ' for every m, so for ' + T('m=' + m) + '. Two strips are traps.', hint: 'Treat 3 and 11 separately.', explain: 'Fermat on each prime, then join.' },
      ['Mod 3: either m is 0, or ' + T('m^2\\equiv 1') + ' so ' + T('m^{21}\\equiv m') + '.', 'Mod 11: either m is 0, or ' + T('m^{10}\\equiv 1') + ' so ' + T('m^{21}\\equiv m') + '.', 'So 3 and 11 both divide ' + T('m^{21}-m') + '.', 'They share no factor, so 33 divides it.'],
      [['It opened for ' + T('m=2') + ', so it always opens.', 'Pattern-Jumper'], [T('m^{32}\\equiv 1\\pmod{33}') + ' by Fermat, since 33 is a clock.', 'Ouro']], R);
  });
  item('A7b6', 'T4', 'plan', function (R) {
    var n = pick([8, 14, 25, 1000], R);
    return plan({ spec: { kind: 'n3', n: n }, prompt: 'Order a proof that ' + T('n^3-n') + ' is divisible by 6, so for ' + T('n=' + n) + ' too.' },
      ['Factor: ' + T('n^3-n=(n-1)\\,n\\,(n+1)') + '.', 'These are three numbers in a row.', 'One of them is a multiple of 3.', 'At least one of them is even.', '2 and 3 share no factor, so 6 divides the product.'], R);
  });
  item('A7b7', 'T4', 'proof_strip', function (R) {
    var k = pick([2, 5, 8, 11], R);
    return strip({ spec: { kind: 'mod3', k: k }, prompt: 'Prove that ' + T('x^2-3y^2=' + k) + ' has no whole-number solutions. Two strips are traps.', hint: 'Choose the clock that erases the y term.', explain: 'Mod 3 the y term vanishes, and no square stands on 2.' },
      ['Look mod 3, where ' + T('3y^2\\equiv 0') + '.', 'So a solution needs ' + cong('x^2', 2, 3) + '.', 'Squares mod 3: ' + T('0^2\\equiv 0,\\ 1^2\\equiv 1,\\ 2^2\\equiv 1') + '.', 'None is 2, so there is no solution.'],
      [['I tried x up to 100 and found none.', 'Pattern-Jumper'], ['Divide by ' + T('y^2') + ' even when y is 0.', 'Zero-Divider']], R);
  });

  function inst(it, seed) {
    var q = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 7));
    q.id = it.id; q.tier = it.tier; q.fmt = it.fmt;
    return q;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['7'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
