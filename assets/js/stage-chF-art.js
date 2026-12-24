/* The Proof Foundry · Finale coded plates and the Dependency Map graph (M15a). Exact Chalk & Brass SVG only: no figures of people, no cartoons.
   The Dependency Map data (TPF_FINALE_ART.map) is the one source for the map, its explanation pop-up, the Bench Demo, the Forge Jobs and tests/verify_math.py.
   Every plate is a vaulted theorem of Shelves I to IX (docs/CHAPTER-PLAN.md, Finale); threads run from each plate back to what it rests on.
   M15b: the Finale opening, the closing and each room's p1 (also the Hub thumbnail) are painted 960x720 plates; these coded plates serve every other picture slot. */
(function (g) {
  'use strict';
  var B = g.TPF_CH3_ART.fig, R = B.R, L = B.L, C = B.C, Tx = B.Tx, svg = B.svg;
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  /* ---------- the graph ----------
     kind: iou (an assumption we accept), plate (a vaulted theorem), forged (a broken plate hidden in the wall).
     on: the nodes it rests on directly. forged nodes carry broken threads to what they pretend to rest on. */
  var NODES = [
    { id: 'iou-ind', kind: 'iou', shelf: 'IOU', col: 0, row: 0, short: ['Induction'], name: 'Induction and well-ordering', on: [],
      why: 'Every whole number above 1 has a prime factor, and a falling chain of positive whole numbers must stop. Both rest on induction, which we accept as a foundation.' },
    { id: 'iou-num', kind: 'iou', shelf: 'IOU', col: 0, row: 1, short: ['Number', 'rules'], name: 'The basic rules of numbers', on: [],
      why: 'The distributive law, even and odd, and the rule that a fraction can be written in lowest terms. These are the starting rules of arithmetic.' },
    { id: 'iou-par', kind: 'iou', shelf: 'IOU', col: 0, row: 2, short: ['Parallel', 'postulate'], name: 'The parallel postulate', on: [],
      why: 'Through a point off a line there is exactly one parallel line. Euclid took it as a postulate; everything about parallel lines rests on it.' },
    { id: 'iou-area', kind: 'iou', shelf: 'IOU', col: 0, row: 3, short: ['Congruence', '& area'], name: 'Congruence and area facts', on: [],
      why: 'Congruent triangles match side for side and angle for angle, and a triangle has half the area of the parallelogram on the same base.' },
    { id: 'iou-div', kind: 'iou', shelf: 'IOU', col: 0, row: 4, short: ['Polynomial', 'division'], name: 'Polynomial division', on: [],
      why: 'Dividing a polynomial by x − a leaves a constant remainder, just as whole-number division does.' },
    { id: 'iou-cong', kind: 'iou', shelf: 'IOU', col: 0, row: 5, short: ['Congruence', 'rules'], name: 'Congruence rules and cancellation', on: [],
      why: 'Clock arithmetic: sums and products may be reduced modulo m, and a factor coprime to m may be cancelled.' },
    { id: 'iou-slice', kind: 'iou', shelf: 'IOU', col: 1, row: 5, short: ['Slice', 'Principle'], name: 'The Slice Principle', on: [],
      why: 'If two solids have equal slices at every height, they have equal volumes. Archimedes used it; we list it as an IOU.' },

    { id: 'primes', kind: 'plate', shelf: 'I', col: 1, row: 0, short: ['Infinitely', 'many primes'], name: 'There are infinitely many primes', on: ['iou-ind'],
      why: 'For any finite list of primes, multiply them and add 1. The new number has a prime factor, and that factor is not on the list.' },
    { id: 'sqrt2', kind: 'plate', shelf: 'I', col: 1, row: 1, short: ['√2 is', 'irrational'], name: 'The square root of 2 is irrational', on: ['iou-num', 'iou-ind'],
      why: 'Suppose √2 = a/b in lowest terms. Then a² = 2b², so a is even, then b is even, contradicting lowest terms. Well-ordering guarantees a lowest-terms form.' },
    { id: 'quad', kind: 'plate', shelf: 'II', col: 1, row: 2, short: ['Quadratic', 'formula'], name: 'The quadratic formula', on: ['iou-num'],
      why: 'Complete the square: x² + (b/a)x = −c/a becomes a square equal to (b² − 4ac)/4a², and taking roots gives the formula.' },
    { id: 'factor', kind: 'plate', shelf: 'II', col: 1, row: 3, short: ['Factor', 'Theorem'], name: 'The Factor Theorem', on: ['iou-div'],
      why: 'Divide p(x) by x − a: p(x) = (x − a)q(x) + r. Put x = a: r = p(a). So x − a is a factor exactly when p(a) = 0.' },
    { id: 'pyth', kind: 'plate', shelf: 'III', col: 1, row: 4, short: ['Pythagoras'], name: 'The Pythagorean theorem', on: ['iou-area'],
      why: 'Four copies of the right triangle fit inside a square of side a + b in two ways; comparing the leftover areas gives a² + b² = c².' },

    { id: 'euclid', kind: 'plate', shelf: 'I', col: 2, row: 0, short: ['Euclid’s', 'recipe'], name: 'Euclid’s recipe makes a new prime', on: ['primes'],
      why: 'The recipe “multiply the listed primes and add 1” always produces a number with a prime factor outside the list.' },
    { id: 'dist', kind: 'plate', shelf: 'III', col: 2, row: 1, short: ['Distance', 'formula'], name: 'The distance formula', on: ['pyth'],
      why: 'The segment from (x₁, y₁) to (x₂, y₂) is the hypotenuse of a right triangle with legs |x₂ − x₁| and |y₂ − y₁|.' },
    { id: 'disc', kind: 'plate', shelf: 'II', col: 2, row: 2, short: ['b² − 4ac', 'roots'], name: 'The discriminant counts the roots', on: ['quad'],
      why: 'The roots are [−b ± √(b² − 4ac)]/2a, so the sign of b² − 4ac decides whether there are two, one or no real roots.' },
    { id: 'anglesum', kind: 'plate', shelf: 'IV', col: 2, row: 3, short: ['Angle sum', '180°'], name: 'The angles of a triangle sum to 180°', on: ['iou-par'],
      why: 'Draw the parallel to the base through the top vertex. The two base angles reappear beside the top angle as alternate angles, making a straight line.' },
    { id: 'sim', kind: 'plate', shelf: 'IV', col: 2, row: 4, short: ['Parallel cut', 'similarity'], name: 'A parallel cut makes a similar triangle', on: ['iou-area', 'iou-par'],
      why: 'A line parallel to one side cuts the other two sides in the same ratio, because the triangles it makes have equal areas in proportion.' },
    { id: 'fgeo', kind: 'plate', shelf: 'VI', col: 2, row: 5, short: ['Finite geo.', 'sum'], name: 'The finite geometric sum', on: ['iou-num'],
      why: '(1 − r)(1 + r + … + rⁿ) = 1 − rⁿ⁺¹, so 1 + r + … + rⁿ = (1 − rⁿ⁺¹)/(1 − r).' },

    { id: 'tang', kind: 'plate', shelf: 'III', col: 3, row: 1, short: ['Tangency:', 'double root'], name: 'A tangent line meets the circle in a double root', on: ['dist', 'disc'],
      why: 'Substitute the line into the circle equation. The distance formula turns touching into exactly one solution, which means the discriminant is 0.' },
    { id: 'insc', kind: 'plate', shelf: 'IV', col: 3, row: 2, short: ['Inscribed', 'angle'], name: 'The inscribed angle is half the central angle', on: ['anglesum', 'iou-area'],
      why: 'Draw the radius to the point on the circle. Two isosceles triangles appear, and the angle sum turns the outer angle into half.' },
    { id: 'unit', kind: 'plate', shelf: 'V', col: 3, row: 3, short: ['Unit', 'circle'], name: 'The unit circle', on: ['sim', 'pyth'],
      why: 'Similar triangles scale the sides of a right triangle by the radius, so the point at angle θ on the unit circle is (cos θ, sin θ).' },
    { id: 'chess', kind: 'plate', shelf: 'VI', col: 3, row: 4, short: ['Chessboard', 'sum'], name: 'The chessboard sum 1 + 2 + 4 + … + 2⁶³', on: ['fgeo', 'iou-ind'],
      why: 'The finite geometric sum gives 2⁶⁴ − 1, and induction proves the pattern for every number of squares.' },
    { id: 'fermat', kind: 'plate', shelf: 'VII', col: 3, row: 5, short: ['Fermat’s', 'Little Thm'], name: 'Fermat’s Little Theorem', on: ['iou-cong'],
      why: 'For a prime p not dividing a, the multiples a, 2a, …, (p − 1)a are 1, 2, …, p − 1 in some order mod p. Multiplying and cancelling gives a^(p−1) ≡ 1.' },

    { id: 'cos', kind: 'plate', shelf: 'V', col: 4, row: 1, short: ['Law of', 'cosines'], name: 'The law of cosines', on: ['dist', 'unit'],
      why: 'Put the triangle with one vertex at the centre and the opposite vertex at (cos C, sin C) scaled by b. The distance formula gives c² = a² + b² − 2ab cos C.' },
    { id: 'lock', kind: 'plate', shelf: 'VII', col: 4, row: 2, short: ['Toy', 'lock'], name: 'The toy lock', on: ['fermat'],
      why: 'The lock raises the message to a secret power mod p, and Fermat’s Little Theorem guarantees that the matching power unlocks it.' },
    { id: 'svol', kind: 'plate', shelf: 'IX', col: 4, row: 4, short: ['Sphere', 'volume'], name: 'The volume of a sphere', on: ['iou-slice'],
      why: 'At every height, a hemisphere slice equals the slice of a cylinder minus a cone. By the Slice Principle the hemisphere is πr³ − πr³/3 = (2/3)πr³.' },
    { id: 'geo', kind: 'plate', shelf: 'IX', col: 4, row: 5, short: ['Geometric', 'series'], name: 'The endless geometric series', on: ['fgeo'],
      why: 'The partial sum is (1 − rⁿ⁺¹)/(1 − r). When |r| < 1, rⁿ shrinks to 0, so the sum is 1/(1 − r).' },

    { id: 'euler', kind: 'plate', shelf: 'VIII', col: 5, row: 0, short: ['Euler’s', 'formula'], name: 'Euler’s formula V − E + F = 2', on: ['iou-ind'],
      why: 'Start from one vertex. Each new edge either adds a vertex or closes a face, and induction keeps V − E + F = 2.' },
    { id: 'girard', kind: 'plate', shelf: 'V', col: 5, row: 2, short: ['Girard’s', 'theorem'], name: 'Girard’s theorem for spherical triangles', on: ['sarea'],
      why: 'The three lunes of a spherical triangle cover the triangle and the sphere in a counted way; the sphere’s area 4πr² turns the excess into the area.' },
    { id: 'sarea', kind: 'plate', shelf: 'IX', col: 5, row: 3, short: ['Sphere', 'area'], name: 'The surface area of a sphere', on: ['svol'],
      why: 'Thin pyramids from the centre fill the ball, so V = rS/3. With V = (4/3)πr³ this gives S = 4πr².' },

    { id: 'forge-pattern', kind: 'forged', shelf: 'I', col: 5, row: 1, short: ['n²+n+41', 'all prime?'], name: 'n² + n + 41 is always prime', on: [], broken: 'examples',
      why: 'Checked for n = 0 to 39, it gives primes every time. But examples are not a proof: at n = 40 it is 41 × 41.' },
    { id: 'forge-zero', kind: 'forged', shelf: 'II', col: 4, row: 3, short: ['1 = 2', 'proof?'], name: '1 = 2, by the Zero-Divider', on: ['iou-num'], broken: 'zero',
      why: 'From a = b it gets a² − b² = (a − b)(a + b), then divides both sides by a − b. But a − b = 0, and dividing by zero is not allowed.' },
    { id: 'forge-iso', kind: 'forged', shelf: 'IV', col: 3, row: 0, short: ['All triangles', 'isosceles?'], name: 'Every triangle is isosceles', on: ['iou-area'], broken: 'diagram',
      why: 'The proof leans on a drawn point where the angle bisector meets the perpendicular bisector. That point lies outside the triangle, so the picture lies.' },
    { id: 'forge-ouro', kind: 'forged', shelf: 'V', col: 5, row: 4, short: ['Sphere area', 'via Girard'], name: 'The sphere area, proved from Girard', on: ['girard'], broken: 'circle',
      why: 'It proves the sphere area from Girard’s theorem. But Girard’s theorem rests on the sphere area, so the thread runs in a circle and proves nothing.' }
  ];
  var BY = {}; NODES.forEach(function (n) { BY[n.id] = n; });
  function edges() { var e = []; NODES.forEach(function (n) { n.on.forEach(function (p) { e.push([p, n.id]); }); }); return e; }
  function sound(n) { return n.kind !== 'forged'; }
  /* upstream: everything the node rests on, directly or through others (following threads backwards) */
  function upstream(id) {
    var seen = {}, todo = BY[id].on.slice();
    while (todo.length) { var p = todo.pop(); if (seen[p]) continue; seen[p] = 1; BY[p].on.forEach(function (q) { todo.push(q); }); }
    return Object.keys(seen);
  }
  /* downstream: everything that rests on the node (only through sound threads, so a forged plate never supports anything) */
  function downstream(id) {
    var E = edges(), seen = {}, todo = [id];
    while (todo.length) { var p = todo.pop(); E.forEach(function (e) { if (e[0] === p && !seen[e[1]]) { seen[e[1]] = 1; if (sound(BY[e[1]])) todo.push(e[1]); } }); }
    return Object.keys(seen);
  }
  function ious(id) { return upstream(id).filter(function (p) { return BY[p].kind === 'iou'; }).concat(BY[id].kind === 'iou' ? [id] : []); }
  /* the longest chain of sound threads from a foundation up to the node */
  function depth(id) {
    var n = BY[id]; if (!n.on.length) return 0;
    return 1 + Math.max.apply(null, n.on.map(depth));
  }
  function hasCycle() {
    var state = {};
    function visit(id) { if (state[id] === 1) return true; if (state[id] === 2) return false; state[id] = 1; var r = BY[id].on.some(visit); state[id] = 2; return r; }
    return NODES.filter(sound).some(function (n) { return visit(n.id); });
  }

  /* ---------- geometry of the wall: 6 columns x 6 rows ---------- */
  var GW = 680, GH = 440, NW = 100, NH = 56, X0 = 8, Y0 = 46, DX = 112, DY = 65;
  function box(n) { return { x: X0 + n.col * DX, y: Y0 + n.row * DY, w: NW, h: NH }; }
  function centre(n) { var b = box(n); return [b.x + b.w / 2, b.y + b.h / 2]; }
  /* a thread leaves the right side of the foundation and enters the left side of the plate; same-column threads run vertically */
  function thread(a, b, cls) {
    var A = box(a), Bc = box(b), p, q, d;
    if (a.col === b.col) {
      var down = b.row > a.row;
      p = [A.x + A.w / 2, down ? A.y + A.h : A.y]; q = [Bc.x + Bc.w / 2, down ? Bc.y : Bc.y + Bc.h];
      d = 'M' + p[0] + ' ' + p[1] + 'L' + q[0] + ' ' + q[1];
    } else {
      p = [A.x + A.w, A.y + A.h / 2]; q = [Bc.x, Bc.y + Bc.h / 2];
      var mx = (p[0] + q[0]) / 2;
      d = 'M' + p[0] + ' ' + p[1] + 'C' + mx + ' ' + p[1] + ' ' + mx + ' ' + q[1] + ' ' + q[0] + ' ' + q[1];
    }
    return '<path d="' + d + '" class="' + cls + '"/>';
  }
  var HEADS = ['IOUs', 'Step 1', 'Step 2', 'Step 3', 'Step 4', 'Step 5'];
  /* o: { sel, found:[ids] (forged plates exposed), dim, labels:false } */
  function mapSVG(o) {
    o = o || {};
    var sel = o.sel && BY[o.sel] ? o.sel : null, up = sel ? upstream(sel) : [], dn = sel ? downstream(sel) : [], found = o.found || [];
    var s = R(1, 1, GW - 2, GH - 2, 'wall', 10), c;
    HEADS.forEach(function (t, i) { s += Tx(X0 + i * DX + NW / 2, 30, t, 'head'); });
    edges().forEach(function (e) {
      var a = BY[e[0]], b = BY[e[1]], cls = 'thread';
      if (b.kind === 'forged') cls += found.indexOf(b.id) >= 0 ? ' broken' : '';
      if (sel) {
        if ((e[1] === sel || up.indexOf(e[1]) >= 0) && (e[0] === sel || up.indexOf(e[0]) >= 0)) cls += ' up';
        else if ((e[0] === sel || dn.indexOf(e[0]) >= 0) && dn.indexOf(e[1]) >= 0) cls += ' down';
        else cls += ' faded';
      }
      s += thread(a, b, cls);
    });
    NODES.forEach(function (n) {
      var b = box(n), cls = 'plate ' + n.kind, exposed = n.kind === 'forged' && found.indexOf(n.id) >= 0;
      if (exposed) cls += ' exposed';
      if (sel) {
        if (n.id === sel) cls += ' sel';
        else if (up.indexOf(n.id) >= 0) cls += ' up';
        else if (dn.indexOf(n.id) >= 0) cls += ' down';
        else cls += ' faded';
      }
      s += R(b.x, b.y, b.w, b.h, cls, 8);
      var lines = n.short, y = lines.length === 1 ? b.y + 36 : b.y + 26;
      lines.forEach(function (t, i) { s += Tx(b.x + b.w / 2, y + i * 22, esc(t), 'ntxt'); });
            s += '<rect x="' + b.x + '" y="' + b.y + '" width="' + b.w + '" height="' + b.h + '" rx="8" class="hit" data-node="' + n.id + '" role="button" tabindex="0" aria-pressed="' + (n.id === sel) + '" aria-label="' + esc(n.name) + '"/>';
    });
    return svg(GW, GH, o.label || 'The Dependency Map: vaulted plates of Shelves I to IX with threads back to what each one rests on', s);
  }

  /* ---------- story plates (coded; M15b painted plates cover the opening, the closing and each room's p1) ---------- */
  function mini(x, y, w, hh, t, cls) { return R(x, y, w, hh, 'plate ' + (cls || 'sound'), 8) + Tx(x + w / 2, y + hh / 2 + 7, t, 'ntxt'); }
  function chainArt(kind) {
    var s = R(1, 1, 678, 508, 'wall', 10);
    if (kind === 'open') {
      var cols = [['I', 70], ['III', 200], ['V', 330], ['IX', 460]];
      s += mini(60, 380, 150, 56, 'Pythagoras', 'sound') + mini(250, 250, 170, 56, 'distance formula', 'sound') + mini(440, 130, 150, 56, 'unit circle', 'sound') + mini(270, 40, 170, 56, 'law of cosines', 'sel');
      s += '<path d="M135 380C135 330 335 330 335 306" class="thread up"/><path d="M335 250C335 200 515 200 515 186" class="thread up"/><path d="M515 130C515 100 355 100 355 96" class="thread down"/><path d="M335 250C335 160 355 160 355 96" class="thread up"/>';
      s += Tx(340, 470, 'Every plate hangs from the plates it used', 'big');
    } else if (kind === 'ious') {
      ['Induction', 'Number rules', 'Parallel postulate', 'Congruence and area', 'Polynomial division', 'Congruence rules', 'Slice Principle'].forEach(function (t, i) {
        s += mini(40 + (i % 2) * 310, 60 + Math.floor(i / 2) * 100, 280, 64, t, 'iou');
      });
      s += Tx(340, 480, 'The IOU list: honest, short, visible', 'big');
    } else if (kind === 'audit') {
      s += mini(60, 70, 240, 64, 'n² + n + 41 prime?', 'forged') + mini(380, 70, 240, 64, '1 = 2', 'forged') + mini(60, 250, 240, 64, 'All isosceles?', 'forged') + mini(380, 250, 240, 64, 'Sphere via Girard', 'forged');
      s += Tx(180, 180, 'examples only', 'dim') + Tx(500, 180, 'divides by zero', 'dim') + Tx(180, 360, 'the drawing lies', 'dim') + Tx(500, 360, 'a circular thread', 'dim');
      s += Tx(340, 460, 'Four plates in the wall do not hold', 'big');
    } else if (kind === 'stamp') {
      s += C(340, 240, 170, 'seal') + C(340, 240, 140, 'seal in');
      s += Tx(340, 225, 'THE MASTER', 'big') + Tx(340, 270, 'STAMP', 'big');
      s += Tx(340, 470, 'All nine shelves, one crucible', 'big');
    } else if (kind === 'open-shelf') {
      ['Twin primes', 'Goldbach', 'Collatz', 'Odd perfect numbers'].forEach(function (t, i) { s += mini(50 + (i % 2) * 300, 90 + Math.floor(i / 2) * 150, 280, 80, t, 'iou') + Tx(190 + (i % 2) * 300, 200 + Math.floor(i / 2) * 150, 'STILL OPEN', 'dim'); });
      s += Tx(340, 470, 'Nobody has proved these yet', 'big');
    } else {
      s += mini(240, 60, 200, 60, 'law of cosines', 'sel') + mini(60, 220, 200, 60, 'distance formula', 'up') + mini(420, 220, 200, 60, 'unit circle', 'up') + mini(60, 380, 200, 60, 'Pythagoras', 'up') + mini(420, 380, 200, 60, 'similarity', 'up');
      s += '<path d="M300 120C260 160 160 170 160 220" class="thread up"/><path d="M380 120C420 160 520 170 520 220" class="thread up"/><path d="M160 280L160 380" class="thread up"/><path d="M520 280L520 380" class="thread up"/>';
      s += Tx(340, 490, 'The vault holds, thread by thread', 'big');
    }
    return s;
  }
  var ALTS = {};
  function plate(key, alt) {
    var kind = key === 'opening' ? 'open' : key === 'closing' ? 'close' : key === 'f1p2' ? 'ious' : key === 'f1p3' ? 'audit' : key === 'f2p1' || key === 'f2p2' ? 'stamp' : key === 'f3p1' || key === 'f3p2' ? 'open-shelf' : 'open';
    return svg(680, 510, alt || 'Finale plate', chainArt(kind));
  }
  /* Hub hero and thumbnails are drawn at their slot size (336x252 and 180x135), so every label stays >= 19 px on the stage. */
  function hbox(x, y, w, hh, lines, cls) {
    var s = R(x, y, w, hh, 'plate ' + (cls || 'sound'), 6), y0 = lines.length === 1 ? y + hh / 2 + 7 : y + hh / 2 - 4;
    lines.forEach(function (t, i) { s += Tx(x + w / 2, y0 + i * 22, t, 'ntxt'); });
    return s;
  }
  function hubFig(kind, w, hh) {
    var k = w / 336, small = w < 300, s = R(1, 1, w - 2, hh - 2, 'wall', 8), X = function (v) { return v * k; }, Y = function (v) { return v * hh / 252; };
    function bx(x, y, bw, bh, lines, cls) { return hbox(X(x), Y(y), bw * k, bh * hh / 252, lines, cls); }
    function th(x1, y1, x2, y2, cls) { return '<path d="M' + X(x1) + ' ' + Y(y1) + 'L' + X(x2) + ' ' + Y(y2) + '" class="thread ' + cls + '"/>'; }
    if (kind === 'stamp') {
      s += C(X(168), Y(112), 62 * k, 'seal') + C(X(168), Y(112), 52 * k, 'seal in') + Tx(X(168), Y(120), 'STAMP', 'ntxt');
      s += Tx(X(168), Y(228), small ? 'Four tiers' : 'All nine shelves, one crucible', 'ntxt');
    } else if (kind === 'open-shelf') {
      s += bx(8, 20, 140, 84, ['Twin', 'primes'], 'iou') + bx(154, 20, 174, 84, ['Goldbach'], 'iou') + bx(8, 116, 140, 84, ['Collatz'], 'iou') + bx(154, 116, 174, 84, ['Odd perfect', 'numbers'], 'iou');
      s += Tx(X(168), Y(232), 'STILL OPEN', 'ntxt');
    } else {
      s += th(small ? 96 : 66, 176, 96, 146, 'up') + th(168, 100, 150, 66, 'up') + th(228, 100, 240, 66, 'down');
      s += bx(small ? 4 : 10, 176, small ? 172 : 112, 52, ['Pythagoras'], 'up') + bx(96, 100, 128, 52, ['distance', 'formula'], 'up') + bx(206, 100, 120, 52, ['unit', 'circle'], 'up') + bx(112, 14, 140, 52, ['law of', 'cosines'], 'sel');
    }
    return svg(w, hh, 'Finale plate', s);
  }
  function thumb(k) { return hubFig(k === 1 ? 'open' : k === 2 ? 'stamp' : 'open-shelf', 180, 135); }
  function hero() { return hubFig('open', 336, 252); }

  g.TPF_FINALE_ART = { plate: plate, thumb: thumb, hero: hero,
    map: { NODES: NODES, BY: BY, edges: edges, upstream: upstream, downstream: downstream, ious: ious, depth: depth, hasCycle: hasCycle, svg: mapSVG } };
})(window);
