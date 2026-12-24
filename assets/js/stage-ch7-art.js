/* The Proof Foundry · Shelf VII coded plates and figures (M12a): Clock Codes. Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   Every residue, hop, weight and lock value is computed. TPF_CH7_ART.fig holds the pure builders (shared by plates, toys, pop-ups,
   Bench Demos and Forge figures). M12b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var F = g.TPF_CH3_ART.fig, R = F.R, L = F.L, C = F.C, P = F.P, Tx = F.Tx, svg = F.svg, fx = F.fx;
  function mod(v, n) { return ((v % n) + n) % n; }
  function powmod(a, e, n) { var r = 1 % n, i; for (i = 0; i < e; i++) r = (r * a) % n; return r; }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }

  /* ---------- the clock dial: n places, 0 at the top ---------- */
  function at(i, n, cx, cy, r) { var t = i / n * 2 * Math.PI - Math.PI / 2; return [cx + r * Math.cos(t), cy + r * Math.sin(t)]; }
  function dial(o) {
    var n = o.n, cx = o.cx === undefined ? 200 : o.cx, cy = o.cy === undefined ? 200 : o.cy, r = o.r || 150, s = '', i, p;
    var dot = Math.min(21, Math.floor(Math.PI * r / n) - 2);
    s += C(cx, cy, r + dot + 7, 'face') + C(cx, cy, r, 'rim7');
    if (o.path && o.path.length > 1) for (i = 1; i < o.path.length; i++) {
      var a = at(o.path[i - 1], n, cx, cy, r - dot), b = at(o.path[i], n, cx, cy, r - dot);
      s += L(a[0], a[1], b[0], b[1], i === o.path.length - 1 ? 'hop last' : 'hop');
    }
    if (o.hand !== undefined && o.hand !== null) { p = at(o.hand, n, cx, cy, r - dot - 2); s += L(cx, cy, p[0], p[1], 'hand') + C(cx, cy, 9, 'pin'); }
    for (i = 0; i < n; i++) {
      p = at(i, n, cx, cy, r);
      var cls = i === o.hot ? 'seat hot' : i === o.a ? 'seat cyan' : i === o.b ? 'seat violet' : o.lit && o.lit.indexOf(i) >= 0 ? 'seat lit' : 'seat';
      s += C(p[0], p[1], dot, cls) + Tx(p[0], p[1] + 7, String(i), i === o.hot ? 'seatn onhot' : 'seatn');
    }
    return s;
  }
  function panel(lines) {
    var s = R(404, 24, 264, 352, 'plate', 12);
    lines.forEach(function (l, i) { if (l) s += Tx(536, 66 + i * 40, l[0], l[1] || 'dim'); });
    return s;
  }
  function opSign(op) { return op === 'mul' ? '×' : '+'; }
  function clock(o) {
    var n = o.n, a = o.a, b = o.b, plain = o.op === 'mul' ? a * b : a + b, res = mod(plain, n);
    return dial({ n: n, a: mod(a, n), b: mod(b, n), hot: o.ask ? undefined : res, hand: o.ask ? mod(a, n) : res }) +
      panel([[n + '-clock', 'big'], [a + ' ' + opSign(o.op) + ' ' + b, 'big'], ['ordinary answer'], [fx(plain), 'big'], ['on the dial'], [o.ask ? '?' : String(res), 'big'], [o.foot || 'a cyan, b violet']]);
  }
  function reduce(a, b, n) {
    var ra = mod(a, n), rb = mod(b, n), s = '';
    function box(x, y, w, t, c) { return R(x, y, w, 62, 'tile ' + (c || ''), 10) + Tx(x + w / 2, y + 40, t, 'big'); }
    s += Tx(340, 36, 'on a ' + n + '-clock', 'dim');
    s += box(120, 56, 140, String(a), 'cyan') + Tx(340, 96, '×', 'big') + box(420, 56, 140, String(b), 'violet');
    s += P('M190 124v34m-8 -10l8 10l8 -10', 'link') + P('M490 124v34m-8 -10l8 10l8 -10', 'link');
    s += box(120, 164, 140, String(ra), 'cyan') + Tx(340, 204, '×', 'big') + box(420, 164, 140, String(rb), 'violet');
    s += R(40, 250, 600, 124, 'plate', 12) + Tx(340, 296, 'long way: ' + (a * b) + ' leaves ' + mod(a * b, n), 'big') + Tx(340, 346, 'short way: ' + (ra * rb) + ' leaves ' + mod(ra * rb, n), 'big');
    return s;
  }

  /* ---------- two loops on one timeline ---------- */
  function loops(o) {
    var p = o.p, q = o.q, n = o.len, s = '', w = 600 / n, i;
    function row(y, per, cls, name) {
      var out = Tx(340, y - 14, name, 'dim');
      for (i = 0; i < n; i++) out += R(40 + i * w + 2, y, w - 4, 62, i % per === 0 ? 'seat ' + cls : 'tile', 4);
      return out;
    }
    s += Tx(340, 40, o.head || 'two loops, one start', 'big');
    s += row(100, p, 'hot', p + '-beat loop: gold marks its beat 0') + row(210, q, 'cyan', q + '-beat loop: cyan marks its beat 0');
    s += Tx(50, 304, '0', 'dim') + Tx(628, 304, String(n - 1), 'dim') + Tx(340, 304, 'beats', 'dim');
    s += Tx(340, 364, o.foot || 'where does one land in the other?', 'dim');
    return s;
  }

  /* ---------- digit tiles and the weights of 10 ---------- */
  function weights(len, m) { var w = [], i; for (i = len - 1; i >= 0; i--) w.push(m === 11 && i % 2 ? -1 : 1); return w; }
  function digitSum(str, m) { var w = weights(str.length, m), t = 0, i; for (i = 0; i < str.length; i++) t += w[i] * (+str[i] || 0); return t; }
  function digits(o) {
    var str = String(o.num), m = o.mod || 9, len = str.length, w = weights(len, m), s = '', i, cw = 92, x0 = 340 - len * cw / 2, q = str.indexOf('?') >= 0;
    s += Tx(340, 38, o.head || 'digits, tested mod ' + m, 'big');
    for (i = 0; i < len; i++) {
      var x = x0 + i * cw;
      s += R(x + 8, 62, cw - 16, 86, str[i] === '?' ? 'tile smudge' : 'tile', 10) + Tx(x + cw / 2, 118, str[i], 'huge');
      s += Tx(x + cw / 2, 184, String(Math.pow(10, len - 1 - i)), 'mono');
      s += R(x + 16, 200, cw - 32, 50, w[i] < 0 ? 'tile violet' : 'tile cyan', 8) + Tx(x + cw / 2, 233, w[i] < 0 ? '−1' : '+1', 'big');
    }
    var t = q ? 0 : digitSum(str, m);
    s += R(40, 272, 600, 108, 'plate', 12);
    s += Tx(340, 314, o.ask || q ? (m === 9 ? 'digit sum ?' : 'alternating sum ?') : (m === 9 ? 'digit sum ' : 'alternating sum ') + fx(t), 'big');
    s += Tx(340, 358, o.ask || q ? 'remainder mod ' + m + ' ?' : 'remainder mod ' + m + ': ' + mod(t, m), 'big');
    return s;
  }

  /* ---------- hopping powers: the star on the dial ---------- */
  function powers(a, n) { var seen = [1 % n], v = 1 % n, i; for (i = 0; i < 60; i++) { v = (v * a) % n; if (seen.indexOf(v) >= 0) break; seen.push(v); } return seen; }
  function cycle(o) {
    var a = o.a, n = o.n, k = o.k, path = [1 % n], v = 1 % n, i;
    for (i = 0; i < k; i++) { v = (v * a) % n; path.push(v); }
    var list = path.slice(-6).join(' '), back = path.slice(1).indexOf(1 % n) >= 0;
    return dial({ n: n, path: path, hot: v, lit: path }) +
      panel([['powers of ' + a, 'big'], ['on a ' + n + '-clock'], ['hops: ' + k, 'big'], [k > 5 ? 'last six places' : 'places so far'], [o.ask ? '?' : list, 'mono'], [o.ask ? 'back at 1 yet?' : back ? 'has returned to 1' : 'not yet back at 1'], [o.note || 'each hop: × ' + a]]);
  }
  function shuffle(a, p) {
    var s = Tx(340, 36, 'multiply 1 to ' + (p - 1) + ' by ' + a + ', mod ' + p, 'big'), i, gap = Math.min(70, 600 / (p - 1)), x0 = 340 - gap * (p - 2) / 2;
    for (i = 1; i < p; i++) { var j = (a * i) % p; s += L(x0 + (i - 1) * gap, 110, x0 + (j - 1) * gap, 266, 'hop'); }
    for (i = 1; i < p; i++) {
      var x = x0 + (i - 1) * gap;
      s += C(x, 94, Math.min(24, gap / 2 - 3), 'seat cyan') + Tx(x, 101, String(i), 'seatn') + C(x, 282, Math.min(24, gap / 2 - 3), 'seat lit') + Tx(x, 289, String(i), 'seatn');
    }
    var lands = []; for (i = 1; i < p; i++) lands.push((a * i) % p);
    var all = lands.slice().sort(function (u, v) { return u - v; }).filter(function (u, k) { return u === k + 1; }).length === p - 1;
    s += Tx(340, 338, all ? 'every place hit exactly once: a shuffle' : 'some places hit twice: not a shuffle', 'dim');
    s += Tx(340, 380, o2(a, p), 'dim');
    return s;
  }
  function o2(a, p) { return a % p === 0 ? a + ' is a multiple of ' + p : 'so the two products match'; }

  /* ---------- the lockbox: lock with the public key, open with the private one ---------- */
  function key(x, y, cls) { return C(x, y, 17, 'key ' + cls) + C(x, y, 6, 'keyhole') + P('M' + (x + 17) + ' ' + y + 'h40v13m-13 -13v10', 'keystem ' + cls); }
  function box(x, y, v, label, shut) {
    return (shut ? P('M' + (x + 36) + ' ' + y + 'v-16a22 22 0 0 1 44 0v16', 'shackle') : P('M' + (x + 36) + ' ' + y + 'v-30a22 22 0 0 1 44 0v6', 'shackle')) +
      R(x, y, 116, 92, 'tile', 12) + Tx(x + 58, y + 58, String(v), 'big') + Tx(x + 58, y + 124, label, 'dim');
  }
  function lock(o) {
    var n = o.n || 33, e = o.e || 3, d = o.d || 7, m = o.m, c = powmod(m, e, n), back = powmod(c, d, n), s = '';
    s += Tx(340, 40, o.head || 'lock with gold, open with indigo', 'big');
    s += box(36, 140, m, 'message', false) + box(282, 140, o.askc ? '?' : c, 'locked', true) + box(528, 140, o.asko ? '?' : back, 'opened', false);
    s += P('M166 186h100m-12 -9l12 9l-12 9', 'link') + P('M412 186h100m-12 -9l12 9l-12 9', 'link');
    s += key(172, 296, 'gold') + Tx(206, 342, 'public: power ' + e, 'dim') + key(442, 296, 'indigo') + Tx(470, 342, o.hided ? 'private: secret' : 'private: power ' + d, 'dim');
    s += Tx(340, 384, o.foot || 'every step is mod ' + n, 'dim');
    return s;
  }

  /* ---------- 680 x 510 plates ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function plate(t, b, fig) { return function () { return cap(t, b) + '<g transform="translate(0 62)">' + fig() + '</g>'; }; }
  function cards(t, b, list) { return function () { return cap(t, b) + list.map(function (c, i) { var y = 78 + i * 126; return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, c[0], 'big') + Tx(340, y + 74, c[1], 'dim'); }).join(''); }; }
  function side(lines, o) { return function () { return dial(o) + panel(lines); }; }
  function vault(head, foot) {
    return function () {
      return dial({ n: 12, r: 140, hand: 1, hot: 1 }) + R(404, 24, 264, 352, 'plate', 12) + key(466, 130, 'gold') + Tx(536, 182, 'gold: anyone', 'dim') + key(466, 252, 'indigo') + Tx(536, 304, 'indigo: one', 'dim') + Tx(536, 66, head, 'big') + Tx(536, 352, foot, 'dim');
    };
  }
  var PLATES = {
    opening: plate('Clock Codes', 'Readable by all, understood by one', vault('two keys', 'a dial vault')),
    closing: plate('13 is 1 on this clock', 'Next shelf: networks and chance', vault('unlocked', 'Shelf VII')),
    f1p1: plate('Two drum loops', 'A 7-beat loop against a 4-beat loop', function () { return loops({ p: 7, q: 4, len: 14 }); }),
    f1p2: plate('Line change under the big dial', 'Three lines take turns. Who has shift 7?', side([['three lines', 'big'], ['shift 0, 1, 2'], ['then 0 again'], ['the dial has'], ['3 places', 'big'], ['shift 7 sits at ?', 'big']], { n: 3, r: 120, hand: 1 })),
    f1p3: plate('Reading past twelve', '9 o’clock, plus 8 hours', function () { return clock({ n: 12, a: 9, b: 8, op: 'add', ask: true }); }),
    f1p4: plate('Spin the dial', 'Full turns change nothing', side([['spin once', 'big'], ['add 12'], ['same place', 'big'], ['spin twice'], ['add 24'], ['same place', 'big']], { n: 12, r: 140, hand: 5, hot: 5 })),
    h1: cards('The triple bar', 'A sign for “same remainder”', [['Carl Friedrich Gauss, 1801', 'writes ≡ in Disquisitiones Arithmeticae'], ['a ≡ b (mod n)', 'n divides a − b'], ['A clock in one line', '13 ≡ 1 (mod 12)']]),
    f2p1: plate('Kit’s number trick', 'Add the digits, name the remainder', function () { return digits({ num: '5214', mod: 9, ask: true, head: 'pick any number' }); }),
    f2p2: plate('Tiles in their slots', 'Each place is a power of ten', function () { return digits({ num: '5214', mod: 9 }); }),
    f2p3: plate('A smudged arena ticket', 'The code is divisible by 9', function () { return digits({ num: '4?16', mod: 9, head: 'one digit lost' }); }),
    f2p4: plate('The tile comes back', '4 + 7 + 1 + 6 = 18', function () { return digits({ num: '4716', mod: 9, head: 'the digit is recovered' }); }),
    h2: cards('Monsieur LeBlanc', 'Sophie Germain', [['Barred from the École Polytechnique', 'she obtains its lecture notes anyway'], ['From 1804: letters to Gauss', 'signed with a borrowed man’s name'], ['1816: the Paris Academy prize', 'for work on vibrating plates']]),
    f3p1: plate('A lit star path', 'Powers of 3 on a 7-clock', function () { return cycle({ a: 3, n: 7, k: 3 }); }),
    f3p2: plate('Turning the crank', 'Twenty hops, the same few places', function () { return cycle({ a: 3, n: 7, k: 20 }); }),
    f3p3: plate('The cycle closes', '3, 2, 6, 4, 5, 1, then 3 again', function () { return cycle({ a: 3, n: 7, k: 6 }); }),
    f3p4: plate('Trace the star', 'Powers of 2 on an 11-clock', function () { return cycle({ a: 2, n: 11, k: 10 }); }),
    h3: cards('A theorem in a letter', 'Stated first, proved later', [['Pierre de Fermat, 1640', 'states it in a letter, without proof'], ['Leonhard Euler, 1736', 'publishes a proof'], ['Today', 'Fermat’s little theorem']]),
    f4p1: plate('An open lockbox', 'Iris keeps the other key', function () { return lock({ m: 4, askc: true, asko: true, hided: true, head: 'anyone may snap it shut' }); }),
    f4p2: plate('Snap', 'Locked with the public key', function () { return lock({ m: 4, asko: true, hided: true, head: 'the gold key locks' }); }),
    f4p3: plate('The Troublemakers try', 'The public key does not open it', function () { return lock({ m: 4, asko: true, hided: true, head: 'gold cannot open' }); }),
    f4p4: plate('The indigo key', 'Back to the message', function () { return lock({ m: 4, head: 'only Iris opens it' }); }),
    h4: cards('Public keys, twice', 'One found in secret', [['Clifford Cocks, 1973', 'at GCHQ; kept secret until 1997'], ['Diffie and Hellman, 1976', 'pose the public-key idea'], ['Rivest, Shamir, Adleman, 1977', 'find the method independently']])
  };

  /* ---------- fingerprints: 200 x 150 ---------- */
  function inner(k) {
    var s = '', i, p, q;
    if (k === 1) { s = C(100, 75, 62, 'rim7'); var col = ['hop', 'hop cy', 'hop vi', 'hop']; for (i = 0; i < 16; i++) { p = at(i, 16, 100, 75, 62); q = at(i % 4, 4, 100, 75, 20); s += L(q[0], q[1], p[0], p[1], col[i % 4]) + C(p[0], p[1], 6, i % 4 === 0 ? 'seat hot' : i % 4 === 1 ? 'seat cyan' : i % 4 === 2 ? 'seat violet' : 'seat lit'); } return s; }
    if (k === 2) { for (i = 0; i < 4; i++) { s += R(14 + i * 46, 14, 34, [118, 88, 58, 28][i] - 4, 'tile', 4) + P('M' + (31 + i * 46) + ' ' + ([118, 88, 58, 28][i] + 16) + 'V118', 'link') + R(14 + i * 46, 118, 34, 20, i % 2 ? 'tile cyan' : 'tile violet', 4); } return s; }
    if (k === 3) { var path = [1], v = 1; for (i = 0; i < 6; i++) { v = v * 3 % 7; path.push(v); } s = C(100, 75, 62, 'rim7'); for (i = 1; i < path.length; i++) { p = at(path[i - 1], 7, 100, 75, 62); q = at(path[i], 7, 100, 75, 62); s += L(p[0], p[1], q[0], q[1], 'hop'); } for (i = 0; i < 7; i++) { p = at(i, 7, 100, 75, 62); s += C(p[0], p[1], 7, i ? 'seat lit' : 'seat'); } return s; }
    return key(40, 50, 'gold') + key(40, 104, 'indigo') + R(118, 62, 66, 60, 'tile', 8) + P('M132 62v-10a19 19 0 0 1 38 0v10', 'shackle') + C(151, 90, 8, 'keyhole');
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH7_ART = {
    fig: { R: R, L: L, C: C, P: P, Tx: Tx, svg: svg, fx: fx, mod: mod, powmod: powmod, gcd: gcd, dial: dial, panel: panel, clock: clock, reduce: reduce, loops: loops, digits: digits, digitSum: digitSum, powers: powers, cycle: cycle, shuffle: shuffle, lock: lock },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson VII.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) {
      return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + dial({ n: 12, cx: 116, cy: 126, r: 82, hand: 1, hot: 1 }) + key(254, 92, 'gold') + key(254, 160, 'indigo'));
    }
  };
})(window);
