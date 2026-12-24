#!/usr/bin/env python3
"""M2 Vault Hub checks: index.html across four viewports.
Run: .venv/bin/python tools/test_stage_m2.py   (writes tools/shots/m2-*.png)
Set TPF_DEMO_PASS in the environment to also exercise the real Demo passcode (never stored here)."""
import base64, functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
from test_stage_m1 import ok, audit, act, body_text, board_mode, modal_open, ROOT, SHOTS, VIEWPORTS

NEW_FILES = ['assets/js/stage-hub.js', 'assets/css/stage-hub.css']
OLD = 'av' + 'ram'
RETIRED = re.compile('break one|remove one' + ' axiom|iris' + ' asks|check' + ' ?ride|all-up' + ' test', re.I)
SHELF_IDS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', 'F']
TOY = {'M1': {'done': True}, 'M2': {'done': True}, 'M3': {'done': True}}
SEED = {'v': 1, 'ch1': {'f1': {'toy': TOY, 'story': 10, 'field': 2}, 'f2': {'toy': {'M1': {'done': True}}}, 'f3': {'toy': {}}, 'f4': {'toy': {}}}, 'ride': {}, 'cups': [], 'seen': {}}

EXTRA = r'''() => {
  const out = { spill: [], svg: [] };
  for (const e of document.querySelectorAll('#stage .vplate,#stage .vshelves,#stage .vdrawers,#stage .vinfo,#stage .vlessons,#stage .vnames,#stage .dialog,#stage .cols,#stage .cols>div,#stage .tcard,#stage .tier,#stage .pinc')) {
    if (!e.getClientRects().length) continue;
    if (e.scrollHeight > e.clientHeight + 1 || e.scrollWidth > e.clientWidth + 1) out.spill.push(e.className + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight);
    const kids = [...e.children].filter(k => k.getClientRects().length && getComputedStyle(k).position !== 'absolute');
    kids.forEach((a, i) => kids.slice(i + 1).forEach(b => { const p = a.getBoundingClientRect(), q = b.getBoundingClientRect();
      if (p.left < q.right - 1 && q.left < p.right - 1 && p.top < q.bottom - 1 && q.top < p.bottom - 1) out.spill.push('overlap in ' + e.className + ': ' + a.className + ' / ' + b.className); }));
  }
  for (const s of document.querySelectorAll('#stage .vdiagram svg')) {
    const f = s.getBoundingClientRect(), t = [...s.querySelectorAll('text')].map(x => [x.textContent, x.getBoundingClientRect()]);
    t.forEach(([n, a], i) => {
      if (a.left < f.left - .5 || a.right > f.right + .5 || a.top < f.top - 1 || a.bottom > f.bottom + 1) out.svg.push('outside: ' + n);
      t.slice(i + 1).forEach(([m, b]) => { if (a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 3 && b.top < a.bottom - 3) out.svg.push('text overlap: ' + n + ' / ' + m); });
    });
  }
  return out;
}'''

def clean(pg, label):
    html = pg.evaluate('document.documentElement.outerHTML')
    ok(label + ': no old hero name in DOM', OLD not in html.lower())
    ok(label + ': no retired wording', not RETIRED.search(body_text(pg) + html), RETIRED.findall(body_text(pg) + html)[:3])

