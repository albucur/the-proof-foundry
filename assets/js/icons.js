/* The Proof Foundry · icon set (build v1.1). Simple stroke icons drawn here, inline SVG, currentColor, zero external requests.
   One icon per concept; every tab, hub button and nav button calls TPF.icon(name) so the same idea always looks the same. */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var P = {
    story: '<rect x="3" y="4.5" width="18" height="15" rx="2.5"/><circle cx="9" cy="10" r="1.7"/><path d="M21 16l-5-5.2L7 19.5"/>',
    toy: '<path d="M7.5 8h9a4.5 4.5 0 0 1 4.4 5.4l-.6 3a2.6 2.6 0 0 1-4.4 1.3L14.3 16H9.7l-1.6 1.7a2.6 2.6 0 0 1-4.4-1.3l-.6-3A4.5 4.5 0 0 1 7.5 8z"/><path d="M8 10.8v3.4M6.3 12.5h3.4"/><path d="M15.6 11.6h.01M17.6 13.4h.01"/>',
    codex: '<path d="M4.5 5A2 2 0 0 1 6.5 3H19.5v15.5H6.5a2 2 0 0 0-2 2z"/><path d="M4.5 20.5A2 2 0 0 0 6.5 22H19.5v-3.5"/><path d="M9 7.5h6.5M9 11h4.5"/>',
    forge: '<path d="M3 8h13.5a4 4 0 0 1-4 4.2H11v3h3.5v3.3H7v-3.3h2.5v-3H8.2A5.2 5.2 0 0 1 3 8z"/><path d="M16.5 8H21v2.2h-4"/>',
    log: '<path d="M9 6.5h12M9 12h12M9 17.5h12"/><path d="M4 6.5h.01M4 12h.01M4 17.5h.01"/>',
    ride: '<rect x="5.5" y="4.5" width="13" height="17" rx="2.2"/><path d="M9 4.5V3.2h6v1.3"/><path d="M9 13.2l2.2 2.2 4-4.4"/>',
    vault: '<rect x="3" y="4" width="18" height="16" rx="2.4"/><circle cx="12" cy="12" r="4"/><path d="M12 9.2v5.6M9.2 12h5.6"/><path d="M6 20v1.5M18 20v1.5"/>',
    notes: '<path d="M5 3.5h14v11.8L13.3 21H5z"/><path d="M13 21v-5.7h6"/><path d="M8.5 8h7M8.5 11.5h4"/>',
    save: '<path d="M5 3.5h11.5L20 7v13.5H5z"/><path d="M8 3.5v5.2h7V3.5"/><path d="M8 20.5v-6.5h8v6.5"/>',
    demo: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    back: '<path d="M19 12H5.5M11.5 5.8L5.3 12l6.2 6.2"/>',
    next: '<path d="M5 12h13.5M12.5 5.8l6.2 6.2-6.2 6.2"/>',
    cog: '<circle cx="12" cy="12" r="3.2"/><path d="M12 2.8v2.6M12 18.6v2.6M2.8 12h2.6M18.6 12h2.6M5.5 5.5l1.8 1.8M16.7 16.7l1.8 1.8M18.5 5.5l-1.8 1.8M7.3 16.7l-1.8 1.8"/>',
    circle: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v17M3.5 12h17"/>',
    sketch: '<path d="M4 20l1-4.3L16.2 4.5a1.8 1.8 0 0 1 2.6 0l.7.7a1.8 1.8 0 0 1 0 2.6L8.3 19z"/><path d="M14.5 6.2l3.3 3.3"/>',
    bench: '<path d="M14.8 3.8a4.6 4.6 0 0 0-4.3 6.2L3.8 16.7a2 2 0 0 0 0 2.8l.7.7a2 2 0 0 0 2.8 0L14 13.5a4.6 4.6 0 0 0 6.2-4.3l-2.9 2.9-2.5-.6-.6-2.5z"/>',
    theorem: '<path d="M18 5H6.5l6 7-6 7H18"/>',
    book: '<path d="M6 3.5h12v17.2l-6-4.2-6 4.2z"/>',
    lock: '<rect x="5.5" y="10.5" width="13" height="10" rx="2"/><path d="M8.5 10.5V7.5a3.5 3.5 0 0 1 7 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>'
  };
  TPF.ICONS = P;
  /* TPF.icon('toy') -> inline SVG string; decorative (aria-hidden) because the label next to it names the concept */
  TPF.icon = function (name, cls) {
    var d = P[name]; if (!d) return '';
    return '<svg class="ic ic-' + name + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true" focusable="false" data-icon="' + name + '">' + d + '</svg>';
  };
  /* TPF.ib('toy', 'TOY') -> icon + label, for buttons and tabs */
  TPF.ib = function (name, label) { return TPF.icon(name) + '<span class="lbl">' + label + '</span>'; };
})(window);
