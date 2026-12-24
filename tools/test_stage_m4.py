#!/usr/bin/env python3
"""M4 checks: The Assay, the cutover to index.html, the offline service worker.
Run: .venv/bin/python tools/test_stage_m4.py   (writes tools/shots/m4-*.png)"""
import base64, functools, http.server, json, os, re, threading, sys
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
from test_stage_m1 import ok, audit, act, body_text, ROOT, SHOTS, VIEWPORTS

RETIRED = re.compile('break one|remove one' + ' axiom|iris' + ' asks|check' + ' ?ride|all-up' + ' test', re.I)
OLD = 'av' + 'ram'
SHARED = ['assets/js/deck-data.js', 'assets/js/vault-data.js', 'chapters/ch1/ride-data.js', 'archive/records.js']
SPILL = r'''() => [...document.querySelectorAll('#stage .asy,#stage .asy-main,#stage .ladder,#stage .results,#stage .rrow,#stage .rung,#stage button.rungbtn,#stage .answers,#stage .stages,#stage .choices,#stage .strips2,#stage .strips2>div,#stage .asy-head,#stage .asy-foot,#stage .prompt,#stage .fields,#stage button.choice')]
  .filter(e => e.getClientRects().length && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2))
  .map(e => e.className + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight)'''
# everything in the work column must end above the bottom of the column
LOW = r'''() => { const m = document.querySelector('#stage .asy-main'); if (!m) return []; const b = m.getBoundingClientRect().bottom;
  return [...m.querySelectorAll('button,input,.prompt,.rrow,.key')].filter(e => e.getBoundingClientRect().bottom > b + 1).map(e => e.textContent.slice(0, 40)); }'''

def pre_list():
    src = open(os.path.join(ROOT, 'sw.js'), encoding='utf8').read()
    return re.findall(r"^\s*'(\./[^']*)',?\s*$", src[src.index('const PRE'):src.index('];')], re.M)

def static_checks():
    pre = pre_list()
    missing = [p for p in pre if not os.path.exists(os.path.join(ROOT, p[2:] or 'index.html'))]
    ok('sw.js: %d precache entries, zero missing on disk' % len(pre), len(pre) > 100 and not missing, missing)
    html = open(os.path.join(ROOT, 'index.html'), encoding='utf8').read()
    need = ['./' + r for r in re.findall(r'(?:src|href)="((?!data:)[^"#]+)"', html)]
    need += ['./assets/' + d + '/' + f for d in ('fonts', 'icons', 'vendor/katex/fonts') for f in os.listdir(os.path.join(ROOT, 'assets', d)) if f.endswith(('.woff2', '.svg'))]
    scripts = [n for n in need if n.endswith('.js')]
    for s in scripts:
        need += ['./' + a for a in re.findall(r'assets/art/[A-Za-z0-9_/.-]+\.jpg', open(os.path.join(ROOT, s[2:]), encoding='utf8').read())]
    ok('sw.js: every asset index.html needs is precached (%d)' % len(set(need)), not set(need) - set(pre), sorted(set(need) - set(pre)))
    ok('sw.js: cache name is v2', "const CACHE = 'tpf-v2.7.0-full-course'" in open(os.path.join(ROOT, 'sw.js')).read())
    files = ['index.html', 'stage.html'] + SHARED + ['assets/js/' + f for f in os.listdir(os.path.join(ROOT, 'assets/js')) if f.startswith('stage-') or f == 'store.js'] \
        + ['assets/css/' + f for f in os.listdir(os.path.join(ROOT, 'assets/css')) if f.startswith('stage')]
    for f in files:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no retired wording', not RETIRED.search(s), RETIRED.findall(s)[:3])
        ok(f + ': no hardwired hero name', OLD not in s.lower())
    pkg = json.load(open(os.path.join(ROOT, 'package.json')))
    ok('version is consistent', pkg['version'] == '2.7.0-full-course' and "TPF_BUILD = 'v2.7.0-full-course'" in html)

def check(pg, label):
    audit(pg, label)
    sp = pg.evaluate(SPILL); ok(label + ': no spill', not sp, sp[:4])
    lo = pg.evaluate(LOW); ok(label + ': nothing below the work column', not lo, lo[:4])
    t = body_text(pg)
    ok(label + ': no retired wording or old name', not RETIRED.search(t) and OLD not in t.lower() and '{{' not in t)

def state(pg): return pg.evaluate('TPFStageAssay.state()')
def cur(pg): return pg.evaluate('TPFStageAssay.current()')
def ride(pg, t): return pg.evaluate('t => TPF.store.ride(t)', t)
def submit_off(pg): return pg.is_disabled('[data-act="submit"]')

