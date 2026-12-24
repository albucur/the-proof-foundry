/* The Proof Foundry · Finale · The Master Stamp item bank (32 items), four tiers across all nine shelves, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, rng = BASE.rng, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  function o(t, v, why) { return { t: t, v: v, why: why }; }
  function num(v) { return T(String(v)); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function choose(n, k) { var r = 1; for (var i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function modpow(a, e, m) { var r = 1; a %= m; while (e > 0) { if (e % 2) r = r * a % m; a = a * a % m; e = Math.floor(e / 2); } return r; }
  function collatzSteps(n) { var s = 0; while (n !== 1) { n = n % 2 === 0 ? n / 2 : 3 * n + 1; s++; } return s; }
  function argue(spec, prompt, hint, explain, verdicts, whys, R) {
    var s1 = shuffle(verdicts, R), s2 = shuffle(whys, R);
    return { spec: spec, prompt: prompt, hint: hint, explain: explain, stages: [{ q: 'Verdict', options: s1 }, { q: 'Reason', options: s2 }], answer: { picks: [s1.indexOf(verdicts[0]), s2.indexOf(whys[0])] } };
  }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'What holds the vault together, and what does not.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One shelf’s tool, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Several shelves at once, and proofs in order.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Build the argument across shelves.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('AFc1', 'T1', 'mc', function (R) {
    var n = pick([1000, 10000, 1000000], R);
    return mc({ spec: { kind: 'simulation' }, prompt: 'A simulation ran ' + n.toLocaleString('en-US') + ' games and the same side won every time. What has it proved?', hint: 'Evidence, or proof?', explain: 'It is evidence about the games it ran, not a proof for every game.' },
      [o('Nothing general: it is evidence, not a proof.', 'evidence'), o('That the side always wins.', 'always', 'The next game was not run.'), o('That the game is fair.', 'fair', 'Winning every time suggests the opposite.'), o('Nothing at all: simulations are useless.', 'useless', 'Evidence is useful; it is just not proof.')], R);
  });
  item('AFc2', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'chainend' }, prompt: 'On the Dependency Map, where does every chain of sound threads end?', hint: 'Follow the threads backwards.', explain: 'At the IOU list of foundations.' },
      [o('At the IOU list of foundations.', 'iou'), o('At the Master Stamp.', 'stamp', 'The stamp certifies; it is not a foundation.'), o('It never ends.', 'never', 'Each step goes back to an earlier plate, so it ends.'), o('At the newest shelf.', 'newest', 'The direction is backwards, to older foundations.')], R);
  });
  item('AFc3', 'T1', 'argue', function (R) {
    return argue({ kind: 'pattern' }, 'The plate “' + T('n^2+n+41') + ' is always prime” was checked for n = 0 to 39. Is it vaulted?', 'What happens at n = 40?', 'At n = 40 the value is 41 × 41.',
      ['No: it is forged, because it rests on examples only.', 'Yes: forty checks are plenty.'], ['At n = 40 it equals 41 × 41.', 'Forty is a large number.', 'It is prime at n = 0.'], R);
  });
  item('AFc4', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'zero' }, prompt: 'The Zero-Divider “proves” 1 = 2. Where does the proof break?', hint: 'Look at what it divides by.', explain: 'It divides by a − b, and a = b, so that is zero.' },
      [o('It divides both sides by a − b, which is zero.', 'zero'), o('It squares both sides.', 'square', 'Squaring is allowed here; the division is not.'), o('It adds a to both sides.', 'add', 'Adding is always allowed.'), o('It never breaks.', 'none', 'Then 1 would equal 2.')], R);
  });
  item('AFc5', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'circle' }, prompt: 'A plate proves the sphere area from Girard’s theorem. Why is that circular?', hint: 'What does Girard rest on?', explain: 'Girard’s theorem rests on the sphere area.' },
      [o('Girard’s theorem itself rests on the sphere area.', 'girard'), o('Because spheres are round.', 'round', 'The shape is not the problem.'), o('Because Girard came later.', 'later', 'Dates do not make a proof circular.'), o('It is not circular.', 'no', 'Each result waits for the other.')], R);
  });
  item('AFc6', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'diagram' }, prompt: 'The Diagram-Faker “proves” every triangle is isosceles. What is wrong?', hint: 'Trust the proof, not the picture.', explain: 'The drawn meeting point lies outside the triangle, so the picture lies.' },
      [o('The drawn point is in the wrong place: it lies outside the triangle.', 'outside'), o('Some triangles are isosceles.', 'some', 'True, but not every triangle.'), o('The drawing is too small.', 'small', 'Size is not the issue.'), o('Nothing: the proof is right.', 'none', 'Not every triangle is isosceles.')], R);
  });
  item('AFc7', 'T1', 'argue', function (R) {
    return argue({ kind: 'collatzopen' }, 'Collatz has been checked for every start up to a huge bound. Is it proved?', 'Can a check cover endlessly many starts?', 'A finite check leaves endlessly many starts unchecked.',
      ['No: it is still open.', 'Yes: the bound is huge.'], ['Endlessly many starts remain unchecked.', 'The bound is small.', 'Collatz is false.'], R);
  });
  item('AFc8', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'coson' }, prompt: 'Which two plates does the law of cosines rest on directly?', hint: 'Shelf III and Shelf V.', explain: 'The distance formula and the unit circle.' },
      [o('The distance formula and the unit circle.', 'du'), o('Euler’s formula and Fermat’s Little Theorem.', 'ef', 'Those belong to other threads.'), o('The Factor Theorem and the discriminant.', 'fd', 'Those are algebra threads.'), o('Nothing: it is a foundation.', 'none', 'It is proved from earlier plates.')], R);
  });
  item('AFc9', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'iou' }, prompt: 'Which of these is on the IOU list of foundations?', hint: 'Which one is assumed, not proved?', explain: 'The parallel postulate is a foundation.' },
      [o('The parallel postulate.', 'par'), o('The law of cosines.', 'cos', 'It is proved from the distance formula and the unit circle.'), o('The inscribed angle theorem.', 'insc', 'It is proved from the angle sum.'), o('The Factor Theorem.', 'factor', 'It is proved from polynomial division.')], R);
  });

  /* ================= Tier 2 ================= */
  item('AFw1', 'T2', 'commit', function (R) {
    var r = pick([5, 25, 50], R), s = Math.sqrt(r / 2);
    return commit({ spec: { kind: 'line', r: r }, prompt: 'Where does the line ' + T('y=x') + ' meet the circle ' + T('x^2+y^2=' + r) + '? Give the positive x-coordinate of one meeting point.', hint: '2x² = ' + r + '.', explain: '(' + s + ', ' + s + ') and (−' + s + ', −' + s + ').' }, [['x', s]]);
  });
  item('AFw2', 'T2', 'commit', function (R) {
    var n = pick([5, 6, 8, 10, 12], R);
    return commit({ spec: { kind: 'segments', n: n }, prompt: num(n) + ' points, every pair joined. How many segments?', hint: 'n(n − 1)/2.', explain: n + ' × ' + (n - 1) + ' / 2.' }, [['segments', choose(n, 2)]]);
  });
  item('AFw3', 'T2', 'commit', function (R) {
    var a = pick([2, 3, 5], R), m = pick([7, 11, 13], R), e = int(1, 30, R) + (m - 1);
    return commit({ spec: { kind: 'fermat', a: a, m: m, e: e }, prompt: 'Commit the remainder when ' + T(a + '^{' + e + '}') + ' is divided by ' + num(m) + '.', hint: 'Fermat: powers repeat every ' + (m - 1) + '.', explain: 'Reduce the exponent mod ' + (m - 1) + '.' }, [['remainder', modpow(a, e, m)]]);
  });
  item('AFw4', 'T2', 'commit', function (R) {
    var b = pick([3, 4, 5, 6], R), a = pick([1, 2], R);
    return commit({ spec: { kind: 'geo', a: a, b: b }, prompt: 'Sum ' + T(a + '+\\tfrac{' + a + '}{' + b + '}+\\tfrac{' + a + '}{' + (b * b) + '}+\\cdots') + '. Give a decimal or fraction.', hint: 'a/(1 − r).', explain: a + '/(1 − 1/' + b + ').' }, [['sum', a / (1 - 1 / b)]]);
  });
  item('AFw5', 'T2', 'commit', function (R) {
    var n = pick([6, 7, 9, 10], R), s = 0; for (var i = 1; i <= n; i++) s += i;
    return commit({ spec: { kind: 'handshake', n: n }, prompt: num(n) + ' teams, each plays every other once. How many games?', hint: 'Add 1 + 2 + … + ' + (n - 1) + '.', explain: n + ' × ' + (n - 1) + ' / 2.' }, [['games', s - n]]);
  });
  item('AFw6', 'T2', 'commit', function (R) {
    var p = pick([2, 4, 6, 8], R);
    return commit({ spec: { kind: 'euclid', p: p }, prompt: 'Euclid’s recipe for the primes up to ' + num(p) + ': multiply them and add 1. Commit the result.', hint: 'List the primes first.', explain: 'Product plus 1.' },
      [['value', [2, 3, 5, 7, 11, 13].filter(function (q) { return q <= p; }).reduce(function (x, q) { return x * q; }, 1) + 1]]);
  });
  item('AFw7', 'T2', 'commit', function (R) {
    var k = pick([5, 10, 11, 17, 23], R);
    return commit({ spec: { kind: 'goldbach', k: k }, prompt: 'Write ' + num(2 * k) + ' as a sum of two primes. Commit the smaller prime.', hint: 'Try the small primes.', explain: 'Goldbach is still open in general, but small cases are easy.' },
      [['prime', (function () { function ip(x) { if (x < 2) return false; for (var d = 2; d * d <= x; d++) if (x % d === 0) return false; return true; } for (var q = 2; q <= k; q++) if (ip(q) && ip(2 * k - q)) return q; return 0; })()]]);
  });
  item('AFw8', 'T2', 'commit', function (R) {
    var n = pick([6, 12, 7, 9], R);
    return commit({ spec: { kind: 'colsteps', n: n }, prompt: 'Start the Collatz trail at ' + num(n) + '. How many steps to reach 1?', hint: 'Halve if even, triple and add one if odd.', explain: 'Count the steps.' }, [['steps', collatzSteps(n)]]);
  });
  item('AFw9', 'T2', 'commit', function (R) {
    var a = pick([3, 4, 6, 12], R), b = pick([2, 5, 10], R);
    return commit({ spec: { kind: 'dist', a: a, b: b }, prompt: 'Distance from (0, 0) to ' + T('(' + a + ',\\ ' + b + ')') + '?', hint: 'Pythagoras.', explain: '√(' + a * a + ' + ' + b * b + ').' }, [['distance', Math.sqrt(a * a + b * b)]]);
  });

  /* ================= Tier 3 ================= */
  item('AFs1', 'T3', 'commit', function (R) {
    var e = pick([3, 4, 5, 6, 10], R);
    return commit({ spec: { kind: 'div6', e: e }, prompt: 'Prove by any shelf’s tool that ' + T('7^n-1') + ' is always divisible by 6. Commit the remainder when ' + T('7^{' + e + '}-1') + ' is divided by 6.', hint: '7 ≡ 1 (mod 6).', explain: 'Every power of 7 is 1 mod 6.' }, [['remainder', (modpow(7, e, 6) + 5) % 6]]);
  });
  item('AFs2', 'T3', 'commit', function (R) {
    var n = pick([3, 4, 5, 6], R);
    return commit({ spec: { kind: 'poly', n: n }, prompt: 'A connected planar map has ' + T('V=' + (n + 2)) + ' vertices and ' + T('F=' + n) + ' faces. Using Euler’s formula, how many edges?', hint: 'V − E + F = 2.', explain: 'E = V + F − 2.' }, [['edges', 2 * n]]);
  });
  item('AFs3', 'T3', 'commit', function (R) {
    var t = pick([3, 6, 9, 12], R);
    return commit({ spec: { kind: 'parab', t: t }, prompt: 'A parabolic arch has triangle area ' + num(t) + '. Using Archimedes and the geometric series, what is the segment area?', hint: '4/3 of the triangle.', explain: '4/3 × ' + t + '.' }, [['area', 4 * t / 3]]);
  });
  item('AFs4', 'T3', 'commit', function (R) {
    var r = pick([1, 2, 3], R);
    return commit({ spec: { kind: 'sphere', r: r }, prompt: 'A sphere of radius ' + num(r) + ' has surface area how many times π? Use the volume and the thin pyramids.', hint: 'V = rS/3.', explain: '4 × ' + r * r + '.' }, [['area', 4 * r * r]]);
  });
  item('AFs5', 'T3', 'plan', function (R) {
    return plan({ spec: { kind: 'sqrtplan' }, prompt: 'Order the proof that the square root of 2 is irrational.' },
      ['Suppose √2 = a/b in lowest terms.', 'Then a² = 2b², so a is even.', 'Then b² is even, so b is even.', 'But then a and b share a factor, contradicting lowest terms.', 'So √2 is irrational.'], R);
  });
  item('AFs6', 'T3', 'proof_strip', function (R) {
    var e = pick([5, 7, 9], R);
    return strip({ spec: { kind: 'div6proof', e: e }, prompt: 'Prove that ' + T('7^n-1') + ' is always divisible by 6. Two strips are traps.', hint: 'Use a clock with 6 hours.', explain: '7 ≡ 1 (mod 6).' },
      ['7 ≡ 1 (mod 6).', 'So 7ⁿ ≡ 1ⁿ = 1 (mod 6).', 'So 7ⁿ − 1 ≡ 0 (mod 6).', 'So 6 divides 7ⁿ − 1 for every n.'],
      [['Check it for n = ' + e + ' and a few more.', 'Pattern-Jumper'], ['It is divisible by 6 because 7 − 1 = 6.', 'Ouro']], R);
  });
  item('AFs7', 'T3', 'commit', function (R) {
    var n = pick([3, 4, 6, 8], R);
    return commit({ spec: { kind: 'nested', n: n }, prompt: 'Start with a square of area ' + num(n) + '. Join the midpoints repeatedly. What is the total area of all the squares?', hint: 'Each square has half the area.', explain: n + ' + ' + n + '/2 + … = 2 × ' + n + '.' }, [['area', 2 * n]]);
  });

  /* ================= Tier 4 ================= */
  item('AFb1', 'T4', 'plan', function (R) {
    return plan({ spec: { kind: 'colour' }, prompt: 'Colour every point of the plane in two colours. Order the proof that two points exactly 1 apart share a colour.' },
      ['Draw an equilateral triangle of side 1.', 'It has three corners, each coloured one of two colours.', 'By the pigeonhole principle, two corners share a colour.', 'Those two corners are exactly 1 apart.', 'So two points exactly 1 apart share a colour.'], R);
  });
  item('AFb2', 'T4', 'plan', function (R) {
    return plan({ spec: { kind: 'fraclist' }, prompt: 'Make one list containing every positive fraction. Order the plan.' },
      ['Group the fractions by the sum of top and bottom.', 'List the groups in order of that sum.', 'Inside each group, order by the top.', 'Skip any fraction that already appeared.', 'Every positive fraction appears exactly once.'], R);
  });
  item('AFb3', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'primesproof' }, prompt: 'Prove there are infinitely many primes. Two strips are traps.', hint: 'Euclid’s recipe.', explain: 'Any finite list can be extended.' },
      ['Take any finite list of primes.', 'Multiply them all and add 1.', 'The new number has a prime factor.', 'That prime factor is not on the list, so no finite list holds them all.'],
      [['The primes get rarer, so they stop.', 'Pattern-Jumper'], ['There are infinitely many primes because they go on forever.', 'Ouro']], R);
  });
  item('AFb4', 'T4', 'commit', function (R) {
    var n = pick([5, 6, 7], R);
    return commit({ spec: { kind: 'pigeon', n: n }, prompt: 'Colour the numbers 1 to ' + num(2 * n + 1) + ' in two colours. Commit how many must share a colour, at least.', hint: 'Split as evenly as possible.', explain: (n + 1) + ' of ' + (2 * n + 1) + '.' }, [['most', n + 1]]);
  });
  item('AFb5', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'eulerproof' }, prompt: 'Prove Euler’s formula V − E + F = 1 for a connected network drawn without crossings (faces count the outside). Two strips are traps.', hint: 'Build the network one edge at a time.', explain: 'Each edge adds a vertex or a face.' },
      ['Start with one vertex: V − E + F = 1 − 0 + 0 = 1.', 'Add an edge to a new vertex: V and E both grow by 1.', 'Add an edge between existing vertices: E grows by 1 and so does F.', 'So V − E + F stays 1, by induction.'],
      [['Draw three networks and count.', 'Pattern-Jumper'], ['V − E + F = 1 because Euler said it.', 'Ouro']], R);
  });
  item('AFb6', 'T4', 'commit', function (R) {
    var k = pick([1, 2, 3, 5], R);
    return commit({ spec: { kind: 'hotel', k: k }, prompt: 'A full hotel with endlessly many rooms takes an endless bus. Old guests move to even rooms. Which room does newcomer ' + num(k) + ' take?', hint: 'Odd rooms.', explain: '2k − 1.' }, [['room', 2 * k - 1]]);
  });
  item('AFb7', 'T4', 'argue', function (R) {
    return argue({ kind: 'perfect' }, 'Every perfect number found so far is even. Is there an odd perfect number?', 'What would settle it?', 'None has been found and none has been ruled out.',
      ['Nobody knows: it is still open.', 'No: none has been found.'], ['Not finding one is not a proof that none exists.', 'Even perfect numbers are rare.', 'Odd numbers cannot be perfect because they are odd.'], R);
  });

  function inst(it, seed) {
    var q = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 9));
    q.id = it.id; q.tier = it.tier; q.fmt = it.fmt;
    return q;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['F'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(window);
