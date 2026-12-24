#!/usr/bin/env python3
"""M7a Shelf 0 (Bench Check) checks on index.html across four viewports: hub selection, all nine lessons, toys through the real
controls, pop-ups, Bench Demos, Forge Jobs, CODEX / Scrap Heap / Margin Notes, the full 4-tier Assay, save safety.
Run: .venv/bin/python tools/test_stage_m7a.py [width ...]   (writes tools/shots/m7a-*.png)"""
import base64, functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-ch0-art.js', 'assets/js/stage-ch0-data.js', 'assets/js/stage-ch0-toys.js', 'assets/js/stage-ch0-bench.js',
         'chapters/ch0/ride-data.js', 'assets/css/stage-ch0.css', 'assets/js/stage-hub.js']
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

EXTRA = r'''() => [...document.querySelectorAll('#stage .dialog,#stage .cols,#stage .cols>div,#stage .tcard,#stage .pinc,#stage .tabs,#stage .vplate,#stage .vlessons,#stage .vshelves,#stage .xfig,#stage .xread')]
  .filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)).map(e => e.className + ' ' + e.scrollHeight + '>' + e.clientHeight)'''
def check(pg, label):
    m3.check(pg, label)
    sp = pg.evaluate(EXTRA); ok(label + ': no overflow in panels', not sp, sp[:3])

def fill(pg, key, v): pg.fill('[data-act="%s"]' % key, str(v))
def rng(pg, key, v): m3.set_range(pg, '.body [data-act="sl-%s"]' % key, v)
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'0')", [k, m])
def open0(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '0')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="0"][data-lesson="%d"]' % k)

# one row per mission: (sliders, fields, choice, a wrong field set or wrong choice)
MISSIONS = {
 1: [({'x': 3}, {'sq': '-9', 'br': '9'}, None, {'sq': '9', 'br': '9'}), ({}, {'cube': '-8', 'frac': '3'}, None, {'cube': '-8', 'frac': '5'}), ({}, {'fix': '-11'}, None, {'fix': '7'})],
 2: [({'a': 12, 'b': 18}, {'meet': '36'}, None, {'meet': '216'}), ({}, {'p': '2', 'q': '2', 'sum': '5'}, None, {'p': '2', 'q': '2', 'sum': '2'}), ({'a': 4, 'b': 9}, {'prod': '36'}, None, {'prod': '13'})],
 3: [({}, {'fac': '8'}, None, {'fac': '2'}), ({'n': 0}, {'zero': '1'}, None, {'zero': '0'}), ({'n': -3}, {'neg': '1/8'}, None, {'neg': '-6'})],
 4: [({'k': -1}, None, 'gt', 'lt'), ({'x': -4}, None, 'b', 'a'), ({'x': -5}, {'edge': '-5'}, 'ge', {'edge': '5'})],
 5: [({'bx': 4, 'by': 11}, {'slope': '3'}, None, {'slope': '-3'}), ({'deg': 90}, {'run': '-9', 'rise': '3'}, None, {'run': '9', 'rise': '3'}), ({}, {'prod': '-1'}, None, {'prod': '1'})],
 6: [({'sc': 3}, {'face': '9'}, None, {'face': '6'}), ({}, {'cubes': '27'}, None, {'cubes': '9'}), ({'sc': 2}, {'paint': '4'}, None, {'paint': '8'})],
 7: [({'t': 100}, {'sum': '180'}, None, {'sum': '360'}), ({'A': 40, 'B': 60}, {'big': '80'}, None, {'big': '40'}), ({}, {'four': '360'}, None, {'four': '180'})],
 8: [({'w': 2, 'hh': 3}, {'area': '42'}, None, {'area': '48'}), ({'push': 100}, {'per': '28'}, None, {'per': '22'}), ({'w': 2, 'hh': 3}, {'mid': '34'}, None, {'mid': '28'})],
 9: [({'s': 7}, {'p7': '1/6'}, None, {'p7': '1/11'}), ({'s': 12}, {'n12': '1'}, None, {'n12': '2'}), ({'v': 100}, {'med': '3', 'mean': '22.4'}, None, {'med': '22.4', 'mean': '22.4'})],
}
EXPLAIN = {1: ('x', -4), 2: ('t', 36), 3: ('x', 2), 4: ('k', -0.6), 5: ('deg', 90), 6: ('k', 4), 7: ('t', 100), 8: ('push', 100), 9: ('v', 100)}

