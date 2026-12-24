#!/usr/bin/env python3
"""M15a Finale (The Dependency Map and The Master Stamp) checks on index.html across four viewports: the Hub Finale tile and plate,
the three rooms (opening and closing story beats, the interactive Dependency Map with its guided missions and audit, the Tool Finder,
the Collatz Trail), the explanation pop-up with proof chains, Bench Demos, Forge Jobs, CODEX / Scrap Heap / Margin Notes,
the full 4-tier Master Stamp, save safety (chF).
Run: .venv/bin/python tools/test_stage_m15a.py [width ...]   (writes tools/shots/m15a-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-chF-art.js', 'assets/js/stage-chF-data.js', 'assets/js/stage-chF-toys.js', 'assets/js/stage-chF-bench.js',
         'chapters/chF/ride-data.js', 'assets/css/stage-chF.css', 'assets/js/stage-hub.js', 'assets/js/stage-lesson.js', 'assets/js/stage-assay.js',
         'assets/js/store.js', 'assets/js/save.js']
OLD = 'av' + 'ram'
NOPE = 'ramanu' + 'jan'
RETIRED = m3.RETIRED
FORGED = ['forge-pattern', 'forge-zero', 'forge-iso', 'forge-ouro']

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

EXTRA = r'''() => [...document.querySelectorAll('#stage .dialog,#stage .cols,#stage .cols>div,#stage .tcard,#stage .pinc,#stage .tabs,#stage .vplate,#stage .vlessons,#stage .vshelves,#stage .xfig,#stage .xread')]
  .filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2)).map(e => e.className + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight)'''
FIGS = r'''() => { const out = []; for (const s of document.querySelectorAll('#stage svg.geo')) {
  const f = s.getBoundingClientRect(); if (!f.width) continue; const t = [...s.querySelectorAll('text')].map(x => [x.textContent, x.getBoundingClientRect()]);
  t.forEach(([n, a], i) => { if (a.left < f.left - 1 || a.right > f.right + 1 || a.top < f.top - 2 || a.bottom > f.bottom + 2) out.push('outside: ' + n);
    t.slice(i + 1).forEach(([m, b]) => { if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 5 && b.top < a.bottom - 5) out.push('overlap: ' + n + ' / ' + m); }); }); }
  return out; }'''
NODES = r'''() => { const out = []; for (const s of document.querySelectorAll('#stage svg.geo')) {
  const r = [...s.querySelectorAll('rect.plate')].map(x => [x, x.getBoundingClientRect()]);
  for (const t of s.querySelectorAll('text.ntxt')) { const a = t.getBoundingClientRect();
    const host = r.find(([x, b]) => a.left + a.width / 2 > b.left && a.left + a.width / 2 < b.right && a.top + a.height / 2 > b.top && a.top + a.height / 2 < b.bottom);
    if (host && (a.left < host[1].left + 1 || a.right > host[1].right - 1)) out.push('label spills its plate: ' + t.textContent); } }
  return out; }'''
def check(pg, label):
    m3.check(pg, label)
    sp = pg.evaluate(EXTRA); ok(label + ': no overflow in panels', not sp, sp[:3])
    sv = pg.evaluate(FIGS); ok(label + ': every figure label clear', not sv, sv[:4])
    nd = pg.evaluate(NODES); ok(label + ': every plate label inside its plate', not nd, nd[:4])

def fill(pg, key, v): pg.fill('[data-act="%s"]' % key, str(v))
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'F')", [k, m])
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def node(pg, n): pg.click('[data-node="%s"]' % n); pg.wait_for_timeout(60)
def openF(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, 'F')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="F"][data-lesson="%d"]' % k)

def commit(pg, m, key, v):
    fill(pg, key, v); ok('text keyboard ' + key, pg.get_attribute('[data-act="%s"]' % key, 'inputmode') == 'text')
    act(pg, 'c-' + m.lower())

def map_toy(pg, L, shot):
    tag = L + ' Dependency Map'
    ok(tag + ': 34 plates and foundations on the wall', pg.locator('.dmap [data-node]').count() == 34)
    check(pg, tag + ' fresh')
    # M1
    act(pg, 'mission-M1')
    commit(pg, 'M1', 'd1', '6'); ok(tag + ' M1: refused before the law of cosines is tapped', not done(pg, 1, 'M1'))
    node(pg, 'cos')
    check(pg, tag + ' law of cosines selected'); shot('2-map')
    cls = pg.evaluate("""(() => { const c = id => document.querySelector('[data-node="' + id + '"]').previousElementSibling; return null; })()""")
    up = pg.evaluate("""[...document.querySelectorAll('.dmap rect.plate.up')].length""")
    ok(tag + ': tapping a plate lights what it rests on', up == 6, up)
    info = pg.inner_text('.dinfo')
    ok(tag + ': side panel names the plate and its direct supports', 'The law of cosines' in info and 'The distance formula' in info and 'The unit circle' in info, info)
    commit(pg, 'M1', 'd1', '2'); ok(tag + ' M1: wrong count refused', not done(pg, 1, 'M1') and pg.locator('.feed.no').count() >= 1)
    commit(pg, 'M1', 'd1', '6'); ok(tag + ' M1: right count saved', done(pg, 1, 'M1') and pg.locator('.feed.ok').count() >= 1)
    check(pg, tag + ' M1 done')
    # M2
    act(pg, 'mission-M2')
    node(pg, 'iou-ind')
    dn = pg.evaluate("""[...document.querySelectorAll('.dmap rect.plate.down')].length""")
    ok(tag + ': tapping a foundation lights what it supports', dn == 5, dn)
    check(pg, tag + ' induction selected')
    commit(pg, 'M2', 'd2', '4'); ok(tag + ' M2: wrong count refused', not done(pg, 1, 'M2'))
    commit(pg, 'M2', 'd2', '5'); ok(tag + ' M2: right count saved', done(pg, 1, 'M2'))
    # every node can be tapped and shows its own info
    for n in pg.eval_on_selector_all('.dmap [data-node]', 'e => e.map(x => x.dataset.node)'):
        node(pg, n)
        nm = pg.evaluate("n => TPF_FINALE_ART.map.BY[n].name", n)
        ok(tag + ': node ' + n + ' opens its info', nm in pg.inner_text('.dinfo'))
    check(pg, tag + ' every node')
    # M3 audit
    act(pg, 'mission-M3')
    node(pg, 'primes'); act(pg, 'mark')
    ok(tag + ' M3: a sound plate is not marked forged', 'holds' in pg.inner_text('.feed'))
    node(pg, 'forge-pattern'); act(pg, 'mark'); check(pg, tag + ' audit first find')
    commit(pg, 'M3', 'd3', '4'); ok(tag + ' M3: refused before all four are found', not done(pg, 1, 'M3'))
    for f in FORGED[1:]:
        node(pg, f); act(pg, 'mark')
    ok(tag + ' M3: four forged plates exposed', pg.locator('.dmap rect.plate.exposed').count() == 4 and pg.locator('.dmap path.thread.broken').count() == 3)
    check(pg, tag + ' audit complete')
    commit(pg, 'M3', 'd3', '3'); ok(tag + ' M3: wrong count refused', not done(pg, 1, 'M3'))
    commit(pg, 'M3', 'd3', '4'); ok(tag + ' M3: right count saved', done(pg, 1, 'M3'))
    act(pg, 'mission-M1'); node(pg, 'cos')

def popup(pg, L, shot):
    act(pg, 'explain'); pg.wait_for_selector('.cols.explain svg'); tag = L + ' explanation pop-up'
    for p in ('cos', 'girard', 'forge-ouro', 'lock'):
        act(pg, 'pick-' + p); check(pg, tag + ' ' + p)
        ok(tag + ' %s: proof chain listed' % p, pg.locator('.cols.explain .chain li').count() >= 1)
    act(pg, 'pick-forge-ouro')
    ok(tag + ': the circular thread is named', 'circle' in pg.inner_text('.cols.explain .xread'))
    act(pg, 'pick-cos'); act(pg, 'ch-prev'); check(pg, tag + ' chain stepped back')
    ok(tag + ': stepping back hides the last link', pg.locator('.cols.explain .chain li').count() == 6)
    act(pg, 'ch-next'); ok(tag + ': stepping on restores it', pg.locator('.cols.explain .chain li').count() == 7)
    check(pg, tag + ' chain full'); shot('3-popup')
    act(pg, 'close')

def simple_toy(pg, k, L):
    tag = L + ' Room %d toy' % k
    if k == 2:
        rows = [('M1', 'tool-VII', 't1', '1', '0'), ('M2', 'tool-VIII', 't2', '90', '45'), ('M3', 'tool-IX', 't3', '2', '3')]
    else:
        rows = [('M1', 'cs-6', 'k1', '6', '16'), ('M2', 'cs-27', 'k2', '110', '111'), ('M3', 'cs-27', 'k3', '27', '9232')]
    for m, setup, key, wrong, right in rows:
        act(pg, 'mission-' + m); act(pg, setup); check(pg, tag + ' ' + m)
        if k == 3:
            for _ in range(3): act(pg, 'c-step')
            act(pg, 'c-run'); check(pg, tag + ' run'); act(pg, 'c-back')
        commit(pg, m, key, wrong); ok(tag + ' %s: wrong answer refused' % m, not done(pg, k, m) and pg.locator('.feed.no').count() >= 1)
        commit(pg, m, key, right); ok(tag + ' %s: right answer saved' % m, done(pg, k, m) and pg.locator('.feed.ok').count() >= 1)
        check(pg, tag + ' ' + m + ' done')
    if k == 2:
        for s in ('I', 'II', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'): act(pg, 'tool-' + s); check(pg, tag + ' shelf ' + s)
    else:
        for s in ('cs-6', 'cs-7', 'cs-27'): act(pg, s); act(pg, 'c-run'); check(pg, tag + ' ' + s)

def forge(pg, k, L):
    F = pg.evaluate("k => TPF_SHELVES['F'].data.lessons[k].forge", k)
    act(pg, 'forge-check'); ok(L + ' forge Room %d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'F')", k) == 0)
    frac = {'geo': '9/2'}
    for n, t in enumerate(F['tasks']):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            if p['type'] == 'num':
                fill(pg, p['id'], frac.get(p['id'], p['answer'])); ok(L + ' forge Room %d %s text keyboard' % (k, p['id']), pg.get_attribute('[data-act="%s"]' % p['id'], 'inputmode') == 'text')
            elif p['type'] == 'pick':
                act(pg, '%s-%s' % (p['id'], p['answer']))
        check(pg, L + ' Room %d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge Room %d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'F')", k) == 3)
    check(pg, L + ' Room %d forge graded' % k)

def room(pg, k, L, shot):
    openF(pg, k)
    total = int(pg.inner_text('.rail .step').split()[-1]); text = ''
    ok(L + ' Room %d beat count' % k, total == {1: 7, 2: 5, 3: 6}[k], total)
    for i in range(total):
        kind = pg.get_attribute('.lsn', 'data-kind'); tag = '%s Room %d beat %d %s' % (L, k, i + 1, kind)
        check(pg, tag); text += pg.inner_text('.lsn')
        if kind in ('story', 'opening', 'closing'):
            painted = 'chF-opening.jpg' if kind == 'opening' else 'chF-closing.jpg' if kind == 'closing' else 'f%d-thumb.jpg' % k if i == (1 if k == 1 else 0) else None
            if painted:  # M15b: the Finale opening, closing and each room's first story panel are painted 960x720 plates
                ok(tag + ': painted plate ' + painted, pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/chF/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(tag + ': coded plate, no raster art', pg.locator('.lplate svg').count() == 1 and pg.locator('img.lart').count() == 0)
        elif kind == 'toy':
            if k == 1:
                map_toy(pg, L, shot); popup(pg, L, shot)
            else:
                simple_toy(pg, k, L)
            ok(L + ' Room %d stamped by the toy' % k, pg.evaluate("k => TPF.store.lessonDone(k,'F')", k))
            if k > 1:
                act(pg, 'explain'); pg.wait_for_selector('.cols.explain'); check(pg, L + ' Room %d pop-up' % k); act(pg, 'close')
        elif kind == 'bench':
            for s in range(4):
                check(pg, tag + ' step %d' % (s + 1)); text += pg.inner_text('.lsn')
                ok(tag + ' step %d: figure and TeX' % (s + 1), pg.locator('.lview svg').count() == 1 and pg.locator('.formula .katex').count() == 1)
                if s < 3: act(pg, 'bench-next')
        elif kind == 'forge':
            forge(pg, k, L)
        if i < total - 1: act(pg, 'beat-next')
    ok(L + ' Room %d: default hero name Avi or the player in the story' % k, 'avi' in text.lower() or k > 1)

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    def shot(name):
        if shots: pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm15a-%s.png' % name))
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')

    act(pg, 'shelf-F')
    ok(L + ': the Finale is open on the Hub with its three rooms', pg.locator('.vlessons button').count() == 3 and pg.locator('.vlock').count() == 0 and pg.locator('[data-act="open-shelf"]').is_enabled())
    ok(L + ': the Finale hub shows the painted opening plate and 3 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/chF/chF-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/chF/f%d-thumb.jpg' % j for j in range(1, 4)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': Hub button says THE MASTER STAMP', 'MASTER STAMP' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': 0 of 3 to start', '0 of 3' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow the Finale', subs[:5] == ['11 cards', '4 pins', 'None yet', '3 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh'); shot('1-hub')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'DEPENDENCY MAP')):
        act(pg, 'drawer-' + d); ok(L + ': fresh ' + d, need in pg.inner_text('.dialog'), pg.inner_text('.dialog')[:200]); check(pg, L + ' fresh ' + d); act(pg, 'close')
    ok(L + ': no retired wording on the Hub', not RETIRED.search(pg.content()))
    act(pg, 'open-shelf'); pg.wait_for_selector('.lsn'); ok(L + ': hub opens Room 1', pg.locator('.lsn[data-shelf="F"][data-lesson="1"]').count() == 1)

    for k in (1, 2, 3): room(pg, k, L, shot)
    ok(L + ': the last room ends on the Finale closing', pg.get_attribute('.lsn', 'data-kind') == 'closing' and pg.locator('[data-act="beat-next"]').inner_text().startswith('THE ASSAY'))
    pg.wait_for_selector('[data-act="vault-home"]'); check(pg, L + ' closing'); shot('6-closing')
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-F')
    ok(L + ': progress persists (3 of 3, three stars)', pg.evaluate("TPF.store.lessonsDone('F') === 3 && [1,2,3].every(k => TPF.store.fieldStars(k,'F') === 3)") and '3 of 3' in pg.inner_text('.vplate'))
    ok(L + ': other shelves untouched', pg.evaluate("['0','1','2','3','4','5','6','7','8','9'].every(s => TPF.store.lessonsDone(s) === 0 && TPF.store.pins(s).length === 0)"))
    check(pg, L + ' hub done')
    act(pg, 'drawer-scrap'); ok(L + ': four pins broken', pg.locator('.pinc .claim').count() == 4); check(pg, L + ' scrap done'); act(pg, 'close')
    act(pg, 'drawer-codex'); n = 0
    for k in (1, 2, 3):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1
            for t in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + t); check(pg, L + ' card %s %s' % (c, t))
    ok(L + ': all 11 CODEX cards opened', n == 11, n); act(pg, 'close')
    act(pg, 'drawer-notes'); n = 0
    for k in (1, 2, 3):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.pick button', 'b => b.map(x => x.dataset.act)'):
            act(pg, c); n += 1; check(pg, L + ' note ' + c)
    ok(L + ': all 4 margin notes', n == 4, n); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': three toy cards', pg.locator('.tcard').count() == 3); check(pg, L + ' toys drawer'); act(pg, 'close')
    for k in (1, 2, 3):
        pg.evaluate("k => TPFStage.openModal('plate-F-' + k)", k); check(pg, L + ' plate pop-up Room %d' % k); act(pg, 'close')
    pg.evaluate("location.hash = '#/shelf/F/3'"); pg.wait_for_selector('.lsn[data-shelf="F"][data-lesson="3"]'); ok(L + ': deep link #/shelf/F/3', True)
    pg.evaluate("location.hash = '#/home'"); pg.wait_for_selector('.vhub'); act(pg, 'shelf-F')

    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok(L + ': #/assay/F', pg.evaluate('location.hash') == '#/assay/F'); check(pg, L + ' master stamp brief')
    for t in range(1, 5):
        T = 'T%d' % t
        ok(L + ': %s starts' % T, pg.evaluate("t => TPFStageAssay.start(t, 7, 'F')", T))
        for i in range(pg.evaluate("t => TPF_ASSAYS['F'].TIERS[+t[1]-1].show", T)):
            o = cur(pg); check(pg, L + ' %s q%d %s' % (T, i + 1, o['id']))
            m4.answer(pg, o)
            if t == 4 and i == 0: shot('4-assay')
            act(pg, 'submit'); ok(L + ' %s %s graded right' % (T, o['id']), pg.locator('.verdict.ok').count() == 1); check(pg, L + ' %s %s answered' % (T, o['id']))
            act(pg, 'assay-next')
        ok(L + ': %s passed' % T, pg.evaluate("t => TPF.store.ridePerfect(t,'F')", T))
    check(pg, L + ' master stamp results')

    if w in (1024, 1180):
        seen = set()
        for seed in range(1, 80):
            for t in range(1, 5):
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s, 'F')", ['T%d' % t, seed])
                o = cur(pg)
                if o['id'] not in seen:
                    seen.add(o['id']); check(pg, L + ' pool ' + o['id'])
                    m4.answer(pg, o, False); act(pg, 'submit'); ok(L + ' pool %s: wrong answer refused' % o['id'], pg.locator('.verdict.ok').count() == 0); check(pg, L + ' pool %s answered' % o['id'])
            if len(seen) == 32: break
        ok(L + ': all 32 items rendered', len(seen) == 32, len(seen))

    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-F')
    ok(L + ': Master Stamp shows on the hub', 'MASTER STAMP ✓' in pg.inner_text('[data-act="open-assay"]'))
    ok(L + ': save keeps chF beside ch1', pg.evaluate("(() => { const d = TPF.save.decode(TPF.save.encode(TPF.store.raw())); return !!(d.chF && d.chF.f3.field === 3 && d.chF.ride.T4.passed && d.ch1); })()"))
    ok(L + ': merged saves keep chF', pg.evaluate("(() => { const a = TPF.store.raw(); const m = TPF.save.merge(TPF.blankSave(), a); return !!(m.chF && m.chF.f1 && m.chF.ride.T1.passed); })()"))
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm15a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-map', '3-popup', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm15a-finale-montage.png')); pg.close()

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
