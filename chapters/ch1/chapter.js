/* Chapter I overview */
(function (g) {
  'use strict';
  var TPF = g.TPF;
  var CREW = [
    ['avram.jpg', 'Avram', 'The apprentice. Blue hair, red long-sleeve, always one drumbeat from a new idea.', 480, 308],
    ['iris-default.jpg', 'Iris', 'Keeper of the Vault. Dry wit, a very large mallet, and a rare half-smile.', 480, 274],
    ['kit-lemma.jpg', 'Kit Lemma', 'Bench partner and slab-carrier. Proves things the careful way.', 480, 360],
    ['pattern-jumper.jpg', 'The Pattern-Jumper', 'A brass domino imp who leaps from "it worked three times" to "it always works."', 480, 360],
    ['zero-divider.jpg', 'The Zero-Divider', 'A cracked brass ring gremlin. Hates denominators; loves to sneak a zero in.', 480, 345],
    ['ouro.jpg', 'Ouro', 'A tail-chasing loop of a snake. Appears when an argument goes in circles.', 480, 375]
  ];
  function crew() {
    return '<section class="card crew" style="margin:16px 0"><div class="kicker">The crew</div><h2>Meet the Foundry</h2><div class="crew-grid">' + CREW.map(function (c) {
      return '<figure class="crew-card"><img src="../../assets/art/cast/' + c[0] + '" alt="' + TPF.esc(c[1]) + '" width="' + c[3] + '" height="' + c[4] + '" loading="lazy"><figcaption><b>' + TPF.esc(c[1]) + '</b><span class="small">' + TPF.esc(c[2]) + '</span></figcaption></figure>';
    }).join('') + '</div><figure class="crew-group"><img src="../../assets/art/cast/troublemakers-ch1-group.jpg" alt="The Chapter I troublemakers gathered in the sunlit workshop" width="480" height="360" loading="lazy"><figcaption class="small muted">The Chapter I troublemakers, sunlit workshop.</figcaption></figure></section>';
  }
  function draw() {
    var S = TPF.store, el = document.getElementById('chapter');
    el.innerHTML = '<section class="card indigo" style="margin:16px 0"><div class="kicker" style="color:#F6E7B0">Shelf I · Chapter I</div><h1 style="color:#fff">The Liar\'s Workshop</h1><p style="color:#dfe6f5">Contradiction &amp; Invariants. Patterns lie; only proof survives. Four lessons, four plates, one checkride.</p>' +
      '<p style="color:#dfe6f5"><b>' + S.lessonsDone() + ' of 4</b> plates vaulted · Scrap Heap pins <b>' + S.pins().length + ' of 6</b>' + (S.ridePassed('T3') ? ' · <span class="tag green">UNBREAKABLE ✓ (VAULT CERTIFIED)</span>' : '') + '</p></section>' +
      '<section class="grid c2 lesson-tiles">' + TPF.CH1.lessons.map(function (l) {
        var d = S.lessonDone(l.k), L = S.lesson(l.k), m = ['M1', 'M2', 'M3', 'M4'].filter(function (x) { return L.toy[x] && L.toy[x].done; }).length;
        return '<article class="card"><div class="row"><span class="tag ' + (d ? 'gold' : '') + '">' + (d ? 'THEOREM VAULTED' : 'Plate I.' + l.k) + '</span><span class="small muted">' + l.code + '</span></div><h3><a class="title-link" href="f' + l.k + '/">' + TPF.esc(l.title) + '</a></h3>' +
          '<p class="small">Plate: <i>' + TPF.esc(l.plate) + '</i><br>Toy: ' + TPF.esc(l.toy) + ' · ' + m + ' of 4 missions<br>Forge Job: ' + TPF.esc(l.field) + ' · ' + TPF.starsHTML(S.fieldStars(l.k)) + '</p>' +
          '<div class="row"><a class="btn primary" href="f' + l.k + '/#story">' + TPF.icon('story') + 'STORY</a><a class="btn" href="f' + l.k + '/#toy">' + TPF.icon('toy') + 'TOY</a><a class="btn" href="f' + l.k + '/#field">' + TPF.icon('forge') + 'Forge Job</a></div></article>';
      }).join('') + '</section>' +
      '<section class="card" style="margin:16px 0"><div class="row"><div style="margin-right:auto"><div class="kicker">Chapter I checkride</div><h2>IRIS ASKS</h2><p class="small">' + (TPF.req('ch1.ride.T1') ? 'Sketch is open.' : 'Opens when Lessons I.1–I.4 are vaulted (' + S.lessonsDone() + ' of 4).') + '</p></div><a class="btn gold" href="ride.html?from=ch1">' + TPF.icon('ride') + 'ENTER IRIS ASKS</a></div></section>' +
      crew() +
      '<section class="card"><div class="kicker">Chapter 0 · coming next</div><p class="small">Bench Check (nine calibration instruments) arrives in the next build. The hook is already wired: your progress here carries straight over.</p></section>';
  }
  TPF.ready(function () { draw(); TPF.restoreHere(); g.addEventListener('tpf:mode', draw); });
})(window);
