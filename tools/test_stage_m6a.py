#!/usr/bin/env python3
"""M6a Shelf II checks on index.html across four viewports: hub, every lesson, toys, pop-ups, Bench Demos, Forge Jobs,
CODEX / Scrap Heap / Margin Notes, the 4-tier Assay, save compatibility.
Run: .venv/bin/python tools/test_stage_m6a.py   (writes tools/shots/m6a-*.png)"""
import base64, functools, http.server, json, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
import test_stage_m3 as m3
import test_stage_m4 as m4
from test_stage_m1 import ok, act, body_text, modal_open, ROOT, SHOTS, VIEWPORTS

FILES = ['index.html', 'assets/js/stage-registry.js', 'assets/js/stage-shelf1.js', 'assets/js/stage-ch2-art.js', 'assets/js/stage-ch2-data.js',
         'assets/js/stage-ch2-toys.js', 'assets/js/stage-ch2-bench.js', 'chapters/ch2/ride-data.js', 'assets/css/stage-ch2.css',
         'assets/js/stage-lesson.js', 'assets/js/stage-assay.js', 'assets/js/stage-hub.js', 'assets/js/store.js', 'assets/js/save.js']
OLD = 'av' + 'ram'
# M6b painted story beats: (lesson, beat index) -> file; every other story beat stays a coded SVG plate
PAINTED = {(1, 1): 'ch2-opening.jpg', (1, 2): 'f1-thumb.jpg', (2, 1): 'f2-thumb.jpg', (3, 1): 'f3-thumb.jpg', (4, 1): 'f4-thumb.jpg', (5, 1): 'f5-thumb.jpg'}
RETIRED = re.compile('break one rule|remove one' + ' axiom|iris' + ' asks|check' + ' ?ride|all-up' + ' test', re.I)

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

def check(pg, label):
    m3.check(pg, label)

def quick(pg, label):
    ok(label + ': no .katex-error', pg.locator('.katex-error').count() == 0)

def open2(pg, k, section=None):
    pg.evaluate("([k,s]) => TPFStageLesson.open(k, s || undefined, '2')", [k, section])
    pg.wait_for_selector('.lsn[data-shelf="2"][data-lesson="%d"]' % k)
def rng(pg, key, v): m3.set_range(pg, '.body [data-act="sl-%s"]' % key, v)
def fill(pg, key, v): pg.fill('[data-act="%s"]' % key, str(v))
def done(pg, k, m): return pg.evaluate("([k,m]) => TPF.store.missionDone(k,m,'2')", [k, m])
def mission(pg, m): act(pg, 'mission-' + m)
def commit(pg, key, k, m, label, good, bad):
    for a, v in bad.items(): fill(pg, a, v)
    act(pg, key); ok(label + ': ' + m + ' wrong answer refused', not done(pg, k, m))
    for a, v in good.items(): fill(pg, a, v)
    act(pg, key); ok(label + ': ' + m + ' saved', done(pg, k, m))

def toy1(pg, L):
    rng(pg, 'a', 5); rng(pg, 'b', 3)
    commit(pg, 'c-m1', 1, 'M1', L, {'bare': 2 * 5 * 3}, {'bare': 15})
    check(pg, L + ' II.1 toy M1')
    mission(pg, 'M2'); rng(pg, 'a2', 7); rng(pg, 'b2', 3); rng(pg, 't', 50); check(pg, L + ' II.1 toy M2 mid-slide'); rng(pg, 't', 100)
    commit(pg, 'c-m2', 1, 'M2', L, {'s1': 7 - 3, 's2': 7 + 3}, {'s1': 7, 's2': 3}); check(pg, L + ' II.1 toy M2')
    mission(pg, 'M3'); rng(pg, 'a3', 50); rng(pg, 'b3', 1)
    commit(pg, 'c-m3', 1, 'M3', L, {'prod': 49 * 51}, {'prod': 2500}); check(pg, L + ' II.1 toy M3')

