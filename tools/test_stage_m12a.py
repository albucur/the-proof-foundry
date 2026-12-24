#!/usr/bin/env python3
"""M12a Shelf VII (Clock Codes) checks on index.html across four viewports: hub selection, every story beat of the four
lessons, toys through the real controls (sliders, drag, dial), "See it move" pop-ups, Bench Demos, Forge Jobs,
CODEX / Scrap Heap / Margin Notes, the full 4-tier Assay, save safety.
Run: .venv/bin/python tools/test_stage_m12a.py [width ...]   (writes tools/shots/m12a-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-ch7-art.js', 'assets/js/stage-ch7-data.js', 'assets/js/stage-ch7-toys.js', 'assets/js/stage-ch7-bench.js',
         'chapters/ch7/ride-data.js', 'assets/css/stage-ch7.css', 'assets/js/stage-hub.js', 'assets/js/stage-lesson.js']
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
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'7')", [k, m])
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def open4(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '7')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="7"][data-lesson="%d"]' % k)

# one row per mission: (setup, right fields, wrong fields); setup steps: ('sl', key, value), ('act', button)
MISSIONS = {
 1: [([('sl', 'n', 12), ('sl', 'a', 9), ('sl', 'b', 8)], {'v1': '5'}, {'v1': '17'}), ([('sl', 'n', 7), ('act', 'op-mul'), ('sl', 'a', 5), ('sl', 'b', 4)], {'v2': '6'}, {'v2': '20'}), ([('sl', 'n', 12), ('sl', 'a', 3), ('sl', 'b', 4)], {'v3': '4'}, {'v3': '8'})],
 2: [([('sl', 'd3', 4), ('sl', 'd2', 7), ('sl', 'd1', 2), ('sl', 'd0', 5)], {'s1': '18'}, {'s1': '9'}), ([('act', 'mod-11')], {'s2': '6'}, {'s2': '5'}), ([('act', 'mod-9'), ('sl', 'd3', 5), ('sl', 'd2', 5), ('sl', 'd1', 7), ('sl', 'd0', 1)], {'s3': '5'}, {'s3': '4'})],
 3: [([('sl', 'k', 6)], {'l1': '6'}, {'l1': '7'}), ([('sl', 'a', 2)], {'l2': '3'}, {'l2': '6'}), ([('sl', 'n', 11), ('sl', 'k', 14)], {'l3': '5'}, {'l3': '8'})],
 4: [([('sl', 'x', 4)], {'k1': '31'}, {'k1': '64'}), ([('sl', 'd', 7)], {'k2': '7'}, {'k2': '3'}), ([('sl', 'x', 10)], {'k3': '10'}, {'k3': '8'})],
}

def toys(pg, k, L):
    for i, (setup, right, wrong) in enumerate(MISSIONS[k]):
        m = 'M%d' % (i + 1); tag = '%s toy VII.%d %s' % (L, k, m)
        act(pg, 'mission-' + m); check(pg, tag + ' fresh')
        for key, v in right.items(): fill(pg, key, v)
        act(pg, 'c-' + m.lower()); ok(tag + ': refused before the instrument is set', not done(pg, k, m) and pg.locator('.feed.no').count() == 1)
        for s in setup:
            if s[0] == 'sl': rng(pg, s[1], s[2])
            else: act(pg, s[1])
        for key, v in wrong.items():
            fill(pg, key, v); ok(tag + ' text keyboard ' + key, pg.get_attribute('[data-act="%s"]' % key, 'inputmode') == 'text')
        act(pg, 'c-' + m.lower()); ok(tag + ': wrong answer refused', not done(pg, k, m) and pg.locator('.feed.no').count() == 1, (done(pg, k, m), pg.locator('.feed').all_inner_texts(), pg.locator('.lview .pic svg').first.text_content()[-90:])); check(pg, tag + ' refused')
        for key, v in right.items(): fill(pg, key, v)
        act(pg, 'c-' + m.lower()); ok(tag + ': right answer saved', done(pg, k, m) and pg.locator('.feed.ok').count() == 1); check(pg, tag + ' done')
    act(pg, 'mission-M1')
    if k == 1:
        for op in ('add', 'mul'):
            act(pg, 'op-' + op)
            for n_, a_, b_ in ((2, 0, 0), (12, 30, 30), (24, 23, 1), (24, 30, 29), (13, 12, 11)): rng(pg, 'n', n_); rng(pg, 'a', a_); rng(pg, 'b', b_); check(pg, L + ' clock %s %d %d %d' % (op, n_, a_, b_))
        act(pg, 'mission-M3'); check(pg, L + ' clock readout')
    if k == 2:
        for mm in ('M1', 'M3'):
            act(pg, 'mission-' + mm)
            for mo in ('mod-9', 'mod-11'):
                act(pg, mo)
                for v in (0, 9):
                    for d_ in ('d3', 'd2', 'd1', 'd0'): rng(pg, d_, v)
                    check(pg, L + ' digits %s %s %d' % (mm, mo, v))
    if k == 3:
        act(pg, 'mission-M1'); rng(pg, 'a', 3); rng(pg, 'n', 7)
        for k_, want in ((0, 'not yet back'), (3, 'not yet back'), (6, 'has returned'), (7, 'has returned')):
            rng(pg, 'k', k_); ok(L + ' cycle readout at %d hops' % k_, want in pg.locator('.lview .pic svg').first.text_content())
        for mm in ('M1', 'M3'):
            act(pg, 'mission-' + mm)
            for a_, n_, k_ in ((2, 3, 0), (12, 13, 24), (2, 13, 12), (4, 8, 5), (6, 12, 9), (10, 11, 24)): rng(pg, 'a', a_); rng(pg, 'n', n_); rng(pg, 'k', k_); check(pg, L + ' cycle %s %d %d %d' % (mm, a_, n_, k_))
    if k == 4:
        for mm in ('M1', 'M3'):
            act(pg, 'mission-' + mm)
            for x_, e_, d_ in ((0, 1, 1), (32, 19, 19), (14, 3, 7), (29, 7, 13)): rng(pg, 'x', x_); rng(pg, 'e', e_); rng(pg, 'd', d_); check(pg, L + ' lock %s %d %d %d' % (mm, x_, e_, d_))

def popup(pg, k, L):
    act(pg, 'explain'); pg.wait_for_selector('.cols.explain svg'); tag = '%s see it move VII.%d' % (L, k)
    before = pg.evaluate("document.querySelector('.cols.explain svg').innerHTML")
    for sl in pg.eval_on_selector_all('.cols.explain input[type=range]', 'e => e.map(x => [x.dataset.act, x.min, x.max, x.step])'):
        for v in (sl[1], sl[2], str((float(sl[1]) + float(sl[2])) / 2)):
            m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], v); check(pg, '%s %s=%s' % (tag, sl[0], v))
        m3.set_range(pg, '.cols.explain [data-act="%s"]' % sl[0], sl[2])
    ok(tag + ': the figure moves with its sliders', pg.evaluate("document.querySelector('.cols.explain svg').innerHTML") != before)
    act(pg, 'close')

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['7'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge VII.%d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'7')", k) == 0)
    frac = {}
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            if p['type'] == 'num':
                fill(pg, p['id'], frac.get(p['id'], p['answer'])); ok(L + ' forge VII.%d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            elif p['type'] == 'pick':
                act(pg, '%s-%s' % (p['id'], p['answer']))
            else:
                for x in p['answer']: act(pg, '%s-%s' % (p['id'], x))
        check(pg, L + ' VII.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge VII.%d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'7')", k) == 3)
    check(pg, L + ' VII.%d forge graded' % k)

def lesson(pg, k, L, shot):
    open4(pg, k)
    total = int(pg.inner_text('.rail .step').split()[-1]); text = ''
    ok(L + ' VII.%d beat count' % k, total == (9 if k in (1, 4) else 8), total)
    for i in range(total):
        kind = pg.get_attribute('.lsn', 'data-kind'); tag = '%s VII.%d beat %d %s' % (L, k, i + 1, kind)
        check(pg, tag); text += pg.inner_text('.lsn')
        if kind in ('story', 'opening', 'closing'):
            painted = 'ch7-opening.jpg' if kind == 'opening' else 'ch7-closing.jpg' if kind == 'closing' else 'f%d-thumb.jpg' % k if i == (1 if k == 1 else 0) else None
            if painted:  # M12b: shelf opening, closing and each lesson's first story panel are painted 960x720 plates
                ok(tag + ': painted plate ' + painted, pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch7/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(tag + ': coded plate, no raster art', pg.locator('.lplate svg').count() == 1 and pg.locator('img.lart').count() == 0)
            cup = pg.locator('[data-act="cup"]')
            if cup.count(): cup.click(); ok(tag + ': coffee cup saved', pg.evaluate("TPF.store.hasCup('ch7/f4/h')"))
        elif kind == 'toy':
            toys(pg, k, L)
            ok(L + ' VII.%d vaulted by the toy' % k, pg.evaluate("k => TPF.store.lessonDone(k,'7')", k))
            if k == 3: act(pg, 'mission-M1'); rng(pg, 'a', 3); rng(pg, 'n', 7); rng(pg, 'k', 6); shot('2-toy')
            popup(pg, k, L)
            if k == 3:
                act(pg, 'explain'); m3.set_range(pg, '.cols.explain [data-act="sl-p"]', 11); m3.set_range(pg, '.cols.explain [data-act="sl-a"]', 2); shot('3-popup'); act(pg, 'close')
        elif kind == 'bench':
            for s in range(4):
                check(pg, tag + ' step %d' % (s + 1)); text += pg.inner_text('.lsn')
                ok(tag + ' step %d: figure and TeX' % (s + 1), pg.locator('.lview svg').count() == 1 and pg.locator('.formula .katex').count() == 1)
                if k == 3 and s == 3: shot('7-bench')
                if s < 3: act(pg, 'bench-next')
        elif kind == 'forge':
            forge(pg, k, L)
        if i < total - 1: act(pg, 'beat-next')
    ok(L + ' VII.%d: default hero name in the story' % k, 'avi' in text.lower())

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm12a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    # ---- hub ----
    act(pg, 'shelf-7')
    ok(L + ': Shelf VII open and launchable', pg.locator('.vlessons button').count() == 4 and pg.locator('.vlock').count() == 0 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': Shelf VII hub shows the painted opening plate and 4 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch7/ch7-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch7/f%d-thumb.jpg' % j for j in range(1, 5)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': 0 of 5 to start', '0 of 4' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf VI', subs[:5] == ['16 cards', '5 pins', 'None yet', '4 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh'); shot('1-hub')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'CLOCK DIAL lockbox')):
        act(pg, 'drawer-' + d); ok(L + ': fresh ' + d, need in pg.inner_text('.dialog'), pg.inner_text('.dialog')[:200]); check(pg, L + ' fresh ' + d); act(pg, 'close')
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn'); ok(L + ': hub opens VII.1', pg.locator('.lsn[data-shelf="7"][data-lesson="1"]').count() == 1)

    for k in range(1, 5): lesson(pg, k, L, shot)
    ok(L + ': the last lesson ends on the chapter closing', pg.get_attribute('.lsn', 'data-kind') == 'closing' and pg.locator('[data-act="beat-next"]').inner_text().startswith('THE ASSAY'))
    pg.wait_for_selector('[data-act="vault-home"]'); check(pg, L + ' closing'); shot('6-closing')
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-7')
    ok(L + ': progress persists (4 of 4, three stars)', pg.evaluate("TPF.store.lessonsDone('7') === 4 && [1,2,3,4].every(k => TPF.store.fieldStars(k,'7') === 3)") and '4 of 4' in pg.inner_text('.vplate'))
    ok(L + ': other shelves untouched', pg.evaluate("['0','1','2','3','4','5','6'].every(s => TPF.store.lessonsDone(s) === 0 && TPF.store.pins(s).length === 0)"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': five pins broken', pg.locator('.pinc .claim').count() == 5); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 5):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t); check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 16 CODEX cards opened', n == 16, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in range(1, 5):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 6 margin notes', n == 6, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': four toy cards', pg.locator('.tcard').count() == 4); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in range(1, 5):
        pg.evaluate("k => TPFStage.openModal('plate-7-' + k)", k); check(pg, L + ' plate pop-up VII.%d' % k); act(pg, 'close')
    pg.evaluate("location.hash = '#/shelf/7/4'"); pg.wait_for_selector('.lsn[data-shelf="7"][data-lesson="4"]'); ok(L + ': deep link #/shelf/7/4', True)
    pg.evaluate("location.hash = '#/home'"); pg.wait_for_selector('.vhub'); act(pg, 'shelf-7')

    # ---- the full Assay, all four tiers, right answers ----
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok(L + ': #/assay/7', pg.evaluate('location.hash') == '#/assay/7'); check(pg, L + ' assay brief')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, '7')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['7'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            if t == 4 and i == 0: shot('4-assay')
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'7')", T))
    check(pg, L + ' assay results')

    # every item in the pool renders cleanly on the real item screen, unanswered and answered wrong
    if w in (1024, 1180):
        seen = set()
        for seed in range(1, 80):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, '7')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen:
                    seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
                    m4.answer(pg, o, False); act(pg, 'submit'); ok(L + ' pool %s: wrong answer refused' % o['id'], pg.locator('.verdict.ok').count() == 0); check(pg, L + ' pool %s answered' % o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-7')
    ok(L + ': stamp shows on the hub', 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps ch7 beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.ch7 && d.ch7.f4.field === 3 && d.ch7.ride.T4.passed && d.ch1); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm12a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '3-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm12a-ch7-montage.png')); pg.close()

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
