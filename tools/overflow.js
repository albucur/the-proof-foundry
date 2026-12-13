/* The Proof Foundry · in-page layout audit used by tools/test_v1.py (page.evaluate(src)).
   Returns horizontal overflow, under-44px touch targets, broken images and KaTeX errors for the current page. */
(function audit() {
  var de = document.documentElement, vw = de.clientWidth;
  var overflow = Math.max(0, de.scrollWidth - vw, document.body.scrollWidth - vw);
  var wide = [];
  if (overflow) document.querySelectorAll('body *').forEach(function (e) {
    var r = e.getBoundingClientRect(); if (r.width && r.right > vw + 1 && wide.length < 5) wide.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className).split(' ')[0]) + ' right=' + Math.round(r.right));
  });
  function visible(e) { if (e.closest('[hidden], svg')) return false; var s = getComputedStyle(e); if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity === 0) return false; var r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0; }
  var small = [];
  document.querySelectorAll('a[href], button, input:not([type=hidden]), select, textarea, summary, [role=button], [role=switch], [role=tab]').forEach(function (e) {
    if (!visible(e)) return;
    if (e.tagName === 'A' && !/\b(btn|chip|tile|dot|brand|card)\b/.test(e.className) && e.closest('p, li, td, .prose, .small')) return; /* inline prose link */
    var r = e.getBoundingClientRect(), m = Math.min(r.width, r.height);
    if (e.classList.contains('dot') ? (r.height < 44 - 0.5 || r.width < 30) : m < 44 - 0.5) small.push((e.id ? '#' + e.id : e.tagName.toLowerCase() + '.' + String(e.className).split(' ').join('.')) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' "' + (e.textContent || '').trim().slice(0, 24) + '"');
  });
  var broken = [];
  document.querySelectorAll('img').forEach(function (i) { if (i.loading === 'lazy' && !i.complete) return; if (i.complete && i.naturalWidth === 0) broken.push(i.getAttribute('src')); });
  return { overflow: overflow, wide: wide, small: small, broken: broken, katex: document.querySelectorAll('.katex-error').length, title: document.title };
})()