def check(pg, label):
    audit(pg, label)
    x = pg.evaluate(EXTRA)
    ok(label + ': no spill or overlap', not x['spill'], x['spill'][:4])
    ok(label + ': diagram labels clear', not x['svg'], x['svg'][:4])
    ok(label + ': images loaded at 4:3, uncropped', pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth * 3 === i.naturalHeight * 4 && Math.abs(i.clientWidth - (i.classList.contains('vhero') ? 8 : 2) * 1) >= 0 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    clean(pg, label)

def text(pg, sel): return pg.inner_text(sel)

def run(br, base, w, h, shots):
    m1.current[0] = '%dx%d' % (w, h)
    ctx = br.new_context(viewport={'width': w, 'height': h}, accept_downloads=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')
    shot = lambda n: (pg.evaluate('document.fonts.ready'), pg.wait_for_timeout(250), pg.screenshot(path=os.path.join(SHOTS, 'm2-%s.png' % n))) if shots else None

    # fresh player
    check(pg, 'fresh hub')
    ok('11 shelves, 6 drawers, Shelf I selected with NEXT', pg.locator('.shelf').count() == 11 and pg.locator('.drawer').count() == 6 and pg.get_attribute('[data-act="shelf-1"]', 'aria-pressed') == 'true' and pg.locator('.chip-next').count() == 1)
    ok('fresh: OPEN SHELF I, 0 of 4', 'OPEN SHELF I' in text(pg, '[data-act="open-shelf"]') and '0 of 4' in text(pg, '.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok('drawer counts are live', subs[:6] == ['19 cards', '6 pins', 'None yet', '4 benches', '30 items ready', 'Demo is off'], subs)
    ok('default name Avi', re.search(r'\bAvi\b', body_text(pg)) is not None)
    act(pg, 'drawer-notes'); ok('margin notes empty state', 'No margin notes yet' in text(pg, '.dialog')); check(pg, 'notes empty'); act(pg, 'close')
    act(pg, 'drawer-codex'); ok('fresh CODEX cards are sealed', 'Sealed' in text(pg, '.dialog') and pg.locator('.dialog .katex').count() == 0); check(pg, 'codex sealed'); act(pg, 'close')
    act(pg, 'drawer-scrap'); ok('fresh pins unbroken', pg.locator('[data-pin]').count() == 6 and pg.locator('.pinc .claim').count() == 0); check(pg, 'scrap fresh'); act(pg, 'close')

    # progress from the real store
    pg.evaluate('s => TPF.store.replace(s)', SEED); pg.wait_for_timeout(100)
    ok('progress: CONTINUE, 1 of 4', 'CONTINUE' in text(pg, '[data-act="open-shelf"]') and '1 of 4' in text(pg, '.vplate') and '1 of 4' in text(pg, '[data-act="shelf-1"]'))
    st = [t.strip() for t in pg.locator('.vlessons .st').all_inner_texts()]
    ok('lesson status dots', st == ['Vaulted', 'In progress', 'Not started', 'Not started'], st)
    check(pg, 'hub in progress'); shot('1-hub')

    for i in SHELF_IDS:
        act(pg, 'shelf-' + i)
        ok('shelf %s: detail swaps in place' % i, pg.get_attribute('.vplate', 'data-shelf') == i and pg.evaluate('location.hash') == '#/home' and pg.locator('[data-act="back"]').is_hidden())
        # M6b: Shelf II shows its painted hero; M7b: Shelf 0 shows its painted opening hero; M8b: Shelf III shows its painted opening hero. All keep a live call to action. M9b: Shelf IV shows its painted opening hero. M10b: Shelf V shows its painted opening hero. M11b: Shelf VI shows its painted opening hero. M12b: Shelf VII shows its painted opening hero. M13a: Shelf VIII is open with a coded hero until M13b. M13b: Shelf VIII shows its painted opening hero. M14a: Shelf IX is open with a coded hero until M14b. M14b: Shelf IX shows its painted opening hero. M15a: the Finale is open with a coded Chalk & Brass hero until M15b. M15b: the Finale shows its painted opening hero.
        ok('shelf %s: art or exact diagram' % i, (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '9' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '8' else (pg.locator('img.vhero').count() == 1) if i == '1' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '2' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '0' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '3' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '4' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '5' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '6' else (pg.locator('img.vhero').count() == 1 and board_mode(pg) == 'action') if i == '7' else (pg.locator('img.vhero').count() == 1 and pg.locator('.vlock').count() == 0 and board_mode(pg) == 'action') if i == 'F' else pg.locator('.vdiagram svg').count() == 1 and board_mode(pg) == 'hint')
        check(pg, 'shelf ' + i)
        if i == '2': shot('2-shelf2')
    act(pg, 'shelf-2'); act(pg, 'shelf-F'); act(pg, 'shelf-1'); ok('II, Finale, back to I', pg.get_attribute('.vplate', 'data-shelf') == '1' and board_mode(pg) == 'action')

    # Scrap Heap
    act(pg, 'drawer-scrap')
    ok('scrap: 6 real pins in two columns', pg.locator('[data-pin]').count() == 6 and pg.locator('.cols>div').count() == 2 and pg.locator('.pinc .claim').count() == 3)
    check(pg, 'scrap'); shot('3-scrap'); pg.keyboard.press('Escape'); ok('Escape closes', not modal_open(pg))
    ok('focus returns to drawer', pg.evaluate('document.activeElement.dataset.act') == 'drawer-scrap')

    # CODEX
    act(pg, 'drawer-codex'); act(pg, 'card-ch1-f1-c3')
    ok('codex: card switches, KaTeX renders', 'Machine Is Mortal' in text(pg, '.ctitle') and pg.locator('.dialog .katex').count() > 0)
    check(pg, 'codex plate'); shot('4-codex')
    first = text(pg, '.ctitle'); act(pg, 'card-ch1-f1-c1'); ok('codex: second card', text(pg, '.ctitle') != first)
    act(pg, 'close'); ok('✕ CLOSE closes', not modal_open(pg))

    # Toys, Assay, notes
    act(pg, 'drawer-toys'); ok('4 toys', pg.locator('.tcard').count() == 4); check(pg, 'toys'); act(pg, 'close')
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok('assay: 4 tiers, 30 items, named The Assay', pg.locator('button.rungbtn').count() == 4 and pg.evaluate('TPF_RIDE_DATA.ITEMS.length') == 30 and 'THE ASSAY' in text(pg, '.top').upper()); check(pg, 'assay'); act(pg, 'back'); pg.wait_for_selector('.vhub')
    act(pg, 'drawer-notes'); ok('margin notes found', pg.locator('.dialog .ctitle').count() == 1); check(pg, 'notes'); act(pg, 'close')

    # player name
    act(pg, 'name'); pg.fill('#tpf-name', 'Sam'); act(pg, 'name-save')
    ok('name updates on hub', re.search(r'\bSam\b', text(pg, '.vplate')) and not re.search(r'\bAvi\b', body_text(pg))); check(pg, 'named hub')
    act(pg, 'drawer-codex'); act(pg, 'tab-notes'); act(pg, 'card-ch1-f1-c3'); act(pg, 'tab-notes'); ok('name replaces old name in data', 'Sam (vault plate)' in text(pg, '.dialog')); clean(pg, 'codex notes named'); act(pg, 'close')
    act(pg, 'name'); pg.fill('#tpf-name', 'Maximiliana Q.'); act(pg, 'name-save'); check(pg, 'longest name')
    pg.reload(); pg.wait_for_selector('.vhub'); ok('name persists', 'Maximiliana Q.' in body_text(pg))

    # Back Trail
    act(pg, 'drawer-scrap'); act(pg, 'home'); ok('Home closes pop-up; Back names it', not modal_open(pg) and 'Scrap Heap' in text(pg, '[data-act="back"]'))
    act(pg, 'back'); ok('Back reopens pop-up', modal_open(pg) and pg.locator('[data-pin]').count() == 6)
    act(pg, 'back'); ok('Back closes it, trail empty', not modal_open(pg) and pg.locator('[data-act="back"]').is_hidden())
    act(pg, 'shelf-3'); act(pg, 'shelf-1'); act(pg, 'lesson-1'); pg.wait_for_selector('.lsn')
    ok('I.1 opens stage lesson', pg.evaluate('location.hash') == '#/shelf/1/1')
    act(pg, 'back'); pg.wait_for_selector('.vhub'); ok('Back returns to hub', pg.get_attribute('.vplate', 'data-shelf') == '1')

    # Save / Demo
    act(pg, 'drawer-save'); check(pg, 'save')
    with pg.expect_download() as d: act(pg, 'export')
    saved = json.load(open(d.value.path(), encoding='utf8')); ok('export is the real save JSON', saved['v'] == 1 and saved['ch1']['f1']['toy']['M3']['done'])
    act(pg, 'reset'); ok('reset asks twice', pg.evaluate('TPF.store.lessonsDone()') == 1); check(pg, 'reset armed')
    act(pg, 'reset'); ok('reset clears', pg.evaluate('TPF.store.lessonsDone()') == 0)
    act(pg, 'undo'); ok('undo restores', pg.evaluate('TPF.store.lessonsDone()') == 1)
    act(pg, 'reset'); act(pg, 'reset'); pg.fill('#tpf-import', json.dumps(saved)); act(pg, 'import'); ok('import merges', pg.evaluate('TPF.store.lessonsDone()') == 1)
    pg.fill('#tpf-import', '{"nope":1}'); act(pg, 'import'); ok('bad import refused', 'not a Foundry save' in text(pg, '.dialog')); check(pg, 'bad import')
    pg.fill('#tpf-pass', 'definitely-wrong'); act(pg, 'demo-on'); pg.wait_for_timeout(200); ok('wrong passcode refused', pg.evaluate('TPF.mode()') == 'student' and 'Wrong passcode' in text(pg, '.dialog'))
    code = os.environ.get('TPF_DEMO_PASS')
    if code:
        pg.wait_for_timeout(2100); pg.fill('#tpf-pass', code); act(pg, 'demo-on'); pg.wait_for_timeout(300)
    else:
        pg.evaluate("TPF.admin.setMode('demo')")
    before = pg.evaluate('localStorage.getItem("tpf.v1")')
    ok('demo mode on', pg.evaluate('TPF.mode()') == 'demo' and pg.locator('[data-act="demo-off"]').count() == 1 and pg.is_disabled('[data-act="reset"]')); check(pg, 'demo pop-up')
    act(pg, 'close'); ok('demo shows on drawer, no old banner', 'Demo is on' in text(pg, '[data-act="drawer-save"]') and not pg.locator('#mode-banner').is_visible())

    # every CODEX card and tab, every margin note
    act(pg, 'drawer-codex'); n = 0; bad = []
    for sub in (1, 2, 3, 4):
        act(pg, 'tab-%d' % sub)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t)
                a = pg.evaluate(m1.AUDIT); x = pg.evaluate(EXTRA); html = pg.evaluate('document.documentElement.outerHTML')
                if a['small'] or a['targets'] or a['cut'] or a['outside'] or a['katexErrors'] or x['spill'] or OLD in html.lower() or RETIRED.search(html):
                    bad.append((c, t, a['small'][:2], a['targets'][:2], a['cut'][:2], a['outside'][:2], x['spill'][:2]))
    ok('all 19 cards x 4 tabs clean', n == 19 and not bad, (n, bad[:6])); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0; bad = []
    for sub in (1, 2, 3, 4):
        act(pg, 'tab-%d' % sub)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            a = pg.evaluate(m1.AUDIT); x = pg.evaluate(EXTRA)
            if a['small'] or a['targets'] or a['cut'] or a['outside'] or a['katexErrors'] or x['spill']: bad.append((c, a['cut'][:2], x['spill'][:2], a['outside'][:2]))
    ok('all 11 margin notes clean', n == 11 and not bad, (n, bad[:6])); act(pg, 'close')
    act(pg, 'drawer-toys'); check(pg, 'toys (demo)'); act(pg, 'close'); act(pg, 'drawer-scrap'); ok('demo: all pins shown', pg.locator('.pinc .claim').count() == 6); check(pg, 'scrap all'); act(pg, 'close')
    ok('demo writes nothing', pg.evaluate('localStorage.getItem("tpf.v1")') == before)
    act(pg, 'drawer-save'); act(pg, 'demo-off'); ok('demo off', pg.evaluate('TPF.mode()') == 'student'); act(pg, 'close')

    ok('no console or page errors', not errors, errors[:5])
    ok('no external requests', not external, external[:5])
    # lessons and toys launch on the stage (M3)
    for act_, drawer, route_ in (('lesson-2', None, '#/shelf/1/2'), ('toy-3', 'drawer-toys', '#/shelf/1/3')):
        p2 = ctx.new_page(); p2.goto(base + 'index.html'); p2.wait_for_selector('.vhub')
        if drawer: act(p2, drawer)
        act(p2, act_); p2.wait_for_selector('.lsn'); ok(act_ + ' opens on the stage', route_ in p2.url and '/chapters/' not in p2.url); p2.close()
    ctx.close()

def static_checks():
    banned = re.compile(r'not\s+in\s+(the\s+)?' + 'book' + r'|outside\s+(of\s+)?the\s+' + 'book', re.I)
    for f in NEW_FILES:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no hardwired hero name', OLD not in s.lower())
        ok(f + ': no retired wording or banned copy', not RETIRED.search(s) and not banned.search(s))
        ok(f + ': no external URL', not re.search(r'(src|href)\s*=\s*["\']https?:|url\(\s*["\']?(https?:)?//', s))
    hub = open(os.path.join(ROOT, 'assets/js/stage-hub.js'), encoding='utf8').read().replace('’', "'")
    ch = open(os.path.join(ROOT, 'assets/js/chapters.js'), encoding='utf8').read().replace("\\'", "'")
    titles = re.findall(r"code: 'I\.\d', title: [\"'](.+?)[\"'], plate", ch)
    ok('lesson titles match chapters.js', len(titles) == 4 and all(t in hub for t in titles), titles)

def montage(browser):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm2-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-shelf2', '3-scrap', '4-codex'))
    pg = browser.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm2-hub-montage.png')); pg.close()

def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(m1.Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    static_checks()
    with sync_playwright() as p:
        br = p.chromium.launch()
        for w, h in VIEWPORTS:
            run(br, base, w, h, shots=(w, h) == (1180, 820))
        montage(br); br.close()
    srv.shutdown()
    for k, (p_, f_) in m1.results.items(): print('%-10s %d passed, %d failed' % (k, p_, f_))
    fails = sum(v[1] for v in m1.results.values())
    print('TOTAL %d passed, %d failed' % (sum(v[0] for v in m1.results.values()), fails))
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