def answer(pg, o, right=True):
    f, a = o['fmt'], o['answer']
    if f == 'mc':
        act(pg, 'opt-0-%d' % (a['choice'] if right else (a['choice'] + 1) % len(o['options'])))
    elif f == 'argue':
        for n, p in enumerate(a['picks']):
            act(pg, 'opt-%d-%d' % (n, p if right else (p + 1) % len(o['stages'][n]['options'])))
    elif f in ('commit', 'bug', 'illegal'):
        if f != 'commit':
            act(pg, 'line-%d' % (a['line'] if right else (a['line'] + 1) % len(o['lines'])))
        for i, v in enumerate(a['values'][:len(o.get('fields') or [])]):
            pg.fill('[data-act="field-%d"]' % i, str(v if right else v + 7))
    elif f == 'break':
        pg.fill('[data-act="num"]', str(a['n'] if right else a['n'] + 1))
        if o.get('reason'):
            act(pg, 'opt-0-%d' % (a['reason'] if right else (a['reason'] + 1) % 3))
    elif f == 'tools':
        want = a['set'] if right else [i for i in range(len(o['tools'])) if i not in a['set']]
        for i in want:
            act(pg, 'tool-%d' % i)
    elif f == 'plan':
        for i in (a['order'] if right else a['order'][::-1]):
            act(pg, 'step-%d' % i)
    elif f == 'proof_strip':
        for s in (a['chain'] if right else a['chain'][::-1]):
            act(pg, 'strip-%s' % s)

def sit(pg, label, wrong=(), shots=None, audit_each=True):
    """Answer the tier on screen. wrong = question indexes to miss."""
    seen = []
    while state(pg)['phase'] == 'item':
        o = cur(pg); i = state(pg)['index']; tag = '%s %s' % (label, o['id'])
        ok(tag + ': tier badge', pg.get_attribute('.badge', 'data-badge') == o['tier'])
        ok(tag + ': submit waits for an answer', submit_off(pg))
        if audit_each: check(pg, tag)
        answer(pg, o, i not in wrong)
        ok(tag + ': submit armed', not submit_off(pg))
        if shots and o['fmt'] in shots['fmt'] and 'data-tex' in o['prompt'] and not os.path.exists(shots['path']):
            pg.wait_for_timeout(250); pg.screenshot(path=shots['path'])
        act(pg, 'submit')
        v = pg.get_attribute('.verdict', 'class')
        ok(tag + ': graded and explained', ('ok' in v.split()) == (i not in wrong) and pg.locator('.explain').inner_text().strip() != '', v)
        if audit_each:
            check(pg, tag + ' answered')
        seen.append(o['id'])
        act(pg, 'assay-next')
    return seen

def unlock(pg):
    pg.evaluate("[1,2,3,4].forEach(k => ['M1','M2','M3'].forEach(m => TPF.store.mission(k, m, {stars: 1})))")

