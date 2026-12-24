/* M1 stage lesson preview (#/shelf/1/1); the Vault Hub is stage-hub.js. Real Chapter I art and lines; nothing here touches saved progress.
   {{PLAYER}} is replaced with the player's own name at render time. */
(function (S) {
  'use strict';
  var h = S.h, P = S.formatPlayerText;

  /* ---------- #/shelf/1/1 ---------- */
  var PANELS = [
    { img: 'assets/art/ch1/f1/p1.jpg',
      alt: '{{PLAYER}} enters a dusk forge-observatory with an empty round vault of nine brass shelves; Iris leans on the vault door beside a large hammer.',
      lines: [['console', '', 'SHELF I · THE LIAR’S WORKSHOP. Vault status: 0 of 9 shelves.'],
        ['iris', 'Iris', 'Nothing goes on a shelf until it can’t be broken.'],
        ['player', '{{PLAYER}}', 'And who does the breaking?'],
        ['iris', 'Iris', 'Guess.']] },
    { img: 'assets/art/ch1/f1/p2.jpg',
      alt: 'Kit wheels in a brass hand-cranked machine with the Pattern-Jumper perched on top; {{PLAYER}} looks sceptical.',
      lines: [['kit', 'Kit', 'Behold! Feed it any number, it prints a prime. Every time.'],
        ['player', '{{PLAYER}}', 'Every time, or every time you tried?'],
        ['kit', 'Kit', 'Is there a difference?']] },
    { img: 'assets/art/ch1/f1/p3.jpg',
      alt: '{{PLAYER}} cranks the machine as a long paper ribbon spills out; Kit counts outputs on his fingers.',
      lines: [['console', '', 'RULE: n² + n + 41. Outputs n = 0 to 39: prime, prime, prime. Forty in a row.'],
        ['kit', 'Kit', 'Forty! That’s basically forever.'],
        ['player', '{{PLAYER}}', 'Goalies stop forty straight and still lose the shootout.']] }
  ];
  var BENCH = [
    ['iris', 'Iris', 'Forty checks. Tell me exactly what they bought you.'],
    ['player', '{{PLAYER}}', 'Forty numbers that work.'],
    ['kit', 'Kit', 'Forty numbers and a very strong feeling.'],
    ['iris', 'Iris', 'A feeling doesn’t go on a shelf. A reason does.']
  ];
  var QUESTION = 'Forty primes in a row, n = 0 to 39. What has that proved?';
  var OPTIONS = [
    { id: 'all', text: 'Every output of the machine is prime.', no: 'Not yet: 40 checks say nothing about the next n.' },
    { id: 'forty', text: 'Those 40 inputs give primes. Nothing more yet.', ok: 'Stamped, {{PLAYER}}: 40 checks prove 40 cases.' },
    { id: 'div', text: '41 never divides any output.', no: 'Look again: at n = 0 the machine prints 41.' }
  ];
  function lineNode(l) {
    if (l[0] === 'console') return h('p', { 'class': 'line console', text: P(l[2]) });
    return h('p', { 'class': 'line ' + l[0] }, [h('span', { 'class': 'who', text: P(l[1]) }), P(l[2])]);
  }
  S.route('#/shelf/1/1', {
    label: 'Shelf I', kicker: 'Shelf I · The Liar’s Workshop', title: 'The Prime Machine Lies',
    render: function (body, view, redraw) {
      var i = Math.min(Math.max(view.panel || 0, 0), PANELS.length - 1), panel = PANELS[i];
      var picked = OPTIONS.filter(function (o) { return o.id === view.pick; })[0];
      var solved = !!(picked && picked.ok);
      var turn = function (d) { return function () { view.panel = i + d; redraw(); }; };
      var prev = h('button', { type: 'button', 'data-act': 'prev-panel', 'aria-label': 'Previous picture', text: '←', onclick: turn(-1) });
      var nextP = h('button', { type: 'button', 'data-act': 'next-panel', 'aria-label': 'Next picture', text: '→', onclick: turn(1) });
      prev.disabled = i === 0; nextP.disabled = i === PANELS.length - 1;

      var options = OPTIONS.map(function (o) {
        var mine = picked && picked.id === o.id;
        var b = h('button', {
          type: 'button', 'class': mine ? (o.ok ? 'ok' : 'no') : '', 'data-act': 'opt-' + o.id, 'aria-pressed': String(!!mine),
          text: (mine ? (o.ok ? '✓ ' : '✕ ') : '') + P(o.text),
          onclick: function () {
            if (solved) return;
            view.pick = o.id; redraw();
            if (o.ok) S.toast('Passed. Preview only: nothing is saved.');
          }
        });
        b.disabled = solved && !mine;
        return b;
      });

      /* from this picture to the end of the scene, then the bench talk */
      var talk = PANELS.slice(i).reduce(function (all, p) { return all.concat(p.lines); }, []).concat(BENCH).map(lineNode);
      talk.push(h('div', { 'class': 'formula' }, [h('span', { 'class': 'cap', text: 'The rule on the machine' }), h('div', { 'data-tex': 'n^2 + n + 41', 'data-display': true })]));
      talk.push(h('p', { 'class': 'line' }, ['One word to keep on the bench:']));
      talk.push(h('button', { type: 'button', 'class': 'term', 'data-act': 'term', 'data-opens': 'counterexample', onclick: function () { S.openModal('counterexample'); } },
        [S.icon('codex'), h('span', { text: 'Counterexample' })]));
      var sc = S.scroller(talk);

      body.appendChild(h('section', { 'class': 'play' }, [
        h('div', { 'class': 'artrow' }, [prev, h('img', { 'class': 'art', src: panel.img, alt: P(panel.alt), width: '528', height: '396' }), nextP]),
        h('div', { 'class': 'dots', role: 'img', 'aria-label': 'Picture ' + (i + 1) + ' of ' + PANELS.length },
          PANELS.map(function (_, k) { return h('i', { 'class': k === i ? 'on' : '' }); })),
        h('div', { 'class': 'check' }, [
          h('p', { 'class': 'kicker', text: 'Conceptual check' }),
          h('p', { 'class': 'q' + (picked ? (picked.ok ? ' ok' : ' no') : ''), 'aria-live': 'polite', text: P(picked ? (picked.ok || picked.no) : QUESTION) }),
          h('div', { 'class': 'options' }, options)
        ])
      ]));
      body.appendChild(h('aside', { 'class': 'panel', 'aria-label': 'Workshop talk' }, [
        h('div', { 'class': 'panel-head' }, [h('p', { 'class': 'kicker', text: 'Workshop talk · ' + (i + 1) + ' of ' + PANELS.length })]),
        sc.node
      ]));

      if (solved) S.board({ mode: 'next', text: 'Correct. Open the plate that shows why it matters.', onNext: function () { S.openModal('counterexample'); } });
      else S.board({ mode: 'action', text: picked ? 'Try another answer, {{PLAYER}}.' : 'Tap what the 40 checks really prove, {{PLAYER}}.' });

      /* runs after layout: a new screen or picture starts at the top */
      return function (keep) { sc.box.scrollTop = view.shown === i ? keep : 0; view.shown = i; sc.update(); };
    }
  });

  /* ---------- CODEX plate pop-up ---------- */
  function para(t) { return h('p', { text: P(t) }); }
  function formula(t) { return h('div', { 'class': 'formula' }, [h('div', { 'data-tex': t, 'data-display': true })]); }
  S.modal('counterexample', {
    label: 'CODEX plate', kicker: 'CODEX · Vaulted plate preview', title: 'One Counterexample Breaks It',
    render: function (cols) {
      cols.appendChild(h('div', {}, [
        h('h3', { text: 'The plate' }),
        para('A claim about every n is false as soon as one n breaks it.'),
        para('The claim on the bench: this is prime for every whole number n from 0 up.'),
        formula('n^2 + n + 41'),
        h('p', { 'class': 'irisnote' }, [h('b', { text: 'Iris: ' }), P('One break beats forty passes, {{PLAYER}}.')])
      ]));
      cols.appendChild(h('div', {}, [
        h('h3', { text: 'The break, at n = 40' }),
        para('Group the first two terms:'),
        formula('n^2 + n + 41 = n(n+1) + 41'),
        para('Put in 40 and a second 41 appears:'),
        formula('40\\cdot 41 + 41 = 41 \\cdot 41 = 1681'),
        para('1681 is 41 × 41, so it is not prime. The claim is false.')
      ]));
    }
  });

})(window.TPFStage);