def toy2(pg, L, shot=None):
    rng(pg, 'bb', 10); rng(pg, 't', 100); check(pg, L + ' II.2 toy missing corner')
    if shot: pg.screenshot(path=shot)
    rng(pg, 'c', 3); check(pg, L + ' II.2 toy corner too small'); rng(pg, 'c', 5)
    commit(pg, 'c-m1', 2, 'M1', L, {'x1': 3}, {'x1': 8}); check(pg, L + ' II.2 toy M1')
    mission(pg, 'M2'); commit(pg, 'c-m2', 2, 'M2', L, {'x2': -13}, {'x2': 13})
    mission(pg, 'M3'); check(pg, L + ' II.2 toy M3')
    for a in ('strip-d1', 'strip-p2', 'strip-p3', 'strip-p4'): act(pg, a)
    ok(L + ': trap proof refused', not done(pg, 2, 'M3'))
    for _ in range(4): act(pg, 'strip-undo')
    for a in ('strip-p1', 'strip-p2', 'strip-p3', 'strip-p4'): act(pg, a)
    ok(L + ': II.2 M3 saved', done(pg, 2, 'M3')); check(pg, L + ' II.2 proof built')

def toy3(pg, L):
    act(pg, 'sign-gt'); ok(L + ': lever must be pulled first', not done(pg, 3, 'M1'))
    rng(pg, 'k', -1); act(pg, 'sign-lt'); ok(L + ': unflipped sign refused', not done(pg, 3, 'M1')); act(pg, 'sign-gt'); ok(L + ': II.3 M1 saved', done(pg, 3, 'M1')); check(pg, L + ' II.3 toy M1')
    mission(pg, 'M2'); rng(pg, 'x', -5); ok(L + ': x = -5 holds', 'holds' in pg.inner_text('.lview'))
    rng(pg, 'x', 0); ok(L + ': x = 0 fails', 'fails' in pg.inner_text('.lview'))
    fill(pg, 'edge', -4); act(pg, 'dir-ge'); act(pg, 'c-m2'); ok(L + ': wrong direction refused', not done(pg, 3, 'M2'))
    act(pg, 'dir-le'); act(pg, 'c-m2'); ok(L + ': II.3 M2 saved', done(pg, 3, 'M2')); check(pg, L + ' II.3 toy M2')
    mission(pg, 'M3'); check(pg, L + ' II.3 pinwheel'); rng(pg, 'i', 4)
    commit(pg, 'c-m3', 3, 'M3', L, {'minsum': 12}, {'minsum': 13}); check(pg, L + ' II.3 toy M3')

def toy4(pg, L):
    act(pg, 'pin'); ok(L + ': r = 0 is not a root', not done(pg, 4, 'M1'))
    box = pg.locator('.lview .pic svg').bounding_box()
    y = box['y'] + box['height'] * 150 / 402
    pg.mouse.move(box['x'] + box['width'] * 340 / 680, y); pg.mouse.down(); pg.mouse.move(box['x'] + box['width'] * (340 + 0.5 * 84) / 680, y, steps=4); pg.mouse.up()
    ok(L + ': dragging the root point reaches r = 1', 'p(r) = remainder = 0' in pg.inner_text('.lview'), pg.inner_text('.lview .tally'))
    act(pg, 'pin'); ok(L + ': II.4 M1 saved', done(pg, 4, 'M1')); check(pg, L + ' II.4 toy M1')
    mission(pg, 'M2')
    for r in (-2, 1, 3): rng(pg, 'r', r); act(pg, 'pin')
    ok(L + ': II.4 M2 saved after three pins', done(pg, 4, 'M2')); check(pg, L + ' II.4 toy M2')
    mission(pg, 'M3'); commit(pg, 'c-m3', 4, 'M3', L, {'sum': 2, 'pr': -6}, {'sum': -2, 'pr': 6}); check(pg, L + ' II.4 toy M3')

def toy5(pg, L):
    act(pg, 'env-book'); ok(L + ': envelopes out of order reseal', 'reseal' in pg.inner_text('.lsn'))
    for e in ('duel', 'oath', 'book', 'bomb'): act(pg, 'env-' + e)
    ok(L + ': II.5 M1 saved', done(pg, 5, 'M1')); check(pg, L + ' II.5 toy M1')
    mission(pg, 'M2'); commit(pg, 'c-m2', 5, 'M2', L, {'re2': 3, 'im2': 4}, {'re2': 5, 'im2': 4}); check(pg, L + ' II.5 toy M2')
    mission(pg, 'M3'); commit(pg, 'c-m3', 5, 'M3', L, {'re3': 2, 'im3': 11, 'x': 4}, {'re3': 2, 'im3': 11, 'x': 5}); check(pg, L + ' II.5 toy M3')

