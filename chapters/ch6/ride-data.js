/* The Proof Foundry · Chapter VI · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from with SymPy. Load after chapters/ch1/ride-data.js (shared grading). */
(function (root) {
  'use strict';
  var BASE = root.TPF_RIDE_DATA, rng = BASE.rng, shuffle = BASE.shuffle;
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  function pick(a, R) { return a[Math.floor(R() * a.length)]; }
  function int(lo, hi, R) { return lo + Math.floor(R() * (hi - lo + 1)); }
  function sg(n) { return n < 0 ? String(n) : '+' + n; }
  /* (x-a) with the sign tidied */
  function br(v, a) { return a ? '(' + v + sg(-a) + ')' : v; }
  function pt(x, y) { return '(' + x + ',\\,' + y + ')'; }
  /* options[0] is the right one; returns them shuffled with the matching answer index */
  function mc(o, opts, R) { var idx = shuffle(opts.map(function (_, i) { return i; }), R); o.options = idx.map(function (i) { return opts[i]; }); o.answer = { choice: idx.indexOf(0) }; return o; }
  function commit(o, fields) { o.fields = fields.map(function (f) { return { label: f[0], answer: f[1] }; }); o.answer = { values: fields.map(function (f) { return f[1]; }) }; return o; }
  function plan(o, steps, R) { var idx; do { idx = shuffle(steps.map(function (_, i) { return i; }), R); } while (idx.every(function (v, i) { return v === i; })); o.steps = idx.map(function (i) { return steps[i]; }); o.start = idx; o.answer = { order: steps.map(function (_, i) { return idx.indexOf(i); }) }; return o; }
  function strip(o, valid, decoys, R) { var all = valid.map(function (t, i) { return { id: 'v' + i, t: t }; }).concat(decoys.map(function (d, i) { return { id: 'd' + i, t: d[0], who: d[1] }; })); o.bank = shuffle(all, R); o.answer = { chain: valid.map(function (_, i) { return 'v' + i; }) }; return o; }
  /* two staged choices; each list's first entry is the right one */
  function argue(o, a, b, R) { var s1 = shuffle(a[1], R), s2 = shuffle(b[1], R); o.stages = [{ q: a[0], options: s1 }, { q: b[0], options: s2 }]; o.answer = { picks: [s1.indexOf(a[1][0]), s2.indexOf(b[1][0])] }; return o; }
  function d(n) { return T(n + '^\\circ'); }
  function num(v) { return T(String(v)); }

  function num(v) { return T(String(v)); }
  function big(v) { return String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ','); }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'Why the undo exists, and what breaks without it.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One law from Chapter VI, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Recursions, logs and races across steps.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Build the induction yourself.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }
  function o(t, v, why) { return { t: t, v: v, why: why }; }

  /* ================= Tier 1 ================= */
  item('A6c1', 'T1', 'mc', function (R) {
    var n = pick([10, 20, 50, 64, 100, 1000], R);
    return mc({ spec: { kind: 'pucks', n: n }, prompt: 'A “proof” says any ' + num(n) + ' pucks share one colour. Its step splits k + 1 pucks into two groups of k. Where does it break?', hint: 'Try the smallest step by hand.', explain: 'With two pucks the groups are {1} and {2}. They share nothing.' },
      [o('From 1 puck to 2: the two groups do not overlap.', 1), o('At the base: one puck may have two colours.', 0, 'One puck has its one colour.'), o('From ' + (n - 1) + ' pucks to ' + n + ': the groups grow too large.', n - 1, 'Large groups overlap happily.'), o('Nowhere: induction proves it.', -1, 'Pucks of two colours exist.')], R);
  });
  item('A6c2', 'T1', 'mc', function (R) {
    var c = pick([1, 2, 3, 5, 7, 9], R);
    return mc({ spec: { kind: 'nobase', c: c }, prompt: 'Claim: ' + T('1+2+\\dots+2^{n-1}=2^n+' + c) + '. Suppose it held at k. Adding ' + T('2^k') + ' gives ' + T('2^{k+1}+' + c) + '. Is it proved?', hint: 'Check n = 1.', explain: 'At n = 1 the left side is 1 and the right side is ' + (2 + c) + '. A step with no base proves nothing.' },
      [o('No: the base case fails.', 'base'), o('Yes: the step works.', 'yes', 'The step alone is not enough.'), o('No: the step is wrong.', 'step', 'The step is sound.'), o('Yes, but only for large n.', 'large', 'It is false for every n.')], R);
  });
  item('A6c3', 'T1', 'mc', function (R) {
    var a = pick([2, 3, 5, 7, 10], R), n = int(2, 6, R);
    return mc({ spec: { kind: 'zero', a: a, n: n }, prompt: 'Why must ' + T(a + '^0') + ' be 1?', hint: 'Keep the exponent law true.', explain: T(a + '^{' + n + '}\\cdot ' + a + '^0=' + a + '^{' + n + '}') + ' leaves only one choice.' },
      [o('So that ' + T(a + '^{' + n + '}\\cdot ' + a + '^0=' + a + '^{' + n + '}') + ' stays true.', 'law'), o('Because no factors make nothing, so really it is 0.', 'zeroo', 'Then every product with it would be 0.'), o('Because it is ' + a + ' times 0.', 'times', 'Exponents are not multiplication by the exponent.'), o('It is a rule with no reason.', 'none', 'The exponent law forces it.')], R);
  });
  item('A6c4', 'T1', 'mc', function (R) {
    var k = int(2, 9, R), m = int(2, 5, R);
    return mc({ spec: { kind: 'invertible' }, prompt: 'Which machine has an undo button on all real numbers?', hint: 'No two inputs may share an output.', explain: 'A straight line that is not flat never repeats a height.' },
      [o(T(m + 'x+' + k), [m, k]), o(T('x^2+' + k), ['sq', k], 'x and −x share an output.'), o(T('(x-' + k + ')^2'), ['shift', k], 'Two inputs, equally far from ' + k + ', share an output.'), o(T('0\\cdot x+' + k), ['flat', k], 'Every input gives the same output.')], R);
  });
  item('A6c5', 'T1', 'mc', function (R) {
    var a = int(2, 5, R), b = a + int(2, 9, R);
    return mc({ spec: { kind: 'swap', a: a, b: b }, prompt: 'The point ' + T(pt(a, b)) + ' is on ' + T('f') + ', and f has an inverse. Which point must be on the inverse?', hint: 'Mirror in y = x.', explain: 'Swap the coordinates.' },
      [o(T(pt(b, a)), [b, a]), o(T(pt(a, b)), [a, b], 'That is the machine itself.'), o(T(pt(-a, -b)), [-a, -b], 'That turns through the origin.'), o(T(pt(a, -b)), [a, -b], 'That mirrors in the x axis.')], R);
  });
  item('A6c6', 'T1', 'mc', function (R) {
    var y = pick([2, 5, 8, 10, 100], R);
    return mc({ spec: { kind: 'base1', y: y }, prompt: 'Why is there no ' + T('\\log_1 ' + y) + '?', hint: 'List the powers of 1.', explain: 'Every power of 1 is 1, never ' + y + '.' },
      [o('Every power of 1 is 1.', 'ones'), o('1 is not a number you may raise to powers.', 'nopow', '1 raises perfectly well.'), o('The log would be ' + y + '.', 'isy', T('1^{' + y + '}=1') + '.'), o('Logs need an even base.', 'even', 'Base 3 works fine.')], R);
  });
  item('A6c7', 'T1', 'bug', function (R) {
    var k = int(2, 8, R), v = Math.pow(2, k);
    return { spec: { kind: 'logsum', k: k }, prompt: 'Someone “simplifies” ' + T('\\log_2(' + v + '+' + v + ')') + '. Tap the false line, then commit the true value.',
      lines: ['We want the power of 2 that gives ' + v + ' + ' + v + '.', 'The log of a sum is the sum of the logs.', 'So we add ' + k + ' and ' + k + '.', 'That total is the answer.'],
      bad: 1, fields: [{ label: 'true value', answer: k + 1 }], answer: { line: 1, values: [k + 1] }, hint: 'Add inside the log first.', explain: T(v + '+' + v + '=2^{' + (k + 1) + '}') + '.' };
  });
  item('A6c8', 'T1', 'bug', function (R) {
    var m = int(3, 7, R), n = int(3, 7, R);
    return { spec: { kind: 'expbug', m: m, n: n }, prompt: 'Someone works out ' + T('2^{' + m + '}\\cdot 2^{' + n + '}') + '. Tap the false line, then commit the true exponent.',
      lines: ['The first power has ' + m + ' factors of 2.', 'The second has ' + n + ' factors of 2.', 'Together the exponents multiply.', 'The product is one power of 2.'],
      bad: 2, fields: [{ label: 'true exponent', answer: m + n }], answer: { line: 2, values: [m + n] }, hint: 'Count the factors.', explain: T('2^{' + (m + n) + '}') + ': the exponents add.' };
  });
  item('A6c9', 'T1', 'mc', function (R) {
    var g = pick([1000, 5000, 9000], R), c = pick([100000, 500000, 1000000], R);
    return mc({ spec: { kind: 'eventual', g: g, c: c }, prompt: 'As the days d go on, which count ends up the largest of all?', hint: 'Which one multiplies?', explain: 'A doubling passes every steady count.' },
      [o(T('2^d'), 'dbl'), o(T(big(c).replace(/,/g, '{,}') + '+' + g + 'd'), 'head', 'A head start runs out.'), o(T(10 * g + 'd'), 'fast', 'A steeper line is still a line.'), o(T(big(c * 10).replace(/,/g, '{,}')), 'flat', 'A constant never grows.')], R);
  });

  /* ================= Tier 2 ================= */
  item('A6a1', 'T2', 'commit', function (R) {
    var c = pick([3, 5, 7], R), k = int(3, 8, R), v = c * Math.pow(2, k);
    return commit({ spec: { kind: 'solve', c: c, v: v }, prompt: 'Solve ' + T(c + '\\cdot 2^x=' + v) + '.', hint: 'Divide first.', explain: T('2^x=' + Math.pow(2, k)) + ', so ' + T('x=' + k) + '.' }, [['x', k]]);
  });
  item('A6a2', 'T2', 'commit', function (R) {
    var m = int(7, 12, R), n = int(2, 5, R), v = Math.pow(2, m - n);
    return commit({ spec: { kind: 'neg', m: m, n: n }, prompt: 'Commit the value of ' + T('2^{' + m + '}\\cdot 2^{-' + n + '}') + '.', hint: 'Add the exponents.', explain: T('2^{' + (m - n) + '}=' + v) + '.' }, [['value', v]]);
  });
  item('A6a3', 'T2', 'commit', function (R) {
    var n = int(8, 20, R), v = Math.pow(2, n - 1);
    return commit({ spec: { kind: 'square', n: n }, prompt: 'One grain on square 1, doubling. Commit the grains on square ' + num(n) + ' alone.', hint: 'How many doublings?', explain: T('2^{' + (n - 1) + '}=' + v) + '.' }, [['grains', v]]);
  });
  item('A6a4', 'T2', 'commit', function (R) {
    var n = int(6, 16, R), v = Math.pow(2, n) - 1;
    return commit({ spec: { kind: 'chess', n: n }, prompt: 'One grain on square 1, doubling. Commit the grains on the first ' + num(n) + ' squares together.', hint: 'One short of the next square.', explain: T('2^{' + n + '}-1=' + v) + '.' }, [['grains', v]]);
  });
  item('A6a5', 'T2', 'commit', function (R) {
    var n = int(9, 40, R);
    return commit({ spec: { kind: 'odds', n: n }, prompt: 'Commit ' + T('1+3+5+\\dots+' + (2 * n - 1)) + '.', hint: 'How many odd numbers are there?', explain: T(n + '^2=' + n * n) + '.' }, [['sum', n * n]]);
  });
  item('A6a6', 'T2', 'commit', function (R) {
    var r = pick([3, 4, 5], R), n = int(3, 6, R), v = (Math.pow(r, n) - 1) / (r - 1);
    return commit({ spec: { kind: 'geo', r: r, n: n }, prompt: 'Commit ' + T('1+' + r + '+' + r + '^2+\\dots+' + r + '^{' + (n - 1) + '}') + '.', hint: '(rⁿ − 1)/(r − 1).', explain: T('\\dfrac{' + r + '^{' + n + '}-1}{' + (r - 1) + '}=' + v) + '.' }, [['sum', v]]);
  });
  item('A6a7', 'T2', 'commit', function (R) {
    var m = int(2, 7, R), n = int(2, 7, R);
    return commit({ spec: { kind: 'logadd', x: Math.pow(2, m), y: Math.pow(2, n) }, prompt: 'Commit ' + T('\\log_2 ' + Math.pow(2, m) + '+\\log_2 ' + Math.pow(2, n)) + '.', hint: 'Each log is a count of 2s.', explain: T(m + '+' + n + '=' + (m + n)) + '.' }, [['value', m + n]]);
  });
  item('A6a8', 'T2', 'commit', function (R) {
    var a = int(2, 6, R), x = int(-9, 9, R), b = int(1, 12, R), v = a * x - b;
    return commit({ spec: { kind: 'undo', a: a, b: b, v: v }, prompt: 'With ' + T('f(x)=' + a + 'x-' + b) + ', commit ' + T('f^{-1}(' + v + ')') + '.', hint: 'Add first, then divide.', explain: T('(' + v + '+' + b + ')\\div ' + a + '=' + x) + '.' }, [['input', x]]);
  });
  item('A6a9', 'T2', 'commit', function (R) {
    var c = pick([100, 200, 500], R), g = pick([10, 20, 50], R), s = pick([2, 5, 10], R), d = 0;
    while (s * Math.pow(2, d) <= c + g * d) d++;
    return commit({ spec: { kind: 'race', c: c, g: g, s: s }, prompt: 'Steady: ' + T(c + '+' + g + 'd') + '. Doubling: ' + T(s + '\\cdot 2^d') + '. Commit the first whole day the doubling count leads.', hint: 'Make a short table.', explain: 'Day ' + d + ': ' + s * Math.pow(2, d) + ' against ' + (c + g * d) + '.' }, [['day', d]]);
  });

  /* ================= Tier 3 ================= */
  item('A6m1', 'T3', 'commit', function (R) {
    var n = pick([8, 9, 10, 12], R), v = Math.pow(2, n) - 1;
    return commit({ spec: { kind: 'hanoi', n: n }, prompt: T('T(1)=1') + ' and ' + T('T(n)=2T(n-1)+1') + '. Find the pattern, prove it to yourself, then commit ' + T('T(4)') + ' and ' + T('T(' + n + ')') + '.', hint: 'Add 1 to each term.', explain: T('T(n)=2^n-1') + ': if it holds at k then ' + T('2(2^k-1)+1=2^{k+1}-1') + '.' }, [['T(4)', 15], ['T(' + n + ')', v]]);
  });
  item('A6m2', 'T3', 'argue', function (R) {
    var c = pick([2, 3, 4, 5], R);
    return argue({ spec: { kind: 'recur', c: c }, prompt: T('a_1=' + c) + ' and ' + T('a_{n+1}=2a_n') + '. Choose the formula, then the proof step.', hint: 'Count the doublings.', explain: 'n − 1 doublings, and one more doubling raises the exponent by 1.' },
      ['Which formula?', [T('a_n=' + c + '\\cdot 2^{n-1}'), T('a_n=' + c + '\\cdot 2^{n}'), T('a_n=' + c + '+2(n-1)')]],
      ['Which step proves it?', ['If it holds at k, doubling gives the formula at k + 1.', 'It holds at 1, 2 and 3, so it holds always.', 'Doubling is just adding a lot.']], R);
  });
  item('A6m3', 'T3', 'plan', function (R) {
    var n = pick([10, 20, 30, 64], R);
    return plan({ spec: { kind: 'sumproof', n: n }, prompt: 'Order a proof that squares 1 to ' + num(n) + ' hold ' + T('2^{' + n + '}-1') + ' grains.' },
      ['Claim: squares 1 to n hold ' + T('2^n-1') + ' grains.', 'Base: square 1 holds ' + T('1=2^1-1') + '.', 'Assume squares 1 to k hold ' + T('2^k-1') + '.', 'Square k + 1 adds ' + T('2^k') + ', giving ' + T('2^{k+1}-1') + '.', 'By induction it holds at ' + T('n=' + n) + '.'], R);
  });
  item('A6m4', 'T3', 'commit', function (R) {
    var k = int(2, 7, R), a = int(1, 4, R), rhs = 2 * k + a;
    return commit({ spec: { kind: 'logeq', m: Math.pow(2, a), rhs: rhs }, prompt: 'Solve ' + T('\\log_2 x+\\log_2(' + Math.pow(2, a) + 'x)=' + rhs) + ' for ' + T('x>0') + '.', hint: 'Turn the sum into one log.', explain: T(Math.pow(2, a) + 'x^2=2^{' + rhs + '}') + ', so ' + T('x=' + Math.pow(2, k)) + '.' }, [['x', Math.pow(2, k)]]);
  });
  item('A6m5', 'T3', 'commit', function (R) {
    var k = int(2, 4, R), h = pick([3, 4, 5, 6], R), N = pick([80, 160, 240, 320], R), v = N / Math.pow(2, k);
    return commit({ spec: { kind: 'halflife', N: N, h: h, t: k * h }, prompt: 'A drink leaves ' + num(N) + ' mg of caffeine. Its half-life is ' + num(h) + ' hours (take that as given). Commit the mg left after ' + num(k * h) + ' hours, and the hours until only ' + num(N / 16) + ' mg remain.', hint: 'Count half-lives.', explain: k + ' half-lives leave ' + v + ' mg; a sixteenth takes four half-lives.' }, [['mg left', v], ['hours', 4 * h]]);
  });
  item('A6m6', 'T3', 'commit', function (R) {
    var c = pick([10000, 30000, 50000], R), g = pick([500, 1000, 2000], R), s = pick([50, 100, 200], R), d = 0;
    while (s * Math.pow(2, d) <= c + g * d) d++;
    return commit({ spec: { kind: 'race', c: c, g: g, s: s }, prompt: 'Steady: ' + T(c + '+' + g + 'd') + ' views. Viral: ' + T(s + '\\cdot 2^d') + '. Commit the first day the viral clip leads, and its views that day.', hint: 'Jump to day 7 and walk.', explain: 'Day ' + d + ': ' + s * Math.pow(2, d) + ' against ' + (c + g * d) + '.' }, [['day', d], ['viral views', s * Math.pow(2, d)]]);
  });
  item('A6m7', 'T3', 'commit', function (R) {
    var c = int(1, 9, R), k = int(3, 9, R), v = Math.pow(2, k) + c;
    return commit({ spec: { kind: 'logundo', c: c, k: k }, prompt: 'With ' + T('f(x)=\\log_2(x-' + c + ')') + ' for ' + T('x>' + c) + ', commit ' + T('f^{-1}(' + k + ')') + '.', hint: 'Undo the log, then the subtraction.', explain: T('2^{' + k + '}+' + c + '=' + v) + '.' }, [['input', v]]);
  });

  /* ================= Tier 4 ================= */
  item('A6b1', 'T4', 'proof_strip', function (R) {
    return strip({ spec: { kind: 'tromino' }, prompt: 'Prove that a ' + T('2^n\\times 2^n') + ' board with any one square missing can be tiled by L-shaped triples. Two strips are traps.', hint: 'Make each quarter lack one square.', explain: 'One L at the centre gives each of the other three quarters its own missing square.' },
      ['Base: a 2 by 2 board with one square gone is itself an L.', 'Assume every board of side ' + T('2^k') + ' with one square gone can be tiled.', 'Cut the board of side ' + T('2^{k+1}') + ' into four quarters; one holds the gap.', 'Place one L at the centre, covering one corner square of each of the other three.', 'Now every quarter lacks exactly one square, so tile each by the assumption.'],
      [['The area divides by 3, so a tiling must exist.', 'Pattern-Jumper'], ['It works on the board you drew, with the gap in a corner.', 'Diagram-Faker']], R);
  });
  item('A6b2', 'T4', 'plan', function (R) {
    var r = pick([3, 4, 5, 10], R);
    return plan({ spec: { kind: 'geoproof', r: r }, prompt: 'Order an induction proof that ' + T('1+' + r + '+\\dots+' + r + '^{n-1}=\\tfrac{' + r + '^n-1}{' + (r - 1) + '}') + '.' },
      ['Base: at ' + T('n=1') + ' both sides are 1.', 'Assume the sum to ' + T(r + '^{k-1}') + ' is ' + T('\\tfrac{' + r + '^k-1}{' + (r - 1) + '}') + '.', 'Add ' + T(r + '^k') + ' to both sides.', 'The right side is ' + T('\\tfrac{' + r + '^k-1+' + (r - 1) + '\\cdot ' + r + '^k}{' + (r - 1) + '}') + '.', 'This equals ' + T('\\tfrac{' + r + '^{k+1}-1}{' + (r - 1) + '}') + ' as claimed.'], R);
  });
  item('A6b3', 'T4', 'proof_strip', function (R) {
    var b = pick([2, 3, 5, 10], R);
    return strip({ spec: { kind: 'logproof', b: b }, prompt: 'Prove ' + T('\\log_{' + b + '}(xy)=\\log_{' + b + '}x+\\log_{' + b + '}y') + ' for positive x, y. Two strips are traps.', hint: 'Give each log a name.', explain: 'Name the exponents, multiply the powers, read off the exponent.' },
      ['Let ' + T('m=\\log_{' + b + '}x') + ' and ' + T('n=\\log_{' + b + '}y') + '.', 'Then ' + T('x=' + b + '^m') + ' and ' + T('y=' + b + '^n') + '.', 'So ' + T('xy=' + b + '^m\\cdot ' + b + '^n=' + b + '^{m+n}') + '.', 'The exponent that gives xy is m + n.'],
      [['It checks for ' + T('x=y=' + b) + ', so it holds for all.', 'Pattern-Jumper'], ['The log of xy splits because the log of a product is a sum of logs.', 'Ouro']], R);
  });
  item('A6b4', 'T4', 'plan', function (R) {
    var n = pick([10, 20, 50, 100], R);
    return plan({ spec: { kind: 'bernoulli', n: n }, prompt: 'Order a proof that ' + T('2^n\\ge n+1') + ' for every ' + T('n\\ge1') + ', so at ' + T('n=' + n) + ' too.' },
      ['Base: ' + T('2^1=2\\ge 1+1') + '.', 'Assume ' + T('2^k\\ge k+1') + '.', 'Double both sides: ' + T('2^{k+1}\\ge 2k+2') + '.', 'Since ' + T('k\\ge1') + ', ' + T('2k+2\\ge k+2') + '.', 'So ' + T('2^{k+1}\\ge (k+1)+1') + ', the claim at k + 1.'], R);
  });
  item('A6b5', 'T4', 'proof_strip', function (R) {
    var a = int(1, 4, R), b = a + int(2, 6, R);
    return strip({ spec: { kind: 'mirrorproof', a: a, b: b }, prompt: 'Prove that ' + T(pt(a, b)) + ' and ' + T(pt(b, a)) + ' are mirror images in ' + T('y=x') + '. Two strips are traps.', hint: 'A mirror cuts the join in half, at right angles.', explain: 'Midpoint on the line, join perpendicular to it.' },
      ['The midpoint is ' + T('\\left(\\tfrac{' + (a + b) + '}{2},\\ \\tfrac{' + (a + b) + '}{2}\\right)') + ', which lies on ' + T('y=x') + '.', 'The join from ' + T(pt(a, b)) + ' to ' + T(pt(b, a)) + ' has slope ' + T('-1') + '.', 'The mirror has slope 1, and slopes 1 and −1 meet at right angles.', 'So the mirror is the perpendicular bisector of the join.'],
      [['On the sketch they look symmetric.', 'Diagram-Faker'], ['They are mirror images, so the line between them is the mirror.', 'Ouro']], R);
  });
  item('A6b6', 'T4', 'plan', function (R) {
    var n = pick([7, 12, 25, 100], R);
    return plan({ spec: { kind: 'oddproof', n: n }, prompt: 'Order a proof that the first ' + num(n) + ' odd numbers add to ' + T(n + '^2') + '.' },
      ['Claim: ' + T('1+3+\\dots+(2m-1)=m^2') + '.', 'Base: ' + T('1=1^2') + '.', 'Assume it at ' + T('m=k') + '.', 'Add the next odd number: ' + T('k^2+2k+1=(k+1)^2') + '.', 'By induction it holds at ' + T('m=' + n) + '.'], R);
  });
  item('A6b7', 'T4', 'proof_strip', function (R) {
    var q = pick([[4, 3], [6, 5], [8, 7], [10, 9]], R), b = q[0], d0 = q[1];
    return strip({ spec: { kind: 'divides', b: b, d: d0 }, prompt: 'Prove that ' + T(b + '^n-1') + ' is divisible by ' + num(d0) + ' for every ' + T('n\\ge1') + '. Two strips are traps.', hint: 'Write the next one using the last one.', explain: T(b + '^{k+1}-1=' + b + '(' + b + '^k-1)+' + d0) + '.' },
      ['Base: ' + T(b + '^1-1=' + d0) + '.', 'Assume ' + num(d0) + ' divides ' + T(b + '^k-1') + '.', 'Write ' + T(b + '^{k+1}-1=' + b + '(' + b + '^k-1)+' + d0) + '.', 'Both parts divide by ' + num(d0) + ', so their sum does.'],
      [['It works for n = 1, 2 and 3, so it works.', 'Pattern-Jumper'], ['Every power minus 1 divides by ' + num(d0) + '.', 'Zero-Divider']], R);
  });

  function inst(it, seed) {
    var o = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 6));
    o.id = it.id; o.tier = it.tier; o.fmt = it.fmt;
    return o;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['6'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
