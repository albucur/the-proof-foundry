#!/usr/bin/env python3
"""M9a Shelf IV (One Clever Line) checks on index.html across four viewports: hub selection, every story beat of the five
lessons, toys through the real controls (drag, construction moves), "See it move" pop-ups, Bench Demos, Forge Jobs,
CODEX / Scrap Heap / Margin Notes, the full 4-tier Assay, save safety.
Run: .venv/bin/python tools/test_stage_m9a.py [width ...]   (writes tools/shots/m9a-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-ch4-art.js', 'assets/js/stage-ch4-data.js', 'assets/js/stage-ch4-toys.js', 'assets/js/stage-ch4-bench.js',
         'chapters/ch4/ride-data.js', 'assets/css/stage-ch4.css', 'assets/js/stage-hub.js', 'assets/js/stage-lesson.js']
OLD = 'av' + 'ram'
RETIRED = m3.RETIRED

def static_checks():
    m1.current[0] = 'static'
    sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf8').read()
    for f in FILES:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no hardwired hero name', OLD not in s.lower())
        ok(f + ': no retired wording', not RETIRED.search(s), RETIRED.findall(s)[:3])
        ok(f + ': no external URL', not re.search(r'(src|href)\s*=\s*["\']https?:|url\(\s*["\']?(https?:)?//', s))
        if f != 'index.html': ok(f + ': precached', f in sw)
    missing = [p for p in re.findall(r"'([^'\n]+\.(?:js|css|html|jpg|png|svg|woff2))'", sw) if not os.path.isfile(os.path.join(ROOT, p.lstrip('./')))]
    ok('sw.js: 0 missing precache files', not missing, missing[:5])

EXTRA = r'''() => [...document.querySelectorAll('#stage .dialog,#stage .cols,#stage .cols>div,#stage .tcard,#stage .pinc,#stage .tabs,#stage .vplate,#stage .vlessons,#stage .vshelves,#stage .xfig,#stage .xread,#stage .lside')]
  .filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)).map(e => e.className + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight)'''
FIGS = r'''() => { const out = []; for (const s of document.querySelectorAll('#stage svg.geo')) {
  const f = s.getBoundingClientRect(); if (!f.width) continue; const t = [...s.querySelectorAll('text')].map(x => [x.textContent, x.getBoundingClientRect()]);
  t.forEach(([n, a], i) => { if (a.left < f.left - 1 || a.right > f.right + 1 || a.top < f.top - 2 || a.bottom > f.bottom + 2) out.push('outside: ' + n);
    t.slice(i + 1).forEach(([m, b]) => { if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 5 && b.top < a.bottom - 5) out.push('overlap: ' + n + ' / ' + m); }); }); }
  return out; }'''
def check(pg, label):
    m3.check(pg, label)
    sp = pg.evaluate(EXTRA); ok(label + ': no overflow in panels', not sp, sp[:3])
    sv = pg.evaluate(FIGS); ok(label + ': every figure label clear', not sv, sv[:4])

def fill(pg, key, v): pg.fill('[data-act="%s"]' % key, str(v))
def rng(pg, key, v): m3.set_range(pg, '.body [data-act="sl-%s"]' % key, v)
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'4')", [k, m])
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def open4(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '4')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="4"][data-lesson="%d"]' % k)

# one row per mission: (setup, right fields, wrong fields); setup steps: ('sl', key, value), ('act', button), ('moves', [...])
MISSIONS = {
 1: [([('act', 'line-par')], {'total': '180'}, {'total': '360'}), ([('sl', 'al', 100), ('sl', 'be', 35)], {'top': '45'}, {'top': '60'}), ([('sl', 'al', 50), ('sl', 'be', 70)], {'outer': '120'}, {'outer': '60'})],
 2: [([('sl', 'sh', 2.7)], {'ps': '9'}, {'ps': '6'}), ([('sl', 'k', 3)], {'copies': '9'}, {'copies': '3'}), ([('sl', 'd', 10)], {'far': '10'}, {'far': '12'})],
 3: [([('sl', 'c', 100), ('sl', 'p', 90)], {'half': '50'}, {'half': '100'}), ([('sl', 'c', 180), ('act', 'radius')], {'semi': '90'}, {'semi': '180'}), ([('sl', 'c', 130), ('sl', 'p', 270)], {'minor': '115'}, {'minor': '65'})],
 4: [([('sl', 'x', 3)], {'best': '3'}, {'best': '4.5'}), ([('act', 'ghost')], {'sq': '162'}, {'sq': '81'}), ([('sl', 'x', 2)], {'near': '2'}, {'near': '5'})],
 5: [['ca', 'cb', 'join'], ['ca', 'cb', 'line'], ['arc', 'cp', 'cq', 'line'], ['circ', 'step', 'join']],
}
EXTRA_MOVE = {1: 'half', 2: 'guess', 3: 'eye', 4: 'wide'}

def toys(pg, k, L):
    for i, row in enumerate(MISSIONS[k]):
        m = 'M%d' % (i + 1); tag = '%s toy IV.%d %s' % (L, k, m)
        act(pg, 'mission-' + m); check(pg, tag + ' fresh')
        if k == 5:
            act(pg, 'c-' + m.lower()); ok(tag + ': empty canvas refused', not done(pg, k, m) and pg.locator('.feed.no').count() == 1)
            extra = EXTRA_MOVE[i + 1]
            for mv in row[:1] + ([extra] if extra != 'wide' else []): act(pg, 'mv-' + mv)
            if extra == 'wide': act(pg, 'mv-wide')
            for mv in row[1:]: act(pg, 'mv-' + mv)
            act(pg, 'c-' + m.lower()); ok(tag + ': over par refused', not done(pg, k, m) and 'over par' in pg.inner_text('.feed.no')); check(pg, tag + ' over par')
            act(pg, 'mv-undo'); act(pg, 'mv-clear'); ok(tag + ': clear empties the canvas', 'moves 0' in pg.inner_text('.par'))
            for mv in row: act(pg, 'mv-' + mv); check(pg, tag + ' move ' + mv)
            act(pg, 'c-' + m.lower()); ok(tag + ': right construction saved', done(pg, k, m) and pg.locator('.feed.ok').count() == 1); check(pg, tag + ' done')
            continue
        setup, right, wrong = row
        if k == 1 and i == 0:
            for alt in ('alt', 'bis'):
                act(pg, 'line-' + alt); fill(pg, 'total', '180'); act(pg, 'c-m1'); ok(tag + ': wrong line refused ' + alt, not done(pg, k, m)); check(pg, tag + ' line ' + alt)
        for s in setup:
            if s[0] == 'sl': rng(pg, s[1], s[2])
            else: act(pg, s[1])
        for key, v in wrong.items():
            fill(pg, key, v); ok(tag + ' text keyboard ' + key, pg.get_attribute('[data-act="%s"]' % key, 'inputmode') == 'text')
        act(pg, 'c-' + m.lower()); ok(tag + ': wrong answer refused', not done(pg, k, m) and pg.locator('.feed.no').count() == 1); check(pg, tag + ' refused')
        for key, v in right.items(): fill(pg, key, v)
        act(pg, 'c-' + m.lower()); ok(tag + ': right answer saved', done(pg, k, m) and pg.locator('.feed.ok').count() == 1); check(pg, tag + ' done')
    if k in (1, 3, 4):  # drag a corner, the bead, the hit point
        act(pg, 'mission-M1')
        was = pg.evaluate("document.querySelector('.lview .pic svg').innerHTML")
        h_ = pg.locator('.lview .pic svg .handle').bounding_box(); box = pg.locator('.lview .pic svg').bounding_box()
        x, y = h_['x'] + h_['width'] / 2, h_['y'] + h_['height'] / 2
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(box['x'] + box['width'] * .2, box['y'] + box['height'] * (.3 if k != 4 else .5), steps=5); pg.mouse.up()
        ok(L + ' toy IV.%d: drag moves the figure' % k, pg.evaluate("document.querySelector('.lview .pic svg').innerHTML") != was); check(pg, L + ' toy IV.%d dragged' % k)
    if k == 1:  # extreme shapes keep every label clear
        for al, be in ((20, 20), (20, 120), (120, 20), (120, 40), (40, 120), (80, 80)):
            rng(pg, 'al', al); rng(pg, 'be', be)
            for line in ('line-par', 'line-alt', 'line-bis'): act(pg, line); check(pg, L + ' canvas %d/%d %s' % (al, be, line))
        act(pg, 'line-par')
    if k == 3:
        for c in (40, 100, 180):
            for p in (0, 90, 200, 270, 340): rng(pg, 'c', c); rng(pg, 'p', p); check(pg, L + ' hoop c=%d p=%d' % (c, p))

def popup(pg, k, L):
    act(pg, 'explain'); pg.wait_for_selector('.cols.explain svg'); tag = '%s see it move IV.%d' % (L, k)
    before = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
    for sl in pg.eval_on_selector_all('.cols.explain input[type=range]', 'e => e.map(x => [x.dataset.act, x.min, x.max, x.step])'):
        for v in (sl[1], sl[2], str((float(sl[1]) + float(sl[2])) / 2)):
            m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], v); check(pg, '%s %s=%s' % (tag, sl[0], v))
        m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], sl[2])
    ok(tag + ': the figure moves with its sliders', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != before)
    if k < 5:
        box = pg.locator('.cols.explain .xfig svg').bounding_box()
        was = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
        pg.mouse.move(box['x'] + box['width'] * .5, box['y'] + box['height'] * .5); pg.mouse.down(); pg.mouse.move(box['x'] + box['width'] * .2, box['y'] + box['height'] * .3, steps=4); pg.mouse.up()
        if k != 2: ok(tag + ': drag moves the figure', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != was)
        check(pg, tag + ' dragged')
    act(pg, 'close')

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['4'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge IV.%d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'4')", k) == 0)
    frac = {'tp': '4/3', 'tr': '4/3'}
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            if p['type'] == 'num':
                fill(pg, p['id'], frac.get(p['id'], p['answer'])); ok(L + ' forge IV.%d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            elif p['type'] == 'pick':
                act(pg, '%s-%s' % (p['id'], p['answer']))
            else:
                for x in p['answer']: act(pg, '%s-%s' % (p['id'], x))
        check(pg, L + ' IV.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge IV.%d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'4')", k) == 3)
    check(pg, L + ' IV.%d forge graded' % k)

def lesson(pg, k, L, shot):
    open4(pg, k)
    total = int(pg.inner_text('.rail .step').split()[-1]); text = ''
    ok(L + ' IV.%d beat count' % k, total == (9 if k in (1, 5) else 8), total)
    for i in range(total):
        kind = pg.get_attribute('.lsn', 'data-kind'); tag = '%s IV.%d beat %d %s' % (L, k, i + 1, kind)
        check(pg, tag); text += pg.inner_text('.lsn')
        if kind in ('story', 'opening', 'closing'):
            painted = 'ch4-opening.jpg' if kind == 'opening' else 'ch4-closing.jpg' if kind == 'closing' else 'f%d-thumb.jpg' % k if i == (1 if k == 1 else 0) else None
            if painted:  # M9b: shelf opening, closing and each lesson's first story panel are painted 960x720 plates
                ok(tag + ': painted plate ' + painted, pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch4/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(tag + ': coded plate, no raster art', pg.locator('.lplate svg').count() == 1 and pg.locator('img.lart').count() == 0)
            cup = pg.locator('[data-act="cup"]')
            if cup.count(): cup.click(); ok(tag + ': coffee cup saved', pg.evaluate("TPF.store.hasCup('ch4/f3/h')"))
        elif kind == 'toy':
            toys(pg, k, L)
            ok(L + ' IV.%d vaulted by the toy' % k, pg.evaluate("k => TPF.store.lessonDone(k,'4')", k))
            if k == 1: act(pg, 'mission-M1'); rng(pg, 'al', 65); rng(pg, 'be', 45); act(pg, 'line-par'); shot('2-toy')
            if k == 5: act(pg, 'mission-M3'); shot('5-compass')
            popup(pg, k, L)
            if k == 1:
                act(pg, 'explain')
                for key, v in (('al', 65), ('be', 50), ('t', 100)): m3.set_range(pg, '.cols.explain [data-act="sl-%s"]' % key, v)
                shot('3-popup'); act(pg, 'close')
        elif kind == 'bench':
            for s in range(4):
                check(pg, tag + ' step %d' % (s + 1)); text += pg.inner_text('.lsn')
                ok(tag + ' step %d: figure and TeX' % (s + 1), pg.locator('.lview svg').count() == 1 and pg.locator('.formula .katex').count() == 1)
                if k == 2 and s == 3: shot('7-bench')
                if s < 3: act(pg, 'bench-next')
        elif kind == 'forge':
            forge(pg, k, L)
        if i < total - 1: act(pg, 'beat-next')
    ok(L + ' IV.%d: default hero name in the story' % k, 'avi' in text.lower())

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm9a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    # ---- hub ----
    act(pg, 'shelf-4')
    ok(L + ': Shelf IV open and launchable', pg.locator('.vlessons button').count() == 5 and pg.locator('.vlock').count() == 0 and pg.locator('img.vhero').count() == 1 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': Shelf IV hub shows the painted opening plate and 5 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch4/ch4-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch4/f%d-thumb.jpg' % j for j in range(1, 6)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': 0 of 5 to start', '0 of 5' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf IV', subs[:5] == ['16 cards', '6 pins', 'None yet', '5 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh'); shot('1-hub')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'MIRROR RINK')):
        act(pg, 'drawer-' + d); ok(L + ': fresh ' + d, need in pg.inner_text('.dialog'), pg.inner_text('.dialog')[:200]); check(pg, L + ' fresh ' + d); act(pg, 'close')
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn'); ok(L + ': hub opens IV.1', pg.locator('.lsn[data-shelf="4"][data-lesson="1"]').count() == 1)

    for k in range(1, 6): lesson(pg, k, L, shot)
    ok(L + ': the last lesson ends on the chapter closing', pg.get_attribute('.lsn', 'data-kind') == 'closing' and pg.locator('[data-act="beat-next"]').inner_text().startswith('THE ASSAY'))
    pg.wait_for_selector('[data-act="vault-home"]'); check(pg, L + ' closing'); shot('6-closing')
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-4')
    ok(L + ': progress persists (5 of 5, three stars)', pg.evaluate("TPF.store.lessonsDone('4') === 5 && [1,2,3,4,5].every(k => TPF.store.fieldStars(k,'4') === 3)") and '5 of 5' in pg.inner_text('.vplate'))
    ok(L + ': other shelves untouched', pg.evaluate("['0','1','2','3'].every(s => TPF.store.lessonsDone(s) === 0 && TPF.store.pins(s).length === 0)"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': six pins broken', pg.locator('.pinc .claim').count() == 6); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t); check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 16 CODEX cards opened', n == 16, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 5 margin notes', n == 5, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': five toy cards', pg.locator('.tcard').count() == 5); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in range(1, 6):
        pg.evaluate("k => TPFStage.openModal('plate-4-' + k)", k); check(pg, L + ' plate pop-up IV.%d' % k); act(pg, 'close')
    pg.evaluate("location.hash = '#/shelf/4/5'"); pg.wait_for_selector('.lsn[data-shelf="4"][data-lesson="5"]'); ok(L + ': deep link #/shelf/4/5', True)
    pg.evaluate("location.hash = '#/home'"); pg.wait_for_selector('.vhub'); act(pg, 'shelf-4')

    # ---- the full Assay, all four tiers, right answers ----
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok(L + ': #/assay/4', pg.evaluate('location.hash') == '#/assay/4'); check(pg, L + ' assay brief')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, '4')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['4'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            if t == 4 and i == 0: shot('4-assay')
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'4')", T))
    check(pg, L + ' assay results')

    # every item in the pool renders cleanly on the real item screen, unanswered and answered wrong
    if w in (1024, 1180):
        seen = set()
        for seed in range(1, 80):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, '4')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen:
                    seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
                    m4.answer(pg, o, False); act(pg, 'submit'); ok(L + ' pool %s: wrong answer refused' % o['id'], pg.locator('.verdict.ok').count() == 0); check(pg, L + ' pool %s answered' % o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-4')
    ok(L + ': stamp shows on the hub', 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps ch4 beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.ch4 && d.ch4.f5.field === 3 && d.ch4.ride.T4.passed && d.ch1); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm9a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '3-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm9a-ch4-montage.png')); pg.close()

def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(m1.Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    static_checks()
    only = sys.argv[1:]
    with sync_playwright() as p:
        br = p.chromium.launch()
        for w, h in VIEWPORTS:
            if only and str(w) not in only: continue
            run(br, base, w, h, shots=(w, h) == (1180, 820))
            print('%dx%d done %s' % (w, h, m1.results.get('%dx%d' % (w, h))), flush=True)
        if not only or '1180' in only: montage(br)
        br.close()
    srv.shutdown()
    for k, (p_, f_) in m1.results.items(): print('%-10s %d passed, %d failed' % (k, p_, f_))
    fails = sum(v[1] for v in m1.results.values())
    print('TOTAL %d passed, %d failed' % (sum(v[0] for v in m1.results.values()), fails))
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
