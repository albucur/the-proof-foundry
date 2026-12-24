/* The Proof Foundry · Chapter VIII · The Assay item bank (32 items), four tiers, same contract as chapters/ch1/ride-data.js:
   {id, tier, fmt, gen(R)} with gen deterministic for a seeded RNG. Every instance carries "spec", the raw numbers that
   tests/verify_math.py re-derives the key from. Load after chapters/ch1/ride-data.js (shared grading). */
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
  function choose(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function argue(spec, prompt, hint, explain, verdicts, whys, R) {
    var s1 = shuffle(verdicts, R), s2 = shuffle(whys, R);
    return { spec: spec, prompt: prompt, hint: hint, explain: explain, stages: [{ q: 'Verdict', options: s1 }, { q: 'Reason', options: s2 }], answer: { picks: [s1.indexOf(verdicts[0]), s2.indexOf(whys[0])] } };
  }

  var TIERS = [
    { id: 'T1', name: 'Conceptual Check', zone: 'Sketch loft', show: 5, pass: 4, target: '~80%', about: 'Where the gut goes wrong, and why.' },
    { id: 'T2', name: 'Straightforward Application', zone: 'Workbench floor', show: 5, pass: 4, target: '~80%', about: 'One rule from Chapter VIII, used directly.' },
    { id: 'T3', name: 'Multi-Theorem / Recursive Synthesis', zone: 'Theorem kiln', show: 3, pass: 2, target: '70%', about: 'Two counts at once, and proofs in order.' },
    { id: 'T4', name: 'Creative Construct', zone: 'Book vault', show: 5, pass: 3, target: '55–65%', about: 'Choose whom to follow and build the proof.' }
  ];
  var ITEMS = [];
  function item(id, tier, fmt, gen) { ITEMS.push({ id: id, tier: tier, fmt: fmt, gen: gen }); }

  /* ================= Tier 1 ================= */
  item('A8c1', 'T1', 'mc', function (R) {
    var n = pick([23, 30, 40, 50], R), pairs = n * (n - 1) / 2;
    return mc({ spec: { kind: 'birthday', n: n }, prompt: num(n) + ' people. Why is the chance of a shared birthday not about ' + T(n + '/365') + '?', hint: 'A match needs two people.', explain: 'Matches live in pairs.' },
      [o('Because a match can sit in any of ' + pairs + ' pairs.', pairs), o('Because it is exactly ' + n + '/366.', 366, 'A leap day does not rescue that.'), o('Because only one person can match you: ' + (n - 1) + ' chances.', n - 1, 'The match need not involve you.'), o('Because there are ' + n * n + ' pairs.', n * n, 'That counts each pair twice and pairs people with themselves.')], R);
  });
  item('A8c2', 'T1', 'mc', function (R) {
    var k = pick([1, 3, 5, 7], R);
    return mc({ spec: { kind: 'oddimpossible', k: k }, prompt: 'Kit draws a network with exactly ' + num(k) + ' odd land' + (k > 1 ? 's' : '') + '. What do you say?', hint: 'Add all the degrees.', explain: 'The degrees add to twice the edges, an even number.' },
      [o('Impossible: the degrees would add to an odd number.', 'odd-sum'), o('Fine: it has a walk that stops at an odd land.', 'walk', 'No such network exists.'), o('Possible only if it has no loops of bridges.', 'tree', 'Shape does not change the count of ends.'), o('Possible if the bridges cross.', 'cross', 'Crossing changes nothing about ends.')], R);
  });
  item('A8c3', 'T1', 'argue', function (R) {
    var degs = pick([[3, 3, 3, 3], [5, 3, 3, 3], [2, 4, 4, 2], [3, 3, 4, 4, 2], [1, 1, 1, 3]], R), odd = degs.filter(function (d) { return d % 2; }).length, ok = odd === 0 || odd === 2;
    return argue({ kind: 'walk', degs: degs }, 'A connected network has degrees ' + T(degs.join(',\\ ')) + '. Is there a walk using every edge exactly once?', 'Count the odd places.', 'A walk is possible exactly with 0 or 2 odd places.',
      ok ? ['Yes, such a walk exists.', 'No such walk exists.'] : ['No such walk exists.', 'Yes, such a walk exists.'], [odd + ' places are odd, and a walk needs 0 or 2.', 'It depends on where the bridges are drawn.', 'Every connected network has such a walk.'], R);
  });
  item('A8c4', 'T1', 'mc', function (R) {
    var n = int(6, 12, R), k = pick([2, 3, 4], R), f = k === 2 ? 2 : k === 3 ? 6 : 24;
    return mc({ spec: { kind: 'overcount', n: n, k: k }, prompt: 'Kit lists ordered picks of ' + num(k) + ' skaters from ' + num(n) + ' and calls them lines. By what factor is he too big?', hint: 'In how many orders can one line be written?', explain: 'Each line appears once for each of its orders.' },
      [o('By ' + f + ', the orders of one line.', f), o('By ' + (f * 2 + 1) + '.', f * 2 + 1, 'Write one line in every order and count.'), o('By ' + n + ', the roster size.', n + 100, 'The roster does not set the repeats.'), o('He is not too big: order makes new lines.', 1, 'Same skaters, same shift.')], R);
  });
  item('A8c5', 'T1', 'argue', function (R) {
    var n = pick([3, 4, 5, 10], R);
    return argue({ kind: 'doors', n: n }, num(n) + ' doors, one puck. You pick; the knowing host opens ' + num(n - 2) + ' empty. Two doors remain. Is it 50/50?', 'What was your chance before anything opened?', 'Your door keeps its old chance; the other takes the rest.',
      ['No: switch.', 'Yes: it makes no difference.'], ['Your pick was right only 1 time in ' + n + ', and the host could not open the puck.', 'Two doors must always share equally.', 'The host is trying to trick you into moving.'], R);
  });
  item('A8c6', 'T1', 'mc', function (R) {
    var p = int(1, 3, R);
    return mc({ spec: { kind: 'guess', pick: p }, prompt: 'Three doors; you pick door ' + num(p) + '. A host who does ' + T('\\text{not}') + ' know opens another at random, and it is empty. Now?', hint: 'List the equally likely cases that survive.', explain: 'Of the surviving cases, half favour staying and half switching.' },
      [o('Even: one half each.', 0.5), o('Switching wins two thirds.', 2 / 3, 'That needs a host who knows.'), o('Staying wins two thirds.', 1 / 3, 'Count the surviving cases.'), o('Switching always wins.', 1, 'Sometimes your first pick is right.')], R);
  });
  item('A8c7', 'T1', 'mc', function (R) {
    var w = pick([[3, 2], [3, 1], [3, 0]], R), a = 4 - w[0], b = 4 - w[1], n = a + b - 1;
    return mc({ spec: { kind: 'splitrule', w: w[0], l: w[1] }, prompt: 'A best-of-7 stops at ' + T(w[0] + '\\text{ to }' + w[1]) + '. What should the split depend on?', hint: 'The prize was for winning the series.', explain: 'Share by each side’s chance of winning from here.' },
      [o('The games each side still needs: ' + a + ' and ' + b + '.', a + ':' + b), o('The games already won: ' + w[0] + ' to ' + w[1] + '.', 'won', 'That pays the past, not the series.'), o('Nothing: the leader takes all.', 'all', 'The trailer could still have won.'), o('Nothing: half each.', 'half', 'The leader is closer to winning.')], R);
  });
  item('A8c8', 'T1', 'mc', function (R) {
    var n = pick([3600, 4000, 4400], R), alone = n / 100 + 45;
    return mc({ spec: { kind: 'nash', n: n }, prompt: num(n) + ' drivers all use the free tunnel between two ' + T('x/100') + ' roads; the other roads take 45. Why does nobody leave?', hint: 'What would one driver get by leaving alone?', explain: 'A Nash equilibrium: no single driver gains by switching.' },
      [o('Alone he would need ' + alone + ' minutes, which is worse.', alone), o('The tunnel is best for the whole group.', 'group', 'Closing it would help everyone.'), o('Alone he would need 45 minutes.', 45, 'His route still includes a jammed road.'), o('Drivers are not thinking.', 'silly', 'Each is giving a best reply.')], R);
  });
  item('A8c9', 'T1', 'mc', function (R) {
    var q = pick([[6, 3], [4, 4], [3, 6]], R), a = 180 - 360 / q[0];
    return mc({ spec: { kind: 'flat', p: q[0], q: q[1] }, prompt: 'Why is there no regular solid with ' + num(q[1]) + ' faces of ' + num(q[0]) + ' sides at each corner?', hint: 'Add the angles at one corner.', explain: 'A corner can fold only when the angles add to less than a full turn.' },
      [o('The angles add to ' + q[1] * a + '°: flat, nothing to fold.', q[1] * a), o('The angles add to 180°.', 180, 'Add them again.'), o('Euler’s formula forbids that many sides.', 'euler', 'The corner fails first.'), o('Nobody has found it yet.', 'open', 'It is proved impossible.')], R);
  });

  /* ================= Tier 2 ================= */
  item('A8w1', 'T2', 'commit', function (R) {
    var n = int(7, 14, R);
    return commit({ spec: { kind: 'choose', n: n, k: 3 }, prompt: 'How many lines of 3 can be made from ' + num(n) + ' forwards?', hint: 'Count in order, then divide by 6.', explain: 'n(n − 1)(n − 2)/6.' }, [['lines', choose(n, 3)]]);
  });
  item('A8w2', 'T2', 'commit', function (R) {
    var n = int(6, 25, R);
    return commit({ spec: { kind: 'ordered', n: n }, prompt: 'A squad of ' + num(n) + ' picks a captain and then an alternate. How many ways?', hint: 'First choice, then second.', explain: 'n choices, then n − 1.' }, [['ways', n * (n - 1)]]);
  });
  item('A8w3', 'T2', 'commit', function (R) {
    var degs, i, total;
    do { degs = []; total = 0; for (i = 0; i < 6; i++) { degs.push(int(1, 6, R)); total += degs[i]; } } while (total % 2);
    return commit({ spec: { kind: 'handshake', degs: degs }, prompt: 'The degrees are ' + T(degs.join(',\\ ')) + '. How many edges, and how many odd places?', hint: 'Every edge has two ends.', explain: 'Half the degree sum.' }, [['edges', total / 2], ['odd places', degs.filter(function (d) { return d % 2; }).length]]);
  });
  item('A8w4', 'T2', 'commit', function (R) {
    var v = int(6, 20, R), e = v + int(3, 12, R);
    return commit({ spec: { kind: 'euler', v: v, e: e }, prompt: 'A connected flat drawing has ' + T('V=' + v) + ' and ' + T('E=' + e) + '. How many faces, outside included?', hint: T('V-E+F=2'), explain: T('F=2-V+E') + '.' }, [['faces', 2 - v + e]]);
  });
  item('A8w5', 'T2', 'commit', function (R) {
    var b = int(2, 6, R);
    return commit({ spec: { kind: 'oneaway', b: b }, prompt: 'The leader needs 1 more win, the trailer ' + num(b) + '. Of the ' + num(Math.pow(2, b)) + ' equally likely records of ' + num(b) + ' coin games, how many give the leader the series?', hint: 'The trailer must win them all.', explain: 'All but one.' }, [['records', Math.pow(2, b) - 1]]);
  });
  item('A8w6', 'T2', 'commit', function (R) {
    var n = int(5, 50, R);
    return commit({ spec: { kind: 'ndoors', n: n }, prompt: num(n) + ' doors; the knowing host opens ' + num(n - 2) + ' empties. Switching wins how many times out of ' + num(n) + '?', hint: 'When does staying win?', explain: 'Whenever the first pick was wrong.' }, [['times', n - 1]]);
  });
  item('A8w7', 'T2', 'commit', function (R) {
    var n = pick([3200, 3600, 4000, 4200, 4400], R);
    return commit({ spec: { kind: 'braess', n: n, s: 45 }, prompt: num(n) + ' cars, two ' + T('x/100') + ' roads and two 45-minute roads. Give the drive time with the tunnel shut and with it open.', hint: 'Shut: split evenly. Open: everyone takes both narrow roads.', explain: 'Shut: ' + (n / 200) + ' + 45. Open: ' + (n / 100) + ' + ' + (n / 100) + '.' }, [['shut', n / 200 + 45], ['open', 2 * n / 100]]);
  });
  item('A8w8', 'T2', 'commit', function (R) {
    var m = int(2, 6, R);
    return commit({ spec: { kind: 'bridges', odd: 2 * m }, prompt: 'A connected network has ' + num(2 * m) + ' odd places. Fewest new edges for a walk? For a round trip?', hint: 'One new edge can cure two odd places.', explain: 'A walk may keep two odd places; a round trip keeps none.' }, [['walk', m - 1], ['round trip', m]]);
  });
  item('A8w9', 'T2', 'commit', function (R) {
    var n = int(5, 12, R), k = int(2, 3, R);
    return commit({ spec: { kind: 'sit', n: n, k: k }, prompt: 'From ' + num(n) + ' players choose ' + num(n - k) + ' to play (so ' + num(k) + ' sit). How many ways?', hint: 'Choose the sitters instead.', explain: T('C(' + n + ',' + (n - k) + ')=C(' + n + ',' + k + ')') + '.' }, [['ways', choose(n, k)]]);
  });

  /* ================= Tier 3 ================= */
  item('A8s1', 'T3', 'commit', function (R) {
    var a = int(4, 6, R), b = int(3, 5, R), c = int(1, a - 1, R), d = int(1, b - 1, R);
    return commit({ spec: { kind: 'paths', a: a, b: b, c: c, d: d }, prompt: 'Shortest grid paths go ' + num(a) + ' right and ' + num(b) + ' up. How many pass through the point ' + num(c) + ' right, ' + num(d) + ' up?', hint: 'Count to the point, then from it, and multiply.', explain: T('C(' + (c + d) + ',' + d + ')\\cdot C(' + (a - c + b - d) + ',' + (b - d) + ')') + '.' }, [['paths', choose(c + d, d) * choose(a - c + b - d, b - d)]]);
  });
  item('A8s2', 'T3', 'commit', function (R) {
    var f = int(7, 12, R), d = int(4, 7, R);
    return commit({ spec: { kind: 'unit', f: f, d: d }, prompt: num(f) + ' forwards and ' + num(d) + ' defenders. How many ways to send out 3 forwards with 2 defenders?', hint: 'Choose each group, then combine.', explain: choose(f, 3) + ' × ' + choose(d, 2) + '.' }, [['units', choose(f, 3) * choose(d, 2)]]);
  });
  item('A8s3', 'T3', 'commit', function (R) {
    var k = int(2, 8, R);
    return commit({ spec: { kind: 'cut', k: k }, prompt: 'Slice ' + num(k) + ' corners off a cube (small cuts that do not meet). Give V, E and F.', hint: 'Track what one cut changes, then repeat.', explain: 'Each cut adds 2 corners, 3 edges and 1 face.' }, [['V', 8 + 2 * k], ['E', 12 + 3 * k], ['F', 6 + k]]);
  });
  item('A8s4', 'T3', 'commit', function (R) {
    var x = pick([0, 2, 20, 30, 60], R), v = (60 + 6 * x) / 3;
    return commit({ spec: { kind: 'ball', h: x }, prompt: 'A closed shell has 12 pentagons and ' + num(x) + ' hexagons, three panels at each corner. Give V and E.', hint: 'Add up panel sides.', explain: 'Sides ' + (60 + 6 * x) + ': halve for E, third for V.' }, [['V', v], ['E', (60 + 6 * x) / 2]]);
  });
  item('A8s5', 'T3', 'commit', function (R) {
    var q = pick([[2, 3], [2, 4], [3, 4], [2, 2], [3, 3]], R), a = q[0], b = q[1], n = a + b - 1, t = 0, j;
    for (j = b; j <= n; j++) t += choose(n, j);
    return commit({ spec: { kind: 'share', a: a, b: b }, prompt: 'The leader needs ' + num(a) + ', the trailer ' + num(b) + '. Of the ' + num(Math.pow(2, n)) + ' records of ' + num(n) + ' coin games, how many give the trailer the series?', hint: 'The trailer needs at least that many wins among them.', explain: 'Add the right end of row ' + n + ' of Pascal’s triangle.' }, [['records', t]]);
  });
  item('A8s6', 'T3', 'plan', function (R) {
    var n = pick([7, 9, 11, 25], R);
    return plan({ spec: { kind: 'oddparty', n: n }, prompt: 'At a party of ' + num(n) + ' people some shake hands. Order a proof that the number who shook an odd number of hands is even.' },
      ['Draw each person as a place and each handshake as an edge.', 'Each edge has two ends, so the degrees add to twice the edges.', 'So the total of all degrees is even.', 'The even degrees already add to an even number, so the odd degrees do too.', 'A sum of odd numbers is even only when there is an even count of them.'], R);
  });
  item('A8s7', 'T3', 'argue', function (R) {
    var n = pick([1000, 2000, 2500], R), shut = n / 200 + 45, open = 2 * n / 100;
    return argue({ kind: 'light', n: n }, 'Now only ' + num(n) + ' cars use the ' + T('x/100') + ' and 45-minute network. Does the free tunnel help or hurt?', 'Work out both drive times.', 'Braess needs heavy enough traffic.',
      ['It helps.', 'It hurts.'], ['Shut takes ' + shut + ' minutes, open takes ' + open + '.', 'A new road always makes a network slower.', 'Shut takes ' + open + ' minutes, open takes ' + shut + '.'], R);
  });

  /* ================= Tier 4 ================= */
  item('A8b1', 'T4', 'proof_strip', function (R) {
    var who = pick(['Ana', 'Ben', 'Cy', 'Dee'], R);
    return strip({ spec: { kind: 'ramsey', n: 6 }, prompt: 'Six players. Prove that three all know each other or three are all strangers. Start with ' + who + '. Two strips are traps.', hint: 'Five links, two kinds.', explain: 'Pigeonhole gives three alike; then the three others decide it.' },
      ['Look at ' + who + '’s five links: each is “knows” or “stranger”.', 'By pigeonhole, at least three links are of one kind, say “knows”.', 'Take those three players. If any two of them know each other, they and ' + who + ' make three acquaintances.', 'If no two of them do, those three are all strangers.'],
      [['Check a few seatings and see that it works.', 'Pattern-Jumper'], ['Assume three of them are friends to begin with.', 'Ouro']], R);
  });
  item('A8b2', 'T4', 'plan', function (R) {
    var s = pick(['cube', 'icosahedron', 'dodecahedron'], R);
    return plan({ spec: { kind: 'five' }, prompt: 'Order the proof that there are at most five regular solids, the ' + s + ' among them.' },
      ['Let faces have p sides, q meeting at each corner.', 'Counting edge ends two ways: ' + T('pF=2E=qV') + '.', 'Put these into ' + T('V-E+F=2') + '.', 'Divide by 2E: ' + T('\\tfrac1p+\\tfrac1q=\\tfrac12+\\tfrac1E') + '.', 'So the left side exceeds one half, which only five pairs manage.'], R);
  });
  item('A8b3', 'T4', 'plan', function (R) {
    var n = pick([7, 10, 12, 20], R), k = pick([3, 4], R);
    return plan({ spec: { kind: 'pascal', n: n, k: k }, prompt: 'Order a proof that ' + T('C(' + n + ',' + k + ')=C(' + (n - 1) + ',' + (k - 1) + ')+C(' + (n - 1) + ',' + k + ')') + ' without computing.' },
      ['Fix one player and call her the captain.', 'Every group of ' + k + ' either contains her or does not.', 'With her: choose the other ' + (k - 1) + ' from the remaining ' + (n - 1) + '.', 'Without her: choose all ' + k + ' from the remaining ' + (n - 1) + '.', 'The two cases never overlap, so add them.'], R);
  });
  item('A8b4', 'T4', 'proof_strip', function (R) {
    var n = pick([6, 10, 23, 40], R);
    return strip({ spec: { kind: 'friends', n: n }, prompt: 'Among ' + num(n) + ' people, friendship goes both ways. Prove two have the same number of friends here. Two strips are traps.', hint: 'Which counts are possible, and can they all occur?', explain: n + ' people, at most ' + (n - 1) + ' different counts.' },
      ['Each count lies between 0 and ' + (n - 1) + ': ' + n + ' values.', 'But 0 and ' + (n - 1) + ' cannot both occur: a friend of all includes the friendless one.', 'So only ' + (n - 1) + ' values are in use for ' + n + ' people.', 'By pigeonhole two people share a count.'],
      [['All ' + n + ' values occur once each.', 'Pattern-Jumper'], ['Two share a count because two share a count.', 'Ouro']], R);
  });
  item('A8b5', 'T4', 'plan', function (R) {
    var v = pick([8, 12, 20, 60], R);
    return plan({ spec: { kind: 'induct', v: v }, prompt: 'Order a proof that ' + T('V-E+F=2') + ' for every connected flat drawing, even one with ' + num(v) + ' corners.' },
      ['Start with one point: ' + T('1-0+1=2') + '.', 'Grow any connected drawing from it, one edge at a time, keeping it connected.', 'An edge to a new point adds 1 to V and 1 to E.', 'An edge between old points adds 1 to E and 1 to F.', 'Neither step changes ' + T('V-E+F') + ', so it stays 2.'], R);
  });
  item('A8b6', 'T4', 'proof_strip', function (R) {
    var n = pick([3, 4, 7, 100], R);
    return strip({ spec: { kind: 'switch', n: n }, prompt: num(n) + ' doors, a knowing host opens all but your door and one other. Prove switching wins with chance ' + T('\\tfrac{' + (n - 1) + '}{' + n + '}') + '. Two strips are traps.', hint: 'Follow the first pick.', explain: 'Switching wins exactly when the first pick was wrong.' },
      ['Your first pick is right with chance ' + T('1/' + n) + '.', 'The host never opens the puck.', 'So if the first pick was wrong, the other shut door holds it.', 'Hence switching wins with chance ' + T('1-1/' + n) + '.'],
      [['Two doors remain, so each has one half.', 'Pattern-Jumper'], ['Switching wins because switching is the winning move.', 'Ouro']], R);
  });
  item('A8b7', 'T4', 'proof_strip', function (R) {
    var n = pick([3600, 4000, 4400], R);
    return strip({ spec: { kind: 'equil', n: n }, prompt: 'Prove that with the tunnel open, all ' + num(n) + ' drivers on the tunnel route is a Nash equilibrium. Two strips are traps.', hint: 'Test one driver who leaves alone.', explain: 'A best reply for every driver, though not the best for all.' },
      ['Each narrow road carries ' + num(n) + ' cars: ' + num(n / 100) + ' minutes.', 'So the tunnel route takes ' + num(2 * n / 100) + ' minutes.', 'One driver leaving alone takes one narrow road and a 45: ' + num(n / 100 + 45) + ' minutes.', 'That is no better, so nobody gains by changing alone.'],
      [['The tunnel route is therefore best for the group.', 'Pattern-Jumper'], ['Nobody moves because nobody moves.', 'Ouro']], R);
  });

  function inst(it, seed) {
    var q = it.gen(rng(seed * 977 + 31 * it.id.charCodeAt(2) + 7 * it.id.charCodeAt(3) + 8));
    q.id = it.id; q.tier = it.tier; q.fmt = it.fmt;
    return q;
  }
  root.TPF_ASSAYS = root.TPF_ASSAYS || {};
  root.TPF_ASSAYS['8'] = { ITEMS: ITEMS, TIERS: TIERS, inst: inst, grade: BASE.grade, rng: rng, shuffle: shuffle };
})(typeof window !== 'undefined' ? window : globalThis);
