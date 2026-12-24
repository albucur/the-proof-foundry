/* The Proof Foundry · Shelf VIII coded plates and figures (M13a): Networks & Chance. Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   Every degree, count, share, projection and travel time is computed. TPF_CH8_ART.fig holds the pure builders (shared by plates, toys,
   pop-ups, Bench Demos and Forge figures). M13b: the shelf opening, the closing and each lesson's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var F = g.TPF_CH3_ART.fig, R = F.R, L = F.L, C = F.C, P = F.P, Tx = F.Tx, svg = F.svg, fx = F.fx;
  function fact(n) { return n < 2 ? 1 : n * fact(n - 1); }
  function choose(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }
  function gcd(a, b) { return b ? gcd(b, a % b) : a; }
  function frac(a, b) { var d = gcd(a, b) || 1; return (a / d) + (b / d === 1 ? '' : '/' + (b / d)); }
  function side(lines, x) {
    var x0 = x || 438, w = 668 - x0, s = R(x0, 24, w, 352, 'plate', 12);
    lines.forEach(function (l, i) { if (l) s += Tx(x0 + w / 2, 64 + i * 40, l[0], l[1] || 'dim'); });
    return s;
  }

  /* ---------- networks: land masses as brass nodes, bridges as chalk arcs ---------- */
  var MAPS = {
    konig: { names: ['A', 'B', 'C', 'D'], at: [[150, 58], [150, 342], [150, 200], [370, 200]],
      edges: [[2, 0, -62], [2, 0, 62], [2, 1, -62], [2, 1, 62], [0, 3, 0], [1, 3, 0], [2, 3, 0]] },
    house: { names: ['A', 'B', 'C', 'D', 'E'], at: [[90, 340], [330, 340], [330, 160], [90, 160], [210, 52]],
      edges: [[0, 1, 0], [1, 2, 0], [2, 3, 0], [3, 0, 0], [3, 4, 0], [4, 2, 0], [0, 2, 0], [1, 3, 0]] }
  };
  var EXTRA = [[0, 1, 320], [0, 3, 90], [1, 3, -90]];
  function edgesOf(map, extra) { return MAPS[map].edges.concat(map === 'konig' ? EXTRA.slice(0, extra || 0) : []); }
  function degrees(map, extra) { var d = MAPS[map].names.map(function () { return 0; }); edgesOf(map, extra).forEach(function (e) { d[e[0]]++; d[e[1]]++; }); return d; }
  function oddCount(map, extra) { return degrees(map, extra).filter(function (x) { return x % 2; }).length; }
  /* control point of a bowed edge: offset sideways from the chord */
  function ctrl(a, b, bow) {
    var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, dx = b[0] - a[0], dy = b[1] - a[1], n = Math.sqrt(dx * dx + dy * dy) || 1;
    if (Math.abs(bow) > 200) return [-12, my];
    var sx = -dy / n, sy = dx / n; if (sx < 0 || (sx === 0 && sy < 0)) { sx = -sx; sy = -sy; }
    return [mx + sx * bow, my + sy * bow];
  }
  function net(o) {
    var m = MAPS[o.map], es = edgesOf(o.map, o.extra), d = degrees(o.map, o.extra), used = o.used || [], s = '', dx = o.dx || 0;
    es.forEach(function (e, i) {
      var a = m.at[e[0]], b = m.at[e[1]], c = ctrl(a, b, e[2]), step = used.indexOf(i);
      var cls = step >= 0 ? 'bridge walked' : i >= m.edges.length ? 'bridge added' : 'bridge';
      s += P('M' + (a[0] + dx) + ' ' + a[1] + 'Q' + (c[0] + dx) + ' ' + c[1] + ' ' + (b[0] + dx) + ' ' + b[1], cls);
      if (step >= 0) { var x = dx + (a[0] + 2 * c[0] + b[0]) / 4, y = (a[1] + 2 * c[1] + b[1]) / 4;
        if (o.map === 'house' && i >= 6) { x = dx + a[0] + (b[0] - a[0]) * 0.28; y = a[1] + (b[1] - a[1]) * 0.28; }
        s += C(x, y, 15, 'ord') + Tx(x, y + 7, String(step + 1), 'ordn'); }
    });
    m.at.forEach(function (p, i) {
      var odd = o.glow && d[i] % 2;
      s += C(p[0] + dx, p[1], o.degs === false ? 29 : 40, 'land' + (odd ? ' odd' : '') + (o.here === i ? ' here' : '')) + Tx(p[0] + dx, p[1] + 7, o.degs === false ? m.names[i] : m.names[i] + ' · ' + d[i], 'mono');
    });
    return s;
  }

  /* ---------- Pascal's triangle ---------- */
  function pascal(o) {
    var rows = o.rows, cx = o.cx || 340, top = o.top || 40, dy = o.dy || 46, dx = o.dx || 68, rad = o.r || 20, s = '', n, k, hot = o.hot || [], lit = o.lit || [];
    for (n = 0; n <= rows; n++) for (k = 0; k <= n; k++) {
      var x = cx + (k - n / 2) * dx, y = top + n * dy, key = n + ':' + k;
      s += C(x, y, rad, 'seat' + (hot.indexOf(key) >= 0 ? ' hot' : lit.indexOf(key) >= 0 ? ' cyan' : ''));
      if (o.text !== false) s += Tx(x, y + 7, String(choose(n, k)), hot.indexOf(key) >= 0 ? 'seatn onhot' : 'seatn');
    }
    return s;
  }

  /* ---------- skaters on the pick board ---------- */
  function orders(set) {
    if (set.length <= 1) return [set.slice()];
    var out = [];
    set.forEach(function (x, i) { orders(set.slice(0, i).concat(set.slice(i + 1))).forEach(function (rest) { out.push([x].concat(rest)); }); });
    return out;
  }
  function board(o) {
    var n = o.n, k = o.k, picked = o.picked || [], s = '', i;
    for (i = 1; i <= n; i++) { var x = 340 + (i - (n + 1) / 2) * 72; s += C(x, 56, 28, 'seat' + (picked.indexOf(i) >= 0 ? ' hot' : '')) + Tx(x, 63, String(i), picked.indexOf(i) >= 0 ? 'seatn onhot' : 'seatn'); }
    s += Tx(340, 122, (o.ordered ? 'picks in order' : 'groups, no titles') + ': ' + k + ' from ' + n, 'big');
    if (picked.length === k) {
      var list = orders(picked.slice().sort()), cols = list.length > 6 ? 6 : Math.min(list.length, 3), w = 600 / Math.max(cols, 1);
      s += Tx(340, 154, o.ordered ? 'these skaters, every order: each counts' : 'these skaters, every order: all one group', 'dim');
      list.forEach(function (row, j) {
        var x = 40 + (j % cols) * w, y = 170 + Math.floor(j / cols) * 46;
        s += R(x + 5, y, w - 10, 38, 'tile' + (o.ordered ? ' cyan' : ' violet'), 8) + Tx(x + w / 2, y + 26, row.join(' '), 'mono');
      });
    } else s += Tx(340, 230, 'tap ' + k + ' skaters', 'big');
    s += Tx(340, 384, o.foot || 'total picks: ?', 'dim');
    return s;
  }

  /* ---------- regular polygons meeting at a corner ---------- */
  function corner(o) {
    var p = o.p, q = o.q, cx = o.cx || 200, cy = o.cy || 200, len = o.len || { 3: 120, 4: 88, 5: 66, 6: 54 }[p] || 54, ext = 360 / p, inner = 180 - ext, s = '', i, j;
    for (i = 0; i < q; i++) {
      var start = -90 + i * inner, pts = [[cx, cy]], x = cx, y = cy, dir = start;
      for (j = 0; j < p - 1; j++) { x += len * Math.cos(dir * Math.PI / 180); y += len * Math.sin(dir * Math.PI / 180); pts.push([x, y]); dir += ext; }
      s += P('M' + pts.map(function (v) { return v[0].toFixed(1) + ' ' + v[1].toFixed(1); }).join('L') + 'Z', 'tri' + (i * inner >= 360 ? ' over' : i % 2 ? ' alt' : ''));
    }
    return s + C(cx, cy, 8, 'pin');
  }

  /* ---------- the five regular solids as exact wireframes ---------- */
  var PHI = (1 + Math.sqrt(5)) / 2;
  function signs(v) { var out = [[]]; v.forEach(function (c) { var next = []; out.forEach(function (o) { next.push(o.concat(c)); if (c) next.push(o.concat(-c)); }); out = next; }); return out; }
  function cyc(v) { return [v, [v[2], v[0], v[1]], [v[1], v[2], v[0]]]; }
  function verts(name) {
    if (name === 'tetra') return [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]];
    if (name === 'cube') return signs([1, 1, 1]);
    if (name === 'octa') return [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]];
    var out = [];
    if (name === 'icosa') cyc([0, 1, PHI]).forEach(function (v) { out = out.concat(signs(v)); });
    else { out = signs([1, 1, 1]); cyc([0, 1 / PHI, PHI]).forEach(function (v) { out = out.concat(signs(v)); }); }
    return out;
  }
  function solidEdges(v) {
    var d2 = function (a, b) { return Math.pow(a[0] - b[0], 2) + Math.pow(a[1] - b[1], 2) + Math.pow(a[2] - b[2], 2); }, min = 1e9, out = [], i, j;
    for (i = 0; i < v.length; i++) for (j = i + 1; j < v.length; j++) min = Math.min(min, d2(v[i], v[j]));
    for (i = 0; i < v.length; i++) for (j = i + 1; j < v.length; j++) if (d2(v[i], v[j]) < min * 1.001) out.push([i, j]);
    return out;
  }
  function solid(name, cx, cy, r, turn) {
    var v = verts(name), es = solidEdges(v), a = turn === undefined ? 0.47 : turn, b = 0.36;
    var max = Math.sqrt(v[0][0] * v[0][0] + v[0][1] * v[0][1] + v[0][2] * v[0][2]);
    var q = v.map(function (p) {
      var x = p[0] * Math.cos(a) - p[2] * Math.sin(a), z = p[0] * Math.sin(a) + p[2] * Math.cos(a);
      var y = p[1] * Math.cos(b) - z * Math.sin(b), z2 = p[1] * Math.sin(b) + z * Math.cos(b);
      return [cx + x * r / max, cy - y * r / max, z2];
    });
    es.sort(function (e, f) { return (q[e[0]][2] + q[e[1]][2]) - (q[f[0]][2] + q[f[1]][2]); });
    return es.map(function (e) { return L(q[e[0]][0], q[e[0]][1], q[e[1]][0], q[e[1]][1], q[e[0]][2] + q[e[1]][2] < -0.01 ? 'wire back' : 'wire'); }).join('')
      + q.map(function (p) { return C(p[0], p[1], r > 40 ? 4 : 2.5, p[2] < 0 ? 'vert back' : 'vert'); }).join('');
  }
  var SOLIDS = { '3,3': ['tetra', 'tetrahedron', 4, 6, 4], '4,3': ['cube', 'cube', 8, 12, 6], '3,4': ['octa', 'octahedron', 6, 12, 8], '5,3': ['dodeca', 'dodecahedron', 20, 30, 12], '3,5': ['icosa', 'icosahedron', 12, 30, 20] };

  /* ---------- the games never played: leader needs a more wins, trailer needs b ---------- */
  function share(a, b) { var n = a + b - 1, t = 0, j; for (j = b; j <= n; j++) t += choose(n, j); return { n: n, all: Math.pow(2, n), trail: t, lead: Math.pow(2, n) - t }; }
  function tree(o) {
    var a = o.a, b = o.b, sh = share(a, b), n = sh.n, cx = o.cx || 215, dy = Math.min(62, 270 / Math.max(n, 1)), dx = Math.min(78, 390 / (n + 1)), top = 46, s = '', i, j;
    var pos = function (i, j) { return [cx + (j - i / 2) * dx, top + i * dy]; };
    for (i = 0; i < n; i++) for (j = 0; j <= i; j++) { var p = pos(i, j), l = pos(i + 1, j), r = pos(i + 1, j + 1); s += L(p[0], p[1], l[0], l[1], 'branch gold') + L(p[0], p[1], r[0], r[1], 'branch indigo'); }
    for (i = 0; i <= n; i++) for (j = 0; j <= i; j++) {
      var q = pos(i, j), leaf = i === n, rr = Math.min(19, dx / 2 - 3);
      s += C(q[0], q[1], rr, leaf ? (j >= b ? 'leaf indigo' : 'leaf gold') : 'seat') + (o.text === false ? '' : Tx(q[0], q[1] + 7, String(choose(i, j)), leaf && j < b ? 'seatn onhot' : 'seatn'));
    }
    return s;
  }

  /* ---------- brass doors ---------- */
  function doors(o) {
    var n = o.n, s = '', w = Math.min(92, 600 / n), h = o.h || 170, y = o.y || 60, x0 = 340 - n * w / 2, i;
    for (i = 1; i <= n; i++) {
      var x = x0 + (i - 1) * w, open = (o.open || []).indexOf(i) >= 0;
      s += R(x + 5, y, w - 10, h, open ? 'door open' : i === o.pick ? 'door picked' : i === o.left ? 'door left' : 'door', 6);
      if (!open && n <= 12) s += C(x + w - 15, y + h / 2, 4, 'knob');
      if (i === o.prize) s += C(x + w / 2, y + h - 30, Math.min(17, w / 3), 'puck');
      if (n <= 12) s += Tx(x + w / 2, y + 30, String(i), 'mono');
    }
    return s;
  }

  /* ---------- Braess: two old routes and the free tunnel ---------- */
  function times(n, open, side) {
    var fixed = side || 45;
    if (!open) return { t: n / 200 + fixed, x: n / 2 };
    var t = Math.min(2 * n / 100, 2 * fixed);
    return { t: t, x: Math.min(n, fixed * 100) };
  }
  function braess(o) {
    var n = o.n, fixed = o.side || 45, open = o.open, S = [50, 200], X = [225, 70], Y = [225, 330], E = [400, 200], s = '', k = times(n, open, fixed);
    var road = function (a, b, cls) { return L(a[0], a[1], b[0], b[1], 'road ' + cls); };
    s += road(S, X, 'var') + road(X, E, 'fix') + road(S, Y, 'fix') + road(Y, E, 'var');
    s += open ? road(X, Y, 'tunnel') : road(X, Y, 'shut');
    s += Tx(112, 112, 'cars/100', 'mono') + Tx(342, 112, fixed + ' min', 'mono') + Tx(112, 296, fixed + ' min', 'mono') + Tx(342, 296, 'cars/100', 'mono');
    s += R(170, 180, 112, 40, 'tile', 8) + Tx(226, 207, open ? 'tunnel 0' : 'shut', 'mono');
    [[S, 'home'], [E, 'rink'], [X, 'X'], [Y, 'Y']].forEach(function (v) { s += C(v[0][0], v[0][1], 32, 'land') + Tx(v[0][0], v[0][1] + 7, v[1], 'mono'); });
    s += side([[fx(n) + ' cars', 'big'], [open ? 'tunnel open' : 'tunnel shut'], null, ['each drive takes'], [o.ask ? '? minutes' : fx(k.t) + ' minutes', 'big'], null, [o.foot || 'cyan roads jam'], [o.foot2 || 'brass roads do not']]);
    return s;
  }

  /* ---------- plates ---------- */
  function cap(t, b) { return Tx(340, 40, t, 'big') + (b ? Tx(340, 488, b, 'dim') : ''); }
  function plate(t, b, fig) { return function () { return cap(t, b) + '<g transform="translate(0 62)">' + fig() + '</g>'; }; }
  function cards(t, b, list) { return function () { return cap(t, b) + list.map(function (c, i) { var y = 78 + i * 126; return R(40, y, 600, 92, 'plate', 12) + Tx(340, y + 42, c[0], 'big') + Tx(340, y + 74, c[1], 'dim'); }).join(''); }; }
  function netside(o, lines) { return function () { return net(o) + side(lines); }; }
  function five(y, r) { return ['tetra', 'cube', 'octa', 'dodeca', 'icosa'].map(function (n, i) { return solid(n, 76 + i * 132, y, r); }).join(''); }
  var PLATES = {
    open: plate('Networks & Chance', 'intuition is not evidence', function () { return net({ map: 'konig', glow: true, degs: false }) + [1, 2, 3].map(function (i) { var x = 422 + (i - 1) * 82; return R(x, 110, 70, 180, i === 1 ? 'door picked' : 'door', 6) + C(x + 58, 200, 4, 'knob') + Tx(x + 35, 144, String(i), 'mono'); }).join(''); }),
    f1p1: plate('Königsberg', 'seven bridges, four pieces of land', netside({ map: 'konig', degs: false }, [['the rule', 'big'], ['cross every bridge'], ['exactly once'], null, ['7 bridges'], ['4 lands']])),
    f1p2: plate('Count the ways in', 'each letter carries its number of bridges', netside({ map: 'konig' }, [['degrees', 'big'], ['A · 3'], ['B · 3'], ['C · 5'], ['D · 3'], null, ['sum 14 = 2 × 7', 'big']])),
    f1p3: plate('The rink route', 'a resurfacer should not repeat a lane', netside({ map: 'house', degs: false }, [['eight lanes', 'big'], ['can one pass'], ['cover each'], ['exactly once?']])),
    f1p4: plate('One new bridge', 'the dashed bridge evens two lands', netside({ map: 'konig', extra: 1, glow: true }, [['8 bridges', 'big'], ['A and B'], ['are even now'], null, ['odd places: 2', 'big']])),
    h1: cards('1736', 'the paper that began graph theory', [['Euler answers Königsberg', 'presented 1735, dated 1736'], ['Shapes forgotten, links kept', 'the first theorem of graph theory'], ['Sight failing in later life', 'he went on producing mathematics']]),
    f2p1: plate('Forward lines', 'listing them one by one takes all night', function () { return board({ n: 8, k: 3, picked: [], ordered: true, foot: '8 skaters, lines of 3' }); }),
    f2p2: plate('One line, six lists', 'the same three skaters in six orders', function () { return board({ n: 6, k: 3, picked: [2, 4, 5], ordered: false, foot: '6 lists, 1 line' }); }),
    f2p3: plate('Play or sit', 'choosing 2 to play is choosing 3 to sit', function () { return board({ n: 5, k: 2, picked: [1, 3], ordered: false, foot: 'C(5, 2) = C(5, 3)' }); }),
    f2p4: plate('The triangle appears', 'each number is the sum of the two above', function () { return pascal({ rows: 6, top: 36, dy: 54, dx: 82, r: 23, hot: ['5:2'], lit: ['4:1', '4:2'] }); }),
    h2: cards('Older than its name', 'Pascal wrote his treatise in the 1650s', [['India', 'counting rhythms, by the tenth century'], ['Persia', 'al-Karaji and Khayyam'], ['China', 'Jia Xian and Yang Hui']]),
    f3p1: plate('Five brass solids', 'every face alike, every corner alike', function () { return five(150, 58) + five(150, 0.01) + Tx(76, 270, '4', 'big') + Tx(208, 270, '6', 'big') + Tx(340, 270, '8', 'big') + Tx(472, 270, '12', 'big') + Tx(604, 270, '20', 'big') + Tx(340, 320, 'faces', 'dim'); }),
    f3p2: plate('The panel ball', 'pentagons and hexagons, stitched edge to edge', function () { return corner({ p: 6, q: 2, cx: 200, cy: 200, len: 70 }) + side([['one seam', 'big'], ['two panels share it'], null, ['12 pentagons'], ['20 hexagons'], null, ['corners? seams?']]); }),
    f3p3: plate('A seventh die', 'six triangles at a corner lie flat', function () { return corner({ p: 3, q: 6, cx: 210, cy: 200, len: 140 }) + side([['6 × 60°', 'big'], ['= 360°', 'big'], null, ['no room to fold'], ['no corner'], ['no solid']]); }),
    f3p4: plate('Solids laid flat', 'peel one face, stretch the rest onto the page', function () { return solid('cube', 190, 190, 130) + R(420, 70, 240, 240, 'gridbox') + R(490, 140, 100, 100, 'gridbox') + L(420, 70, 490, 140, 'wire') + L(660, 70, 590, 140, 'wire') + L(420, 310, 490, 240, 'wire') + L(660, 310, 590, 240, 'wire') + Tx(540, 360, 'same V, E, F', 'dim'); }),
    h3: cards('1750s', 'Descartes came close more than a century before', [['Euler: V − E + F = 2', 'for convex solids'], ['Descartes, about 1630', 'a closely related result, unpublished'], ['Five regular solids', 'classified in Euclid, Book XIII']]),
    f4p1: plate('The plant dies', 'a best-of-7 stops with the score 3–2', function () { return R(120, 40, 440, 190, 'plate', 14) + Tx(250, 160, '3', 'big') + Tx(340, 160, '–', 'big') + Tx(430, 160, '2', 'big') + Tx(340, 290, 'who gets how much of the prize?', 'big'); }),
    f4p2: plate('Draw what never happened', 'gold: the leader takes it · indigo: the trailer does', function () { return tree({ a: 1, b: 2 }) + side([['leader needs 1'], ['trailer needs 2'], null, ['pretend both'], ['games are played'], null, ['count the leaves', 'big']]); }),
    f4p3: plate('Down three, then four wins', 'the 1942 final: Toronto over Detroit', function () { return ['L', 'L', 'L', 'W', 'W', 'W', 'W'].map(function (t, i) { return R(46 + i * 86, 120, 70, 90, 'tile' + (t === 'W' ? ' cyan' : ' violet'), 8) + Tx(81 + i * 86, 176, t, 'big'); }).join('') + Tx(340, 280, 'coin model from 0–3: one chance in 16', 'big'); }),
    f4p4: plate('The sixth overtime', '24–25 March 1936, the longest NHL game', function () { return ['1', '2', '3', 'OT1', 'OT2', 'OT3', 'OT4', 'OT5', 'OT6'].map(function (t, i) { return R(28 + i * 70, 110, 62, 80, i === 8 ? 'tile cyan' : 'tile', 8) + Tx(59 + i * 70, 158, t, 'mono'); }).join('') + Tx(340, 260, 'Detroit 1, Montreal Maroons 0', 'big') + Tx(340, 310, 'scorer: Mud Bruneteau', 'dim'); }),
    h4: cards('1654', 'letters about an unfinished game', [['The Chevalier de Méré asks', 'how to split a stopped wager'], ['Pascal writes to Fermat', 'and Fermat writes back'], ['Probability gets a method', 'count the games never played']]),
    f5p1: plate('Three doors, one puck', 'the host knows where it is', function () { return doors({ n: 3, pick: 1 }) + Tx(340, 290, 'you pick a door', 'big'); }),
    f5p2: plate('An empty door swings open', 'stay, or switch?', function () { return doors({ n: 3, pick: 1, open: [3], left: 2 }) + Tx(340, 290, 'stay on 1, or switch to 2?', 'big'); }),
    f5p3: plate('Kit says switch', 'for once, listen to him', function () { return doors({ n: 3, pick: 1, open: [3], left: 2, prize: 2 }) + Tx(340, 290, 'staying wins 1 in 3', 'big') + Tx(340, 334, 'switching wins 2 in 3', 'big'); }),
    f5p4: plate('One hundred doors', 'ninety-eight swing open', function () { var s = '', i; for (i = 0; i < 100; i++) s += R(122 + (i % 20) * 22, 40 + Math.floor(i / 20) * 46, 18, 38, i === 0 ? 'door picked' : i === 73 ? 'door left' : 'door open', 2); return s + Tx(340, 320, 'yours, and one suspicious survivor', 'big'); }),
    h5: cards('1975 and 1990', 'a puzzle, a column and a storm of letters', [['1975: Steve Selvin poses it', 'in a statistics journal letter'], ['1990: Marilyn vos Savant answers', '“switch” — thousands write to object'], ['Paul Erdős doubts it', 'until a computer simulation']]),
    f6p1: plate('Two roads to the arena', '4,000 cars split evenly', function () { return braess({ n: 4000, open: false }); }),
    f6p2: plate('A free tunnel opens', 'zero minutes, no toll', function () { return braess({ n: 4000, open: true, ask: true }); }),
    f6p3: plate('Everything jams', 'every driver takes the tunnel', function () { return braess({ n: 4000, open: true, foot: 'all 4,000 on both', foot2: 'cyan roads' }); }),
    f6p4: plate('Pinned', 'a conjecture meets its killer', function () { return R(130, 40, 420, 260, 'plate', 14) + C(340, 62, 10, 'pin') + Tx(340, 120, 'Iris’s conjecture', 'dim') + Tx(340, 168, '“A new road never', 'big') + Tx(340, 204, 'slows anyone.”', 'big') + Tx(340, 264, 'killed by 80 > 65', 'big'); }),
    h6: cards('John Nash, 1950', 'a few pages that changed economics', [['Nash equilibrium', 'nobody gains by changing alone'], ['Not the same as best', 'everyone can be worse off together'], ['Nobel Prize in Economics, 1994', 'shared with Harsanyi and Selten']]),
    close: plate('Count, then believe', 'Shelf VIII', function () { return five(90, 46) + pascal({ rows: 4, top: 185, dy: 40, dx: 54, r: 18 }); })
  };

  /* lesson fingerprints (no text) on a 200x150 card */
  function inner(k) {
    var s = '', i;
    if (k === 1) return '<g transform="translate(24 2) scale(0.36)">' + net({ map: 'konig', glow: true, degs: false }).replace(/<text[^>]*>[^<]*<\/text>/g, '') + '</g>';
    if (k === 2) return pascal({ rows: 4, cx: 100, top: 18, dy: 28, dx: 34, r: 12, text: false, lit: ['4:1', '4:3', '3:0', '3:3'], hot: ['4:2'] });
    if (k === 3) return solid('tetra', 36, 45, 30) + solid('cube', 100, 45, 30) + solid('octa', 164, 45, 30) + solid('dodeca', 66, 108, 32) + solid('icosa', 136, 108, 32);
    if (k === 4) return '<g transform="translate(20 0) scale(0.38)">' + tree({ a: 2, b: 3, text: false }) + '</g>';
    if (k === 5) { for (i = 0; i < 100; i++) s += R(11 + (i % 20) * 9, 22 + Math.floor(i / 20) * 22, 7, 18, i === 0 ? 'door picked' : i === 73 ? 'door left' : 'door open', 1); return s; }
    return L(18, 75, 90, 25, 'road var') + L(90, 25, 182, 75, 'road fix') + L(18, 75, 110, 125, 'road fix') + L(110, 125, 182, 75, 'road var') + L(90, 25, 110, 125, 'road tunnel') + [[18, 75], [90, 25], [110, 125], [182, 75]].map(function (p) { return C(p[0], p[1], 10, 'land'); }).join('');
  }
  function wrap(w, h, shown, alt, body) { return '<svg class="geo plateart" viewBox="0 0 ' + w + ' ' + h + '" width="' + shown[0] + '" height="' + shown[1] + '" role="img" aria-label="' + String(alt || '').replace(/["<>&]/g, '') + '">' + body + '</svg>'; }
  g.TPF_CH8_ART = {
    fig: { R: R, L: L, C: C, P: P, Tx: Tx, svg: svg, fx: fx, fact: fact, choose: choose, frac: frac, side: side, MAPS: MAPS, edgesOf: edgesOf, degrees: degrees, oddCount: oddCount, net: net, pascal: pascal, board: board, corner: corner, solid: solid, SOLIDS: SOLIDS, share: share, tree: tree, doors: doors, times: times, braess: braess },
    ids: Object.keys(PLATES),
    plate: function (id, alt) { return wrap(680, 510, [680, 510], alt, R(1, 1, 678, 508, 'backdrop', 10) + PLATES[id]()); },
    thumb: function (k, size) { var w = size || 144; return wrap(200, 150, [w, w * 3 / 4], 'Fingerprint of lesson VIII.' + k, R(1, 1, 198, 148, 'backdrop', 8) + inner(k)); },
    hero: function (alt) {
      return wrap(336, 252, [336, 252], alt, R(1, 1, 334, 250, 'backdrop', 8) + '<g transform="translate(-4 8) scale(0.6)">' + net({ map: 'konig', glow: true, degs: false }).replace(/<text[^>]*>[^<]*<\/text>/g, '') + '</g>' + solid('icosa', 275, 70, 46) + solid('cube', 275, 182, 46));
    }
  };
})(window);
