/* The Proof Foundry · Shelf I registry entry (M6a). Chapter I data, toys, Bench Demos and Assay stay in their M3/M4 files. */
(function (g) {
  'use strict';
  var TPF = g.TPF, DATA = g.TPF_STAGE_CH1;
  g.TPF_SHELVES['1'] = {
    id: '1', roman: 'I', title: 'The Liar’s Workshop', claim: DATA.opening.claim, data: DATA,
    lessons: [
      { k: 1, title: 'The Prime Machine Lies', toy: 'BREAK-IT SANDBOX · Prime Machine & Circle', job: 'The Stained-Glass Window' },
      { k: 2, title: 'Euclid’s Endless Primes', toy: 'EUCLID SCRUBBER', job: 'The Prime-Sieve Code Audit' },
      { k: 3, title: 'The Drowned Number', toy: 'DESCENT STRIP', job: 'The Rink Carpenter’s Brace & the √4 Test' },
      { k: 4, title: 'The Mutilated Chessboard', toy: 'BREAK-IT SANDBOX · Tiling', job: 'The Damaged Bathroom Floor' }
    ],
    /* Scrap Heap pins 1 to 6 are listed in vault-data.js; TPF.store.pins() says which are earned */
    get pins() { return (g.TPF_VAULT && g.TPF_VAULT.pins) || []; },
    get cards() { return (g.TPF_DECK && g.TPF_DECK.cards) || g.TPF_DECK || []; },
    get records() { return g.TPF_RECORDS || []; },
    closingDone: 'Chapter I is on the shelf.'
  };
  g.TPF_TOYS['1'] = g.TPF_STAGE_TOYS;
  g.TPF_BENCH['1'] = g.TPF_STAGE_BENCH;
  g.TPF_BENCH['1'].sync = function (k, b) { if (k === 2) b.d = b.step >= 2 ? 3 : 2; };
  g.TPF_ASSAYS['1'] = g.TPF_RIDE_DATA;
  void TPF;
})(window);
