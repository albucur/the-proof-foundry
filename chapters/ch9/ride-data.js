/* The Proof Foundry · Chapter IX · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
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
  function fr(a, b) { return T('\\tfrac{' + a + '}{' + b + '}'); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function F(a, b) { var d = gcd(a, b); return [a / d, b / d]; }
  function geo(a, b, n) { /* sum of a/b + (a/b)^2 ... n terms: returns value */ var r = a / b, s = 0, t = 1, k; for (k = 1; k <= n; k++) { t *= r; s += t; } return s; }
  function argue(spec, prompt, hint, explain, verdicts, whys, R) {
    var s1 = shuffle(verdicts, R), s2 = shuffle(whys, R);
    return { spec: spec, prompt: prompt, hint: hint, explain: explain, stages: [{ q: 'Verdict', options: s1 }, { q: 'Reason', options: s2 }], answer: { picks: [s1.indexOf(verdicts[0]), s2.indexOf(whys[0])] } };
  }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'Where infinity fools the eye, and why.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One rule from Chapter IX, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Several shelves at once, and proofs in order.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Build the list, the pairing or the proof.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A9c1', 'T1', 'mc', function (R) {
    var n = pick([10, 100, 1000], R);
    return mc({ spec: { kind: 'shrink' }, prompt: 'The harmonic terms ' + T('1/n') + ' shrink to 0 (at n = ' + num(n) + ' the term is tiny). Why does that not settle whether the sum is finite?', hint: 'Shrinking is needed. Is it enough?', explain: 'Blocks of terms each exceed 1/2, so the sum passes every bound.' },
      [o('Shrinking is needed but not enough: blocks of terms each exceed 1/2.', 'blocks'), o('It does settle it: shrinking terms always give a finite sum.', 'always', 'The harmonic series is the counterexample.'), o('It does not, because the terms do not really shrink.', 'noshrink', 'They do shrink to 0.'), o('It does, because the sum is less than 2.', 'two', 'Past 1/4 the sum already exceeds 2.')], R);
  });
  item('A9c2', 'T1', 'argue', function (R) {
    var b = pick([2, 3, 4, 5], R);
    return argue({ kind: 'ratio', b: b }, 'Is ' + T('1+' + b + '+' + (b * b) + '+' + (b * b * b) + '+\\cdots') + ' a finite sum?', 'What happens to the terms?', 'A geometric series is finite only when the ratio lies between −1 and 1.',
      ['No: the partial sums pass every bound.', 'Yes: it settles at a finite number.'], ['Each term is at least as big as the one before, so they do not shrink to 0.', 'Every series with positive terms has a finite sum.', 'It settles at 1/(1 − ' + b + ').'], R);
  });
  item('A9c3', 'T1', 'mc', function (R) {
    var k = pick([3, 5, 8], R);
    return mc({ spec: { kind: 'hotel1', k: k }, prompt: 'Hilbert’s hotel is full, and ' + num(k) + ' new guests arrive. What should the guests do?', hint: 'Make room at the start of the corridor.', explain: 'Each guest moves up k rooms.' },
      [o('The guest in room n moves to room n + ' + k + '.', 'shift'), o('Every guest stays put, and the newcomers wait outside.', 'wait', 'Then the new guests get no room.'), o('Nothing: the hotel is full.', 'none', 'A full infinite hotel can still make room.'), o('The new guests share rooms.', 'share', 'Each guest gets a room of his own.')], R);
  });
  item('A9c4', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'samesize' }, prompt: 'What does it mean to say the even numbers and all the whole numbers have the same size?', hint: 'Pair them up.', explain: 'A perfect pairing: n matches 2n.' },
      [o('There is a perfect pairing: n matches 2n, none left over.', 'pair'), o('The evens are half as many.', 'half', 'Halving works for finite sets only.'), o('Both are endless, so all endless sets are equal.', 'all', 'Some infinities are bigger than others.'), o('The evens can be counted in one afternoon.', 'count', 'Neither set can.')], R);
  });
  item('A9c5', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'koch' }, prompt: 'The Koch snowflake fits inside a small case. What is true of its edge?', hint: 'What does each step do to the perimeter?', explain: 'The perimeter grows by 4/3 each step, past every bound.' },
      [o('It is endless: the perimeter grows by 4/3 each step.', 'endless'), o('It is finite, because the area is finite.', 'finite', 'Area and edge are different measurements.'), o('It shrinks at every step.', 'shrink', 'It grows.'), o('It equals the circle around it.', 'circle', 'It grows past that circle’s length.')], R);
  });
  item('A9c6', 'T1', 'argue', function (R) {
    var d = pick([4, 5], R);
    return argue({ kind: 'diagwhy', d: d }, 'In Cantor’s diagonal, why build the new number using only the digits 4 and 5?', 'Can one number have two decimal spellings?', 'Spellings like 0.4999… = 0.5000… could make “different digits” hide the same number.',
      ['To avoid two spellings of one number.', 'Because 4 and 5 are easy to write.'], ['A number ending in endless 9s equals one ending in endless 0s.', 'Because other digits are not allowed in decimals.', 'Because the list only uses 4s and 5s.'], R);
  });
  item('A9c7', 'T1', 'mc', function (R) {
    var r = pick([10, 20, 5], R);
    return mc({ spec: { kind: 'sphere', r: r }, prompt: 'A sphere sits snugly in a cylinder of radius ' + num(r) + '. What part of the cylinder does the sphere fill?', hint: 'Compare 4/3 π r³ with 2 π r³.', explain: 'Two thirds, as Archimedes found.' },
      [o('Two thirds.', 2 / 3), o('Half.', 1 / 2, 'Compare the volumes again.'), o('Three quarters.', 3 / 4, 'That is too much.'), o('One third.', 1 / 3, 'That is too little.')], R);
  });
  item('A9c8', 'T1', 'mc', function (R) {
    return mc({ spec: { kind: 'zeno' }, prompt: 'Zeno: before reaching the net, the serve must go halfway, then half the rest, endlessly. Why does it still arrive?', hint: 'Add the pieces.', explain: 'Endless pieces can have a finite total: 1/2 + 1/4 + … = 1.' },
      [o('Endless pieces can add to a finite total: the sum is 1.', 'sum'), o('It never arrives.', 'never', 'The sum of the pieces is finite.'), o('The pieces stop shrinking.', 'stop', 'They keep shrinking; the sum is still finite.'), o('Because the net moves.', 'net', 'Nothing moves but the ball.')], R);
  });
  item('A9c9', 'T1', 'mc', function (R) {
    var n = pick([2, 3, 4], R);
    return mc({ spec: { kind: 'vonn', n: n }, prompt: 'John von Neumann builds numbers from the empty set. What is ' + num(n) + ' in his construction?', hint: 'Each number is the set of all the numbers before it.', explain: 'n = {0, 1, …, n − 1}.' },
      [o('The set of ' + ['0, 1', '0, 1 and 2', '0, 1, 2 and 3'][n - 2] + '.', 'set'), o('The empty set.', 'empty', 'Only 0 is the empty set.'), o('A set with ' + (n + 1) + ' members.', 'plus', 'Count the numbers before it.'), o('A set with ' + (n - 1) + ' members.', 'minus', 'Count 0 as well.')], R);
  });

  /* ================= Tier 2 ================= */
  item('A9w1', 'T2', 'commit', function (R) {
    var a = pick([1, 2, 3, 4, 5], R), b = pick([3, 4, 5, 6], R);
    return commit({ spec: { kind: 'geo', a: a, b: b }, prompt: 'Sum ' + T(a + '+\\tfrac{' + a + '}{' + b + '}+\\tfrac{' + a + '}{' + (b * b) + '}+\\cdots') + '. Give the answer as a decimal or fraction.', hint: 'First term a, ratio 1/b: a/(1 − r).', explain: a + '/(1 − 1/' + b + ').' }, [['sum', a / (1 - 1 / b)]]);
  });
  item('A9w2', 'T2', 'commit', function (R) {
    var n = int(2, 8, R);
    return commit({ spec: { kind: 'pgap', n: n }, prompt: 'After ' + num(n) + ' terms of 1/2 + 1/4 + 1/8 + …, what gap to 1 is left? Give a fraction.', hint: 'The gap equals the last term.', explain: '1/2ⁿ.' }, [['gap', Math.pow(0.5, n)]]);
  });
  item('A9w3', 'T2', 'commit', function (R) {
    var t = pick([2, 3, 6, 9, 12], R);
    return commit({ spec: { kind: 'parab', t: t }, prompt: 'A parabolic arch has triangle area ' + num(t) + '. What is the area of the segment?', hint: 'The segment is 4/3 of its triangle.', explain: '4/3 × ' + t + '.' }, [['area', 4 * t / 3]]);
  });
  item('A9w4', 'T2', 'commit', function (R) {
    var r = pick([1, 2, 3, 5, 6], R);
    return commit({ spec: { kind: 'circ', r: r }, prompt: 'A circle has radius ' + num(r) + '. Its area is how many times π?', hint: 'πr².', explain: r + '² = ' + r * r + '.' }, [['area', r * r]]);
  });
  item('A9w5', 'T2', 'commit', function (R) {
    var r = pick([1, 3, 6], R);
    return commit({ spec: { kind: 'sph', r: r }, prompt: 'A sphere has radius ' + num(r) + '. Its volume is how many times π?', hint: '4/3 π r³.', explain: '4/3 × ' + r * r * r + '.' }, [['volume', 4 * r * r * r / 3]]);
  });
  item('A9w6', 'T2', 'commit', function (R) {
    var n = int(1, 4, R), pw = Math.pow(3, n);
    return commit({ spec: { kind: 'kochp', n: n }, prompt: 'A snowflake starts with perimeter 3. What is its perimeter after ' + num(n) + ' step' + (n > 1 ? 's' : '') + '? Give a fraction or whole number.', hint: 'Multiply by 4/3 each step.', explain: '3 × (4/3)ⁿ.' }, [['perimeter', 3 * Math.pow(4, n) / pw]]);
  });
  item('A9w7', 'T2', 'commit', function (R) {
    var k = int(2, 40, R);
    return commit({ spec: { kind: 'bus', k: k }, prompt: 'An endless bus arrives at the full hotel. Old guests move to even rooms. Which room does newcomer ' + num(k) + ' take?', hint: 'Newcomers take the odd rooms.', explain: '2k − 1.' }, [['room', 2 * k - 1]]);
  });
  item('A9w8', 'T2', 'commit', function (R) {
    var h = pick([1, 2, 3, 4, 6, 8], R);
    return commit({ spec: { kind: 'bounce', h: h }, prompt: 'A ball is dropped from ' + num(2 * h) + ' m and rebounds to half its height each time. How far does it travel in metres?', hint: 'First fall once; each later height twice.', explain: '2h + 2(h + h/2 + …) = 2h + 4h.' }, [['path', 6 * h]]);
  });
  item('A9w9', 'T2', 'commit', function (R) {
    var n = int(1, 5, R);
    return commit({ spec: { kind: 'sierp', n: n }, prompt: 'A Sierpinski triangle starts with area 1. What area is left after ' + num(n) + ' step' + (n > 1 ? 's' : '') + '? Give a fraction.', hint: 'Three quarters remain each step.', explain: '(3/4)ⁿ.' }, [['area', Math.pow(3, n) / Math.pow(4, n)]]);
  });

  /* ================= Tier 3 ================= */
  item('A9s1', 'T3', 'commit', function (R) {
    var n = pick([3, 4, 6, 8], R);
    return commit({ spec: { kind: 'nested', n: n }, prompt: 'Start with a square of area ' + num(n) + '. Join the midpoints to make a new square inside, and repeat endlessly. What is the total area of all the squares?', hint: 'Each square has half the area of the one before.', explain: n + ' + ' + n + '/2 + ' + n + '/4 + … = 2 × ' + n + '.' }, [['area', 2 * n]]);
  });
  item('A9s2', 'T3', 'commit', function (R) {
    var s = pick([1, 2, 3, 9], R);
    return commit({ spec: { kind: 'kocha', s: s }, prompt: 'A snowflake starts as a triangle of area ' + num(s) + '. What area does it approach after endlessly many steps?', hint: 'Limit 8/5 of the start.', explain: '8/5 × ' + s + '.' }, [['area', 8 * s / 5]]);
  });
  item('A9s3', 'T3', 'commit', function (R) {
    var r = pick([3, 6], R);
    return commit({ spec: { kind: 'cyl', r: r }, prompt: 'A sphere of radius ' + num(r) + ' sits snugly in a cylinder. The cylinder’s volume minus the sphere’s volume is how many times π?', hint: 'Cylinder 2πr³, sphere 4/3 πr³.', explain: '2/3 π r³.' }, [['diff', 2 * r * r * r / 3]]);
  });
  item('A9s4', 'T3', 'commit', function (R) {
    var p = pick([2, 4, 5], R);
    return commit({ spec: { kind: 'bounceq', p: p }, prompt: 'A puck is dropped from ' + num(p) + ' m. Each bounce reaches a quarter of the height it fell from. How far does it travel in metres before it rests?', hint: 'First fall, then each later height twice.', explain: p + ' + 2 × (p/4)/(1 − 1/4).' }, [['path', p + 2 * (p / 4) / (1 - 1 / 4)]]);
  });
  item('A9s5', 'T3', 'commit', function (R) {
    var n = int(2, 6, R);
    return commit({ spec: { kind: 'layers', n: n }, prompt: 'A parabola segment is filled by triangles: 1, then 1/4, then 1/16, and so on. After the first triangle and ' + num(n) + ' more layers, what gap to 4/3 remains? Give a fraction.', hint: 'The gap is a third of the last layer.', explain: '1/(3 · 4ⁿ).' }, [['gap', 1 / (3 * Math.pow(4, n))]]);
  });
  item('A9s6', 'T3', 'plan', function (R) {
    var n = pick([4, 8, 16], R);
    return plan({ spec: { kind: 'harmplan', n: n }, prompt: 'Order Oresme’s proof that the harmonic series passes every bound, even past ' + num(n) + '.' },
      ['Write 1 + 1/2 + (1/3 + 1/4) + (1/5 + … + 1/8) + …', 'In each bracket every term is at least the last one.', 'So each bracket is at least one half.', 'Adding enough brackets passes any bound.', 'So the partial sums grow without bound.'], R);
  });
  item('A9s7', 'T3', 'argue', function (R) {
    var k = pick([2, 3], R);
    return argue({ kind: 'busk', k: k }, 'A full hotel receives ' + num(k) + ' buses, each with endlessly many guests. Can everyone be housed?', 'Share the rooms by remainders.', 'Yes: split the rooms into ' + (k + 1) + ' families.',
      ['Yes.', 'No.'], ['Move old guests to rooms ' + (k + 1) + 'n and give each bus one of the other remainders.', 'There are too many guests for any rule.', 'Only one bus can be housed.'], R);
  });

  /* ================= Tier 4 ================= */
  item('A9b1', 'T4', 'plan', function (R) {
    var n = pick(['positive', 'all'], R);
    return plan({ spec: { kind: 'fraclist' }, prompt: 'Order a plan that makes one list containing every positive fraction.' },
      ['Group fractions by the sum of top and bottom.', 'Sums 2, 3, 4, … come in order, one group after another.', 'Inside a group, go by the top, smallest first.', 'Skip any fraction that already appeared in lowest terms.', 'Every fraction has a finite top-plus-bottom, so it appears.'], R);
  });
  item('A9b2', 'T4', 'proof_strip', function (R) {
    var n = pick([1, 2, 3], R);
    return strip({ spec: { kind: 'diagproof' }, prompt: 'Prove that the decimals between 0 and 1 cannot be listed. Two strips are traps.', hint: 'Defeat each row at one digit.', explain: 'The diagonal number is missing.' },
      ['Suppose a list held every decimal between 0 and 1.', 'Build a number whose n-th digit differs from the n-th digit of the n-th entry, using only 4s and 5s.', 'The new number differs from every entry of the list.', 'So it is missing, and no such list exists.'],
      [['Check the first thousand decimals and see none is missing.', 'Pattern-Jumper'], ['The list is complete because it lists every number in it.', 'Ouro']], R);
  });
  item('A9b3', 'T4', 'proof_strip', function (R) {
    var r = pick([2, 3, 4], R);
    return strip({ spec: { kind: 'geoproof', r: r }, prompt: 'Prove that 1 + 1/' + r + ' + 1/' + (r * r) + ' + … = ' + T('\\tfrac{' + r + '}{' + (r - 1) + '}') + '. Two strips are traps.', hint: 'Start from the finite sum.', explain: 'The tail shrinks to 0.' },
      ['From VI.2, the sum of the first n terms is (' + r + '/' + (r - 1) + ')(1 − 1/' + r + 'ⁿ).', 'As n grows, 1/' + r + 'ⁿ shrinks to 0.', 'So the partial sums get and stay as close to ' + r + '/' + (r - 1) + ' as you like.', 'By definition, the endless sum is ' + r + '/' + (r - 1) + '.'],
      [['Add up a few terms and stop when it looks close.', 'Pattern-Jumper'], ['The sum equals the sum.', 'Ouro']], R);
  });
  item('A9b4', 'T4', 'plan', function (R) {
    var n = pick([5, 9], R);
    return plan({ spec: { kind: 'evens' }, prompt: 'Order a proof that the even whole numbers 2, 4, 6, … and all whole numbers 1, 2, 3, … have the same size, using a list that starts at ' + num(n) + ' or anywhere else.' },
      ['Match each whole number n with the even number 2n.', 'Every whole number gets exactly one partner.', 'Every even number 2k is the partner of k, so none is missed.', 'No two whole numbers share a partner.', 'A perfect pairing means the same size.'], R);
  });
  item('A9b5', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'kochproof' }, prompt: 'Prove that the Koch snowflake has endless perimeter but finite area. Two strips are traps.', hint: 'Two geometric behaviours.', explain: 'Perimeter × 4/3; area adds shrinking quarters-of-ninths.' },
      ['Each step multiplies the perimeter by 4/3.', 'So the perimeter passes every bound.', 'Each step adds (1/3)(4/9)ᵏ⁻¹ of the start to the area.', 'That geometric series sums to a finite amount, so the area tends to 8/5 of the start.'],
      [['Draw five steps and measure with a ruler.', 'Pattern-Jumper'], ['The perimeter is endless because it is endless.', 'Ouro']], R);
  });
  item('A9b6', 'T4', 'plan', function (R) {
    return plan({ spec: { kind: 'hotelplan' }, prompt: 'Order the argument that a full hotel with endlessly many rooms can house a bus with endlessly many new guests.' },
      ['Move the guest in room n to room 2n.', 'Every old guest still has a room, and all even rooms are taken.', 'All odd rooms are now empty, and there are endlessly many.', 'Put newcomer k in room 2k − 1.', 'Everyone has exactly one room, and nobody is evicted.'], R);
  });
  item('A9b7', 'T4', 'proof_strip', function (R) {
    var t = pick([3, 6, 9], R);
    return strip({ spec: { kind: 'parabproof', t: t }, prompt: 'A parabolic arch has triangle area ' + num(t) + '. Prove its segment is ' + T('\\tfrac43\\cdot ' + t) + '. Two strips are traps.', hint: 'Layers of triangles.', explain: 'A geometric series with ratio 1/4.' },
      ['The first triangle has area ' + t + '.', 'Each new layer of triangles adds a quarter of the layer before.', 'So the segment is ' + t + '(1 + 1/4 + 1/16 + …).', 'The geometric series sums to 4/3, so the segment is 4/3 × ' + t + '.'],
      [['Measure the arch on graph paper.', 'Pattern-Jumper'], ['The segment is 4/3 because Archimedes said so.', 'Ouro']], R);
  });

  function inst(it, seed) {
    var q = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 9));
    q.id = it.id; q.tier = it.tier; q.fmt = it.fmt;
    return q;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['9'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(window);
