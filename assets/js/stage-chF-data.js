/* The Proof Foundry · Finale stage data (M15a): The Dependency Map, The Master Stamp and the Open Problems Shelf.
   Script: docs/CHAPTER-PLAN.md, Finale. {{PLAYER}} is filled in at render time. M15b: painted 960x720 plates for the Finale opening, the closing and each room's
   first story panel (p1, also the Hub thumbnail); every other picture slot stays a coded Chalk & Brass plate from stage-chF-art.js.
   Cast: Avi ({{PLAYER}}, user-editable), Iris, Kit. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; };
  function panel(k, tag, alt, lines) { return { id: 'chF/f' + k + '/' + tag, svg: 'f' + k + tag, alt: alt, cup: false, lines: lines }; }
  var opening = {
    id: 'chF/opening', img: 'assets/art/chF/chF-opening.jpg', alt: 'The grand Proof Foundry vault hall: a tall royal-indigo wall of gleaming blank brass proof plates linked by glowing golden threads that trace down to stone foundation blocks; Kit raises a hand in amazement, {{PLAYER}} holds up a glowing blue crystal and looks up in awe, Iris stands with folded arms.',
    kicker: 'The Finale opens', title: 'Does the whole vault hold?', claim: 'Every plate hangs from the plates it used.',
    lines: [
      V('THE FINALE · NINE SHELVES, ONE WALL.'),
      K('All nine shelves are full. So we are done?'),
      I('Full is not the same as sound. What does each plate stand on?'),
      Me('On the plates it used. And those stand on others. How far down does it go?')
    ]
  };
  var closing = {
    img: 'assets/art/chF/chF-closing.jpg', alt: 'Golden afternoon in the Proof Foundry hall: the brass Master Stamp press and a blank round brass Foundry seal on the workbench, the Dependency Map wall glowing softly with golden threads behind, closed brass-clasped folios on the high shelf; Kit raises both arms in celebration, {{PLAYER}} smiles proudly, Iris smiles faintly.',
    kicker: 'The Finale closes', title: 'What still stands open?',
    lines: [
      V('THE FINALE · Threads traced, forgeries found, the Master Stamp earned or still waiting.'),
      I('Every vaulted plate rests on a short list of honest IOUs.'),
      Me('And some questions have no plate at all yet.'),
      K('I checked Collatz up to a million. That proves it, right?'),
      I('Which open problem would you most like to settle, {{PLAYER}}, and what would a proof of it need?')
    ]
  };

  function num(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'Room 1', title: 'The Dependency Map',
      plate: { title: 'The Dependency Map', stmt: 'Every vaulted plate rests on the plates it used, and those rest on others, until the chain reaches the IOU list: induction, the number rules, the parallel postulate, congruence and area, polynomial division, congruence rules and the Slice Principle.',
        proof: 'Follow the threads backwards from any plate. Each step uses only plates proved earlier, so the chain cannot loop, and it ends at foundations we state openly. A plate whose threads rest on examples only, on dividing by zero, on a wrong drawing, or on a plate that rests on it, is forged.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A royal-indigo Foundry wall of blank round brass plates linked by glowing golden threads that run down to dark stone foundation blocks; Kit holds up a stick of chalk, {{PLAYER}} touches a glowing thread, Iris stands with folded arms.', [
          Me('Tap the law of cosines. Two threads light up behind it.'),
          I('Distance formula, unit circle. And behind those?'),
          K('Pythagoras! And similarity. It keeps going.')]), { img: 'assets/art/chF/f1-thumb.jpg' }),
        panel(1, 'p2', 'The IOU list of seven foundations on the wall.', [
          I('Every chain ends somewhere. Here is the IOU list.'),
          Me('Seven foundations we accept and say so out loud.'),
          K('So even the vault owes something.')]),
        panel(1, 'p3', 'Four forged plates hidden in the wall.', [
          V('AUDIT · Four plates in this wall are forged.'),
          K('They look exactly like the others.'),
          I('Then do not look at the plates. Look at their threads.')])
      ],
      forge: {
        title: 'Trace It to the Foundations', brief: 'Use the Dependency Map. Count every plate and foundation a plate rests on, directly or through others.',
        hint: 'Tap the plate and count everything lit as “rests on”.',
        stars: [['cos'], ['gir'], ['found', 'why']],
        tasks: [
          { q: 'How many plates and foundations does the law of cosines rest on, in all?', parts: [num('cos', 'count', 6)] },
          { q: '★★: how many does Girard’s theorem rest on, in all?', parts: [num('gir', 'count', 3)] },
          { q: '★★★: which foundations does the inscribed angle reach? And how many plates does the parallel postulate support, in all?', parts: [
            pickOne('found', 'Foundations under the inscribed angle.', [['a', 'Congruence and area, and the parallel postulate.'], ['b', 'The parallel postulate only.'], ['c', 'Induction and the number rules.']], 'a'),
            num('why', 'plates supported by the parallel postulate', 5)] }
        ]
      }
    },
    2: {
      k: 2, code: 'Room 2', title: 'The Master Stamp',
      plate: { title: 'The Master Stamp', stmt: 'The Master Stamp is a four-tier Assay across all nine shelves: Conceptual Check, Straightforward Application, Multi-Theorem Synthesis and Creative Construct.',
        proof: 'Passing Tiers 1 to 3 stamps the Finale. A perfect Tier 3 run opens Tier 4, The Book.' },
      panels: [
        Object.assign(panel(2, 'p1', 'A warm brass Master Stamp press on a Foundry workbench beside a gleaming round brass seal on a red wax disc and four small blank brass marker discs; Kit leans in eagerly, {{PLAYER}} turns the press handle, Iris holds a clipboard with a blank sheet.', [
          V('ROOM 2 · THE MASTER STAMP.'),
          I('All nine shelves, one crucible. Earn the seal.'),
          K('Can I use a theorem from any shelf?'),
          Me('That is the point. The right tool might live three shelves away.')]), { img: 'assets/art/chF/f2-thumb.jpg' }),
        panel(2, 'p2', 'The Master Stamp seal beside four brass tier markers.', [
          I('Four tiers, as on every shelf. The last one opens only after a perfect Tier 3.'),
          Me('Then I start by naming what each question really asks.'),
          K('And I will stop guessing from patterns.')])
      ],
      forge: {
        title: 'One Crucible', brief: 'Cross-shelf problems: pick the shelf whose tool settles each one, then compute.',
        hint: 'Ask which shelf owns the idea: clocks, counting, infinity or networks.',
        stars: [['div6'], ['dots'], ['geo', 'why']],
        tasks: [
          { q: 'Using Shelf VII: what is the remainder when ' + T('7^5-1') + ' is divided by 6?', parts: [num('div6', 'remainder', 0)] },
          { q: '★★: using Shelf VIII, 12 points in the plane, every pair joined. How many segments?', parts: [num('dots', 'segments', 66)] },
          { q: '★★★: using Shelf IX, sum ' + T('3+1+\tfrac13+\tfrac19+\cdots') + '. And why can a million checked cases never replace a proof?', parts: [
            { id: 'geo', type: 'num', label: 'sum', answer: 9 / 2, frac: true },
            pickOne('why', 'Pick one.', [['a', 'A check covers only the cases checked; a proof covers every case.'], ['b', 'Because a million is too small a number.'], ['c', 'Checks can replace proofs if the pattern keeps going.']], 'a')] }
        ]
      }
    },
    3: {
      k: 3, code: 'Room 3', title: 'Open Problems Shelf',
      plate: { title: 'STILL OPEN', stmt: 'Twin primes, Goldbach, Collatz and odd perfect numbers are stamped STILL OPEN. Computers have checked enormous ranges, but a check is not a proof.',
        proof: 'No proof of any of the four is known. Each asks about endlessly many cases, so no finite check can settle it.' },
      panels: [
        Object.assign(panel(3, 'p1', 'A sunlit high sandstone ledge with golden stone steps and two brass lanterns, and a brass shelf of closed leather folios with brass clasps; Kit looks up at the folios, {{PLAYER}} points upward, Iris rests a hand on her chin, thoughtful.', [
          V('ROOM 3 · THE OPEN PROBLEMS SHELF.'),
          I('These plates are stamped STILL OPEN. Never vaulted.'),
          K('But computers have checked so many cases!'),
          Me('Endlessly many cases. A computer stops somewhere.')]), { img: 'assets/art/chF/f3-thumb.jpg' }),
        panel(3, 'p2', 'The Collatz rule: halve an even number, triple an odd one and add one.', [
          Me('Collatz: halve if even, triple and add one if odd.'),
          K('Start at 27. It climbs past 9,000 before it falls.'),
          I('It reaches 1. Does every start? Nobody knows.')])
      ],
      forge: {
        title: 'The Collatz Trail', brief: 'Follow the Collatz rule from a starting number: halve it if it is even, triple it and add one if it is odd.',
        hint: 'Write each step down; 27 climbs before it falls.',
        stars: [['six'], ['steps'], ['why', 'gold']],
        tasks: [
          { q: 'Start at 6. Commit the next number.', parts: [num('six', 'next number', 3)] },
          { q: '★★: start at 27. How many steps until it first reaches 1?', parts: [num('steps', 'steps', 111)] },
          { q: '★★★: a computer checks Collatz for every start up to a huge bound, and all reach 1. What has it proved? And write 28 as a sum of two primes (the smaller one first).', parts: [
            pickOne('why', 'Pick one.', [['a', 'Nothing for every start: it is evidence, not a proof.'], ['b', 'That every start reaches 1.'], ['c', 'That no start reaches 1.']], 'a'),
            num('gold', 'smaller prime', 5)] }
        ]
      }
    }
  };

  /* ---------- CODEX ---------- */
  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'chF-f' + k + '-' + id, shelf: 'F', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Dependency Map', 'DEFINITION', 'A wall of every vaulted plate, with threads running back to what each plate used.', '', 'Tap a plate to see what it rests on and what it supports.', 'Threads point from a foundation toward the plates that use it.'),
    card(1, 'c2', 'The IOU List', 'FOUNDATIONS', 'Induction, the number rules, the parallel postulate, congruence and area, polynomial division, congruence rules and the Slice Principle.', '', 'Honest, short, visible.', 'Every chain of threads ends at this list.'),
    card(1, 'c3', 'Rests On', 'DEFINITION', 'The plates and foundations a plate uses, directly or through others.', '', 'Trace the threads backwards.', 'The law of cosines rests on 6 plates and foundations in all.'),
    card(1, 'c4', 'Supports', 'DEFINITION', 'The plates that use a given plate, directly or through others.', '', 'Trace the threads forwards.', 'A forged plate supports nothing.'),
    card(1, 'c5', 'Forged Plates', 'AUDIT', 'Examples only, dividing by zero, a wrong drawing, a circular thread.', '', 'Four broken threads to find.', 'A circle of threads proves nothing, because each plate waits for the other.'),
    card(2, 'c1', 'The Master Stamp', 'THE ASSAY', 'A four-tier Assay across all nine shelves.', '', 'All nine shelves, one crucible.', 'Tier 4, The Book, opens only after a perfect Tier 3 run.'),
    card(2, 'c2', 'Choosing a Tool', 'STRATEGY', 'Name what the question asks, then look for the shelf that owns that idea.', '', 'Clocks, counting, networks, infinity.', 'One shelf’s tool often settles another shelf’s question.'),
    card(3, 'c1', 'Twin Primes', 'STILL OPEN', 'Are there endlessly many prime pairs that differ by 2, like 11 and 13?', '', 'Checked very far. Not proved.', 'Euclid’s proof gives endlessly many primes, not endlessly many pairs.'),
    card(3, 'c2', 'Goldbach', 'STILL OPEN', 'Is every even number above 2 a sum of two primes?', T('28=5+23'), 'Checked very far. Not proved.', 'Every check so far fits, and that is still not a proof.'),
    card(3, 'c3', 'Collatz', 'STILL OPEN', 'Halve if even, triple and add one if odd. Does every start reach 1?', T('27\to 82\to 41\to\cdots'), 'From 27 it takes 111 steps.', 'The trail from 27 climbs above 9,000 before it falls.'),
    card(3, 'c4', 'Odd Perfect Numbers', 'STILL OPEN', 'A perfect number equals the sum of its proper divisors, like 6 = 1 + 2 + 3. Is there an odd one?', '', 'None found. None ruled out.', 'All known perfect numbers are even.')
  ];

  /* ---------- Scrap Heap ---------- */
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, 'F'); }; }
  function done(k) { return function (s) { return s.lessonDone(k, 'F'); }; }
  var pins = [
    pin(62, 1, 'A plate proved by examples is vaulted', 'n² + n + 41 is prime for n = 0 to 39, then 41 × 41 at n = 40', '40^2+40+41=41\times41', m(1, 'M3')),
    pin(63, 1, 'A proof may divide both sides by a − b', 'when a = b, a − b is zero', 'a-b=0', done(1)),
    pin(64, 1, 'A theorem may rest on a plate that rests on it', 'Girard rests on the sphere area, so the thread runs in a circle', '\text{Girard}\\circlearrowleft\text{sphere area}', done(1)),
    pin(65, 3, 'Many checked cases make a proof', 'Collatz is checked for huge ranges and is still open', '27\ \text{takes}\ 111\ \text{steps}', done(3))
  ];

  /* ---------- Margin Notes ---------- */
  function note(id, lesson, tag, title, html, unlock, req) { return { id: id, shelf: 'F', lesson: lesson, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: lesson }, req) }; }
  var records = [
    note('chFf1-mn1', 1, 'HISTORY', 'Euclid’s Elements', 'Euclid built geometry from stated postulates, so every later result could be traced back to them.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('chFf1-mn2', 1, 'OPEN THREAD', 'How short can the IOU list be?', 'Mathematicians still ask which foundations are truly needed, and which can be proved from others.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('chFf2-mn1', 2, 'STRATEGY', 'Borrow across shelves', 'Fermat’s Little Theorem from Shelf VII settles questions about remainders of huge powers on any shelf.', 'After the Forge Job', { kind: 'field' }),
    note('chFf3-mn1', 3, 'STILL OPEN', 'The long climb from 27', 'The Collatz trail from 27 takes 111 steps and reaches 9,232 on the way.', 'After the lesson', { kind: 'lesson' })
  ];

  var meta = [
    { k: 1, img: 'assets/art/chF/f1-thumb.jpg', title: 'The Dependency Map', toy: 'DEPENDENCY MAP', job: 'Trace It to the Foundations' },
    { k: 2, img: 'assets/art/chF/f2-thumb.jpg', title: 'The Master Stamp', toy: 'TOOL FINDER', job: 'One Crucible' },
    { k: 3, img: 'assets/art/chF/f3-thumb.jpg', title: 'Open Problems Shelf', toy: 'COLLATZ TRAIL', job: 'The Collatz Trail' }
  ];
  g.TPF_STAGE_CHF = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