TOYS = {1: toy1, 2: toy2, 3: toy3, 4: toy4, 5: toy5}
EXPLAIN = {1: ('t', 100), 2: ('c', 9), 3: ('k', -1.5), 4: ('r', 3), 5: ('q', -30)}
FORGE = {1: {'area': 896, 'lost': 4, 'm49': 2499, 'm98': 9996, 'why': ['a', 'b', 'c', 'e']},
         2: {'t1': 0.4, 't2': 1.2, 'tp': 0.8, 'form': 'a', 'peak': 3.2},
         3: {'depth': 10, 'len': 20, 'area': 200, 'proof': 0, 'side': 10, 'area4': 100},
         4: {'r1': -2, 'r2': 1, 'r3': 5, 'rem': -20, 'sum': 4, 'prod': -10},
         5: {'fac': 'b', 'disc': 12, 'roots': 'a', 'truth': 'a'}}

def forge(pg, k, L):
    tasks = pg.evaluate("k => TPF_SHELVES['2'].data.lessons[k].forge.tasks", k)
    act(pg, 'forge-check'); ok(L + ' forge %d: empty sheet earns no star' % k, pg.evaluate("k => TPF.store.fieldStars(k,'2')", k) == 0)
    for n, t in enumerate(tasks):
        act(pg, 'task-%d' % (n + 1))
        for p in t['parts']:
            v = FORGE[k][p['id']]
            if p['type'] == 'num': fill(pg, p['id'], v)
            elif p['type'] == 'tiles':
                for x in v: act(pg, '%s-%s' % (p['id'], x))
            else: act(pg, '%s-%s' % (p['id'], v))
        check(pg, L + ' II.%d forge task %d' % (k, n + 1))
    act(pg, 'forge-check')
    ok(L + ' forge %d: three stars' % k, pg.evaluate("k => TPF.store.fieldStars(k,'2')", k) == 3)
    check(pg, L + ' II.%d forge graded' % k)

LEGACY = {'v': 1, 'ch1': {'f1': {'toy': {'M1': {'done': True, 'stars': 3}}, 'story': 4, 'field': 2}, 'f2': {'toy': {}}, 'f3': {'toy': {}}, 'f4': {'toy': {}}},
          'ride': {'T1': {'passed': True, 'best': 5, 'runs': 1, 'perfect': True}}, 'cups': ['ch1/f1/p8'], 'seen': {}}

