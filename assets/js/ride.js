/* IRIS ASKS · Chapter I checkride engine. 9 formats: tools, commit, bug, plan, mc, argue, break, illegal, proof_strip.
   100 fuel per run; each hint costs 25 and caps that item's credit at 0.5. The Book stays CLOAKED until a perfect Theorem run. */
(function (g) {
  'use strict';
  var TPF = g.TPF, D = g.TPF_RIDE_DATA, C = g.TPF_RIDE_CONFIG;
  var FMT = { tools: 'TOOLS', commit: 'COMMIT', bug: 'FIND THE BUG', plan: 'PLAN', mc: 'PICK ONE', argue: 'ARGUE', 'break': 'BREAK IT', illegal: 'SPOT THE ILLEGAL STEP', proof_strip: 'PROOF STRIP' };
  var run = null, el = null, tier = 'T1';
  function open(t) { return TPF.req('ch1.ride.' + t); }
  function pool(t) { return D.ITEMS.filter(function (i) { return i.tier === t; }); }
  function start(t, seed, o) {
    o = o || {}; tier = t; if (!open(t)) { drawLocked(t); return null; }
    seed = seed == null ? (Date.now() % 100000) : seed;
    var R = D.rng(seed + 17), cfg = C.tiers[t];
    var items = D.shuffle(pool(t), R).slice(0, cfg.draw).map(function (it, i) { return D.inst(it, seed * 10 + i); });
    run = { tier: t, seed: seed, items: items, i: 0, fuel: C.fuel, credits: [], hinted: {}, resp: {}, submitted: false, result: null, phase: 'splash' };
    var go = function () { run.phase = 'item'; drawItem(); };
    if (o.splash === false) go(); else { drawIntro(); TPF.splash({ depth: cfg.depth, ms: C.splashMs, title: cfg.name }).then(function () { if (run && run.phase === 'splash') go(); }); }
    return state();
  }
  function cur() { return run && run.items[run.i]; }
  function state() { if (!run) return { tier: tier, phase: 'idle' }; var o = cur(); return { tier: run.tier, seed: run.seed, phase: run.phase, index: run.i, count: run.items.length, fuel: run.fuel, credits: run.credits.slice(), item: o ? { id: o.id, fmt: o.fmt } : null, submitted: run.submitted, resp: run.resp, result: run.result, ids: run.items.map(function (x) { return x.id; }) }; }
  function hint() {
    var o = cur(); if (!o || run.submitted || run.hinted[run.i] || run.fuel < C.hintCost) return false;
    run.fuel -= C.hintCost; run.hinted[run.i] = true;
    var h = el.querySelector('#ride-hint'); if (h) { h.hidden = false; h.innerHTML = '<b>Hint (−' + C.hintCost + ' fuel, credit capped at ' + C.hintCap + '):</b> ' + TPF.esc(o.hint); }
    var f = el.querySelector('#ride-fuel'); if (f) f.innerHTML = fuelHTML();
    return true;
  }
  function submit() {
    var o = cur(); if (!o || run.submitted) return null;
    var gr = D.grade(o, run.resp), credit = gr.ok ? 1 : (gr.partial ? 0 : 0);
    if (run.hinted[run.i]) credit = Math.min(credit, C.hintCap);
    run.credits[run.i] = credit; run.submitted = true;
    var fb = el.querySelector('#ride-fb');
    var trap = '';
    if (o.fmt === 'mc' && run.resp.choice != null && !gr.ok) { var op = o.options[run.resp.choice]; trap = op.trap ? '<b>' + TPF.esc(op.trap) + ' trap.</b> ' + TPF.esc(op.why) + ' ' : ''; }
    if (o.fmt === 'break' && !gr.ok && run.resp.n != null && run.resp.n !== '') trap = breakNote(o, Number(run.resp.n)) + ' ';
    fb.className = 'feedback ' + (gr.ok ? 'ok' : 'bad'); fb.hidden = false;
    fb.innerHTML = (gr.ok ? '<b>Correct.</b> ' : '<b>Not this time.</b> ' + trap) + o.explain + (run.hinted[run.i] && gr.ok ? ' <span class="small">(credit 0.5: hint used)</span>' : '');
    el.querySelectorAll('.ride-item button:not(#ride-next), .ride-item input').forEach(function (b) { b.disabled = true; });
    var nx = el.querySelector('#ride-next'); nx.hidden = false; el.querySelector('#ride-submit').hidden = true; el.querySelector('#ride-hint-b').hidden = true;
    TPF.math.render(fb);
    return { ok: gr.ok, credit: credit };
  }
  function next() {
    if (!run || !run.submitted) return false;
    run.i++; run.resp = {}; run.submitted = false;
    if (run.i >= run.items.length) finish(); else drawItem();
    return true;
  }
  function finish() {
    var cfg = C.tiers[run.tier], score = run.credits.reduce(function (a, b) { return a + b; }, 0);
    var passed = score >= cfg.pass, perfect = score === cfg.draw && !Object.keys(run.hinted).length;
    run.result = { score: score, passed: passed, perfect: perfect, of: cfg.draw };
    run.phase = 'result';
    TPF.store.rideResult(run.tier, run.result);
    drawResult();
  }
  /* ---------- rendering ---------- */
  function fuelHTML() { return '<span class="fuel"><span class="fuel-bar" style="width:' + run.fuel + '%"></span></span> <b>' + run.fuel + '</b> fuel'; }
  function tierTabs() {
    return '<nav class="ride-tiers" aria-label="Checkride tiers">' + C.order.map(function (t) {
      var cfg = C.tiers[t], ok = open(t), cl = cfg.cloaked && !ok, r = TPF.store.ride(t);
      return '<button type="button" class="btn' + (t === tier ? ' primary' : '') + (ok ? '' : ' locked') + '" data-tier="' + t + '">' + TPF.icon(cl ? 'lock' : ({ T1: 'sketch', T2: 'bench', T3: 'theorem', T4: 'book' })[t]) + (cl ? '▒▒▒ ▒▒▒▒ · CLOAKED' : cfg.name) + (r.passed ? ' ✓' : '') + '</button>';
    }).join('') + '</nav>';
  }
  function shell(inner) {
    el.innerHTML = '<div class="ride-head"><div><div class="kicker">IRIS ASKS · Chapter I checkride</div><h1>' + TPF.esc(C.tiers[tier].name) + (C.tiers[tier].cloaked ? ' <span class="tag gold">CLOAKED TIER</span>' : '') + '</h1></div><img class="iris-exam" src="../../assets/art/cast/iris-examiner.jpg" alt="Iris in her examiner look: glasses low, hair pinned up, brass clipboard" width="480" height="620"></div>' + tierTabs() + '<div id="ride-main">' + inner + '</div>';
    el.querySelectorAll('[data-tier]').forEach(function (b) { b.onclick = function () { tier = b.getAttribute('data-tier'); run = null; drawHome(); }; });
  }
  function drawLocked(t) { tier = t; var cfg = C.tiers[t]; shell('<section class="card"><p>' + (cfg.cloaked ? 'This tier is <b>CLOAKED</b>. Something sealed waits behind a perfect Theorem run (3 of 3, no hints).' : '<b>Locked.</b> ' + TPF.esc(TPF.REQ['ch1.ride.' + t].label) + '.') + '</p></section>'); }
  function drawHome() {
    if (!open(tier)) return drawLocked(tier);
    var cfg = C.tiers[tier], r = TPF.store.ride(tier);
    shell('<section class="card ride-intro"><p class="zone">' + TPF.esc(cfg.zone) + (tier === 'T4' ? ' · Uncle Paul keeps The Book' : '') + '</p><p>' + cfg.draw + ' questions drawn from a pool of ' + pool(tier).length + '. Pass with <b>' + cfg.pass + ' of ' + cfg.draw + '</b>. You start with <b>' + C.fuel + ' fuel</b>; each hint burns ' + C.hintCost + ' and caps that question at half credit.</p>' +
      (r.runs ? '<p class="small">Best so far: ' + r.best + ' / ' + cfg.draw + (r.passed ? ' · <span class="tag green">PASSED</span>' : '') + (r.perfect ? ' <span class="tag gold">PERFECT</span>' : '') + '</p>' : '') +
      '<p class="small muted">Iris: “I don\'t grade effort. I grade whether it breaks.”</p><button class="btn gold" type="button" id="ride-begin">' + TPF.icon('ride') + 'BEGIN ' + cfg.name.toUpperCase() + '</button></section>');
    el.querySelector('#ride-begin').onclick = function () { start(tier); };
  }
  function drawIntro() { shell('<section class="card"><p>Iris adjusts her glasses…</p></section>'); }
  function linesHTML(o, cls) { return '<div class="ride-lines" role="group">' + o.lines.map(function (l, i) { return '<button type="button" class="chip line' + (run.resp.line === i ? ' on' : '') + '" data-line="' + i + '"><span class="ln">' + (i + 1) + '</span> ' + l + '</button>'; }).join('') + '</div>'; }
  function fieldsHTML(o) { return (o.fields || []).length ? '<div class="ride-fields">' + o.fields.map(function (f, i) { return '<label class="field-in"><span>' + f.label + '</span><input type="text" inputmode="decimal" class="num" data-field="' + i + '" autocomplete="off" aria-label="answer ' + (i + 1) + '"></label>'; }).join('') + '</div><div id="ride-keypad"></div>' : ''; }
  function body(o) {
    switch (o.fmt) {
      case 'break': return '<div class="row"><label class="field-in"><span>' + (o.ev === 'mersenne' ? 'p' : 'n') + ' =</span><input type="text" inputmode="numeric" class="num" data-field="n" aria-label="breaking value"></label><button class="btn" type="button" id="ride-try">TRY IT</button><span id="ride-try-out" class="small"></span></div><div id="ride-keypad"></div>' +
        (o.reason ? '<div class="kicker">Why did it fail exactly there?</div><div class="ride-opts">' + o.reason.map(function (x, i) { return '<button type="button" class="chip opt" data-reason="' + i + '">' + TPF.esc(x.t) + '</button>'; }).join('') + '</div>' : '');
      case 'commit': return '<p class="small muted">Commit first. The reveal comes after.</p>' + fieldsHTML(o);
      case 'mc': return '<div class="ride-opts">' + o.options.map(function (x, i) { return '<button type="button" class="chip opt" data-choice="' + i + '">' + TPF.esc(x.t) + '</button>'; }).join('') + '</div>';
      case 'bug': case 'illegal': return '<div class="kicker">Tap the line</div>' + linesHTML(o) + fieldsHTML(o);
      case 'tools': return '<div class="ride-opts">' + o.tools.map(function (x, i) { return '<button type="button" class="chip opt" data-tool="' + i + '" aria-pressed="false">' + TPF.esc(x.t) + '</button>'; }).join('') + '</div>';
      case 'plan': return '<p class="small muted">Drag a step to a new place, or use the arrows.</p><ol class="plan-list" id="plan-list"></ol>';
      case 'argue': return o.stages.map(function (s, si) { return '<div class="argue-stage" data-stage="' + si + '"' + (si > 0 ? ' hidden' : '') + '><p><b>' + (si ? 'Pushback · ' : '') + '</b>' + TPF.esc(s.q) + '</p><div class="ride-opts">' + s.options.map(function (x, i) { return '<button type="button" class="chip opt" data-arg="' + si + ':' + i + '">' + TPF.esc(x.t) + '</button>'; }).join('') + '</div></div>'; }).join('');
      case 'proof_strip': return '<div class="grid c2"><div><div class="kicker">Strip bank · tap to select, then tap the chain (or drag)</div><div class="bank" id="ps-bank"></div></div><div><div class="kicker">Your chain · tap a strip to send it back</div><div class="chain" id="ps-chain" data-drop="end" data-drop-onitem></div></div></div>';
    }
    return '';
  }
  function drawItem() {
    var o = cur(), cfg = C.tiers[run.tier];
    shell('<section class="card ride-item" data-fmt="' + o.fmt + '" data-item="' + o.id + '"><div class="row ride-meta"><span class="tag">' + FMT[o.fmt] + '</span><span class="small">Question ' + (run.i + 1) + ' of ' + run.items.length + '</span><span class="grow"></span><span id="ride-fuel">' + fuelHTML() + '</span></div>' +
      '<p class="ride-prompt">' + o.prompt + '</p><div id="ride-body">' + body(o) + '</div><div class="feedback info" id="ride-hint" hidden></div>' +
      '<div class="row"><button class="btn ghost" type="button" id="ride-hint-b"' + (run.fuel < C.hintCost ? ' disabled' : '') + '>HINT (−' + C.hintCost + ')</button><span class="grow"></span><button class="btn primary" type="button" id="ride-submit">SUBMIT</button><button class="btn gold" type="button" id="ride-next" hidden>' + (run.i + 1 < run.items.length ? 'NEXT →' : 'FINISH') + '</button></div>' +
      '<div class="feedback" id="ride-fb" role="status" hidden></div></section>');
    wireItem(o);
  }
  function breakNote(o, n) {
    var E = D.EV[o.ev]; if (!isFinite(n)) return '';
    if (E.primeInput && !D.isPrime(n)) return n + ' is not prime, so it is not a test of this claim.';
    if (n < E.min || n > 60) return '';
    var v = E.f(n), pr = D.isPrime(v);
    return 'At ' + n + ': ' + v.toLocaleString('en-US') + (pr ? ' is prime.' : ' = ' + D.factors(v).join(' × ') + '.');
  }
  function wireItem(o) {
    var q = function (s) { return el.querySelector(s); }, all = function (s) { return el.querySelectorAll(s); };
    q('#ride-hint-b').onclick = hint; q('#ride-submit').onclick = submit; q('#ride-next').onclick = next;
    var lastInput = null;
    all('[data-field]').forEach(function (inp) {
      inp.addEventListener('focus', function () { lastInput = inp; });
      inp.addEventListener('input', function () { var k = inp.getAttribute('data-field'); if (k === 'n') run.resp.n = inp.value; else { run.resp.values = run.resp.values || []; run.resp.values[+k] = inp.value; } });
    });
    var kp = q('#ride-keypad'); if (kp) { var first = el.querySelector('[data-field]'); lastInput = first; var proxy = { get value() { return lastInput ? lastInput.value : ''; }, set value(v) { if (lastInput) lastInput.value = v; }, dispatchEvent: function (e) { if (lastInput) lastInput.dispatchEvent(e); } }; kp.appendChild(TPF.keypad(proxy)); }
    if (o.fmt === 'break') { q('#ride-try').onclick = function () { q('#ride-try-out').textContent = breakNote(o, Number(run.resp.n)); }; all('[data-reason]').forEach(function (b) { b.onclick = function () { run.resp.reason = +b.getAttribute('data-reason'); all('[data-reason]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; }); }
    if (o.fmt === 'mc') all('[data-choice]').forEach(function (b) { b.onclick = function () { run.resp.choice = +b.getAttribute('data-choice'); all('[data-choice]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    if (o.fmt === 'bug' || o.fmt === 'illegal') all('[data-line]').forEach(function (b) { b.onclick = function () { run.resp.line = +b.getAttribute('data-line'); all('[data-line]').forEach(function (x) { x.classList.toggle('on', x === b); }); }; });
    if (o.fmt === 'tools') all('[data-tool]').forEach(function (b) { b.onclick = function () { var i = +b.getAttribute('data-tool'); run.resp.set = run.resp.set || []; var j = run.resp.set.indexOf(i); if (j >= 0) run.resp.set.splice(j, 1); else run.resp.set.push(i); b.classList.toggle('on', j < 0); b.setAttribute('aria-pressed', String(j < 0)); }; });
    if (o.fmt === 'argue') all('[data-arg]').forEach(function (b) { b.onclick = function () { var p = b.getAttribute('data-arg').split(':').map(Number); run.resp.picks = run.resp.picks || []; run.resp.picks[p[0]] = p[1]; b.parentNode.querySelectorAll('[data-arg]').forEach(function (x) { x.classList.toggle('on', x === b); }); var nx = el.querySelector('[data-stage="' + (p[0] + 1) + '"]'); if (nx) nx.hidden = false; }; });
    if (o.fmt === 'plan') { run.resp.order = o.steps.map(function (_, i) { return i; }); drawPlan(o); }
    if (o.fmt === 'proof_strip') { run.resp.chain = []; drawStrips(o); TPF.dnd(el.querySelector('#ride-body'), { drop: function (id) { placeStrip(o, id); } }); }
  }
  /* plan: drag-reorder with the splice fix (if (to > from) to--) */
  function move(arr, from, to) { var x = arr.splice(from, 1)[0]; if (to > from) to--; arr.splice(to, 0, x); return arr; }
  TPF.rideMove = move;
  function drawPlan(o) {
    var ol = el.querySelector('#plan-list'); var ord = run.resp.order;
    ol.innerHTML = ord.map(function (si, pos) { return '<li class="plan-step drag" data-pos="' + pos + '"><span class="grip" aria-hidden="true">⋮⋮</span><span class="pt">' + TPF.esc(o.steps[si]) + '</span><button type="button" class="btn sm" data-up="' + pos + '" aria-label="Move up"' + (pos ? '' : ' disabled') + '>▲</button><button type="button" class="btn sm" data-down="' + pos + '" aria-label="Move down"' + (pos < ord.length - 1 ? '' : ' disabled') + '>▼</button></li>'; }).join('');
    ol.querySelectorAll('[data-up]').forEach(function (b) { b.onclick = function () { var p = +b.getAttribute('data-up'); move(ord, p, p - 1); drawPlan(o); }; });
    ol.querySelectorAll('[data-down]').forEach(function (b) { b.onclick = function () { var p = +b.getAttribute('data-down'); move(ord, p, p + 2); drawPlan(o); }; });
    var drag = null;
    ol.querySelectorAll('.plan-step').forEach(function (li) {
      li.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) return; drag = { from: +li.getAttribute('data-pos') }; li.classList.add('dragging'); try { li.setPointerCapture(e.pointerId); } catch (er) { } });
      li.addEventListener('pointerup', function (e) {
        if (!drag) return; li.classList.remove('dragging');
        var items = Array.from(ol.children), to = items.length;
        for (var i = 0; i < items.length; i++) { var r = items[i].getBoundingClientRect(); if (e.clientY < r.top + r.height / 2) { to = i; break; } }
        var from = drag.from; drag = null; if (to !== from && to !== from + 1) { move(ord, from, to); drawPlan(o); }
      });
    });
  }
  function drawStrips(o) {
    var bank = el.querySelector('#ps-bank'), chain = el.querySelector('#ps-chain');
    bank.innerHTML = o.bank.filter(function (s) { return run.resp.chain.indexOf(s.id) < 0; }).map(function (s) { return '<div class="strip drag" role="button" tabindex="0" data-drag="' + s.id + '">' + TPF.esc(s.t) + '</div>'; }).join('');
    chain.innerHTML = run.resp.chain.map(function (id, i) { var s = o.bank.filter(function (x) { return x.id === id; })[0]; return '<div class="strip" data-back="' + id + '">' + (i + 1) + '. ' + TPF.esc(s.t) + '</div>'; }).join('') + '<div class="drop-end" data-drop="end">drop / tap here to add</div>';
    chain.querySelectorAll('[data-back]').forEach(function (b) { b.onclick = function (e) { e.stopPropagation(); if (run.submitted) return; run.resp.chain.splice(run.resp.chain.indexOf(b.getAttribute('data-back')), 1); drawStrips(o); }; });
  }
  function placeStrip(o, id) { if (run.submitted || run.resp.chain.indexOf(id) >= 0) return; run.resp.chain.push(id); drawStrips(o); }
  function drawResult() {
    var r = run.result, cfg = C.tiers[run.tier];
    var extra = '';
    if (r.passed && run.tier === 'T3') extra += '<div class="cert card indigo"><img src="../../assets/art/ch1/f4/p10.jpg" alt="Iris\'s rare half-smile" width="576" height="432"><p><b>PROOF LOG v1.5 · LEDGER · SHELF I CERTIFIED: UNBREAKABLE ✓ (VAULT CERTIFIED)</b></p></div>';
    if (r.perfect && run.tier === 'T3') extra += '<p class="feedback ok">A perfect Theorem run. Something on the top shelf just unsealed: <b>The Book</b> is no longer cloaked.</p>';
    if (r.passed && run.tier === 'T4') extra += '<div class="seal">“Straight from The Book.”<br><span class="small">Uncle Paul</span></div>';
    shell('<section class="card ride-result"><h2>' + (r.passed ? 'PASSED' : 'NOT YET') + ' · ' + r.score + ' / ' + r.of + '</h2><p>' + (r.passed ? 'Stamp earned: <b>' + TPF.esc(cfg.stamp) + '</b>.' : 'You need ' + cfg.pass + ' of ' + cfg.draw + '. Iris: “Break it again. Then come back.”') + '</p>' + extra +
      '<div class="row"><button class="btn primary" type="button" id="ride-again">RUN IT AGAIN</button>' + (r.passed && run.tier !== 'T4' ? '<button class="btn gold" type="button" id="ride-up">NEXT TIER →</button>' : '') + '<a class="btn" href="../../checkrides.html">ALL CHECKRIDES</a></div></section>');
    el.querySelector('#ride-again').onclick = function () { start(run.tier); };
    var up = el.querySelector('#ride-up'); if (up) up.onclick = function () { tier = C.order[C.order.indexOf(run.tier) + 1]; run = null; drawHome(); };
  }
  function hook() {
    var H = {
      ready: true, start: start, state: state, hint: hint, submit: submit, next: next,
      skipSplash: function () { if (TPF.splash.skip) TPF.splash.skip(); return state(); },
      answer: function (resp) { if (!run) return false; run.resp = JSON.parse(JSON.stringify(resp)); return true; },
      tier: function (t) { tier = t; run = null; drawHome(); return state(); },
      instance: function () { var o = cur(); return o ? JSON.parse(JSON.stringify(o)) : null; },
      move: move
    };
    if (TPF.isOpen()) H.solve = function () { var o = cur(); if (!o) return null; run.resp = JSON.parse(JSON.stringify(o.answer)); return submit(); };
    g.TPF_RIDE = H;
  }
  TPF.ready(function () {
    el = document.getElementById('ride'); var t = TPF.q('tier'); if (t && C.tiers[t]) tier = t;
    else { var best = C.order.filter(function (x) { return open(x); }); tier = best.length ? best[best.length - 1] : 'T1'; if (tier === 'T4' && !TPF.store.ridePassed('T3')) tier = 'T3'; }
    TPF.setHeader({ back: { href: './', label: 'CHAPTER I' }, kicker: 'Chapter I checkride', title: 'IRIS ASKS' });
    drawHome(); hook();
    g.addEventListener('tpf:mode', function () { hook(); if (!run) drawHome(); });
  });
})(window);
