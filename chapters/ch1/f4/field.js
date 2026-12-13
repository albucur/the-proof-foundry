/* Lesson I.4 · Forge Job · The Damaged Bathroom Floor (no multiple choice: counts, board taps, stamps, sentence tiles) */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  var MAPS = { A: ['1,1', '6,6'], B: ['1,1', '1,6'], C: ['1,2', '2,1', '5,5', '6,6'] };
  function board(map, tapId) {
    var s = '<svg viewBox="0 0 196 196" width="196" height="196" role="img" aria-label="6 by 6 floor, map ' + map + '"' + (tapId ? ' data-board="' + tapId + '" style="touch-action:none;cursor:pointer"' : '') + '>';
    for (var r = 1; r <= 6; r++) for (var c = 1; c <= 6; c++) { var k = r + ',' + c, gone = MAPS[map].indexOf(k) >= 0; s += '<rect data-cell="' + k + '" x="' + (2 + (c - 1) * 32) + '" y="' + (2 + (r - 1) * 32) + '" width="32" height="32" fill="' + (gone ? '#FAF6EE' : ((r + c) % 2 === 0 ? '#22355C' : '#F2EBD9')) + '" stroke="#B8860B" stroke-width="1.2"' + (gone ? ' stroke-dasharray="3 3"' : '') + '/>'; if (gone) s += '<path d="M' + (8 + (c - 1) * 32) + ' ' + (8 + (r - 1) * 32) + 'l20 20m0 -20l-20 20" stroke="#B3261E" stroke-width="2"/>'; }
    return s + '</svg>';
  }
  function stamp(id, map) {
    var v = null, wrap = null;
    return {
      id: id,
      mount: function (c) { wrap = document.createElement('div'); wrap.className = 'row'; wrap.innerHTML = '<span class="kicker">Stamp map ' + map + '</span><button type="button" class="chip" data-st="tileable">TILEABLE</button><button type="button" class="chip" data-st="impossible">IMPOSSIBLE</button>'; c.appendChild(wrap); wrap.addEventListener('click', function (e) { var b = e.target.closest('[data-st]'); if (b) this.set(b.getAttribute('data-st')); }.bind(this)); },
      get: function () { return v; }, set: function (x) { v = x; if (wrap) wrap.querySelectorAll('[data-st]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-st') === v); }); },
      ok: function () { return v === (map === 'B' ? 'tileable' : 'impossible'); }
    };
  }
  var trapped = { id: 'f4_trap', v: null, el: null,
    mount: function (c) { var d = document.createElement('div'); d.innerHTML = '<div class="kicker">Map C · tap the tile that is cut off from every neighbour</div>' + board('C', 'f4_trap') + '<div class="small" id="f4-trap-v">tapped: none</div>'; c.appendChild(d); this.el = d; var self = this; d.querySelector('svg').addEventListener('click', function (e) { var r = e.target.closest('[data-cell]'); if (r) self.set(r.getAttribute('data-cell')); }); },
    get: function () { return this.v; }, set: function (k) { this.v = k; if (this.el) { this.el.querySelector('#f4-trap-v').textContent = 'tapped: (' + k + ')'; this.el.querySelectorAll('[data-cell]').forEach(function (r) { r.setAttribute('stroke-width', r.getAttribute('data-cell') === k ? '5' : '1.2'); r.setAttribute('stroke', r.getAttribute('data-cell') === k ? '#D4A017' : '#B8860B'); }); } },
    ok: function () { return this.v === '1,1'; } };
  var sA = stamp('f4_va', 'A'), sB = stamp('f4_vb', 'B'), sC = stamp('f4_vc', 'C');
  var BANK = [{ id: 'a', t: 'Unbalanced colours prove a tiling is impossible;' }, { id: 'b', t: 'balanced colours don\'t prove one exists.' }, { id: 'x1', t: 'Balanced colours guarantee a tiling;' }, { id: 'x2', t: 'colours never matter.' }];
  g.TPF_FIELDDEF = {
    visual: function (el) { el.innerHTML = '<div class="row" style="justify-content:center;gap:18px">' + ['A', 'B', 'C'].map(function (m) { return '<figure style="margin:0;text-align:center">' + board(m) + '<figcaption class="small">Map ' + m + '</figcaption></figure>'; }).join('') + '</div><p class="small center muted">Dark squares: (row + column) even. Panels are 1×2 and cost 14 USD each.</p>'; },
    tasks: [
      { n: '1', inputs: [{ id: 'f4_ad', label: 'Map A dark', answer: 16 }, { id: 'f4_al', label: 'Map A light', answer: 18 }], custom: sA },
      { n: '2', inputs: [{ id: 'f4_bp', label: 'Panels needed', answer: 17 }, { id: 'f4_bc', label: 'Cost', unit: 'USD', answer: 238 }], custom: sB },
      { n: '3', inputs: [{ id: 'f4_cd', label: 'Map C dark', answer: 16 }, { id: 'f4_cl', label: 'Map C light', answer: 16 }], custom: { id: 'f4_c_combo', mount: function (c) { sC.mount(c); trapped.mount(c); }, get: function () { return [sC.get(), trapped.get()]; }, set: function (v) { sC.set(v[0]); trapped.set(v[1]); }, ok: function () { return sC.ok() && trapped.ok(); } } },
      { n: '4', tiles: { id: 'f4_why', bank: BANK, answer: ['a', 'b'], seed: 8 } }
    ],
    stars: [['f4_va', 'f4_vb'], ['f4_ad', 'f4_al', 'f4_bp', 'f4_bc'], ['f4_cd', 'f4_cl', 'f4_c_combo', 'f4_why']],
    labels: { f4_va: 'Map A verdict', f4_vb: 'Map B verdict', f4_ad: 'Map A dark', f4_al: 'Map A light', f4_bp: 'panels', f4_bc: 'cost', f4_cd: 'Map C dark', f4_cl: 'Map C light', f4_c_combo: 'Map C verdict + trapped tile', f4_why: 'sentence' },
    hint: 'Count dark and light first; then look for a tile with no free neighbour.'
  };
  g.TPF_QZ = g.TPF_QZ || {};
  g.TPF_QZ.field = { answers: { f4_ad: 16, f4_al: 18, f4_va: 'impossible', f4_bp: 17, f4_bc: 238, f4_vb: 'tileable', f4_cd: 16, f4_cl: 16, f4_c_combo: ['impossible', '1,1'], f4_why: ['a', 'b'] } };
})(window);
