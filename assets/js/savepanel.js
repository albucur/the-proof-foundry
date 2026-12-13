/* The Proof Foundry · SAVE / RESTORE panel (Copy · Restore (merge best of both) · Undo · Share) */
(function (g) {
  'use strict';
  var TPF = g.TPF = g.TPF || {};
  var bg = null;
  function close() { if (bg) { bg.remove(); bg = null; } }
  function open() {
    close();
    var ro = TPF.store.readOnly();
    var code = TPF.save.encode(TPF.store.data());
    bg = document.createElement('div'); bg.className = 'modal-bg'; bg.id = 'save-modal';
    var undo = (TPF.ui.get().undo || null);
    bg.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="save-h">' +
      '<h2 id="save-h">Save / Restore</h2>' +
      '<p class="small muted">Your progress lives on this iPad. Copy this code somewhere safe; paste it on any device to carry your shelves across. Restoring keeps the <b>best of both</b>, so nothing is lost.</p>' +
      '<label class="kicker" for="save-code">Your save code</label>' +
      '<textarea id="save-code" readonly rows="3">' + TPF.esc(code) + '</textarea>' +
      '<div class="row"><button class="btn primary" id="save-copy" type="button">Copy</button><button class="btn" id="save-share" type="button">Share</button></div>' +
      '<label class="kicker" for="restore-code" style="display:block;margin-top:14px">Restore from a code</label>' +
      '<textarea id="restore-code" rows="3" placeholder="TPF1.…"></textarea>' +
      '<div class="row"><button class="btn gold" id="save-restore" type="button"' + (ro ? ' disabled' : '') + '>Restore (merge)</button>' +
      '<button class="btn" id="save-undo" type="button"' + (undo && !ro ? '' : ' disabled') + '>Undo last restore</button>' +
      '<span class="grow"></span><button class="btn ghost" id="save-close" type="button">Close</button></div>' +
      '<div class="feedback info" id="save-msg" role="status">' + (ro ? 'Professor / Demo mode: saving is switched off (read-only).' : 'Ready.') + '</div></div>';
    document.body.appendChild(bg);
    var msg = bg.querySelector('#save-msg');
    function say(t, cls) { msg.className = 'feedback ' + (cls || 'info'); msg.textContent = t; }
    bg.addEventListener('click', function (e) { if (e.target === bg) close(); });
    bg.querySelector('#save-close').onclick = close;
    bg.querySelector('#save-copy').onclick = function () {
      var ta = bg.querySelector('#save-code'); ta.select();
      (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(function () { say('Copied to clipboard.', 'ok'); }, function () { try { document.execCommand('copy'); say('Copied.', 'ok'); } catch (e) { say('Select the code and copy it by hand.', 'info'); } });
    };
    bg.querySelector('#save-share').onclick = function () {
      if (navigator.share) navigator.share({ title: 'The Proof Foundry save code', text: code }).then(function () { say('Shared.', 'ok'); }, function () { say('Share cancelled.', 'info'); });
      else bg.querySelector('#save-copy').onclick();
    };
    bg.querySelector('#save-restore').onclick = function () {
      try {
        var incoming = TPF.save.decode(bg.querySelector('#restore-code').value);
        var before = TPF.store.raw();
        var ui = TPF.ui.get(); ui.undo = TPF.save.encode(before); TPF.ui.set(ui);
        TPF.store.replace(TPF.save.merge(before, incoming));
        say('Restored: best of both saves kept. Undo is available.', 'ok');
        bg.querySelector('#save-undo').disabled = false;
        bg.querySelector('#save-code').value = TPF.save.encode(TPF.store.data());
      } catch (e) { say(e.message, 'bad'); }
    };
    bg.querySelector('#save-undo').onclick = function () {
      var ui = TPF.ui.get(); if (!ui.undo) return;
      try { TPF.store.replace(TPF.save.decode(ui.undo)); delete ui.undo; TPF.ui.set(ui); say('Undone: your previous progress is back.', 'ok'); bg.querySelector('#save-undo').disabled = true; bg.querySelector('#save-code').value = TPF.save.encode(TPF.store.data()); }
      catch (e) { say(e.message, 'bad'); }
    };
    document.addEventListener('keydown', function esc(e) { if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); } });
  }
  TPF.savePanel = { open: open, close: close };
})(window);
