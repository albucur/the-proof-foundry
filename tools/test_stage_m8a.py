#!/usr/bin/env python3
"""M8a Shelf III (Line Meets Circle) checks on index.html across four viewports: hub selection, every story beat of the four
lessons, toys through the real controls (with the BONUS: taxicab tab), "See it move" pop-ups, Bench Demos, Forge Jobs,
CODEX / Scrap Heap / Margin Notes, the full 4-tier Assay, save safety.
Run: .venv/bin/python tools/test_stage_m8a.py [width ...]   (writes tools/shots/m8a-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-ch3-art.js', 'assets/js/stage-ch3-data.js', 'assets/js/stage-ch3-toys.js', 'assets/js/stage-ch3-bench.js',
         'chapters/ch3/ride-data.js', 'assets/css/stage-ch3.css', 'assets/js/stage-hub.js', 'assets/js/stage-lesson.js']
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
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'3')", [k, m])
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def open3(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '3')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="3"][data-lesson="%d"]' % k)

# one row per mission: (sliders, right fields, wrong fields)
MISSIONS = {
 1: [({'s': 7}, {'lo': '3', 'hi': '4'}, {'lo': '3', 'hi': '5'}), ({}, {'prod': '12'}, {'prod': '24'}), ({'s': 9}, {'count': '0'}, {'count': '2'})],
 2: [({'t': 100}, {'left': '25'}, {'left': '49'}), ({'t': 100}, {'ra': '9', 'rb': '16'}, {'ra': '16', 'rb': '9'}), ({'dx': 6, 'dy': 8}, {'d': '10'}, {'d': '14'})],
 3: [({'s': 4}, {'px': '2', 'py': '2'}, {'px': '4', 'py': '0'}), ({'s': 5}, {'disc': '-36'}, {'disc': '36'}), ({'s': -4}, {'gs': '-4', 'gx': '-2'}, {'gs': '-4', 'gx': '2'}), ({'p': 1}, {'pie': '4'}, {'pie': '3.14'})],
 4: [({'h': 3, 'k': -4, 'a': 1}, {'z1': '1', 'z2': '5'}, {'z1': '-1', 'z2': '5'}), ({'h': 4, 'k': 4, 'a': -0.25}, {'land': '8'}, {'land': '4'}), ({'h': 2, 'k': 3, 'a': -0.5}, {'top': '3', 'at': '2'}, {'top': '2', 'at': '3'})],
}

def toys(pg, k, L):
    for i, (sl, right, wrong) in enumerate(MISSIONS[k]):
        m = 'M%d' % (i + 1); tag = '%s toy III.%d %s' % (L, k, m)
        act(pg, 'mission-' + m); check(pg, tag + ' fresh')
        for key, v in sl.items(): rng(pg, key, v)
        for key, v in wrong.items():
            fill(pg, key, v); ok(tag + ' text keyboard ' + key, pg.get_attribute('[data-act="%s"]' % key, 'inputmode') == 'text')
        act(pg, 'c-' + m.lower()); ok(tag + ': wrong answer refused', not done(pg, k, m) and pg.locator('.feed.no').count() == 1); check(pg, tag + ' refused')
        for key, v in right.items(): fill(pg, key, v)
        act(pg, 'c-' + m.lower()); ok(tag + ': right answer saved', done(pg, k, m) and pg.locator('.feed.ok').count() == 1); check(pg, tag + ' done')
    if k == 3:
        act(pg, 'explain-taxi'); ok(L + ' taxicab pop-up opens', pg.locator('.cols.explain svg').count() == 1); 
        for p, word, val in ((2, 'EUCLID', '3.142'), (1.5, 'IN BETWEEN', None), (1, 'TAXICAB', '4.000')):
            m3.set_range(pg, '.cols.explain [data-act="sl-p"]', p); t = pg.inner_text('.cols.explain') 
            shown = pg.evaluate("document.querySelector('.cols.explain svg').textContent")
            ok(L + ' taxicab morph p=%s' % p, word in shown and (val is None or val in shown), shown); check(pg, L + ' taxicab p=%s' % p)
        act(pg, 'close')

def popup(pg, k, L):
    act(pg, 'explain'); pg.wait_for_selector('.cols.explain svg'); tag = '%s see it move III.%d' % (L, k)
    before = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
    for sl in pg.eval_on_selector_all('.cols.explain input[type=range]', 'e => e.map(x => [x.dataset.act, x.min, x.max, x.step])'):
        for v in (sl[1], sl[2], str((float(sl[1]) + float(sl[2])) / 2)):
            m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], v); check(pg, '%s %s=%s' % (tag, sl[0], v))
        m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], sl[2])
    ok(tag + ': the figure moves with its sliders', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != before)
    box = pg.locator('.cols.explain .xfig svg').bounding_box()
    if k < 4:  # drag across the figure
        was = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
        pg.mouse.move(box['x'] + box['width'] * .5, box['y'] + box['height'] * .5); pg.mouse.down(); pg.mouse.move(box['x'] + box['width'] * .3, box['y'] + box['height'] * .5, steps=4); pg.mouse.up()
        ok(tag + ': drag moves the figure', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != was)
        check(pg, tag + ' dragged')
    act(pg, 'close')

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['3'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge III.%d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'3')", k) == 0)
    frac = {'aa': '−1/12', 'ya': '5/3', 'ab': '-1/4', 'ac': '-0.1', 'd': '6.32', 's': '21.21'}
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            if p['type'] == 'num':
                fill(pg, p['id'], frac.get(p['id'], p['answer'])); ok(L + ' forge III.%d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            else:
                for x in p['answer']: act(pg, '%s-%s' % (p['id'], x))
        check(pg, L + ' III.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge III.%d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'3')", k) == 3)
    check(pg, L + ' III.%d forge graded' % k)

def lesson(pg, k, L, shot):
    open3(pg, k)
    total = int(pg.inner_text('.rail .step').split()[-1]); text = ''
    ok(L + ' III.%d beat count' % k, total == (9 if k in (1, 4) else 8), total)
    for i in range(total):
        kind = pg.get_attribute('.lsn', 'data-kind'); tag = '%s III.%d beat %d %s' % (L, k, i + 1, kind)
        check(pg, tag); text += pg.inner_text('.lsn')
        if kind in ('story', 'opening', 'closing'):
            painted = 'ch3-opening.jpg' if kind == 'opening' else 'ch3-closing.jpg' if kind == 'closing' else 'f%d-thumb.jpg' % k if i == (1 if k == 1 else 0) else None
            if painted:  # M8b: shelf opening, closing and each lesson's first story panel are painted 960x720 plates
                ok(tag + ': painted plate ' + painted, pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch3/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(tag + ': coded plate, no raster art', pg.locator('.lplate svg').count() == 1 and pg.locator('img.lart').count() == 0)
            cup = pg.locator('[data-act="cup"]')
            if cup.count(): cup.click(); ok(tag + ': coffee cup saved', pg.evaluate("TPF.store.hasCup('ch3/f2/h')"))
            if k == 1 and i == 1: shot('0-story')
        elif kind == 'toy':
            toys(pg, k, L)
            ok(L + ' III.%d vaulted by the toy' % k, pg.evaluate("k => TPF.store.lessonDone(k,'3')", k))
            act(pg, 'mission-M2' if k != 1 else 'mission-M1')
            if k == 2: rng(pg, 't', 33)
            if k == 2: shot('2-toy')
            popup(pg, k, L)
            if k == 3:
                act(pg, 'mission-M4'); act(pg, 'explain-taxi'); m3.set_range(pg, '.cols.explain [data-act="sl-p"]', 1.25); shot('3-popup'); act(pg, 'close')
        elif kind == 'bench':
            for s in range(4):
                check(pg, tag + ' step %d' % (s + 1)); text += pg.inner_text('.lsn')
                ok(tag + ' step %d: figure and TeX' % (s + 1), pg.locator('.lview svg').count() == 1 and pg.locator('.formula .katex').count() == 1)
                if k == 1 and s == 3: shot('5-bench')
                if s < 3: act(pg, 'bench-next')
        elif kind == 'forge':
            forge(pg, k, L)
        if i < total - 1: act(pg, 'beat-next')
    ok(L + ' III.%d: default hero name in the story' % k, 'avi' in text.lower())

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm8a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    # ---- hub ----
    act(pg, 'shelf-3')
    ok(L + ': Shelf III open and launchable', pg.locator('.vlessons button').count() == 4 and pg.locator('.vlock').count() == 0 and pg.locator('img.vhero').count() == 1 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': Shelf III hub shows the painted opening plate and 4 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch3/ch3-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch3/f%d-thumb.jpg' % j for j in range(1, 5)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': 0 of 4 to start', '0 of 4' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf III', subs[:5] == ['14 cards', '6 pins', 'None yet', '4 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh'); shot('1-hub')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'GRAPH PRESS')):
        act(pg, 'drawer-' + d); ok(L + ': fresh ' + d, need in pg.inner_text('.dialog'), pg.inner_text('.dialog')[:200]); check(pg, L + ' fresh ' + d); act(pg, 'close')
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn'); ok(L + ': hub opens III.1', pg.locator('.lsn[data-shelf="3"][data-lesson="1"]').count() == 1)

    for k in range(1, 5): lesson(pg, k, L, shot)
    ok(L + ': the last lesson ends on the chapter closing', pg.get_attribute('.lsn', 'data-kind') == 'closing' and pg.locator('[data-act="beat-next"]').inner_text().startswith('THE ASSAY'))
    pg.wait_for_selector('[data-act="vault-home"]'); check(pg, L + ' closing'); shot('6-closing')
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-3')
    ok(L + ': progress persists (4 of 4, three stars)', pg.evaluate("TPF.store.lessonsDone('3') === 4 && [1,2,3,4].every(k => TPF.store.fieldStars(k,'3') === 3)") and '4 of 4' in pg.inner_text('.vplate'))
    ok(L + ': other shelves untouched', pg.evaluate("['0','1','2'].every(s => TPF.store.lessonsDone(s) === 0 && TPF.store.pins(s).length === 0)"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': six pins broken', pg.locator('.pinc .claim').count() == 6); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 5):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t); check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 14 CODEX cards opened', n == 14, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in range(1, 5):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 5 margin notes', n == 5, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': four toy cards', pg.locator('.tcard').count() == 4); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in range(1, 5):
        pg.evaluate("k => TPFStage.openModal('plate-3-' + k)", k); check(pg, L + ' plate pop-up III.%d' % k); act(pg, 'close')

    # ---- the full Assay, all four tiers, right answers ----
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok(L + ': #/assay/3', pg.evaluate('location.hash') == '#/assay/3'); check(pg, L + ' assay brief')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, '3')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['3'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            if t == 4 and i == 0: shot('4-assay')
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'3')", T))
    check(pg, L + ' assay results')

    # every item in the pool renders cleanly on the real item screen, unanswered and answered wrong
    if w in (1024, 1180):
        seen = set()
        for seed in range(1, 80):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, '3')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen:
                    seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
                    m4.answer(pg, o, False); act(pg, 'submit'); ok(L + ' pool %s: wrong answer refused' % o['id'], pg.locator('.verdict.ok').count() == 0); check(pg, L + ' pool %s answered' % o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-3')
    ok(L + ': stamp shows on the hub', 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps ch3 beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.ch3 && d.ch3.f4.field === 3 && d.ch3.ride.T4.passed && d.ch1); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm8a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '3-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm8a-ch3-montage.png')); pg.close()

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
