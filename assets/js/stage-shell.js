/* The Proof Foundry · stage shell (M1). No dependencies beyond the vendored KaTeX.
   fit-to-screen · hash router · Back Trail · top bar · instructions board ·
   scrolling text panel · pop-up · player name · tap sound · KaTeX helper */
(function (g) {
  'use strict';
  var W = 1180, H = 820, TRAIL_KEY = 'tpf_stage_trail', NAME_KEY = 'tpf_player_name', SOUND_KEY = 'tpf_stage_sound';
  var DEFAULT_NAME = 'Avi', NAME_MAX = 14;
  var routes = {}, modals = {}, trail = [], views = {}, scale = 1, ownHash = false, toastTimer = 0, audio = null;
  var el = {};

  /* ---------- storage that never throws (private mode, blocked storage) ---------- */
  function read(store, key) { try { return g[store].getItem(key); } catch (e) { return null; } }
  function write(store, key, v) { try { g[store].setItem(key, v); } catch (e) { /* keep going in memory */ } }

  /* ---------- DOM helpers ---------- */
  function h(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      var v = attrs[k];
      if (v === null || v === undefined || v === false) return;
      if (k === 'class') n.className = v;
      else if (k === 'text') n.textContent = v;
      else if (k === 'html') n.innerHTML = v;            /* trusted, static markup only */
      else if (k.indexOf('on') === 0) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v === true ? '' : v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return n;
  }
  var ICONS = {
    back: '<path d="M14 5l-7 7 7 7"/>',
    home: '<path d="M3 11l9-7 9 7M6 10v9h12v-9M10 19v-5h4v5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 20c1-4 4-6 8-6s7 2 8 6"/>',
    on: '<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.500 1.500 1.500 4.500 0 6M19 6c3 3 3 9 0 12"/>',
    off: '<path d="M4 9v6h4l5 4V5L8 9zM17 9l5 6M22 9l-5 6"/>',
    codex: '<path d="M12 6c-2-2-5-2-8-1v13c3-1 6-1 8 1 2-2 5-2 8-1V5c-3-1-6-1-8 1zM12 6v13"/>',
    scrap: '<path d="M4 20h16M6 20l3-7 3 3 2-9 4 13M7 7l3 2M15 3l1 2"/>',
    notes: '<path d="M5 4h14v11l-5 5H5zM14 20v-5h5M8 9h8M8 13h5"/>',
    toys: '<circle cx="12" cy="12" r="3"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l3 3M15 15l3 3M18 6l-3 3M9 15l-3 3"/>',
    assay: '<path d="M14 4l6 6-3 3-6-6zM12 10l-8 8 2 2 8-8M11 21h10"/>'
  };
  function icon(name) {
    var t = document.createElement('template');
    t.innerHTML = '<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[name] + '</svg>';
    return t.content.firstChild;
  }

  /* ---------- player name ---------- */
  function cleanName(s) {
    s = String(s === null || s === undefined ? '' : s).replace(/[\u0000-\u001f\u007f\u200b-\u200f\u202a-\u202e<>&"{}\x60\\]/g, '').replace(/\s+/g, ' ').trim();
    return Array.from(s).slice(0, NAME_MAX).join('').trim() || DEFAULT_NAME;
  }
  var playerName = cleanName(read('localStorage', NAME_KEY));
  function formatPlayerText(str) { return String(str).replace(/\{\{PLAYER\}\}/g, function () { return playerName; }); }
  function setPlayerName(v) {
    playerName = cleanName(v);
    write('localStorage', NAME_KEY, playerName);
    render({ keepScroll: true });
    return playerName;
  }

  /* ---------- sound: one short local tap, no files ---------- */
  function soundOn() { return read('localStorage', SOUND_KEY) !== 'off'; }
  function tap() {
    if (!soundOn()) return;
    try {
      var AC = g.AudioContext || g.webkitAudioContext; if (!AC) return;
      audio = audio || new AC(); if (audio.state === 'suspended') audio.resume();
      var o = audio.createOscillator(), v = audio.createGain(), t = audio.currentTime;
      o.type = 'triangle'; o.frequency.value = 520;
      v.gain.setValueAtTime(0.05, t); v.gain.exponentialRampToValueAtTime(0.001, t + 0.07);
      o.connect(v); v.connect(audio.destination); o.start(t); o.stop(t + 0.08);
    } catch (e) { /* sound is optional */ }
  }

  /* ---------- KaTeX ---------- */
  function tex(root) {
    Array.prototype.forEach.call(root.querySelectorAll('[data-tex]'), function (n) {
      if (g.katex) g.katex.render(n.getAttribute('data-tex'), n, { throwOnError: false, displayMode: n.hasAttribute('data-display') });
    });
  }

  /* ---------- fit: fill the screen, never scroll the page ---------- */
  function fit() {
    var iw = document.documentElement.clientWidth || g.innerWidth, ih = document.documentElement.clientHeight || g.innerHeight;
    scale = Math.min(iw / W, ih / H);
    el.stage.style.width = (iw / scale) + 'px';
    el.stage.style.height = (ih / scale) + 'px';
    el.stage.style.transform = 'scale(' + scale + ')';
    el.stage.setAttribute('data-scale', scale.toFixed(4));
  }

  /* ---------- text panel that scrolls inside itself ---------- */
  function scroller(content) {
    var box = h('div', { 'class': 'scrollp', tabindex: '0' }, content);
    var fade = h('div', { 'class': 'fade' });
    var step = function (dir) { return function () { box.scrollBy({ top: dir * Math.max(120, box.clientHeight * 0.7), behavior: 'smooth' }); }; };
    var up = h('button', { type: 'button', 'data-act': 'up', 'aria-label': 'Scroll up', text: '▲', onclick: step(-1) });
    var down = h('button', { type: 'button', 'data-act': 'down', 'aria-label': 'Scroll down for more', text: '▼ More', onclick: step(1) });
    function update() {
      var end = box.scrollTop + box.clientHeight >= box.scrollHeight - 2;
      up.disabled = box.scrollTop <= 1; down.disabled = end; fade.hidden = end;
    }
    box.addEventListener('scroll', update);
    var node = h('div', { 'class': 'scwrap' }, [box, fade, h('div', { 'class': 'scbar' }, [up, down])]);
    return { node: node, box: box, update: update };
  }

  /* ---------- instructions board and toast ---------- */
  /* mode: 'action' (brass Go ring, pulsing) | 'hint' (dim) | 'next' (NEXT button) */
  function board(o) {
    el.board.setAttribute('data-mode', o.mode);
    el.say.textContent = formatPlayerText(o.text);
    el.next.hidden = o.mode !== 'next';
    el.next.textContent = o.label || 'NEXT ▸';
    el.next.onclick = o.onNext || null;
  }
  function toast(msg) {
    clearTimeout(toastTimer);
    el.toast.textContent = formatPlayerText(msg); el.toast.hidden = false;
    toastTimer = setTimeout(function () { el.toast.hidden = true; }, 3500);
  }

  /* ---------- Back Trail: every entry is {h: route, modal: id|null} ---------- */
  function top() { return trail[trail.length - 1]; }
  function saveTrail() { if (trail.length > 60) trail = trail.slice(-60); write('sessionStorage', TRAIL_KEY, JSON.stringify(trail)); }
  function setHash(hash) { if (location.hash !== hash) { ownHash = true; location.hash = hash; } else render(); }
  function go(hash) {
    if (!routes[hash]) hash = '#/home';
    if (top().h === hash && !top().modal) return;
    trail.push({ h: hash, modal: null }); saveTrail(); setHash(hash);
  }
  function back() {
    if (trail.length < 2) return;
    trail.pop(); saveTrail(); setHash(top().h);
  }
  function openModal(id) {
    if (!modals[id] || top().modal === id) return;
    trail.push({ h: top().h, modal: id }); saveTrail(); render({ keepScroll: true });
  }
  function closeModal() {
    var t = top(); if (!t.modal) return;
    var prev = trail[trail.length - 2];
    if (prev && prev.h === t.h && !prev.modal) trail.pop(); else t.modal = null;
    saveTrail(); render({ keepScroll: true });
    var again = el.body.querySelector('[data-opens="' + t.modal + '"]'); if (again) again.focus({ preventScroll: true });
  }
  function onHash() {
    var hash = location.hash;
    if (ownHash) { ownHash = false; render(); return; }
    if (!routes[hash]) { history.replaceState(null, '', top().h); render(); return; }
    /* browser back returns to the previous route; anything else is a new step */
    var i = trail.length - 1;
    while (i >= 0 && trail[i].h === top().h) i--;
    if (i >= 0 && trail[i].h === hash) trail = trail.slice(0, i + 1);
    else if (hash !== top().h) trail.push({ h: hash, modal: null });
    saveTrail(); render();
  }

  /* ---------- render ---------- */
  function render(opts) {
    var t = top(), route = routes[t.h], prevBox = el.body.querySelector('.scrollp');
    var keep = opts && opts.keepScroll && prevBox && el.body.getAttribute('data-route') === t.h ? prevBox.scrollTop : 0;
    var focusAct = document.activeElement && el.body.contains(document.activeElement) ? document.activeElement.getAttribute('data-act') : null;

    el.kicker.textContent = formatPlayerText(route.kicker);
    el.title.textContent = formatPlayerText(route.title);
    var prev = trail[trail.length - 2];
    el.back.hidden = !prev;
    if (prev) {
      var label = prev.modal && modals[prev.modal] ? modals[prev.modal].label : routes[prev.h].label;
      el.backText.textContent = formatPlayerText(label);
      el.back.setAttribute('aria-label', 'Back to ' + formatPlayerText(label));
    }
    el.nameText.textContent = playerName;
    el.name.setAttribute('aria-label', 'Player name: ' + playerName + '. Change it');
    el.toast.hidden = !(opts && opts.keepScroll) || el.toast.hidden;

    el.body.textContent = '';
    el.body.setAttribute('data-route', t.h);
    var view = views[t.h] = views[t.h] || (JSON.parse(read('sessionStorage', 'tpf_stage_view:' + t.h) || 'null') || {});
    var save = function () { write('sessionStorage', 'tpf_stage_view:' + t.h, JSON.stringify(view)); };
    var after = route.render(el.body, view, function () { save(); render({ keepScroll: true }); });
    tex(el.body);
    save();

    renderModal(t.modal);
    if (after) after(keep);
    if (focusAct && !t.modal) { var f = el.body.querySelector('[data-act="' + focusAct + '"]'); if (f && !f.disabled) f.focus({ preventScroll: true }); }
  }

  function renderModal(id) {
    el.modal.textContent = '';
    el.modal.hidden = !id;
    el.body.inert = !!id; el.board.inert = !!id;
    if (!id) return;
    var m = modals[id];
    var close = h('button', { type: 'button', 'class': 'pri', 'data-act': 'close', text: '✕ CLOSE', onclick: closeModal });
    var cols = h('div', { 'class': 'cols' });
    m.render(cols);
    el.modal.appendChild(h('div', { 'class': 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': formatPlayerText(m.title) }, [
      h('header', {}, [h('div', {}, [h('p', { 'class': 'kicker', text: formatPlayerText(m.kicker) }), h('h2', { text: formatPlayerText(m.title) })]), close]),
      cols
    ]));
    tex(el.modal);
    board({ mode: 'hint', text: 'Read the plate. ✕ CLOSE returns you to where you were.' });
    close.focus({ preventScroll: true });
  }

  /* ---------- player-name dialog (a setting, so it stays out of the trail) ---------- */
  function openName() {
    var input = h('input', { type: 'text', id: 'tpf-name', maxlength: String(NAME_MAX), autocomplete: 'off', autocapitalize: 'words', spellcheck: 'false' });
    input.value = playerName;
    var form = h('form', { onsubmit: function (e) { e.preventDefault(); closeName(); setPlayerName(input.value); el.name.focus({ preventScroll: true }); toast('Name set: {{PLAYER}}.'); } }, [
      h('label', { 'for': 'tpf-name', text: 'Your name in the story (up to ' + NAME_MAX + ' letters)' }),
      input,
      h('div', { 'class': 'row' }, [
        h('button', { type: 'button', 'data-act': 'name-cancel', text: '✕ CLOSE', onclick: function () { closeName(); el.name.focus({ preventScroll: true }); } }),
        h('button', { type: 'submit', 'class': 'pri', 'data-act': 'name-save', text: 'Save name' })
      ])
    ]);
    el.namebox.textContent = '';
    el.namebox.appendChild(h('div', { 'class': 'dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Player name' }, [
      h('header', {}, [h('h2', { text: 'Who is at the bench?' })]), form
    ]));
    el.namebox.hidden = false;
    el.body.inert = true; el.board.inert = true; el.modal.inert = true; el.top.inert = true;
    input.focus({ preventScroll: true }); input.select();
  }
  function closeName() {
    el.namebox.hidden = true; el.namebox.textContent = '';
    var m = !!top().modal;
    el.body.inert = m; el.board.inert = m; el.modal.inert = false; el.top.inert = false;
  }

  /* ---------- build the frame and start ---------- */
  function start() {
    el.stage = document.getElementById('stage');
    el.kicker = h('p', { 'class': 'kicker', 'data-nocut': true });
    el.title = h('h1', { 'class': 'title', 'data-nocut': true });
    el.backText = h('span');
    el.back = h('button', { type: 'button', 'data-act': 'back', onclick: back }, [icon('back'), el.backText]);
    var home = h('button', { type: 'button', 'data-act': 'home', onclick: function () { go('#/home'); } }, [icon('home'), h('span', { text: 'Home' })]);
    el.nameText = h('span');
    el.name = h('button', { type: 'button', 'data-act': 'name', onclick: openName }, [icon('user'), el.nameText]);
    var sound = h('button', { type: 'button', 'data-act': 'sound' });
    var paintSound = function () {
      var on = soundOn(); sound.textContent = ''; sound.appendChild(icon(on ? 'on' : 'off'));
      sound.setAttribute('aria-pressed', String(on)); sound.setAttribute('aria-label', on ? 'Sound on. Turn off' : 'Sound off. Turn on');
    };
    sound.addEventListener('click', function () { write('localStorage', SOUND_KEY, soundOn() ? 'off' : 'on'); paintSound(); tap(); });
    paintSound();
    var emblem = document.createElement('template');
    emblem.innerHTML = '<svg class="emblem" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 3l15 8.500v17L20 37 5 28.500v-17z"/><path d="M12 21l6 6 11-13"/></svg>';
    el.top = h('header', { 'class': 'top' }, [emblem.content.firstChild, h('div', { 'class': 'heading' }, [el.kicker, el.title]), h('nav', { 'class': 'strip', 'aria-label': 'Stage controls' }, [el.back, home, el.name, sound])]);
    el.body = h('main', { 'class': 'body' });
    el.say = h('span', { 'class': 'txt', role: 'status' });
    el.next = h('button', { type: 'button', 'class': 'pri next', 'data-act': 'next' });
    el.board = h('footer', { 'class': 'board' }, [h('div', { 'class': 'say' }, [h('img', { 'class': 'ring', src: 'assets/icons/go-ring.svg', alt: '' }), el.say]), el.next]);
    el.modal = h('div', { 'class': 'overlay', hidden: true, onclick: function (e) { if (e.target === el.modal) closeModal(); } });
    el.namebox = h('div', { 'class': 'overlay namebox', hidden: true, onclick: function (e) { if (e.target === el.namebox) closeName(); } });
    el.toast = h('div', { 'class': 'toast', role: 'status', hidden: true });
    el.board.insertBefore(el.toast, el.next);   /* quiet notes live in the bottom bar */
    [el.top, el.body, el.board, el.modal, el.namebox].forEach(function (n) { el.stage.appendChild(n); });

    el.stage.addEventListener('click', function (e) { if (e.target.closest('button') && !e.target.closest('[data-act="sound"]')) tap(); }, true);
    document.addEventListener('keydown', function (e) {
      if (e.key !== 'Escape') return;
      if (!el.namebox.hidden) closeName(); else closeModal();
    });
    /* the stage clips rather than scrolls: undo any focus-driven scroll */
    el.stage.addEventListener('scroll', function () { el.stage.scrollTop = 0; el.stage.scrollLeft = 0; });
    g.addEventListener('resize', fit);
    g.addEventListener('orientationchange', fit);
    g.addEventListener('hashchange', onHash);
    fit();

    var hash = routes[location.hash] ? location.hash : '#/home';
    try { trail = JSON.parse(read('sessionStorage', TRAIL_KEY) || '[]'); } catch (e) { trail = []; }
    trail = (Array.isArray(trail) ? trail : []).filter(function (t) { return t && routes[t.h] && (!t.modal || modals[t.modal]); });
    if (!trail.length) trail = [{ h: hash, modal: null }];
    else if (top().h !== hash) trail.push({ h: hash, modal: null });
    history.replaceState(null, '', hash);
    saveTrail(); render();
  }

  g.TPFStage = {
    route: function (hash, def) { routes[hash] = def; },
    modal: function (id, def) { modals[id] = def; },
    start: start, go: go, back: back, openModal: openModal, closeModal: closeModal,
    refresh: function () { if (el.body) render({ keepScroll: true }); },
    addIcon: function (name, path) { ICONS[name] = path; },
    board: board, toast: toast, scroller: scroller, tex: tex, h: h, icon: icon,
    formatPlayerText: formatPlayerText, setPlayerName: setPlayerName,
    getPlayerName: function () { return playerName; },
    trail: function () { return JSON.parse(JSON.stringify(trail)); }
  };
})(window);
