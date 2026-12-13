/* The Proof Foundry · single KaTeX helper (vendored, offline). Renders every [data-tex]; add data-display for display mode. */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  function renderEl(el) {
    var tex = el.getAttribute('data-tex');
    if (tex == null || el.getAttribute('data-texr') === tex) return;
    if (!g.katex) { el.textContent = tex; return; }
    g.katex.render(tex, el, { throwOnError: false, displayMode: el.hasAttribute('data-display'), strict: 'ignore', output: 'html' });
    el.setAttribute('data-texr', tex);
  }
  function render(root) {
    root = root || document.body; if (!root) return;
    if (root.nodeType === 1 && root.hasAttribute && root.hasAttribute('data-tex')) renderEl(root);
    var list = root.querySelectorAll ? root.querySelectorAll('[data-tex]') : [];
    for (var i = 0; i < list.length; i++) renderEl(list[i]);
  }
  var pending = false;
  function schedule() { if (pending) return; pending = true; Promise.resolve().then(function () { pending = false; render(document.body); }); }
  TPF.math = { render: render, tex: function (t, display) { return '<span data-tex="' + TPF.esc(t) + '"' + (display ? ' data-display' : '') + '></span>'; } };
  function watch() { if (!document.body) return; new MutationObserver(function (ms) { for (var i = 0; i < ms.length; i++) { if (ms[i].addedNodes.length || ms[i].type === 'attributes') { schedule(); return; } } }).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-tex'] }); schedule(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
})(window);
