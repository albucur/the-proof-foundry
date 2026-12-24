/* The Proof Foundry · Shelf VII stage data (M12a): Clock Codes. Script: docs/CHAPTER-PLAN.md, Shelf VII.
   {{PLAYER}} is filled in at render time. M12b: painted 960x720 plates for the shelf opening, the closing and each lesson's first story panel (p1, also the Hub thumbnail);
   every other picture slot stays a coded Chalk & Brass plate from stage-ch7-art.js. */
(function (g) {
  'use strict';
  function T(t) { return '<span data-tex="' + t.replace(/"/g, '&quot;') + '"></span>'; }
  var I = function (s) { return ['iris', 'Iris', s]; }, K = function (s) { return ['kit', 'Kit', s]; }, Me = function (s) { return ['player', '{{PLAYER}}', s]; },
    V = function (s) { return ['console', '', s]; }, A = function (s) { return ['archie', 'Archie', s]; };
  function panel(k, tag, alt, lines, cup) { return { id: 'ch7/f' + k + '/' + tag, svg: tag === 'h' ? 'h' + k : 'f' + k + tag, alt: alt, cup: !!cup, lines: lines }; }
  var opening = {
    id: 'ch7/opening', img: 'assets/art/ch7/ch7-opening.jpg', alt: 'The bright Clock Hall of the Foundry: a great brass clock-dial vault door stands slightly ajar, and a glowing gold key and a glowing indigo key stand on a pedestal; {{PLAYER}} points at the keys, Kit scratches his head, Iris holds a sealed letter with folded arms.', cup: false,
    kicker: 'Chapter VII opens', title: 'Clock Codes', claim: 'Remainders keep secrets.',
    lines: [
      V('SHELF VII · CLOCK CODES.'),
      I('I need to send {{PLAYER}} a message the Troublemakers can read but not understand.'),
      K('Write it very small?'),
      Me('Or scramble it so only I can unscramble it.'),
      I('Then start with a clock. What is 13 on it?')
    ]
  };
  var closing = {
    img: 'assets/art/ch7/ch7-closing.jpg', alt: 'The brass clock-dial vault door swung open; Iris holds up the glowing indigo key, Kit proudly holds a medal and points at it, {{PLAYER}} thinks, chin on hand; an open brass lockbox and the gold key lie on the bench.',
    kicker: 'Chapter VII closes', title: 'Who holds the other key?',
    lines: [
      V('SHELF VII · Loops, digits, cycles and a lock.'),
      I('Your lock is a toy. You know why.'),
      Me('Anyone who factors 33 can cut the indigo key.'),
      K('I factored it. I want a medal and the key.'),
      I('Real locks use enormous primes. Is factoring them hard forever, {{PLAYER}}? Nobody has proved it.')
    ]
  };

  function num(id, label, answer) { return { id: id, type: 'num', label: label, answer: answer }; }
  function tiles(id, label, bank, answer) { return { id: id, type: 'tiles', label: label, bank: bank, answer: answer }; }
  function pickOne(id, label, options, answer) { return { id: id, type: 'pick', label: label, options: options, answer: answer }; }

  var lessons = {
    1: {
      k: 1, code: 'VII.1', title: 'Clock Arithmetic',
      plate: { title: 'Congruence Respects + and ×', stmt: 'If ' + T('a\\equiv b') + ' and ' + T('c\\equiv d\\pmod n') + ', then ' + T('a+c\\equiv b+d') + ' and ' + T('ac\\equiv bd\\pmod n') + '.',
        proof: 'a ≡ b (mod n) means n divides a − b. The sum (a + c) − (b + d) = (a − b) + (c − d) is a sum of multiples of n. The product ac − bd = a(c − d) + d(a − b) is too. So both differences are divisible by n.' },
      panels: [opening,
        Object.assign(panel(1, 'p1', 'A drum kit under a blank brass clock dial: {{PLAYER}} plays, two glowing loops of light, one gold and one indigo, cross one glowing timeline; Kit covers an ear under headphones, Iris rests a hand on the clock.', [
          K('Your loops keep crashing into each other.'),
          Me('One is 7 beats, the other 4.'),
          I('Where does the short one land inside the long one?')]), { img: 'assets/art/ch7/f1-thumb.jpg' }),
        panel(1, 'p2', 'A three-place dial for three forward lines taking turns.', [
          V('Three lines, one bench. They change in a ring.'),
          Me('Shift 7 is the same line as shift 1.'),
          I('You threw away two full turns.')]),
        panel(1, 'p3', 'A twelve-hour dial with the hand at nine, eight hours to be added.', [
          K('It is 9. In 8 hours it is 17 o’clock.'),
          I('Show me the 17 on that clock.'),
          K('It is hiding behind the 5.')]),
        panel(1, 'p4', 'A twelve-place dial with the hand on five.', [
          I('A full turn changes nothing. So what does the dial remember?'),
          Me('Only the remainder.'),
          V('13 ≡ 1 (mod 12): same place on the dial.')]),
        panel(1, 'h', 'A history card: Gauss and the triple-bar sign, 1801.', [
          V('1801: Gauss writes ≡ for “same remainder”.'),
          I('Three bars. Nearly equal, and honest about it.'),
          K('I have been nearly equal to on time all week.')])
      ],
      forge: {
        title: 'Light and Horn', brief: 'A goal light blinks every 7 seconds. A horn loop repeats every 4 seconds. Both start at second 0.',
        hint: 'List the blinks: 7, 14, 21 and onward. Which is also a horn time?',
        stars: [['next'], ['order'], ['why']],
        tasks: [
          { q: 'When do light and horn next start together?', parts: [num('next', 'seconds', 28)] },
          { q: '★★: the horn restarts at 0, 4, 8 and onward. Which beat of the 7-second light does each of the first seven restarts land on?', parts: [tiles('order', 'Tap the beats in the order they are hit.', [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4'], [5, '5'], [6, '6']], [0, 4, 1, 5, 2, 6, 3])] },
          { q: '★★★: why is every beat hit exactly once?', parts: [pickOne('why', 'Pick the reason.', [['a', '7 is bigger than 4.'], ['b', '4 and 7 share no factor but 1.'], ['c', '4 is even and 7 is odd, which is always enough.']], 'b')] }
        ]
      }
    },
    2: {
      k: 2, code: 'VII.2', title: 'Divisibility Tricks, Proved',
      plate: { title: 'Digit Sum and Alternating Sum', stmt: 'A number is congruent to its digit sum ' + T('\\pmod 9') + ', and to its alternating digit sum, taken from the right, ' + T('\\pmod{11}') + '.',
        proof: 'Write the number as d₀ + d₁·10 + d₂·10² + and onward. Mod 9, 10 ≡ 1, so every power of ten is 1 and only the digits remain. Mod 11, 10 ≡ −1, so the powers are +1, −1, +1, −1 from the right. Congruence respects + and × (VII.1), so the replacements are legal.' },
      panels: [
        Object.assign(panel(2, 'p1', 'Four blank brass tiles stand in slots on a bench; Kit performs a magic trick with a raised finger, {{PLAYER}} puzzles it out, Iris watches with folded arms.', [
          K('Pick a number. I know what 9 leaves of it.'),
          Me('5,214.'),
          K('Adding the digits... 12. So it leaves 3. Magic!'),
          I('Magic is a proof you have not written.')]), { img: 'assets/art/ch7/f2-thumb.jpg' }),
        panel(2, 'p2', 'Digit tiles in slots, each above its power of ten and its weight of plus one.', [
          V('1000, 100, 10, 1. On a 9-clock each one is 1.'),
          Me('So each digit counts just once.'),
          I('And on an 11-clock?')]),
        panel(2, 'p3', 'A ticket code with one digit smudged: 4, blank, 1, 6.', [
          K('The ticket is smudged. Arena says it divides by 9.'),
          I('One digit gone, one fact left.'),
          Me('One fact may be enough.')]),
        panel(2, 'p4', 'The recovered code 4716 with digit sum eighteen.', [
          Me('4 + 1 + 6 = 11. The sum must reach 18, so it was 7.'),
          K('Could it have been 16?'),
          I('A digit, Kit.')]),
        panel(2, 'h', 'A history card: Sophie Germain, writing as Monsieur LeBlanc.', [
          V('Sophie Germain wrote to Gauss as “Monsieur LeBlanc”.'),
          I('In 1807 he learned who she was, and admired her openly.'),
          Me('She signed another name to be read at all.')])
      ],
      forge: {
        title: 'The Smudged Ticket', brief: 'An arena code reads 82?5, and it is divisible by 9. A second code, 80,927, must be tested for 11.',
        hint: 'For 9, add the digits. For 11, start at the right: plus, minus, plus, minus.',
        stars: [['digit'], ['alt', 'quot'], ['why']],
        tasks: [
          { q: 'Commit the missing digit of 82?5.', parts: [num('digit', 'missing digit', 3)] },
          { q: '★★: test 80,927 for 11.', parts: [num('alt', 'alternating sum from the right', 22), num('quot', '80,927 ÷ 11', 7357)] },
          { q: '★★★: why do the signs alternate for 11?', parts: [pickOne('why', 'Pick the reason.', [['a', '11 has two equal digits.'], ['b', 'Odd places are always negative.'], ['c', '10 ≡ −1 (mod 11), so powers of 10 are +1, −1, +1.']], 'c')] }
        ]
      }
    },
    3: {
      k: 3, code: 'VII.3', title: 'Fermat’s Repeating Clock',
      plate: { title: 'Fermat’s Little Theorem', stmt: 'If ' + T('p') + ' is prime and ' + T('p') + ' does not divide ' + T('a') + ', then ' + T('a^{p-1}\\equiv 1\\pmod p') + '.',
        proof: 'Multiply 1, 2, …, p − 1 by a. No result is 0 mod p, and no two agree, because a can be cancelled mod a prime (Bezout, on the CODEX card). So the results are 1, …, p − 1 shuffled. Multiply each list together: a^(p−1)·(p−1)! ≡ (p−1)!. Cancel (p−1)!, factor by factor.' },
      panels: [
        Object.assign(panel(3, 'p1', 'A brass gear-wheel dial with a glowing star path across its face; {{PLAYER}} turns its crank, Kit traces the star, Iris watches with folded arms.', [
          Me('Powers of 3 on a 7-clock: 3, 2, 6...'),
          K('...4, 5, 1, and 3 again. Coincidence?'),
          I('Run it until it stops being one.')]), { img: 'assets/art/ch7/f3-thumb.jpg' }),
        panel(3, 'p2', 'The same dial after twenty hops: the same six places.', [
          Me('Twenty turns of the crank. Still the same six places.'),
          I('Only seven places exist. Why must it repeat?'),
          K('It ran out of clock.')]),
        panel(3, 'p3', 'The cycle closed: six hops bring the hand back to one.', [
          V('Six hops, and the hand is home at 1.'),
          K('Ouro is watching. He thinks his loop is better.'),
          I('His goes nowhere and proves nothing.')]),
        panel(3, 'p4', 'An eleven-place dial with the full star of the powers of two.', [
          A('On an 11-clock the powers of 2 draw a ten-legged star, my friend.'),
          Me('Ten hops. That is 11 minus 1.'),
          I('Once is a picture. What makes it always?')]),
        panel(3, 'h', 'A history card: Fermat’s letter of 1640 and Euler’s proof of 1736.', [
          V('1640: Fermat states it in a letter, with no proof.'),
          I('Ninety-six years later Euler publishes one.'),
          K('My homework is merely very early Fermat.')])
      ],
      forge: {
        title: 'Day 2026', brief: 'Two dials to turn a great many times. First the last digit of 7 to the 2026, then 3 to the 2026 on a 7-clock.',
        hint: 'Find the length of each cycle, then keep only the remainder of 2026.',
        stars: [['warm'], ['day'], ['len', 'why']],
        tasks: [
          { q: 'Warm-up: commit the last digit of 7 to the 2026.', parts: [num('warm', 'last digit', 9)] },
          { q: '★★: commit 3 to the 2026, mod 7.', parts: [num('day', 'remainder mod 7', 4)] },
          { q: '★★★: justify the shortcut.', parts: [num('len', 'length of the 3-cycle mod 7', 6), pickOne('why', 'Why may you drop whole cycles?', [['a', '3⁶ ≡ 1 (mod 7), and multiplying by 1 changes nothing.'], ['b', 'Large exponents always shrink to small ones.'], ['c', '2026 is divisible by 6.']], 'a')] }
        ]
      }
    },
    4: {
      k: 4, code: 'VII.4', title: 'A Secret Message for Iris',
      plate: { title: 'The Toy Lock Works', stmt: T('n=33=3\\times 11') + ', ' + T('e=3') + ', ' + T('d=7') + ': for every ' + T('m') + ' from 0 to 32, ' + T('(m^3)^7=m^{21}\\equiv m\\pmod{33}') + '.',
        proof: 'Note ed = 21 ≡ 1 (mod 20). Mod 3: if 3 divides m both sides are 0; otherwise m² ≡ 1, so m²⁰ ≡ 1 and m²¹ ≡ m. Mod 11: if 11 divides m both are 0; otherwise m¹⁰ ≡ 1, so m²⁰ ≡ 1 again. So 3 and 11 both divide m²¹ − m, hence 33 does. Real locks use enormous primes. That factoring their product is hard is believed, not proved.' },
      panels: [
        Object.assign(panel(4, 'p1', 'Iris holds open a brass lockbox with a blank letter inside and a gold key on its front; {{PLAYER}} holds a glowing gold key, Kit peeks in, puzzled.', [
          I('Anyone may lock the box. Only I can open it.'),
          K('You handed out the lock and kept the key?'),
          I('I handed out half of it.')]), { img: 'assets/art/ch7/f4-thumb.jpg' }),
        panel(4, 'p2', 'The box snapped shut: the message four locked into thirty-one.', [
          Me('Message 4. Cube it on a 33-clock: 64 leaves 31.'),
          V('Public key: 3 and 33. Shout it across the arena.'),
          I('And now can you undo it?')]),
        panel(4, 'p3', 'A locked box that the public key cannot open.', [
          K('The Troublemakers are cubing 31 as hard as they can.'),
          Me('Cubing again is not undoing.'),
          I('So what is?')]),
        panel(4, 'p4', 'The indigo private key opens the box back to four.', [
          I('The seventh power. My indigo key.'),
          Me('31 to the 7th leaves 4. The message!'),
          V('Iris: half a smile.')]),
        panel(4, 'h', 'A history card: Cocks 1973 and Rivest, Shamir and Adleman 1977. A coffee cup sits on the shelf.', [
          V('1973: Cocks finds a public-key method at GCHQ. Secret until 1997.'),
          A('In 1977 Rivest, Shamir and Adleman found it on their own, my friend.'),
          K('Someone left a coffee cup by the lockbox.')], true)
      ],
      forge: {
        title: 'Send “NET”', brief: 'A = 1 up to Z = 26. Send N, E, T with the public lock: cube each number on a 33-clock.',
        hint: 'N is 14, E is 5, T is 20. Reduce after every multiplication.',
        stars: [['c1', 'c2', 'c3'], ['o1', 'o2', 'o3'], ['why']],
        tasks: [
          { q: 'Lock N, E, T: cube 14, 5 and 20, mod 33.', parts: [num('c1', 'locked N', 5), num('c2', 'locked E', 26), num('c3', 'locked T', 14)] },
          { q: '★★: open them again: raise each locked number to the 7th power, mod 33.', parts: [num('o1', 'first opened', 14), num('o2', 'second opened', 5), num('o3', 'third opened', 20)] },
          { q: '★★★: why is this toy lock useless against anyone who can factor 33?', parts: [pickOne('why', 'Pick the reason.', [['a', 'From 3 and 11 they get 20, solve 3d ≡ 1, and cut the private key.'], ['b', 'Factoring 33 reveals the message directly, with no key.'], ['c', 'The public number 3 is too small to be a secret.']], 'a')] }
        ]
      }
    }
  };

  function card(k, id, title, kind, plain, eq, lite, deep, more) {
    var c = { id: 'ch7-f' + k + '-' + id, shelf: '7', sub: k, title: title, kind: kind, plain: plain, eq: eq, lite: lite, deep: deep, who: '', when: '', limits: '', sym: '', stack: '', bonus: '', badges: [] };
    Object.keys(more || {}).forEach(function (key) { c[key] = more[key]; });
    return c;
  }
  var cards = [
    card(1, 'c1', 'Congruence', 'DEFINITION', 'Two numbers that sit on the same place of the dial.', T('a\\equiv b\\pmod n'), 'Same remainder.', 'a ≡ b (mod n) means n divides a − b.', { who: 'Gauss, 1801.' }),
    card(1, 'c2', 'Shrink as You Go', 'THEOREM VAULTED', 'You may swap a number for its remainder inside sums and products.', T('ac\\equiv bd\\pmod n'), 'Small numbers, same answer.', 'ac − bd = a(c − d) + d(a − b), and n divides both parts.', { limits: 'Sums and products. Not division, and not exponents.' }),
    card(1, 'c3', 'Coprime Loops', 'THEOREM VAULTED', 'Two loops with no shared factor meet every pairing before they repeat.', T('\\gcd(4,7)=1'), 'Every beat once.', 'If 4j ≡ 4k (mod 7) then 7 divides 4(j − k), so 7 divides j − k. Seven restarts land on seven different beats, and so on all of them.'),
    card(2, 'c1', 'Digit Sum Test', 'THEOREM VAULTED', 'A number and its digit sum leave the same remainder on 9.', T('10\\equiv 1\\pmod 9'), 'Every place is worth 1.', 'Each power of ten is 1 on a 9-clock. It works for 3 too, since 3 divides 9.'),
    card(2, 'c2', 'Alternating Sum Test', 'THEOREM VAULTED', 'For 11, add and subtract the digits in turn from the right.', T('10\\equiv -1\\pmod{11}'), 'Plus, minus, plus, minus.', 'Even powers of ten are +1 and odd powers are −1 on an 11-clock.'),
    card(2, 'c3', 'Last Digit', 'DEFINITION', 'The last digit is the remainder on 10.', T('7^4=2401\\equiv 1\\pmod{10}'), 'Ten places on the dial.', 'Powers of any number must cycle in their last digit, because only ten digits exist.'),
    card(3, 'c1', 'Euclidean Algorithm', 'THEOREM VAULTED', 'Divide, keep the remainder, repeat: the last non-zero remainder is the greatest common divisor.', T('\\gcd(a,b)=\\gcd(b,\\,a-qb)'), 'Shrink the pair.', 'a and b share the same divisors as b and a − qb. The remainders drop every step, so the process ends.', { who: 'Euclid, about 300 BCE.' }),
    card(3, 'c2', 'Bezout’s Identity', 'THEOREM VAULTED', 'The greatest common divisor can be built from the two numbers.', T('\\gcd(a,b)=ax+by'), 'Read the algorithm backwards.', 'Every remainder in the Euclidean algorithm is a whole-number mix of a and b: the first is a − qb, and each later one is the difference of earlier mixes. The last non-zero remainder is the gcd, so it is a mix too. Example: 1 = 2·11 − 3·7.'),
    card(3, 'c3', 'Cancel Mod a Prime', 'THEOREM VAULTED', 'If p does not divide a, then a has an inverse and may be cancelled.', T('ax\\equiv ay\\Rightarrow x\\equiv y'), 'Primes allow cancelling.', 'gcd(a, p) = 1, so Bezout gives au + pv = 1, hence au ≡ 1 (mod p). Multiply both sides of ax ≡ ay by u.', { limits: 'With a composite modulus, a must share no factor with it.' }),
    card(3, 'c4', 'Fermat’s Little Theorem', 'THEOREM VAULTED', 'A prime’s clock brings the powers home after p − 1 hops.', T('a^{p-1}\\equiv 1\\pmod p'), 'Multiply the list, cancel the list.', 'Multiplying 1 to p − 1 by a shuffles them; compare the products and cancel (p − 1)!.', { who: 'Stated by Fermat, 1640; proof published by Euler, 1736.', limits: 'p prime and p does not divide a.' }),
    card(3, 'c5', 'Cut the Exponent', 'THEOREM VAULTED', 'On a prime clock, only the exponent’s remainder on p − 1 matters.', T('2^{103}\\equiv 2^{3}\\pmod{11}'), 'Drop whole cycles.', '103 = 10·10 + 3, and each block of 10 hops is worth 1.'),
    card(4, 'c1', 'Public Key', 'DEFINITION', 'A lock anyone may close and only one person may open.', T('c\\equiv m^{e}\\pmod n'), 'Two keys, not one.', 'Publish n and e. Keep d, with m^(ed) ≡ m (mod n).', { who: 'Cocks 1973; Diffie and Hellman 1976; Rivest, Shamir and Adleman 1977.' }),
    card(4, 'c2', 'The Toy Lock', 'THEOREM VAULTED', 'With 33, 3 and 7, every message comes back.', T('m^{21}\\equiv m\\pmod{33}'), 'Cube to lock, seventh to open.', 'Check it mod 3 and mod 11 with Fermat, then join the two.'),
    card(4, 'c3', 'Cutting the Private Key', 'THEOREM VAULTED', 'Whoever factors n can find d.', T('ed\\equiv 1\\pmod{(p-1)(q-1)}'), 'The factors are the secret.', 'For 33: (3 − 1)(11 − 1) = 20, and 3·7 = 21 ≡ 1.'),
    card(4, 'c4', 'Hard to Factor?', 'IOU', 'The safety of real locks rests on a belief.', T('n=pq'), 'Believed, not proved.', 'No one has proved that factoring a product of two enormous primes must be slow. It is an open question.'),
    card(1, 'c4', 'Squares Mod 4', 'THEOREM VAULTED', 'A square leaves 0 or 1 on 4, never 2 or 3.', T('n^2\\equiv 0,1\\pmod 4'), 'Choose the right clock.', 'Even: (2k)² = 4k². Odd: (2k + 1)² = 4(k² + k) + 1.')
  ];

  function note(id, k, tag, title, html, unlock, req, more) {
    var n = { id: id, shelf: '7', lesson: k, tag: tag, title: title, html: html, unlock_text: unlock, req: Object.assign({ lesson: k }, req) };
    Object.keys(more || {}).forEach(function (key) { n[key] = more[key]; });
    return n;
  }
  var records = [
    note('ch7f1-mn1', 1, 'HISTORY', 'Why three bars?', 'Gauss chose ≡ in 1801 to look like equality without claiming it. 13 is not 12 + 0, yet on the dial it stands where 1 stands.', 'After toy M2', { kind: 'toy', mission: 'M2' }),
    note('ch7f2-mn1', 2, 'HISTORY', 'Germain and the general', 'In 1806 to 1807, when French troops occupied Gauss’s city, Germain asked a general she knew to see that he stayed safe. That is how Gauss learned who “Monsieur LeBlanc” was.', 'After the lesson', { kind: 'lesson' }),
    note('ch7f2-mn2', 2, 'BONUS:', 'Why 41 returns: Euler’s lucky numbers', 'n² − n + 41 is prime for every n from 1 to 40, then fails at 41. Numbers with this gift (2, 3, 5, 11, 17, 41) are called Euler’s lucky numbers, and there are no others. CITED: the reason lives in deeper number theory than this shelf.', 'After the Forge Job', { kind: 'field' }),
    note('ch7f3-mn1', 3, 'PARTY TRICK', 'The false friend 341', '2 to the 340 leaves 1 on a 341-clock, just as a prime would. But 341 = 11 × 31. Fermat’s test can say “not prime”, never “certainly prime”.', 'After toy M1', { kind: 'toy', mission: 'M1' }),
    note('ch7f4-mn1', 4, 'OPEN THREAD', 'Iris’s first coded message', 'Locked with 3 on a 33-clock, A = 1: the numbers read 5, 3, 27, 26. Open each with the 7th power.', 'After the lesson', { kind: 'lesson' }),
    note('ch7f4-mn2', 4, 'EASTER EGG', 'Coffee cup 7 of 9', 'By the lockbox. It was full at 9 and empty at 9 again, twelve hours later. Same place on the dial, very different cup.', 'On tap of the hidden cup', { kind: 'cup' }, { cup: 'ch7/f4/h' })
  ];
  function pin(n, lesson, claim, killer, tex, got) { return { n: n, lesson: lesson, claim: claim, killer: killer, tex_killer: tex, got: got }; }
  function m(k, id) { return function (s) { return s.missionDone(k, id, '7'); }; }
  function done(k) { return function (s) { return s.lessonDone(k, '7'); }; }
  var pins = [
    pin(46, 1, '6x ≡ 6y always lets you cancel the 6', 'on a 9-clock, 1 and 4 both give 6', '6\\cdot 4=24\\equiv 6\\pmod 9', m(1, 'M3')),
    pin(47, 2, 'The digit sum works for every divisor', '29 has digit sum 11 and 11 does not divide it', '29\\equiv 7\\pmod{11}', done(2)),
    pin(48, 3, 'aⁿ⁻¹ ≡ 1 for every n', 'on a 4-clock, 2 cubed is 0', '2^3=8\\equiv 0\\pmod 4', m(3, 'M2')),
    pin(49, 3, 'Passing Fermat’s test proves a number prime', '341 passes with base 2 and is 11 × 31', '341=11\\times 31', done(3)),
    pin(50, 4, 'A lock with a public key cannot be picked', '33 factors at a glance', '33=3\\times 11', done(4))
  ];

  var meta = [
    { k: 1, title: 'Clock Arithmetic', img: 'assets/art/ch7/f1-thumb.jpg', toy: 'CLOCK DIAL', job: 'Light and Horn' },
    { k: 2, title: 'Divisibility Tricks, Proved', img: 'assets/art/ch7/f2-thumb.jpg', toy: 'CLOCK DIAL digit machines', job: 'The Smudged Ticket' },
    { k: 3, title: 'Fermat’s Repeating Clock', img: 'assets/art/ch7/f3-thumb.jpg', toy: 'CLOCK DIAL cycle tracer', job: 'Day 2026' },
    { k: 4, title: 'A Secret Message for Iris', img: 'assets/art/ch7/f4-thumb.jpg', toy: 'CLOCK DIAL lockbox', job: 'Send “NET”' }
  ];
  g.TPF_STAGE_CH7 = { opening: opening, closing: closing, lessons: lessons, meta: meta, cards: cards, records: records, pins: pins };
})(window);
