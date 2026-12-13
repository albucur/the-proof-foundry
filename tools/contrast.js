/* The Proof Foundry · WCAG AA text-contrast audit used by tools/test_v1.py (page.evaluate(src)).
   For every visible text node: text colour vs. the nearest painted background (gradients: worst case over their stops).
   AA = 4.5:1 for normal text, 3:1 for large text (>= 24px, or >= 18.66px bold). Disabled controls are exempt (WCAG inactive components). */
(function () {
  function parse(c) { var m = /rgba?\(([^)]+)\)/.exec(c); if (!m) return null; var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return { r: p[0], g: p[1], b: p[2], a: p.length > 3 ? p[3] : 1 }; }
  function blend(top, bot) { var a = top.a + bot.a * (1 - top.a); if (a === 0) return { r: 0, g: 0, b: 0, a: 0 }; return { r: (top.r * top.a + bot.r * bot.a * (1 - top.a)) / a, g: (top.g * top.a + bot.g * bot.a * (1 - top.a)) / a, b: (top.b * top.a + bot.b * bot.a * (1 - top.a)) / a, a: a }; }
  function lum(c) { function f(v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b); }
  function ratio(a, b) { var l1 = lum(a), l2 = lum(b); if (l1 < l2) { var t = l1; l1 = l2; l2 = t; } return (l1 + 0.05) / (l2 + 0.05); }
  var page = parse(getComputedStyle(document.body).backgroundColor) || { r: 7, g: 12, b: 34, a: 1 }; if (page.a < 1) page = { r: 7, g: 12, b: 34, a: 1 };
  function bgOptions(el) { /* list of candidate backgrounds (one per gradient stop) under el */
    var layers = [], n = el;
    while (n && n.nodeType === 1) {
      var cs = getComputedStyle(n), bc = parse(cs.backgroundColor), bi = cs.backgroundImage;
      if (bi && bi !== 'none') { var cols = (bi.match(/rgba?\([^)]+\)/g) || []).map(parse).filter(Boolean); if (cols.length) { layers.push({ opts: cols }); if (cols.every(function (c) { return c.a >= 0.98; })) break; } }
      if (bc && bc.a > 0) { layers.push({ opts: [bc] }); if (bc.a >= 0.98) break; }
      n = n.parentElement;
    }
    var out = [page];
    for (var i = layers.length - 1; i >= 0; i--) { var nxt = []; out.forEach(function (base) { layers[i].opts.forEach(function (o) { nxt.push(blend(o, base)); }); }); out = nxt; }
    return out;
  }
  var bad = [], n = 0, walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  var seen = new Set();
  while (walker.nextNode()) {
    var t = walker.currentNode; if (!/\S/.test(t.nodeValue)) continue; var el = t.parentElement; if (!el || seen.has(el)) continue; seen.add(el);
    if (el.closest('svg, script, style, [hidden], [disabled], .sr, .katex-mathml')) continue;
    var cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden') continue;
    var r = el.getBoundingClientRect(); if (!r.width || !r.height) continue;
    var op = 1, q = el; while (q && q.nodeType === 1) { op *= +getComputedStyle(q).opacity; q = q.parentElement; } if (op < 0.98) continue;
    var fg = parse(cs.color); if (!fg) continue;
    var size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight, 10) >= 700, large = size >= 24 || (size >= 18.66 && bold);
    var need = large ? 3 : 4.5, worst = 99;
    bgOptions(el).forEach(function (bg) { var f = fg.a < 1 ? blend(fg, bg) : fg; var rr = ratio(f, bg); if (rr < worst) worst = rr; });
    n++;
    if (worst < need) bad.push((el.id ? '#' + el.id : el.tagName.toLowerCase() + '.' + String(el.className && el.className.baseVal != null ? el.className.baseVal : el.className).split(' ')[0]) + ' ' + worst.toFixed(2) + ' < ' + need + ' "' + (t.nodeValue || '').trim().slice(0, 28) + '"');
  }
  return { checked: n, bad: bad };
})()
