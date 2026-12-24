#!/usr/bin/env python3
"""M14a Shelf IX (Taming Infinity) checks on index.html across four viewports: hub selection, every story beat of the five
lessons, toys through the real controls (sliders, drag, dial), "See it move" pop-ups, Bench Demos, Forge Jobs,
CODEX / Scrap Heap / Margin Notes, the full 4-tier Assay, save safety.
Run: .venv/bin/python tools/test_stage_m14a.py [width ...]   (writes tools/shots/m14a-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-ch9-art.js', 'assets/js/stage-ch9-data.js', 'assets/js/stage-ch9-toys.js', 'assets/js/stage-ch9-bench.js',
         'chapters/ch9/ride-data.js', 'assets/css/stage-ch9.css', 'assets/js/stage-hub.js', 'assets/js/stage-lesson.js']
OLD = 'av' + 'ram'
NOPE = 'ramanu' + 'jan'
RETIRED = m3.RETIRED

def static_checks():
    m1.current[0] = 'static'
    sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf8').read()
    for f in FILES:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no hardwired hero name', OLD not in s.lower())
        ok(f + ': excluded name absent', NOPE not in s.lower())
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
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'9')", [k, m])
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def open4(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '9')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="9"][data-lesson="%d"]' % k)

# one row per mission: (setup, right fields, wrong fields, ready); setup steps: ('sl', key, value), ('act', button). ready = the instrument already stands set.
def go(path): return [('act', 'go-' + c) for c in path]
MISSIONS = {
 1: [([('sl', 'n', 4)], {'g1': '1/16'}, {'g1': '1/8'}, False), ([('act', 's-thirds')], {'g2': '1/2'}, {'g2': '1/3'}, False), ([('act', 's-harmonic'), ('sl', 'n', 8)], {'g3': '2.72'}, {'g3': '2'}, False)],
 2: [([], {'t1': '1'}, {'t1': '2'}, True), ([('sl', 'depth', 1)], {'t2': '5/4'}, {'t2': '1'}, False), ([('sl', 'depth', 4)], {'t3': '4/3'}, {'t3': '5/4'}, False)],
 3: [([], {'p1': '3'}, {'p1': '4'}, True), ([('act', 'n-96')], {'p2': '3.143'}, {'p2': '3.2'}, False), ([], {'p3': '0.0017'}, {'p3': '0.02'}, True)],
 4: [([('sl', 'step', 1)], {'k1': '4'}, {'k1': '3'}, False), ([('sl', 'step', 3)], {'k2': '64/9'}, {'k2': '16/3'}, False), ([('sl', 'step', 2)], {'k3': '40/27'}, {'k3': '4/3'}, False)],
 5: [([('act', 'h-one')], {'h1': '8'}, {'h1': '7'}, False), ([('act', 'h-bus')], {'h2': '9'}, {'h2': '10'}, False), ([('act', 'h-diag')] + [('act', 'd-next')] * 6, {'h3': '6'}, {'h3': '5'}, False)],
}
FRAC = {'quart': '4/3', 'seg': '4/3', 'tall': '32/3', 'per': '64/9', 'klim': '8/5'}

def toys(pg, k, L):
    for i, (setup, right, wrong, ready) in enumerate(MISSIONS[k]):
        m = 'M%d' % (i + 1); tag = '%s toy IX.%d %s' % (L, k, m)
        act(pg, 'mission-' + m); check(pg, tag + ' fresh')
        if not ready:
            for key, v in right.items(): fill(pg, key, v)
            act(pg, 'c-' + m.lower()); ok(tag + ': refused before the instrument is set', not done(pg, k, m) and pg.locator('.feed.no').count() == 1)
        for s in setup:
            if s[0] == 'sl': rng(pg, s[1], s[2])
            else: act(pg, s[1])
        check(pg, tag + ' set')
        if k == 1 and m == 'M2': shot_hold['toy']()
        for key, v in wrong.items():
            fill(pg, key, v); ok(tag + ' text keyboard ' + key, pg.get_attribute('[data-act="%s"]' % key, 'inputmode') == 'text')
        act(pg, 'c-' + m.lower()); ok(tag + ': wrong answer refused', not done(pg, k, m) and pg.locator('.feed.no').count() == 1, (done(pg, k, m), pg.locator('.feed').all_inner_texts())); check(pg, tag + ' refused')
        for key, v in right.items(): fill(pg, key, v)
        act(pg, 'c-' + m.lower()); ok(tag + ': right answer saved', done(pg, k, m) and pg.locator('.feed.ok').count() == 1); check(pg, tag + ' done')
    act(pg, 'mission-M1')
    L2 = '%s IX.%d extremes' % (L, k)
    if k == 1:
        for sr in ('s-halves', 's-thirds', 's-quarters', 's-harmonic'):
            act(pg, sr)
            for n_ in (1, 6, 12): rng(pg, 'n', n_); check(pg, L2 + ' %s %d' % (sr, n_))
        act(pg, 's-halves')
    if k == 2:
        for d_ in range(0, 7): rng(pg, 'depth', d_); check(pg, L2 + ' depth %d' % d_)
    if k == 3:
        for n_ in (6, 12, 24, 48, 96): act(pg, 'n-%d' % n_); check(pg, L2 + ' sides %d' % n_)
    if k == 4:
        for md in ('m-koch', 'm-sierp'):
            act(pg, md)
            for n_ in range(0, 6): rng(pg, 'step', n_); check(pg, L2 + ' %s %d' % (md, n_))
        act(pg, 'm-koch')
    if k == 5:
        for md in ('h-full', 'h-one', 'h-bus', 'h-diag'):
            act(pg, md); check(pg, L2 + ' ' + md)
        for i_ in range(6): act(pg, 'd-next'); check(pg, L2 + ' digit %d' % i_)
        act(pg, 'd-new'); check(pg, L2 + ' new list')
        act(pg, 'h-full')

def popup(pg, k, L):
    act(pg, 'explain'); pg.wait_for_selector('.cols.explain svg'); tag = '%s see it move IX.%d' % (L, k)
    before = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
    for sl in pg.eval_on_selector_all('.cols.explain input[type=range]', 'e => e.map(x => [x.dataset.act, x.min, x.max, x.step])'):
        for v in (sl[1], sl[2], str((float(sl[1]) + float(sl[2])) / 2)):
            m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], v); check(pg, '%s %s=%s' % (tag, sl[0], v))
        m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], sl[2])
    ok(tag + ': the figure moves with its sliders', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != before)
    act(pg, 'close')

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['9'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge IX.%d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'9')", k) == 0)
    frac = FRAC
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            if p['type'] == 'num':
                fill(pg, p['id'], frac.get(p['id'], p['answer'])); ok(L + ' forge IX.%d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            elif p['type'] == 'pick':
                act(pg, '%s-%s' % (p['id'], p['answer']))
            else:
                for x in p['answer']: act(pg, '%s-%s' % (p['id'], x))
        check(pg, L + ' IX.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge IX.%d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'9')", k) == 3)
    check(pg, L + ' IX.%d forge graded' % k)

shot_hold = {}

def lesson(pg, k, L, shot):
    open4(pg, k)
    total = int(pg.inner_text('.rail .step').split()[-1]); text = ''
    ok(L + ' IX.%d beat count' % k, total == (9 if k in (1, 5) else 8), total)
    for i in range(total):
        kind = pg.get_attribute('.lsn', 'data-kind'); tag = '%s IX.%d beat %d %s' % (L, k, i + 1, kind)
        check(pg, tag); text += pg.inner_text('.lsn')
        if kind in ('story', 'opening', 'closing'):
            painted = 'ch9-opening.jpg' if kind == 'opening' else 'ch9-closing.jpg' if kind == 'closing' else 'f%d-thumb.jpg' % k if i == (1 if k == 1 else 0) else None
            if painted:  # M14b: shelf opening, closing and each lesson's first story panel are painted 960x720 plates
                ok(tag + ': painted plate ' + painted, pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch9/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(tag + ': coded plate, no raster art', pg.locator('.lplate svg').count() == 1 and pg.locator('img.lart').count() == 0)
            cup = pg.locator('[data-act="cup"]')
            if cup.count(): cup.click(); ok(tag + ': coffee cup saved', pg.evaluate("TPF.store.hasCup('ch9/f5/h')"))
        elif kind == 'toy':
            shot_hold['toy'] = lambda: shot('2-toy')
            toys(pg, k, L)
            ok(L + ' IX.%d vaulted by the toy' % k, pg.evaluate("k => TPF.store.lessonDone(k,'9')", k))
            popup(pg, k, L)
            if k == 1:
                act(pg, 'explain'); m3.set_range(pg, '.cols.explain [data-act="sl-n"]', 6); shot('3-popup'); act(pg, 'close')
        elif kind == 'bench':
            for s in range(4):
                check(pg, tag + ' step %d' % (s + 1)); text += pg.inner_text('.lsn')
                ok(tag + ' step %d: figure and TeX' % (s + 1), pg.locator('.lview svg').count() == 1 and pg.locator('.formula .katex').count() == 1)
                if s == 2: shot('bench%d' % k)
                if s < 3: act(pg, 'bench-next')
        elif kind == 'forge':
            shot('forge%d' % k)
            forge(pg, k, L)
        if i < total - 1: act(pg, 'beat-next')
    ok(L + ' IX.%d: default hero name in the story' % k, 'avi' in text.lower())

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm14a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    # ---- hub ----
    act(pg, 'shelf-9')
    ok(L + ': Shelf IX open and launchable', pg.locator('.vlessons button').count() == 5 and pg.locator('.vlock').count() == 0 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': Shelf IX hub shows the painted opening plate and 5 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch9/ch9-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch9/f%d-thumb.jpg' % j for j in range(1, 6)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': 0 of 5 to start', '0 of 5' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf IX', subs[:5] == ['18 cards', '5 pins', 'None yet', '5 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'HOTEL SHUFFLER')):
        act(pg, 'drawer-' + d); ok(L + ': fresh ' + d, need in pg.inner_text('.dialog'), pg.inner_text('.dialog')[:200]); check(pg, L + ' fresh ' + d); act(pg, 'close')
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn'); ok(L + ': hub opens IX.1', pg.locator('.lsn[data-shelf="9"][data-lesson="1"]').count() == 1)

    for k in range(1, 6): lesson(pg, k, L, shot)
    ok(L + ': the last lesson ends on the chapter closing', pg.get_attribute('.lsn', 'data-kind') == 'closing' and pg.locator('[data-act="beat-next"]').inner_text().startswith('THE ASSAY'))
    pg.wait_for_selector('[data-act="vault-home"]'); check(pg, L + ' closing'); shot('6-closing')
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-9'); shot('1-hub')
    ok(L + ': progress persists (5 of 5, three stars)', pg.evaluate("TPF.store.lessonsDone('9') === 5 && [1,2,3,4,5].every(k => TPF.store.fieldStars(k,'9') === 3)") and '5 of 5' in pg.inner_text('.vplate'))
    ok(L + ': other shelves untouched', pg.evaluate("['0','1','2','3','4','5','6','7','8'].every(s => TPF.store.lessonsDone(s) === 0 && TPF.store.pins(s).length === 0)"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': five pins broken', pg.locator('.pinc .claim').count() == 5); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t); check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 18 CODEX cards opened', n == 18, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 7 margin notes', n == 7, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': five toy cards', pg.locator('.tcard').count() == 5); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in range(1, 6):
        pg.evaluate("k => TPFStage.openModal('plate-9-' + k)", k); check(pg, L + ' plate pop-up IX.%d' % k); act(pg, 'close')
    pg.evaluate("location.hash = '#/shelf/9/5'"); pg.wait_for_selector('.lsn[data-shelf="9"][data-lesson="5"]'); ok(L + ': deep link #/shelf/9/5', True)
    pg.evaluate("location.hash = '#/home'"); pg.wait_for_selector('.vhub'); act(pg, 'shelf-9')

    # ---- the full Assay, all four tiers, right answers ----
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok(L + ': #/assay/9', pg.evaluate('location.hash') == '#/assay/9'); check(pg, L + ' assay brief')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, '9')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['9'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            if t == 4 and i == 0: shot('4-assay')
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'9')", T))
    check(pg, L + ' assay results')

    # every item in the pool renders cleanly on the real item screen, unanswered and answered wrong
    if w in (1024, 1180):
        seen = set()
        for seed in range(1, 80):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, '9')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen:
                    seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
                    m4.answer(pg, o, False); act(pg, 'submit'); ok(L + ' pool %s: wrong answer refused' % o['id'], pg.locator('.verdict.ok').count() == 0); check(pg, L + ' pool %s answered' % o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-9')
    ok(L + ': stamp shows on the hub', 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps ch9 beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.ch9 && d.ch9.f5.field === 3 && d.ch9.ride.T4.passed && d.ch1); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm14a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '3-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm14a-ch9-montage.png')); pg.close()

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