def toy(pg, k, L, shot):
    for n, (sl, fields, choice, bad) in enumerate(MISSIONS[k]):
        m = 'M%d' % (n + 1); act(pg, 'mission-' + m)
        for key, v in sl.items(): rng(pg, key, v)
        if fields is None:
            act(pg, 'ch-' + bad); act(pg, 'c-' + m.lower()); ok(L + ' 0.%d %s wrong answer refused' % (k, m), not done(pg, k, m))
            act(pg, 'ch-' + choice)
        else:
            for a, v in (bad if choice is None else {**fields, **bad}).items(): fill(pg, a, v)
            if choice: act(pg, 'ch-' + choice)
            act(pg, 'c-' + m.lower()); ok(L + ' 0.%d %s wrong answer refused' % (k, m), not done(pg, k, m))
            for a, v in fields.items(): fill(pg, a, v)
            ok(L + ' 0.%d %s text keyboard' % (k, m), all(pg.get_attribute('[data-act="%s"]' % a, 'inputmode') == 'text' for a in fields))
        act(pg, 'c-' + m.lower()); ok(L + ' 0.%d %s saved' % (k, m), done(pg, k, m))
        check(pg, L + ' 0.%d toy %s' % (k, m))
        if shot and k == 5 and m == 'M1': pg.wait_for_timeout(3500); shot('2-toy')

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['0'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge 0.%d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'0')", k) == 0)
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            v = p['answer']
            if p['type'] == 'num': fill(pg, p['id'], v); ok(L + ' forge 0.%d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            elif p['type'] == 'tiles':
                for x in v: act(pg, '%s-%s' % (p['id'], x))
            else: act(pg, '%s-%s' % (p['id'], v))
        check(pg, L + ' 0.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge 0.%d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'0')", k) == 3)
    check(pg, L + ' 0.%d forge graded' % k)

def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm7a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    # ---- hub ----
    ok(L + ': fresh hub keeps NEXT on Shelf I', pg.locator('.chip-next').count() == 1 and pg.locator('[data-act="shelf-1"] .chip-next').count() == 1 and pg.get_attribute('.vplate', 'data-shelf') == '1')
    ok(L + ': optional badge on the Shelf 0 tile', 'OPTIONAL WARM-UP' in pg.inner_text('[data-act="shelf-0"]'))
    act(pg, 'shelf-0')
    ok(L + ': Shelf 0 open, never locked', pg.locator('.vlessons button').count() == 9 and pg.locator('.vlock').count() == 0 and pg.locator('img.vhero').count() == 1 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': 0 of 9 to start', '0 of 9' in pg.inner_text('.vplate'))
    # M7b: painted opening hero + nine painted 4:3 lesson thumbnails, loaded whole and uncropped
    ok(L + ': Shelf 0 hub shows the painted opening plate and 9 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch0/ch0-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch0/f%d-thumb.jpg' % j for j in range(1, 10)]
       and pg.locator('.vlessons svg').count() == 0 and pg.locator('.vhero.coded').count() == 0
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf 0', subs[:5] == ['18 cards', '9 pins', 'None yet', '9 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh'); shot('1-hub')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'ODDS GRID')):
        act(pg, 'drawer-' + d); t = pg.inner_text('.dialog')
        ok(L + ': %s drawer (fresh)' % d, need.lower() in t.lower() and 'shelf 0' in t.lower(), t[:80]); check(pg, L + ' ' + d + ' fresh'); act(pg, 'close')
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy')
    ok(L + ': Assay 0 waits for nine plates', pg.evaluate('location.hash') == '#/assay/0' and pg.locator('[data-act="tier-T1"]').is_disabled() and 'Shelf 0' in pg.inner_text('.board'))
    check(pg, L + ' assay locked'); act(pg, 'home'); pg.wait_for_selector('.vhub')

    # ---- every lesson ----
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn[data-shelf="0"]'); ok(L + ': route #/shelf/0/1', pg.evaluate('location.hash') == '#/shelf/0/1')
    for k in range(1, 10):
        open0(pg, k, 'story')
        if k == 1: act(pg, 'sec-story'); ok(L + ': shelf opening first', m3.kind(pg) == 'opening')
        seen = 0
        while m3.kind(pg) in ('opening', 'story'):
            seen += 1; check(pg, L + ' 0.%d plate %d' % (k, seen))
            painted = 'ch0-opening.jpg' if (k == 1 and seen == 1) else 'f%d-thumb.jpg' % k if seen == (2 if k == 1 else 1) else None
            if painted:  # M7b: shelf opening and each lesson's first story panel are painted 960x720 plates
                ok(L + ' 0.%d plate %d is the painted plate %s' % (k, seen, painted), pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch0/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(L + ' 0.%d plate %d is a coded SVG, no raster' % (k, seen), pg.locator('.lplate svg').count() == 1 and pg.locator('.lview img').count() == 0)
            act(pg, 'beat-next')
        ok(L + ' 0.%d: story beats then toy' % k, seen == (4 if k == 1 else 3) and m3.kind(pg) == 'toy')
        ok(L + ' 0.%d: player name defaults to Avi' % k, pg.evaluate("document.getElementById('stage').innerHTML.indexOf('{{PLAYER}}') < 0"))
        check(pg, L + ' 0.%d toy open' % k)
        toy(pg, k, L, shot)
        act(pg, 'explain'); ok(L + ' 0.%d: See it move opens' % k, m1.modal_open(pg) and pg.locator('.cols.explain svg.geo').count() == 1); check(pg, L + ' 0.%d pop-up' % k)
        key, v = EXPLAIN[k]; before = pg.inner_html('.cols.explain .pic')
        m3.set_range(pg, '.cols.explain [data-act="sl-%s"]' % key, v)
        ok(L + ' 0.%d: pop-up figure moves' % k, pg.inner_html('.cols.explain .pic') != before); check(pg, L + ' 0.%d pop-up moved' % k)
        if k == 3: shot('5-popup')
        act(pg, 'close')
        act(pg, 'beat-next'); ok(L + ' 0.%d: Bench Demo' % k, m3.kind(pg) == 'bench')
        for s in range(4):
            check(pg, L + ' 0.%d bench step %d' % (k, s + 1))
            if k == 1 and s == 2: shot('3-bench')
            if s < 3: act(pg, 'bench-next')
        act(pg, 'beat-next'); ok(L + ' 0.%d: Forge Job after the demo' % k, m3.kind(pg) == 'forge')
        forge(pg, k, L)
        if k == 9:
            act(pg, 'beat-next'); ok(L + ': shelf closing', m3.kind(pg) == 'closing' and '9 of 9' in pg.inner_text('.lsn')); check(pg, L + ' closing')
            ok(L + ': shelf closing shows the painted closing plate', pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return !!i && i.getAttribute('src') === 'assets/art/ch0/ch0-closing.jpg' && i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()") and pg.locator('.lplate').count() == 0)

    # ---- persisted, vault drawers ----
    pg.reload(); pg.wait_for_selector('.lsn'); pg.evaluate("TPFStage.go('#/home')"); pg.wait_for_selector('.vhub')
    ok(L + ': progress persists (9 of 9, three stars)', pg.evaluate("TPF.store.lessonsDone('0') === 9 && [1,2,3,4,5,6,7,8,9].every(k => TPF.store.fieldStars(k,'0') === 3)") and '9 of 9' in pg.inner_text('.vplate'))
    ok(L + ': Shelf I still NEXT after the warm-up', pg.locator('[data-act="shelf-1"] .chip-next').count() == 1 and pg.locator('.chip-next').count() == 1)
    ok(L + ': Shelf I untouched', pg.evaluate("TPF.store.lessonsDone('1') === 0 && TPF.store.lessonsDone('2') === 0"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': nine pins broken', pg.locator('.pinc .claim').count() == 9); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 10):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t)
                if w == 1024 or t == 'plate': check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 18 CODEX cards opened', n == 18, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in range(1, 10):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 9 margin notes', n == 9, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': nine toy cards', pg.locator('.tcard').count() == 9); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in range(1, 10):
        pg.evaluate("k => TPFStage.openModal('plate-0-' + k)", k); check(pg, L + ' plate pop-up 0.%d' % k); act(pg, 'close')

    # ---- the full Assay, all four tiers, right answers ----
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); check(pg, L + ' assay brief'); shot('4-assay')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, '0')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['0'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'0')", T))
    check(pg, L + ' assay results')

    # every item in the pool renders cleanly on the real item screen (smallest screen)
    if w == 1024:
        seen = set()
        for seed in range(1, 60):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, '0')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen: seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub')
    ok(L + ': stamp shows on the hub', 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps ch0 beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.ch0 && d.ch0.f9.field === 3 && d.ch0.ride.T4.passed && d.ch1); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm7a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '5-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm7a-ch0-montage.png')); pg.close()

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
        if not only or '1180' in only: montage(br)
        br.close()
    srv.shutdown()
    for k, (p_, f_) in m1.results.items(): print('%-10s %d passed, %d failed' % (k, p_, f_))
    fails = sum(v[1] for v in m1.results.values())
    print('TOTAL %d passed, %d failed' % (sum(v[0] for v in m1.results.values()), fails))
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