def run(br, base, w, h, shots):
    L = '%dx%d' % (w, h); m1.current[0] = L
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')
    pg.evaluate('s => TPF.store.replace(s)', LEGACY)
    before = pg.evaluate("(() => { const d = TPF.store.raw(); return JSON.stringify([d.ch1, d.ride, d.cups]); })()")
    pg.evaluate("TPF.store.replace({v:1, ch1:%s, ride:{}, cups:[]})" % json.dumps({'f1': {'toy': {}}}))
    pg.reload(); pg.wait_for_selector('.vhub')

    # ---- hub, fresh Shelf II ----
    act(pg, 'shelf-2')
    ok(L + ': Shelf II open on the hub', pg.locator('.vlessons button').count() == 5 and pg.locator('img.vhero').count() == 1 and pg.locator('.vlock').count() == 0)
    # M6b: painted opening hero + five painted 4:3 lesson thumbnails, loaded whole and uncropped
    ok(L + ': Shelf II hub shows the painted opening plate and 5 painted thumbnails', pg.get_attribute('img.vhero', 'src').endswith('assets/art/ch2/ch2-opening.jpg')
       and pg.evaluate("[...document.querySelectorAll('.vlessons img')].map(i => i.getAttribute('src'))") == ['assets/art/ch2/f%d-thumb.jpg' % j for j in range(1, 6)]
       and pg.evaluate("[...document.querySelectorAll('#stage img.vhero,#stage .vlessons img')].every(i => i.complete && i.naturalWidth === 960 && i.naturalHeight === 720 && Math.abs((i.clientWidth - parseFloat(getComputedStyle(i).paddingLeft) * 2) / (i.clientHeight - parseFloat(getComputedStyle(i).paddingTop) * 2) - 4 / 3) < 0.02)"))
    ok(L + ': live count 0 of 5', '0 of 5' in pg.inner_text('.vplate'))
    subs = pg.locator('.drawer .d-sub').all_inner_texts()
    ok(L + ': drawers follow Shelf II', subs[:5] == ['18 cards', '6 pins', 'None yet', '5 benches', '32 items ready'], subs)
    check(pg, L + ' hub fresh')
    for d, need in (('codex', 'Sealed'), ('scrap', 'Not yet broken'), ('notes', 'No margin notes'), ('toys', 'Root Finder'.upper())):
        act(pg, 'drawer-' + d); t = pg.inner_text('.dialog')
        ok(L + ': %s drawer (fresh)' % d, need.lower() in t.lower() and 'Shelf II'.lower() in t.lower(), t[:80]); check(pg, L + ' ' + d + ' fresh'); act(pg, 'close')
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy')
    ok(L + ': Assay II locked until five plates', pg.evaluate('location.hash') == '#/assay/2' and pg.locator('[data-act="tier-T1"]').is_disabled() and 'Shelf II' in pg.inner_text('.board'))
    check(pg, L + ' assay locked'); act(pg, 'home'); pg.wait_for_selector('.vhub')

    # ---- every lesson ----
    act(pg, 'lesson-1'); pg.wait_for_selector('.lsn[data-shelf="2"]'); ok(L + ': route #/shelf/2/1', pg.evaluate('location.hash') == '#/shelf/2/1')
    for k in range(1, 6):
        open2(pg, k, 'story')
        if k == 1:
            act(pg, 'sec-story'); ok(L + ': chapter opening first', m3.kind(pg) == 'opening')
        seen = 0
        while m3.kind(pg) in ('opening', 'story'):
            seen += 1; check(pg, L + ' II.%d plate %d' % (k, seen))
            painted = PAINTED.get((k, seen))
            if painted:  # M6b: chapter opening and each lesson's first story panel are painted 960x720 plates
                ok(L + ' II.%d plate %d is the painted plate %s' % (k, seen, painted), pg.locator('.lview img.lart').count() == 1 and pg.locator('.lplate').count() == 0
                   and pg.evaluate("document.querySelector('.lview img.lart').getAttribute('src')") == 'assets/art/ch2/' + painted
                   and pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()"))
            else:
                ok(L + ' II.%d plate %d is a coded SVG, no raster' % (k, seen), pg.locator('.lplate svg').count() == 1 and pg.locator('.lview img').count() == 0)
            if pg.locator('[data-act="cup"]').count(): act(pg, 'cup')
            act(pg, 'beat-next')
        ok(L + ' II.%d: story panel count' % k, seen == (6 if k == 1 else 5), seen)
        ok(L + ' II.%d: toy follows story' % k, m3.kind(pg) == 'toy'); check(pg, L + ' II.%d toy fresh' % k)
        if k == 2 and shots: toy2(pg, L, os.path.join(SHOTS, 'm6a-2-toy.png'))
        else: TOYS[k](pg, L)
        ok(L + ' II.%d: plate vaulted' % k, pg.evaluate("k => TPF.store.lessonDone(k,'2')", k))
        act(pg, 'term'); ok(L + ' II.%d: plate pop-up' % k, modal_open(pg) and 'Why it holds' in pg.inner_text('.dialog')); check(pg, L + ' II.%d plate pop-up' % k); act(pg, 'close')
        act(pg, 'explain'); ok(L + ' II.%d: See it move opens' % k, modal_open(pg) and pg.locator('.cols.explain svg.geo').count() == 1)
        check(pg, L + ' II.%d explain' % k)
        key, v = EXPLAIN[k]; old = pg.inner_html('.cols.explain .pic'); m3.set_range(pg, '.cols.explain [data-act="sl-%s"]' % key, v)
        ok(L + ' II.%d: explain figure responds to the slider' % k, pg.inner_html('.cols.explain .pic') != old)
        check(pg, L + ' II.%d explain moved' % k)
        if k == 4 and shots: pg.screenshot(path=os.path.join(SHOTS, 'm6a-explain-root.png'))
        act(pg, 'close')
        act(pg, 'beat-next'); ok(L + ' II.%d: Bench Demo' % k, m3.kind(pg) == 'bench')
        for s in range(4):
            check(pg, L + ' II.%d bench %d' % (k, s + 1)); ok(L + ' II.%d bench %d has TeX' % (k, s + 1), pg.locator('.lside .katex').count() >= 1)
            if shots and k == 4 and s == 2: pg.screenshot(path=os.path.join(SHOTS, 'm6a-3-bench.png'))
            if s < 3: act(pg, 'bench-next')
        act(pg, 'beat-next'); ok(L + ' II.%d: Forge Job' % k, m3.kind(pg) == 'forge'); check(pg, L + ' II.%d forge' % k)
        forge(pg, k, L)
    act(pg, 'beat-next'); ok(L + ': chapter closing', m3.kind(pg) == 'closing' and '5 of 5' in pg.inner_text('.lsn')); check(pg, L + ' closing')
    ok(L + ': chapter closing shows the painted closing plate', pg.evaluate("(() => { const i = document.querySelector('.lview img.lart'); return !!i && i.getAttribute('src') === 'assets/art/ch2/ch2-closing.jpg' && i.complete && i.naturalWidth === 960 && i.naturalHeight === 720; })()") and pg.locator('.lplate').count() == 0)
    ok(L + ': all five lessons done', pg.evaluate("TPF.store.lessonsDone('2')") == 5)
    ok(L + ': Shelf I progress untouched', pg.evaluate("TPF.store.lessonsDone()") == 0 and pg.evaluate("TPF.store.pins().length") == 0)

    # ---- hub + drawers, full ----
    act(pg, 'vault-home'); pg.wait_for_selector('.vhub')
    ok(L + ': hub shows 5 of 5', '5 of 5 plates' in pg.inner_text('.vplate') and '6 of 6 pins' in pg.inner_text('.vplate'), pg.inner_text('.vplate'))
    check(pg, L + ' hub complete')
    if shots: pg.screenshot(path=os.path.join(SHOTS, 'm6a-1-hub.png'))
    act(pg, 'drawer-codex'); n = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.dialog [data-act^="card-"]', 'e => e.map(x => x.dataset.act)'):
            act(pg, c)
            for tab in ('plate', 'lite', 'deep', 'notes'):
                act(pg, 'tab-' + tab); n += 1; quick(pg, L + ' ' + c)
                if tab in ('plate', 'deep'): check(pg, L + ' codex %s %s' % (c, tab))
    ok(L + ': 18 cards x 4 tabs', n == 72, n); act(pg, 'close')
    act(pg, 'drawer-scrap'); ok(L + ': six Shelf II pins with killers', pg.locator('[data-pin] .claim').count() == 6); check(pg, L + ' scrap full'); act(pg, 'close')
    act(pg, 'drawer-notes'); got = 0
    for k in range(1, 6):
        act(pg, 'tab-%d' % k)
        for c in pg.eval_on_selector_all('.dialog [data-act^="note-"]:not([disabled])', 'e => e.map(x => x.dataset.act)'):
            act(pg, c); got += 1; check(pg, L + ' ' + c)
    ok(L + ': six margin notes incl. coffee cup 2', got == 6, got); act(pg, 'close')
    act(pg, 'drawer-toys'); ok(L + ': five toy benches', pg.locator('.tcard').count() == 5); check(pg, L + ' toys full')
    act(pg, 'toy-4'); pg.wait_for_selector('.lsn[data-shelf="2"][data-lesson="4"]'); ok(L + ': toy drawer opens II.4 toy', m3.kind(pg) == 'toy')

    # ---- The Assay, Shelf II ----
    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'shelf-2'); act(pg, 'open-assay'); pg.wait_for_selector('.asy')
    ok(L + ': Assay II unlocked', not pg.locator('[data-act="tier-T1"]').is_disabled()); check(pg, L + ' assay brief')
    act(pg, 'assay-begin')
    all_seen = []
    for t in ('T1', 'T2', 'T3', 'T4'):
        ok(L + ': sitting ' + t, m4.state(pg)['tier'] == t and pg.evaluate('TPFStageAssay.shelf()') == '2', m4.state(pg))
        if shots and t == 'T2':
            pg.screenshot(path=os.path.join(SHOTS, 'm6a-4-assay.png'))
        all_seen += m4.sit(pg, L + ' ' + t)
        check(pg, L + ' after ' + t)
        if t != 'T4':
            act(pg, 'tier-next') if pg.locator('[data-act="tier-next"]').count() else pg.locator('.asy-foot button.pri').click()
    ok(L + ': 18 questions answered', len(all_seen) == 18, len(all_seen))
    ok(L + ': Shelf II stamped', 'Shelf II: UNBREAKABLE' in pg.inner_text('.asy'), pg.inner_text('.asy')[:120])
    d = pg.evaluate('TPF.store.raw()')
    ok(L + ': passes stored under ch2 only', all(d['ch2']['ride'][t]['passed'] for t in ('T1', 'T2', 'T3', 'T4')) and d['ride'] == {}, d.get('ride'))
    ok(L + ': Shelf I assay not stamped', not pg.evaluate('TPFStageAssay.stamped()') and pg.evaluate("TPFStageAssay.stamped('2')"))

    # every pool item renders and accepts its own key (not only the ones drawn)
    bad = pg.evaluate(r"""(() => { const D = TPF_ASSAYS['2'], out = [];
      const walk = (v, f) => { if (typeof v === 'string') f(v); else if (v && typeof v === 'object') Object.values(v).forEach(x => walk(x, f)); };
      D.ITEMS.forEach(it => { for (let seed = 0; seed < 12; seed++) { const o = D.inst(it, seed);
        if (!D.grade(o, JSON.parse(JSON.stringify(o.answer))).ok) out.push(it.id);
        walk(o, str => { if (!str.includes('data-tex')) return; const x = document.createElement('div'); x.innerHTML = str;
          x.querySelectorAll('[data-tex]').forEach(n => { try { katex.renderToString(n.getAttribute('data-tex'), {throwOnError: true}); } catch (e) { out.push(it.id + ' ' + e.message); } }); }); } });
      return out; })()""")
    ok(L + ': all 32 items self-grade and typeset', not bad, bad[:3])

    # ---- reload, save code round trip, merge ----
    pg.reload(); pg.wait_for_selector('.body'); ok(L + ': reload keeps Shelf II progress', pg.evaluate("TPF.store.lessonsDone('2')") == 5 and pg.evaluate("TPF.store.ridePassed('T3','2')"))
    rt = pg.evaluate("""(() => { const d = TPF.store.raw(), back = TPF.save.decode(TPF.save.encode(d)), merged = TPF.save.merge(TPF.blankSave(), d);
      const p = x => JSON.stringify([x.ch2.f1.field, x.ch2.f5.toy.M3.done, x.ch2.ride.T4.passed]); return [p(d), p(back), p(merged)]; })()""")
    ok(L + ': save code and merge keep Shelf II', rt[0] == rt[1] == rt[2], rt)

    # ---- a legacy Shelf I save is read and written unchanged ----
    pg.evaluate('s => TPF.store.replace(s)', LEGACY)
    pg.evaluate("TPF.store.mission(1, 'M1', {stars: 3}, '2')")
    after = pg.evaluate("(() => { const d = TPF.store.raw(); return JSON.stringify([d.ch1, d.ride, d.cups]); })()")
    ok(L + ': legacy ch1 save unchanged after Shelf II writes', after == before, (before, after))

    # ---- Shelf I still routes ----
    pg.evaluate("TPFStageLesson.open(1, 'toy')"); pg.wait_for_selector('.lsn[data-shelf="1"]'); ok(L + ': #/shelf/1/1 still works', pg.evaluate('location.hash') == '#/shelf/1/1' and pg.locator('[data-act="explain"]').count() == 0)
    pg.evaluate("TPFStage.go('#/assay/1')"); pg.wait_for_selector('.asy'); ok(L + ': #/assay/1 still Shelf I', 'Shelf I' in pg.text_content('.top') and 'Shelf II' not in pg.text_content('.top'))
    check(pg, L + ' assay I')
    pg.evaluate('TPF.store.replace(TPF.blankSave())')
    ok(L + ': no console or page errors', not errors, errors[:5])
    ok(L + ': no external requests', not external, external[:5])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm6a-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-toy', '3-bench', '4-assay'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm6a-ch2-montage.png')); pg.close()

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
        if os.path.exists(os.path.join(SHOTS, 'm6a-4-assay.png')): montage(br)
        br.close()
    srv.shutdown()
    for k, (p_, f_) in m1.results.items(): print('%-10s %d passed, %d failed' % (k, p_, f_))
    fails = sum(v[1] for v in m1.results.values())
    print('TOTAL %d passed, %d failed' % (sum(v[0] for v in m1.results.values()), fails))
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
