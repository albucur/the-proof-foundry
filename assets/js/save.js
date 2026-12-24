/* The Proof Foundry · save codes: TPF1.<base64url JSON>.<6-hex CRC-32> */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var T = (function () { var t = [], c; for (var n = 0; n < 256; n++) { c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(str) { var bytes = new TextEncoder().encode(str), c = 0xFFFFFFFF; for (var i = 0; i < bytes.length; i++) c = T[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function crc6(str) { return ('00000' + (crc32(str) & 0xFFFFFF).toString(16)).slice(-6); }
  function b64u(str) { var bin = ''; new TextEncoder().encode(str).forEach(function (b) { bin += String.fromCharCode(b); }); return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function unb64u(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; var bin = atob(s), arr = new Uint8Array(bin.length); for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i); return new TextDecoder().decode(arr); }
  function encode(d) { var json = JSON.stringify(d); var body = b64u(json); return 'TPF1.' + body + '.' + crc6(body); }
  function decode(code) {
    code = String(code || '').replace(/\s+/g, '');
    var m = /^TPF1\.([A-Za-z0-9_-]+)\.([0-9a-f]{6})$/.exec(code);
    if (!m) throw new Error('That does not look like a Foundry save code (it should start with TPF1.).');
    if (crc6(m[1]) !== m[2]) throw new Error('Checksum mismatch: the code was cut or changed. Copy it again in full.');
    var d = JSON.parse(unb64u(m[1]));
    if (!d || d.v !== 1) throw new Error('Unknown save version.');
    return TPF.normSave ? TPF.normSave(d) : d;
  }
  /* Merge keeps the best of both saves (never loses progress). */
  function merge(a, b) {
    a = TPF.normSave(a); b = TPF.normSave(b); var o = TPF.normSave(JSON.parse(JSON.stringify(a)));
    function lessons(A0, B0, O0) {
      var fs = {}; Object.keys(A0).concat(Object.keys(B0)).forEach(function (k) { if (/^f[0-9]+$/.test(k)) fs[k] = 1; });
      Object.keys(fs).forEach(function (f) {
        var A = A0[f] || { toy: {} }, B = B0[f] || { toy: {} }, O = O0[f] = O0[f] || { toy: {} };
        O.story = Math.max(A.story || 0, B.story || 0); O.field = Math.max(A.field || 0, B.field || 0);
        var ids = {}; Object.keys(A.toy || {}).concat(Object.keys(B.toy || {})).forEach(function (k) { ids[k] = 1; });
        Object.keys(ids).forEach(function (id) {
          var x = (A.toy || {})[id] || {}, y = (B.toy || {})[id] || {}, z = {};
          z.done = !!(x.done || y.done); z.stars = Math.max(x.stars || 0, y.stars || 0);
          var mv = [x.moves, y.moves].filter(function (v) { return v != null; }); if (mv.length) z.moves = Math.min.apply(null, mv);
          O.toy[id] = z;
        });
      });
    }
    function rides(A0, B0, O0) {
      var rk = {}; Object.keys(A0).concat(Object.keys(B0)).forEach(function (k) { rk[k] = 1; });
      Object.keys(rk).forEach(function (t) {
        var x = A0[t] || {}, y = B0[t] || {};
        O0[t] = { passed: !!(x.passed || y.passed), perfect: !!(x.perfect || y.perfect), best: Math.max(x.best || 0, y.best || 0), runs: Math.max(x.runs || 0, y.runs || 0), at: Math.max(x.at || 0, y.at || 0) };
      });
    }
    lessons(a.ch1, b.ch1, o.ch1);
    rides(a.ride, b.ride, o.ride);
    var shelves = {}; Object.keys(a).concat(Object.keys(b)).forEach(function (k) { if (/^ch([0-9]+|F)$/.test(k) && k !== 'ch1') shelves[k] = 1; });
    Object.keys(shelves).forEach(function (k) {
      var A = a[k] || { ride: {} }, B = b[k] || { ride: {} }, O = o[k] = o[k] || { ride: {} };
      lessons(A, B, O); O.ride = O.ride || {}; rides(A.ride || {}, B.ride || {}, O.ride);
    });
    o.cups = Array.from(new Set(a.cups.concat(b.cups)));
    o.book = !!(a.book || b.book);
    o.updated = Date.now();
    return o;
  }
  TPF.save = { encode: encode, decode: decode, merge: merge, crc32: crc32, crc6: crc6 };
})(window);
