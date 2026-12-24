/* The Proof Foundry · Vault Hub (M2). Real progress, CODEX, Scrap Heap, Margin Notes, toys,
   Assay pool and save data on the fixed stage. Read by index.html after stage-shell.js.
   Every string from the data files passes through disp() before it is shown. */
(function (S, g) {
  'use strict';
  var h = S.h, TPF = g.TPF, store = TPF.store;
  /* data string -> what the player sees (names are stripped of <>&"{} by the shell, so this is safe in HTML) */
  function disp(s) { return S.formatPlayerText(s === null || s === undefined ? '' : s); }
  function T(tag, cls, text) { return h(tag, { 'class': cls, text: disp(text) }); }
  function rich(tag, cls, html) { return h(tag, { 'class': cls, html: disp(html) }); }
  function btn(act, text, onclick, attrs) {
    var a = { type: 'button', 'data-act': act, text: disp(text), onclick: onclick };
    Object.keys(attrs || {}).forEach(function (k) { a[k] = attrs[k]; });
    return h('button', a);
  }
  function add(node, kids) { kids.forEach(function (k) { if (k) node.appendChild(k); }); return node; }

  /* ---------- shelves (titles and claims: docs/CHAPTER-PLAN.md, 2026-12-24) ---------- */
  var SHELVES = [
    { id: '0', num: 'Shelf 0', title: 'Bench Check', claim: 'Are your instruments true? An optional warm-up, never a gate.', meta: '9 brass instruments', note: 'optional warm-up',
      lessons: ['Sign Gauge', 'Prime Sieve', 'Power Dial', 'Balance Beam', 'Slope Level', 'Scale Press', 'Angle Square', 'Cutting Template', 'Odds Meter'], codes: '' },
    { id: '1', num: 'Shelf I', title: 'The Liar’s Workshop', claim: 'Patterns lie. Only a proof goes on a shelf.', codes: 'I' },
    { id: '2', num: 'Shelf II', title: 'Algebra You Can See', claim: 'Formulas are pictures, not spells.', codes: 'II',
      lessons: ['Tiles That Multiply', 'Al-Khwarizmi’s Missing Corner', 'The Flip and the Fence', 'Roots Are Factors', 'The Cubic Duel'] },
    { id: '3', num: 'Shelf III', title: 'Line Meets Circle', claim: 'Every system is a picture.', codes: 'III',
      lessons: ['Two Pictures, One Problem', 'Squares That Slide', 'The Kissing Point', 'The Graph Press'] },
    { id: '4', num: 'Shelf IV', title: 'One Clever Line', claim: 'One auxiliary object cracks it.', codes: 'IV',
      lessons: ['One Parallel Line', 'Same Shape, New Size', 'Thales and the Inscribed Angle', 'Heron’s Mirror', 'Compass Only'] },
    { id: '5', num: 'Shelf V', title: 'The Spinning Circle', claim: 'Trig is a spinning vector.', codes: 'V',
      lessons: ['Shadows of a Spinning Stick', 'Unrolling the Wave', 'The Bent Pythagoras', 'Triangles That Break 180°', 'BONUS: Numbers That Turn'] },
    { id: '6', num: 'Shelf VI', title: 'The Undo Machine', claim: 'Doubling gets out of hand. Something has to undo it.', codes: 'VI',
      lessons: ['Doubling Gets Out of Hand', 'Dominoes That Actually Knock Each Other Down', 'Napier’s Machine', 'Mirror Across y = x', 'When Viral Overtakes Steady'] },
    { id: '7', num: 'Shelf VII', title: 'Clock Codes', claim: 'Remainders keep secrets.', codes: 'VII',
      lessons: ['Clock Arithmetic', 'Divisibility Tricks, Proved', 'Fermat’s Repeating Clock', 'A Secret Message for Iris'] },
    { id: '8', num: 'Shelf VIII', title: 'Networks & Chance', claim: 'Intuition is not evidence.', codes: 'VIII',
      lessons: ['Seven Bridges', 'Count Without Counting', 'Only Five Perfect Dice', 'The Interrupted Series', 'The Door That Fooled Erdős', 'BONUS: The Road That Slowed Everyone'] },
    { id: '9', num: 'Shelf IX', title: 'Taming Infinity', claim: 'Infinity can be tamed, and sized.', codes: 'IX',
      lessons: ['Zeno and the Endless Sum', 'Archimedes and the Parabola', 'Squeezing π', 'Monsters with Finite Area', 'Hilbert’s Hotel and Cantor’s Diagonal'] },
    { id: 'F', num: 'Finale', title: 'The Master Stamp', claim: 'Does the whole vault hold? Three rooms: the Dependency Map, the Master Stamp and the Open Problems Shelf.', meta: '3 rooms',
      lessons: ['The Dependency Map', 'The Master Stamp', 'Open Problems Shelf'], codes: '' }
  ];
  /* M15a: the Finale rooms are labelled Room 1 to Room 3 */
  /* shelves with lessons built come from TPF_SHELVES; the drawers follow the last built shelf selected */
  var BUILT = g.TPF_SHELVES, PICK = 'tpf_hub_shelf';
  var cur = (function () { try { var v = sessionStorage.getItem(PICK); return BUILT[v] ? v : '1'; } catch (e) { return '1'; } })();
  function pick(id) { cur = id; try { sessionStorage.setItem(PICK, id); } catch (e) { /* memory only */ } }
  function reg() { return BUILT[cur]; }
  function byId(id) { return SHELVES.filter(function (s) { return s.id === id; })[0] || SHELVES[1]; }

  /* ---------- Shelf I lessons: thumbnails are whole Chapter I story panels (4:3, never cropped) ---------- */
  var LESSONS = [
    { k: 1, title: 'The Prime Machine Lies', img: 'assets/art/ch1/f1/p2.jpg', toy: 'BREAK-IT SANDBOX · Prime Machine & Circle', job: 'The Stained-Glass Window' },
    { k: 2, title: 'Euclid’s Endless Primes', img: 'assets/art/ch1/f2/p3.jpg', toy: 'EUCLID SCRUBBER', job: 'The Prime-Sieve Code Audit' },
    { k: 3, title: 'The Drowned Number', img: 'assets/art/ch1/f3/p9.jpg', toy: 'DESCENT STRIP', job: 'The Rink Carpenter’s Brace & the √4 Test' },
    { k: 4, title: 'The Mutilated Chessboard', img: 'assets/art/ch1/f4/p3.jpg', toy: 'BREAK-IT SANDBOX · Tiling', job: 'The Damaged Bathroom Floor' }
  ];
  function lessonsOf(id) { return id === '1' ? LESSONS : BUILT[id].lessons; }
  var HERO = { img: 'assets/art/ch1/ch1-opening.jpg', alt: '{{PLAYER}} enters the forge-observatory where the empty vault waits; Iris leans by the door.' };
  /* painted shelf opening plates (4:3); a built shelf without one shows its first lesson's exact coded fingerprint */
  var HEROES = { '0': { img: 'assets/art/ch0/ch0-opening.jpg', alt: 'The bright calibration bench of the Foundry: Iris checks a brass balance, {{PLAYER}} sights along a brass ruler, Kit holds dividers.' }, '1': HERO, '2': { img: 'assets/art/ch2/ch2-opening.jpg', alt: 'The bright Algebra bay of the Foundry: {{PLAYER}} sets a brass tile into the inlaid workbench beside a brass balance, Kit puzzled, Iris watching.' }, '3': { img: 'assets/art/ch3/ch3-opening.jpg', alt: 'The bright Coordinate bay of the Foundry: Kit holds a brass compass, {{PLAYER}} rests a hand on a brass rail that crosses an upright brass ring, Iris watches with folded arms.' }, '4': { img: 'assets/art/ch4/ch4-opening.jpg', alt: 'The bright Construction hall of the Foundry: Kit holds a folded paper triangle, {{PLAYER}} finishes one glowing line through the top corner of a brass triangle, parallel to its base, Iris watches with folded arms.' }, '5': { img: 'assets/art/ch5/ch5-opening.jpg', alt: 'The bright Hall of Wheels of the Foundry: Kit holds a paper triangle, puzzled, {{PLAYER}} turns the brass arm of a glowing brass wheel, Iris watches with folded arms.' }, '6': { img: 'assets/art/ch6/ch6-opening.jpg', alt: 'The bright Chessboard Hall of the Foundry: Kit hugs a small rice sack, alarmed, {{PLAYER}} kneels at a brass-framed chessboard where heaps of rice double from square to square, Iris rests a hand on a brass undo lever.' }, '7': { img: 'assets/art/ch7/ch7-opening.jpg', alt: 'The bright Clock Hall of the Foundry: a great brass clock-dial vault door stands slightly ajar, and a glowing gold key and a glowing indigo key stand on a pedestal; {{PLAYER}} points at the keys, Kit scratches his head, Iris holds a sealed letter with folded arms.' }, '8': { img: 'assets/art/ch8/ch8-opening.jpg', alt: 'The bright Network Hall of the Foundry: a river-city bridge model on the table, brass regular solids on the shelves, three tall brass doors at the back; {{PLAYER}} leans over the bridge model, Kit throws up his arms, Iris stands with folded arms beside the doors.' }, '9': { img: 'assets/art/ch9/ch9-opening.jpg', alt: 'The bright Infinity Hall of the Foundry: a brass bar of shrinking segments on the table, a glowing snowflake under a glass dome, and a long corridor of brass doors; {{PLAYER}} traces the segments, Kit holds a volleyball, Iris stands with folded arms.' }, 'F': { img: 'assets/art/chF/chF-opening.jpg', alt: 'The grand Proof Foundry vault hall: a tall royal-indigo wall of gleaming blank brass proof plates linked by glowing golden threads that trace down to stone foundation blocks; Kit raises a hand in amazement, {{PLAYER}} holds up a glowing blue crystal and looks up in awe, Iris stands with folded arms.' } };

  function status(k, id) {
    var d = store.lesson(k, id), toy = d.toy || {};
    if (store.lessonDone(k, id)) return { cls: 'done', text: store.fieldStars(k, id) ? 'Vaulted' : 'Forge Job next' };
    if (d.story || d.field || Object.keys(toy).length) return { cls: 'started', text: 'In progress' };
    return { cls: 'new', text: 'Not started' };
  }
  /* every lesson and toy opens on the stage (stage-lesson.js) */
  function launch(k, id) { g.TPFStageLesson.open(k, undefined, id || cur); }
  function complete(k, id) { return store.lessonDone(k, id) && store.fieldStars(k, id) > 0; }
  function shelfState(id) {
    var list = lessonsOf(id), done = store.lessonsDone(id), todo = list.filter(function (l) { return !complete(l.k, id); })[0];
    var fresh = list.every(function (l) { return status(l.k, id).cls === 'new'; });
    var name = id === 'F' ? 'THE FINALE' : 'SHELF ' + BUILT[id].roman; /* M15a: the Finale is open on the Hub */
    return { done: done, total: list.length, todo: !!todo, k: todo ? todo.k : 1, cta: fresh ? 'OPEN ' + name + ' ▸' : todo ? 'CONTINUE ▸' : 'REVISIT ' + name + ' ▸' };
  }
  /* the first built shelf with a lesson or Forge Job still open */
  function nextShelf() { return Object.keys(BUILT).sort().filter(function (id) { return id !== 'F' && !BUILT[id].optional && shelfState(id).todo; })[0] || Object.keys(BUILT).filter(function (id) { return id === 'F' && shelfState(id).todo; })[0] || '1'; }

  /* ---------- diagrams: computed geometry, 356x267, drawn 1:1. No pictures of people, no clip-art. ---------- */
  var DW = 356, DH = 267;
  function n2(v) { return Math.round(v * 100) / 100; }
  function tag(name, a, text) {
    var s = '<' + name;
    Object.keys(a).forEach(function (k) { s += ' ' + k + '="' + (typeof a[k] === 'number' ? n2(a[k]) : a[k]) + '"'; });
    return s + (text === undefined ? '/>' : '>' + text + '</' + name + '>');
  }
  function line(p, q, c) { return tag('line', { x1: p[0], y1: p[1], x2: q[0], y2: q[1], 'class': c }); }
  function poly(pts, c, close) { return tag('path', { d: 'M' + pts.map(function (p) { return n2(p[0]) + ' ' + n2(p[1]); }).join('L') + (close ? 'Z' : ''), 'class': c }); }
  function rect(x, y, w, hh, c) { return tag('rect', { x: x, y: y, width: w, height: hh, 'class': c }); }
  function circ(x, y, r, c) { return tag('circle', { cx: x, cy: y, r: r, 'class': c }); }
  function dot(p) { return circ(p[0], p[1], 4.5, 'dot'); }
  function txt(x, y, t, anchor) { return tag('text', { x: x, y: y, 'text-anchor': anchor || 'middle' }, t); }
  function samples(a, b, n, f) { var out = []; for (var i = 0; i <= n; i++) out.push(f(a + (b - a) * i / n)); return out; }
  function arrow(p, q, c) {
    var a = Math.atan2(q[1] - p[1], q[0] - p[0]), w = function (d) { return [q[0] - 9 * Math.cos(a + d), q[1] - 9 * Math.sin(a + d)]; };
    return line(p, q, c) + poly([w(0.45), q, w(-0.45)], c);
  }
  var DIAGRAMS = {
    '0': ['A 3 by 3 by 3 block: every length tripled, each face 9 squares, 27 cubes.', function () {
      var u = 38, c = Math.cos(Math.PI / 6), o = [178, 138];
      var P = function (x, y, z) { return [o[0] + (x - y) * c * u, o[1] + (x + y) * 0.5 * u - z * u]; };
      var s = poly([P(0, 0, 3), P(3, 0, 3), P(3, 3, 3), P(0, 3, 3)], 'b fb', true);
      for (var i = 0; i <= 3; i++) s += line(P(i, 0, 3), P(i, 3, 3), 'b') + line(P(0, i, 3), P(3, i, 3), 'b')
        + line(P(i, 3, 0), P(i, 3, 3), 'l') + line(P(0, 3, i), P(3, 3, i), 'l')
        + line(P(3, i, 0), P(3, i, 3), 'c') + line(P(3, 0, i), P(3, 3, i), 'c');
      return s + txt(14, 28, '×3 length', 'start') + txt(342, 28, '×27 volume', 'end');
    }],
    '2': ['Completing the square: a square of side x, two strips x by 3, and a missing 3 by 3 corner.', function () {
      var x = 150, a = 60, l = 76, t = 34;
      return rect(l, t, x, x, 'b fb') + rect(l + x, t, a, x, 'c fc') + rect(l, t + x, x, a, 'c fc') + rect(l + x, t + x, a, a, 'l d')
        + txt(l + x / 2, t + x / 2 + 7, 'x²') + txt(l + x + a / 2, t + x / 2 + 7, '3x') + txt(l + x / 2, t + x + a / 2 + 7, '3x') + txt(l + x + a / 2, t + x + a / 2 + 7, '9')
        + txt(l + x / 2, t - 9, 'x') + txt(l + x + a / 2, t - 9, '3');
    }],
    '3': ['The line y = x + 1 crosses the circle x² + y² = 25 at (3, 4) and (−4, −3).', function () {
      var u = 21, o = [178, 134], P = function (x, y) { return [o[0] + x * u, o[1] - y * u]; };
      return line([30, o[1]], [326, o[1]], 'g') + line([o[0], 8], [o[0], 260], 'g') + circ(o[0], o[1], 5 * u, 'c')
        + line(P(-5.8, -4.8), P(4.8, 5.8), 'b') + dot(P(3, 4)) + dot(P(-4, -3))
        + txt(P(3, 4)[0] + 12, P(3, 4)[1] + 16, '(3, 4)', 'start') + txt(P(-4, -3)[0] - 8, P(-4, -3)[1] - 8, '(−4, −3)', 'end');
    }],
    '4': ['Inscribed angle: the angle at the centre is twice the angle at the circle on the same arc.', function () {
      var O = [178, 138], r = 104, P = function (deg) { var a = deg * Math.PI / 180; return [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)]; };
      var A = P(220), B = P(320), Q = P(100);
      return circ(O[0], O[1], r, 'l') + poly([A, Q, B], 'c') + poly([A, O, B], 'b') + dot(A) + dot(B) + dot(Q) + dot(O)
        + txt(Q[0] + 4, Q[1] + 46, 'θ') + txt(O[0], O[1] + 34, '2θ') + txt(A[0] - 14, A[1] + 14, 'A') + txt(B[0] + 14, B[1] + 14, 'B') + txt(Q[0] - 6, Q[1] - 8, 'P');
    }],
    '5': ['The height of a point on the unit circle at angle θ traces the sine wave.', function () {
      var r = 62, O = [84, 134], a = 50 * Math.PI / 180, x0 = 176, w = 166;
      var p = [O[0] + r * Math.cos(a), O[1] - r * Math.sin(a)], q = [x0 + w * a / (2 * Math.PI), p[1]];
      var wave = samples(0, 2 * Math.PI, 96, function (t) { return [x0 + w * t / (2 * Math.PI), O[1] - r * Math.sin(t)]; });
      var arc = samples(0, a, 16, function (t) { return [O[0] + 22 * Math.cos(t), O[1] - 22 * Math.sin(t)]; });
      return line([10, O[1]], [346, O[1]], 'g') + line([O[0], 56], [O[0], 212], 'g') + line([x0, 56], [x0, 212], 'g') + circ(O[0], O[1], r, 'l')
        + line(O, p, 'b') + line(p, [p[0], O[1]], 'c') + line(O, [p[0], O[1]], 'b') + line(p, q, 'c d') + poly(arc, 'l') + poly(wave, 'c') + dot(p) + dot(q)
        + txt(O[0] + 32, O[1] - 7, 'θ') + txt(O[0], 236, 'cos θ, sin θ') + txt(x0 + w / 2, 236, 'y = sin θ');
    }],
    '6': ['y = 2 to the x and y = log base 2 of x are mirror images across y = x.', function () {
      var u = 31, o = [128, 162], P = function (x, y) { return [o[0] + x * u, o[1] - y * u]; };
      var exp = samples(-3, Math.log(5) / Math.LN2, 80, function (x) { return P(x, Math.pow(2, x)); });
      var log = samples(-3, Math.log(5) / Math.LN2, 80, function (y) { return P(Math.pow(2, y), y); });
      return line(P(-3.6, 0), P(5.6, 0), 'g') + line(P(0, -3.1), P(0, 5.1), 'g') + line(P(-3, -3), P(5, 5), 'l d') + poly(exp, 'b') + poly(log, 'c')
        + dot(P(1, 2)) + dot(P(2, 1)) + txt(P(2.32, 5)[0] - 12, 24, 'y = 2ˣ', 'end') + txt(346, P(5, 2.32)[1] + 30, 'y = log₂x', 'end') + txt(P(5, 5)[0] + 6, 24, 'y = x', 'start');
    }],
    '7': ['A seven-hour clock: starting at 3 and moving 6 steps lands on 2.', function () {
      var O = [178, 122], r = 94, P = function (k, rr) { var a = Math.PI / 2 - k * 2 * Math.PI / 7; return [O[0] + rr * Math.cos(a), O[1] - rr * Math.sin(a)]; };
      var s = circ(O[0], O[1], r, 'l');
      for (var k = 0; k < 7; k++) s += line(P(k, r - 8), P(k, r), 'l') + txt(P(k, r - 24)[0], P(k, r - 24)[1] + 7, String(k));
      var path = samples(3, 9, 80, function (k) { return P(k, r + 13); });
      return s + poly(path, 'b') + arrow(path[78], path[80], 'b') + dot(P(3, r)) + dot(P(9, r)) + txt(178, 256, '3 + 6 ≡ 2 (mod 7)');
    }],
    '8': ['The seven bridges of Königsberg as a graph: four land masses joined by seven edges.', function () {
      var A = [96, 46], B = [96, 134], C = [96, 222], D = [272, 134];
      var bow = function (p, q, dx) { return tag('path', { d: 'M' + p[0] + ' ' + p[1] + 'Q' + (p[0] + dx) + ' ' + (p[1] + q[1]) / 2 + ' ' + q[0] + ' ' + q[1], 'class': 'b' }); };
      var s = bow(A, B, -52) + bow(A, B, 52) + bow(B, C, -52) + bow(B, C, 52) + line(A, D, 'c') + line(B, D, 'c') + line(C, D, 'c');
      [[A, '3'], [B, '5'], [C, '3'], [D, '3']].forEach(function (v) { s += circ(v[0][0], v[0][1], 17, 'node') + txt(v[0][0], v[0][1] + 7, v[1]); });
      return s + txt(342, 254, '7 bridges', 'end');
    }],
    '9': ['A unit square cut into a half, a quarter, an eighth and so on: the pieces fill exactly 1.', function () {
      var x = 66, y = 22, w = 224, hh = 224, s = rect(x, y, w, hh, 'l'), labels = ['1/2', '1/4', '1/8', '1/16'];
      for (var i = 0; i < 8; i++) {
        var vert = i % 2 === 0, pw = vert ? w / 2 : w, ph = vert ? hh : hh / 2;
        s += rect(x, y, pw, ph, i % 2 ? 'c fc' : 'b fb');
        if (i < 4) s += txt(x + pw / 2, y + ph / 2 + 7, labels[i]);
        if (vert) { x += pw; w -= pw; } else { y += ph; hh -= ph; }
      }
      return s;
    }],
    'F': ['Part of the Dependency Map: the law of cosines rests on the distance formula and the unit circle.', function () {
      var box = function (cx, cy, w, t) { return tag('rect', { x: cx - w / 2, y: cy - 21, width: w, height: 42, rx: 8, 'class': 'node' }) + txt(cx, cy + 7, t); };
      return arrow([92, 207], [92, 159], 'b') + arrow([92, 117], [152, 69], 'b') + arrow([266, 117], [204, 69], 'c') + arrow([266, 207], [266, 159], 'c')
        + box(178, 48, 164, 'law of cosines') + box(92, 138, 162, 'distance formula') + box(266, 138, 140, 'unit circle') + box(92, 228, 140, 'Pythagoras') + box(266, 228, 140, 'similarity');
    }]
  };
  function diagram(id) {
    var d = DIAGRAMS[id];
    return h('div', { 'class': 'vdiagram', html: '<svg viewBox="0 0 ' + DW + ' ' + DH + '" width="' + DW + '" height="' + DH + '" role="img" aria-label="' + d[0] + '">' + d[1]() + '</svg>' });
  }

  /* ---------- detail plate ---------- */
  function plate(s) {
    var built = !!BUILT[s.id];
    var head = h('div', {}, [T('p', 'kicker', s.num + (built ? (BUILT[s.id].optional ? ' · Optional warm-up' : s.id === nextShelf() ? ' · Your next bench' : ' · Open') : ' · Sealed')),
      T('h2', null, s.id === 'F' ? 'The Finale: three rooms' : s.title)]);
    var kids = [head];
    if (built) {
      var sh = BUILT[s.id], one = shelfState(s.id), list = lessonsOf(s.id);
      kids = [h('div', { 'class': 'vhead' }, [head, btn('open-assay', g.TPFStageAssay.stamped(s.id) ? (s.id === 'F' ? 'MASTER STAMP ✓' : 'ASSAY ✓ STAMPED') : s.id === 'F' ? 'THE MASTER STAMP ▸' : 'THE ASSAY ▸', function () { S.go('#/assay/' + s.id); }, { 'class': 'vassay' })])];
      kids.push(h('div', { 'class': 'vtop' }, [
        HEROES[s.id] ? h('img', { 'class': 'vhero', src: HEROES[s.id].img, alt: disp(HEROES[s.id].alt) }) : h('div', { 'class': 'vhero coded', html: sh.hero ? sh.hero(disp(sh.heroAlt || 'Nine brass gauges on the bench')) : sh.thumb(1, 336) }),
        h('div', { 'class': 'vinfo' }, [T('p', 'vclaim', s.claim),
          T('p', 'vmeta', '{{PLAYER}}’s shelf: ' + one.done + ' of ' + one.total + ' plates vaulted, ' + list.filter(function (l) { return store.fieldStars(l.k, s.id) > 0; }).length + ' of ' + one.total + ' Forge Jobs done. ' + store.pins(s.id).length + ' of ' + sh.pins.length + ' pins on the Scrap Heap.'),
          btn('open-shelf', one.cta, function () { launch(one.k, s.id); }, { 'class': 'pri vcta' })])
      ]));
      kids.push(h('div', { 'class': 'vlessons' + (list.length > 5 ? ' nine' : list.length > 4 ? ' five' : '') }, list.map(function (l) {
        var st = status(l.k, s.id);
        return add(h('button', { type: 'button', 'data-act': 'lesson-' + l.k, onclick: function () { launch(l.k, s.id); } }), [
          l.img ? h('img', { src: l.img, alt: disp('Story picture for lesson ' + sh.roman + '.' + l.k) }) : h('span', { 'class': 'fprint', html: sh.thumb(l.k, 120) }),
          T('span', 'lt', (s.id === 'F' ? 'Room ' + l.k : sh.roman + '.' + l.k) + ' ' + l.title),
          h('span', { 'class': 'st ' + st.cls }, [h('i', { 'class': 'sdot ' + st.cls }), T('span', null, st.text)])
        ]);
      })));
    } else {
      var count = s.meta || s.lessons.length + ' lessons';
      kids.push(h('div', { 'class': 'vtop' }, [diagram(s.id),
        h('div', { 'class': 'vinfo' }, [T('p', 'vclaim', s.claim), T('p', 'vmeta', count),
          T('p', 'vlock', 'SEALED · opens in a later build')])]));
      kids.push(h('div', { 'class': 'vnames' }, s.lessons.map(function (name, i) {
        var code = s.codes ? s.codes + '.' + (i + 1) : 'Room ' + (i + 1);
        return h('p', {}, [T('b', null, code), T('span', null, name)]);
      })));
    }
    return h('section', { 'class': 'panel vplate', 'data-shelf': s.id }, kids);
  }

  /* ---------- pop-up data ---------- */
  var ui = { codex: { sub: 1, id: null, tab: null }, notes: { sub: 1, id: null }, msg: '', armed: false };
  function cards() { return reg().cards; }
  function records() { return reg().records; }
  function openCards() { return cards().filter(store.cardOpen).length; }
  function openNotes() { return records().filter(store.recordOpen).length; }
  function pinsGot() { return TPF.isOpen() ? reg().pins.map(function (p) { return p.n; }) : store.pins(cur); }

  /* rebuild a pop-up body in place, keeping keyboard focus on the same control */
  function live(cols, fill) {
    function draw() {
      var a = document.activeElement, keep = a && cols.contains(a) ? a.getAttribute('data-act') : null;
      cols.textContent = ''; fill(draw); S.tex(cols);
      var f = keep && cols.querySelector('[data-act="' + keep + '"]'); if (f) f.focus({ preventScroll: true });
    }
    draw();
  }
  function tabs(list, cur, pick) {
    return h('div', { 'class': 'tabs' + (list.length > 5 ? ' many' : ''), role: 'tablist' }, list.map(function (t) {
      return btn('tab-' + t[0], t[1], function () { pick(t[0]); }, { role: 'tab', 'aria-selected': String(t[0] === cur) });
    }));
  }
  function lessonTabs() { return lessonsOf(cur).map(function (l) { return [l.k, cur === 'F' ? 'Room ' + l.k : reg().roman + '.' + l.k]; }); }
  function goLesson(k) { return btn('go-lesson', (cur === 'F' ? 'OPEN ROOM ' + k + ' ▸' : 'OPEN LESSON ' + reg().roman + '.' + k + ' ▸'), function () { launch(k); }, { 'class': 'pri' }); }
  function short(t) { return t.replace(/^(DEPRECATED|LEGEND):\s*/, ''); }

  S.modal('hub-codex', {
    label: 'CODEX', get kicker() { return cur === 'F' ? 'CODEX · The Finale' : 'CODEX · Shelf ' + reg().roman; }, title: 'Plates and Definitions',
    render: function (cols) {
      cols.classList.add('browse');
      live(cols, function (draw) {
        var st = ui.codex; if (st.sub > lessonsOf(cur).length) st.sub = 1;
        var list = cards().filter(function (c) { return c.sub === st.sub; });
        var c = list.filter(function (x) { return x.id === st.id; })[0] || list[0];
        var tab = st.tab || 'plate';
        var left = h('div', {}, [
          tabs(lessonTabs(), st.sub, function (k) { st.sub = k; st.id = null; st.tab = null; draw(); }),
          h('div', { 'class': 'pick' }, list.map(function (x) {
            return btn('card-' + x.id, (store.cardOpen(x) ? '' : '🔒 ') + short(x.title), function () { st.id = x.id; st.tab = null; draw(); }, { 'aria-current': String(x === c) });
          }))
        ]);
        var right = h('div', {}, [T('p', 'ckind', c.kind), T('h3', 'ctitle', short(c.title))]);
        if (!store.cardOpen(c)) {
          add(right, [T('p', 'empty', 'Sealed. Finish ' + (cur === 'F' ? 'Room ' : 'lesson ' + reg().roman + '.') + c.sub + ' (toy missions M1 to M3) to open this card.'), h('div', {}, [goLesson(c.sub)])]);
        } else {
          var body = h('div', { 'class': 'cbody' });
          if (tab === 'plate') add(body, [rich('p', null, c.plain), c.eq ? rich('div', 'formula', c.eq.replace(/<\/span>; <span/g, '</span><br><span')) : null]);
          if (tab === 'lite') add(body, [rich('p', null, c.lite)]);
          if (tab === 'deep') add(body, [rich('p', null, c.deep)]);
          if (tab === 'notes') {
            [['Who', c.who], ['When', c.when], ['Limits', c.limits], ['Symbols', c.sym], ['Stack link', c.stack], ['', c.bonus]].forEach(function (r) {
              if (r[1]) body.appendChild(rich('p', null, (r[0] ? '<b>' + r[0] + ':</b> ' : '') + r[1]));
            });
          }
          add(right, [tabs([['plate', 'PLATE'], ['lite', 'LITE'], ['deep', 'DEEP'], ['notes', 'NOTES']], tab, function (t) { st.tab = t; draw(); }), body]);
        }
        add(cols, [left, right]);
      });
    }
  });

  S.modal('hub-scrap', {
    label: 'Scrap Heap', get kicker() { return cur === 'F' ? 'Scrap Heap · The Finale' : 'Scrap Heap · Shelf ' + reg().roman; }, title: 'Pinned With Their Killers',
    render: function (cols) {
      var pins = reg().pins, many = pins.length > 8, got = pinsGot(), halves = many ? [h('div'), h('div'), h('div')] : [h('div'), h('div')];
      var half = Math.ceil(pins.length / halves.length);
      cols.classList.toggle('three', many);
      pins.forEach(function (p, i) {
        var on = got.indexOf(p.n) >= 0;
        var card = h('div', { 'class': 'pinc', 'data-pin': String(p.n) }, [T('p', 'ckind', 'Pin ' + p.n + ' · ' + (cur === 'F' ? 'Room ' : 'Lesson ' + reg().roman + '.') + p.lesson + (on ? ' · broken' : ''))]);
        if (on) add(card, [T('p', 'claim', p.claim),
          h('p', {}, [h('b', { text: 'Killer: ' }), h('span', { 'data-tex': p.tex_killer, 'aria-label': disp(p.killer) })])]);
        else card.appendChild(T('p', 'vmeta', 'Not yet broken. Break it in ' + (cur === 'F' ? 'Room ' : 'lesson ' + reg().roman + '.') + p.lesson + '.'));
        halves[Math.floor(i / half)].appendChild(card);
      });
      add(cols, halves);
    }
  });

  S.modal('hub-notes', {
    label: 'Margin Notes', get kicker() { return cur === 'F' ? 'Margin Notes · The Finale' : 'Margin Notes · Shelf ' + reg().roman; }, title: 'In the Margins',
    render: function (cols) {
      cols.classList.add('browse');
      live(cols, function (draw) {
        var st = ui.notes; if (st.sub > lessonsOf(cur).length) st.sub = 1;
        var list = records().filter(function (r) { return r.lesson === st.sub; });
        var open = list.filter(store.recordOpen), r = open.filter(function (x) { return x.id === st.id; })[0] || open[0];
        var left = h('div', {}, [
          tabs(lessonTabs(), st.sub, function (k) { st.sub = k; st.id = null; draw(); }),
          h('div', { 'class': 'pick' }, list.map(function (x) {
            var on = store.recordOpen(x);
            var b = btn('note-' + x.id, on ? x.title : '🔒 ' + x.unlock_text, function () { st.id = x.id; draw(); }, { 'aria-current': String(x === r) });
            b.disabled = !on;
            return b;
          }))
        ]);
        var right = h('div');
        if (r) add(right, [T('p', 'ckind', r.tag), T('h3', 'ctitle', r.title), h('div', { 'class': 'cbody' }, [rich('p', null, r.html)])]);
        else add(right, [T('p', 'empty', openNotes() ? 'Nothing found in ' + (cur === 'F' ? 'Room ' : 'lesson ' + reg().roman + '.') + st.sub + ' yet.' : 'No margin notes yet. They turn up as {{PLAYER}} works the toys and Forge Jobs.'), h('div', {}, [goLesson(st.sub)])]);
        add(cols, [left, right]);
      });
    }
  });

  S.modal('hub-toys', {
    label: 'Toys', get kicker() { return cur === 'F' ? 'Toys · The Finale' : 'Toys · Shelf ' + reg().roman; }, title: 'Hands-on Gear',
    render: function (cols) {
      var list = lessonsOf(cur), many = list.length > 6, halves = many ? [h('div'), h('div'), h('div')] : [h('div'), h('div')], half = Math.ceil(list.length / halves.length), id = cur;
      cols.classList.toggle('three', many);
      list.forEach(function (l, i) {
        var toy = store.lesson(l.k, id).toy || {}, n = ['M1', 'M2', 'M3'].filter(function (m) { return toy[m] && toy[m].done; }).length, stars = store.fieldStars(l.k, id);
        halves[Math.floor(i / half)].appendChild(h('div', { 'class': 'tcard' }, [
          T('p', 'ckind', cur === 'F' ? 'Room ' + l.k : 'Lesson ' + reg().roman + '.' + l.k),
          T('h3', null, l.toy),
          h('div', { 'class': 'line2' }, [T('span', null, n + ' of 3 missions'), btn('toy-' + l.k, 'OPEN TOY ▸', function () { g.TPFStageLesson.open(l.k, 'toy', id); })]),
          T('p', 'vmeta', 'Forge Job: ' + l.job + ' · ' + '★★★'.slice(0, stars) + '☆☆☆'.slice(stars))
        ]));
      });
      add(cols, halves);
    }
  });

  /* ---------- save and demo ---------- */
  function exportJSON() { return JSON.stringify(store.raw(), null, 2); }
  function parseSave(text) {
    text = String(text).trim();
    if (text.indexOf('TPF1.') === 0) return TPF.save.decode(text);
    var d; try { d = JSON.parse(text); } catch (e) { throw new Error('That is not save JSON. Paste the whole file.'); }
    if (!d || typeof d !== 'object' || d.v !== 1 || !d.ch1) throw new Error('That JSON is not a Foundry save.');
    return TPF.normSave(d);
  }
  function keepUndo() { var u = TPF.ui.get(); u.undo = TPF.save.encode(store.raw()); TPF.ui.set(u); }
  function lockLeft() { return TPF.admin.lockLeft(); }
  function tryDemo(pass, done) {
    if (lockLeft() > 0) return done('Locked for ' + lockLeft() + ' s.');
    TPF.admin.hashFor('demo', pass).then(function (hash) {
      var u = TPF.ui.get();
      if (g.TPF_HASHES && hash === g.TPF_HASHES.demo) { u.lock = { n: 0, until: 0 }; TPF.ui.set(u); TPF.admin.setMode('demo'); return done('Demo mode on.'); }
      var n = ((u.lock && u.lock.n) || 0) + 1, secs = Math.min(30, Math.pow(2, n));
      u.lock = { n: n, until: Date.now() + secs * 1000 }; TPF.ui.set(u);
      done('Wrong passcode. Locked for ' + secs + ' s.');
    });
  }
  S.modal('hub-save', {
    label: 'Save / Demo', kicker: 'Save / Demo', title: 'Your Progress',
    render: function (cols) {
      live(cols, function (draw) {
        var ro = store.readOnly(), mode = TPF.mode(), say = function (m) { ui.msg = m; draw(); };
        var box = h('textarea', { id: 'tpf-import', 'data-act': 'import-text', 'aria-label': 'Paste save JSON here', placeholder: 'Paste save JSON here' });
        var file = h('input', { type: 'file', accept: '.json,application/json', hidden: true });
        file.addEventListener('change', function () { var f = file.files[0]; if (f) f.text().then(function (t) { box.value = t; }); });
        var imp = btn('import', 'IMPORT (merge)', function () {
          try { var inc = parseSave(box.value), merged = TPF.save.merge(store.raw(), inc); keepUndo(); ui.msg = 'Imported: the best of both saves was kept.'; store.replace(merged); draw(); }
          catch (e) { say(e.message); }
        });
        var reset = btn('reset', ui.armed ? 'TAP AGAIN TO RESET' : 'RESET PROGRESS', function () {
          if (!ui.armed) { ui.armed = true; return say('Reset clears this device’s progress. Undo is kept.'); }
          ui.armed = false; keepUndo(); ui.msg = 'Progress reset. Undo brings it back.'; store.replace(TPF.blankSave()); draw();
        });
        var undo = btn('undo', 'UNDO', function () {
          try { var u = TPF.ui.get(), d = TPF.save.decode(u.undo); delete u.undo; TPF.ui.set(u); ui.msg = 'Undone: your earlier progress is back.'; store.replace(d); draw(); }
          catch (e) { say(e.message); }
        });
        imp.disabled = ro; reset.disabled = ro; undo.disabled = ro || !TPF.ui.get().undo;
        var left = h('div', {}, [
          h('h3', { text: 'Save file' }),
          h('div', { 'class': 'btns' }, [
            btn('export', 'DOWNLOAD JSON', function () {
              var a = h('a', { href: URL.createObjectURL(new Blob([exportJSON()], { type: 'application/json' })), download: 'proof-foundry-save.json' });
              document.body.appendChild(a); a.click(); a.remove(); say('Save file downloaded.');
            }),
            btn('copy', 'COPY JSON', function () {
              var no = function () { box.value = exportJSON(); ui.msg = ''; box.select(); };
              if (navigator.clipboard) navigator.clipboard.writeText(exportJSON()).then(function () { say('Save JSON copied.'); }, no); else no();
            }),
            btn('choose', 'CHOOSE FILE', function () { file.click(); })
          ]),
          box, file,
          h('div', { 'class': 'btns' }, [imp, reset, undo]),
          h('p', { 'class': 'status', role: 'status', text: ro ? 'Demo mode: saving is off (read-only).' : ui.msg })
        ]);
        var right = h('div', {}, [h('h3', { text: 'Demo mode' }), T('p', null, 'A test mode: every card and note opens and nothing is saved.')]);
        if (mode === 'student') {
          var pass = h('input', { type: 'password', id: 'tpf-pass', 'data-act': 'pass', autocomplete: 'off', 'aria-label': 'Demo passcode', placeholder: 'Demo passcode' });
          add(right, [h('form', { onsubmit: function (e) { e.preventDefault(); tryDemo(pass.value, function (m) { ui.demoMsg = m; draw(); }); } }, [
            pass, h('div', { 'class': 'btns', style: 'margin-top:10px' }, [h('button', { type: 'submit', 'class': 'pri', 'data-act': 'demo-on', text: 'ENTER DEMO' })])
          ])]);
        } else {
          add(right, [T('p', 'vlock', (mode === 'prof' ? 'PROFESSOR' : 'DEMO') + ' MODE IS ON'),
            h('div', { 'class': 'btns' }, [btn('demo-off', mode === 'prof' ? 'EXIT PROFESSOR' : 'EXIT DEMO', function () { TPF.admin.setMode('student'); ui.demoMsg = 'Saving is back on.'; S.refresh(); }, { 'class': 'pri' })])]);
        }
        right.appendChild(h('p', { 'class': 'status', role: 'status', text: ui.demoMsg || '' }));
        right.appendChild(h('p', { 'class': 'vmeta build', text: 'build ' + (g.TPF_BUILD || '') }));
        add(cols, [left, right]);
      });
    }
  });

  /* ---------- #/home ---------- */
  function drawers() {
    var mode = TPF.mode();
    return [
      ['codex', 'codex', 'CODEX', cards().length + ' cards'],
      ['scrap', 'scrap', 'Scrap Heap', reg().pins.length + ' pins'],
      ['notes', 'notes', 'Margin Notes', openNotes() ? openNotes() + ' found' : 'None yet'],
      ['toys', 'toys', 'Toys', lessonsOf(cur).length + ' benches'],
      ['assay', 'assay', cur === 'F' ? 'Master Stamp' : 'The Assay', g.TPFStageAssay.summary(cur)],
      ['save', 'save', 'Save / Demo', mode === 'student' ? 'Demo is off' : mode === 'prof' ? 'Professor on' : 'Demo is on']
    ].map(function (d) {
      return h('button', { type: 'button', 'class': 'drawer ' + d[0] + (d[0] === 'save' && mode !== 'student' ? ' demo-on' : ''), 'data-act': 'drawer-' + d[0], 'data-opens': d[0] === 'assay' ? null : 'hub-' + d[0],
        onclick: function () { if (d[0] === 'assay') return S.go('#/assay/' + cur); ui.armed = false; ui.msg = ''; ui.demoMsg = ''; S.openModal('hub-' + d[0]); } },
        [S.icon(d[1]), h('span', {}, [h('span', { 'class': 'd-name', 'data-nocut': true, text: d[2] }), h('span', { 'class': 'd-sub', 'data-nocut': true, text: d[3] })])]);
    });
  }
  S.route('#/home', {
    label: 'Vault Home', kicker: 'The Proof Foundry', title: 'Vault Home',
    render: function (body, view, redraw) {
      var sel = byId(view.sel || cur), nx = nextShelf();
      if (BUILT[sel.id]) pick(sel.id);
      var tiles = SHELVES.map(function (s) {
        var next = s.id === nx, built = !!BUILT[s.id], row = s.id === '0' || s.id === 'F';
        /* half-width tiles carry the count beside the shelf number (no room for a third line) */
        var count = built && s.id !== '1' && !next && !BUILT[s.id].optional ? ' · ' + shelfState(s.id).done + '/' + lessonsOf(s.id).length : '';
        var sub = s.id === '1' ? shelfState(s.id).done + ' of 4 plates vaulted' : s.id === '0' ? 'OPTIONAL WARM-UP' : s.id === 'F' ? '3 rooms' : null;
        return h('button', {
          type: 'button', 'class': 'shelf' + (next ? ' is-next' : '') + (s.id === '1' ? ' wide first' : '') + (row ? ' wide row' : ''), 'data-act': 'shelf-' + s.id, 'aria-pressed': String(s === sel),
          onclick: function () { view.sel = s.id; redraw(); }
        }, [T('span', 'num', s.num + count), T('span', 'name', s.title), sub ? T('span', 'note', sub) : null, next ? h('span', { 'class': 'chip-next', text: 'NEXT' }) : null]);
      });
      body.appendChild(h('section', { 'class': 'hub vhub' }, [
        h('nav', { 'class': 'vshelves', 'aria-label': 'Shelves' }, tiles),
        plate(sel),
        h('div', { 'class': 'vdrawers' }, drawers())
      ]));
      if (BUILT[sel.id]) S.board({ mode: 'action', text: (shelfState(sel.id).cta.indexOf('CONTINUE') === 0 ? 'Continue ' : 'Open ') + (sel.id === 'F' ? 'the Finale' : sel.num) + ', ' + BUILT[sel.id].title + '.' });
      else S.board({ mode: 'hint', text: disp(sel.num + ' is not open yet. {{PLAYER}}’s next bench is Shelf ' + BUILT[nx].roman + '.') });
    }
  });
  S.addIcon('save', '<path d="M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6"/>');

  g.addEventListener('tpf:store', function () { S.refresh(); });
  g.addEventListener('tpf:mode', function () { S.refresh(); });
  g.addEventListener('storage', function () { S.refresh(); });
  g.addEventListener('pageshow', function (e) { if (e.persisted) S.refresh(); });
  S.start();
})(window.TPFStage, window);