def run(br, base, w, h, shots):
    m1.current[0] = '%dx%d' % (w, h)
    ctx = br.new_context(viewport={'width': w, 'height': h}, has_touch=True, service_workers='block')
    pg = ctx.new_page(); errors, external, bad = [], [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:')) else None)
    pg.on('requestfailed', lambda r: bad.append(r.url))
    pg.on('response', lambda r: bad.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
    def shot(n):
        if shots:
            pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(250); pg.screenshot(path=os.path.join(SHOTS, 'm4-%s.png' % n))

    # locked for a fresh player
    pg.goto(base + 'index.html#/assay/1'); pg.wait_for_selector('.asy')
    check(pg, 'brief locked')
    ok('fresh: all four tiers closed, no begin', pg.locator('button.rungbtn:disabled').count() == 4 and pg.locator('[data-act="assay-begin"]').count() == 0)
    ok('fresh: hook refuses a locked tier', pg.evaluate("TPFStageAssay.start('T1', 1)") is False)
    act(pg, 'assay-lessons'); pg.wait_for_selector('.lsn'); ok('lock sends to Shelf I', '#/shelf/1/1' in pg.url)

    # from the end of I.4
    unlock(pg)
    pg.evaluate("TPFStageLesson.open(4, 'closing')"); pg.wait_for_selector('.lsn[data-kind="closing"]'); audit(pg, 'closing')
    act(pg, 'beat-next'); pg.wait_for_selector('.asy'); ok('end of I.4 opens The Assay', '#/assay/1' in pg.url)
    act(pg, 'home'); pg.wait_for_selector('.vhub')
    ok('hub drawer starts at 30 items', pg.inner_text('[data-act="drawer-assay"] .d-sub') == '30 items ready')
    # from Shelf I's plate and from the drawer
    check(pg, 'hub before')
    act(pg, 'open-assay'); pg.wait_for_selector('.asy'); ok('shelf plate opens The Assay', '#/assay/1' in pg.url)
    act(pg, 'back'); pg.wait_for_selector('.vhub')
    act(pg, 'drawer-assay'); pg.wait_for_selector('.asy'); ok('drawer opens The Assay', '#/assay/1' in pg.url)
    check(pg, 'brief')
    ok('brief: 4 tiers, targets shown', pg.locator('button.rungbtn').count() == 4 and all(x in body_text(pg) for x in ('~80%', '70%', '55–65%')))
    ok('brief: only Tier 1 open', pg.locator('button.rungbtn:disabled').count() == 3)
    shot('2-brief')

    # a failed sitting, with a hint
    act(pg, 'assay-begin'); ok('begin: tier 1 question 1', state(pg) == {'phase': 'item', 'tier': 'T1', 'index': 0, 'fuel': 100})
    act(pg, 'hint'); ok('hint costs 25 fuel', state(pg)['fuel'] == 75 and pg.is_disabled('[data-act="hint"]')); check(pg, 'hint')
    sit(pg, 'fail run', wrong=(1, 2), audit_each=False)
    ok('failed tier goes to results', state(pg)['phase'] == 'results'); check(pg, 'results failed')
    r = ride(pg, 'T1'); ok('fail saved: not passed, best 2.5', r.get('passed') is False and r.get('best') == 2.5 and r.get('runs') == 1, r)
    ok('results: 4 rows, Tier 2 locked', pg.locator('.rrow').count() == 4 and 'LOCKED' in pg.inner_text('.rrow[data-tier="T2"]'))
    act(pg, 'review'); ok('review opens', state(pg)['phase'] == 'review'); check(pg, 'review')
    for n in range(4): act(pg, 'review-next')
    ok('review reaches question 5', 'Review 5 of 5' in body_text(pg)); act(pg, 'review-done')

    # retake, then climb all four tiers perfectly
    act(pg, 'retry'); ok('retake restarts tier 1', state(pg)['tier'] == 'T1' and state(pg)['index'] == 0)
    for t in (1, 2, 3, 4):
        T = 'T%d' % t
        ok('climb: on tier %d' % t, state(pg)['phase'] == 'item' and state(pg)['tier'] == T)
        seen = sit(pg, 'climb', shots={'fmt': ('argue', 'proof_strip'), 'path': os.path.join(SHOTS, 'm4-3-question.png')} if shots and t == 4 else None)
        ok('%s: %d questions' % (T, len(seen)), len(seen) == [5, 5, 3, 5][t - 1] and len(set(seen)) == len(seen))
        r = ride(pg, T); ok(T + ': saved passed and perfect', r.get('passed') and r.get('perfect'), r)
        if t < 4:
            ok(T + ': interstitial', state(pg)['phase'] == 'tierdone'); check(pg, T + ' tierdone'); act(pg, 'assay-continue')
    ok('results after tier 4', state(pg)['phase'] == 'results'); check(pg, 'results')
    ok('per-tier breakdown all passed and stamped', [pg.inner_text('.rrow[data-tier="T%d"] .rstate' % t) for t in (1, 2, 3, 4)] == ['PASSED'] * 4 and 'UNBREAKABLE ✓ (VAULT CERTIFIED)' in body_text(pg))
    shot('4-results')
    saved = json.loads(pg.evaluate("localStorage.getItem('tpf.v1')"))
    ok('store.js persisted four tiers and the Book', all(saved['ride'][t]['passed'] for t in ('T1', 'T2', 'T3', 'T4')) and saved.get('book') is True)
    pg.reload(); pg.wait_for_selector('.asy'); check(pg, 'brief stamped')
    ok('pass state survives reload', pg.locator('button.rungbtn.passed').count() == 4)
    act(pg, 'home'); pg.wait_for_selector('.vhub'); check(pg, 'hub stamped')
    ok('hub status updated', pg.inner_text('[data-act="drawer-assay"] .d-sub') == 'Stamped ✓' and 'STAMPED' in pg.inner_text('[data-act="open-assay"]'))
    shot('1-hub')

    # leaving and returning keeps the sitting
    act(pg, 'drawer-assay'); act(pg, 'tier-T2'); first = cur(pg)['id']
    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'drawer-assay'); ok('sitting resumes after Home', cur(pg)['id'] == first)
    act(pg, 'assay-quit'); ok('end sitting returns to the ladder', state(pg)['phase'] == 'brief')

    # every one of the 30 items, right and wrong, must fit the stage
    pg.evaluate("TPF.admin.setMode('demo')")
    pg.evaluate("TPFStage.setPlayerName('Wwwwwwwwwwwwww')")
    before = pg.evaluate("localStorage.getItem('tpf.v1')")
    for right in (False, True):
        covered = set()
        for t in (1, 2, 3, 4):
            T = 'T%d' % t; ids = set(pg.evaluate("t => TPF_RIDE_DATA.ITEMS.filter(i => i.tier === t).map(i => i.id)", T)); seed = 1
            while ids - covered and seed < 80:
                pg.evaluate("([t,s]) => TPFStageAssay.start(t, s)", [T, seed]); seed += 1
                while state(pg)['phase'] == 'item':
                    o = cur(pg)
                    if o['id'] not in covered:
                        if not right: check(pg, 'sweep ' + o['id'])
                        answer(pg, o, right)
                        if o['fmt'] == 'proof_strip' or o['fmt'] == 'plan': check(pg, 'sweep %s filled' % o['id'])
                    else:
                        answer(pg, o, True)
                    act(pg, 'submit')
                    if o['id'] not in covered:
                        check(pg, 'sweep %s %s' % (o['id'], 'right' if right else 'wrong')); covered.add(o['id'])
                    act(pg, 'assay-next')
        ok('sweep covered all 30 items (%s)' % ('right' if right else 'wrong'), len(covered) == 30, len(covered))
    ok('demo mode never writes the save', pg.evaluate("localStorage.getItem('tpf.v1')") == before)
    pg.evaluate("TPF.admin.setMode('student')"); pg.evaluate("TPFStage.setPlayerName('')")

    # old bookmarks
    for src, want in (('stage.html#/shelf/1/2', 'index.html#/shelf/1/2'), ('stage.html#/assay/1', 'index.html#/assay/1'), ('stage.html', 'index.html#/home'),
                      ('checkrides.html', 'index.html#/assay/1'), ('chapters/ch1/ride.html', 'index.html#/assay/1'), ('chapters/ch1/f3/index.html', 'index.html#/shelf/1/3')):
        pg.goto('about:blank'); pg.goto(base + src); pg.wait_for_url(base + want); pg.wait_for_selector('#stage .body > *')
        ok('%s lands on %s' % (src, want), pg.url == base + want, pg.url)

    ok('zero console errors and warnings', not errors, errors[:5])
    ok('zero external requests', not external, external[:5])
    ok('zero failed or 4xx requests', not bad, bad[:5])
    ctx.close()

def offline(br, base):
    m1.current[0] = 'offline'
    n = len(pre_list())
    ctx = br.new_context(viewport={'width': 1180, 'height': 820}, service_workers='allow')
    pg = ctx.new_page(); errors = []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    pg.goto(base + 'index.html'); pg.wait_for_function('navigator.serviceWorker.controller', timeout=60000)
    got = pg.evaluate("async () => (await (await caches.open('tpf-v2.7.0-full-course')).keys()).length")
    ok('service worker precached %d of %d' % (got, n), got >= n)
    ctx.set_offline(True)
    pg.reload(); pg.wait_for_selector('.vhub')
    unlock(pg); act(pg, 'drawer-assay'); act(pg, 'assay-begin'); sit(pg, 'offline', audit_each=False)
    ok('offline: a whole tier sat and saved', ride(pg, 'T1').get('passed'))
    pg.evaluate("TPFStageLesson.open(2, 'story')"); pg.wait_for_selector('img.lart')
    ok('offline: story art loads', pg.evaluate("new Promise(r => { const i = document.querySelector('img.lart'); i.complete ? r(i.naturalWidth > 0) : (i.onload = () => r(true), i.onerror = () => r(false)); })"))
    pg.goto(base + 'stage.html#/assay/1'); pg.wait_for_selector('.asy'); ok('offline: stage.html redirect works', 'index.html#/assay/1' in pg.url)
    ok('offline: no errors', not errors, errors[:4])
    ctx.close()

def montage(br):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm4-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-hub', '2-brief', '3-question', '4-results'))
    pg = br.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm4-assay-montage.png')); pg.close()

def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(m1.Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    static_checks()
    q = os.path.join(SHOTS, 'm4-3-question.png')
    if os.path.exists(q): os.remove(q)
    with sync_playwright() as p:
        br = p.chromium.launch()
        for w, h in VIEWPORTS:
            run(br, base, w, h, shots=(w, h) == (1180, 820))
        offline(br, base)
        montage(br); br.close()
    total = [0, 0]
    for k, (a, b) in m1.results.items():
        print('%-12s %d passed, %d failed' % (k, a, b)); total[0] += a; total[1] += b
    print('TOTAL %d passed, %d failed' % tuple(total))
    sys.exit(1 if total[1] else 0)

if __name__ == '__main__':
    main()
