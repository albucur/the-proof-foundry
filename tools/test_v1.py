#!/usr/bin/env python3
"""The Proof Foundry · v1 QA gate (Playwright, headless Chromium).
1. Audit: every page x 4 viewports (1024x768, 1180x820, 768x1024 touch, 1440x900), online and offline (after the
   service worker installs): console/page errors, broken images, HTTP >= 400, horizontal overflow, touch targets < 44px,
   KaTeX errors, and any request leaving the local origin.
2. Walkthroughs: every toy mission won and failed, every Forge Job scored, checkride formats + hints + fail + splash skip,
   cloaked Book unlock, Professor/Demo banners, lockout, SHOW ANSWERS / PLUG THEM IN, magic-link strip, return links,
   save-code round trip with Undo.
3. Greps: forbidden copy, secrets / wrong owner, calculus vocabulary.
Dev passcodes are random per run, passed to tools/inject_hashes.py through the environment only, never written to disk.
Usage: python3 tools/test_v1.py [--quick]   (exit 0 only when every check passes)"""
import asyncio, json, os, re, secrets, socket, subprocess, sys, threading, time, functools, http.server, socketserver
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'tools', 'shots')
AUDIT = open(os.path.join(ROOT, 'tools', 'overflow.js'), encoding='utf8').read()
QUICK = '--quick' in sys.argv
ADMIN, DEMO = 'adm-' + secrets.token_urlsafe(9), 'demo-' + secrets.token_urlsafe(9)
HASH_FILE = os.path.join(ROOT, 'assets', 'js', 'admin-hashes.js')
SHIPPED_HASHES = open(HASH_FILE, encoding='utf8').read()  # kept byte-for-byte; restored after the run so the shipped Demo hash survives QA
def restore_shipped():
    open(HASH_FILE, 'w', encoding='utf8').write(SHIPPED_HASHES)
env = dict(os.environ, TPF_ADMIN_PASSWORD=ADMIN, TPF_DEMO_PASSCODE=DEMO)
subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'inject_hashes.py')], env=env, check=True, capture_output=True)

R = {'pass': 0, 'fail': []}
def ok(name, cond, info=''):
    if cond: R['pass'] += 1
    else: R['fail'].append(name + (' :: ' + str(info)[:300] if info else ''))
    return cond

# ---------- server ----------
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
def serve():
    s = socket.socket(); s.bind(('127.0.0.1', 0)); port = s.getsockname()[1]; s.close()
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', port), functools.partial(Q, directory=ROOT))
    httpd.daemon_threads = True
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, 'http://127.0.0.1:%d/' % port

PAGES = ['', 'toys.html', 'checkrides.html', 'deck/', 'archive/', 'archive/record.html?id=ch1f1-mn1', 'admin/', 'chapters/ch1/', 'chapters/ch1/ride.html']
for k in range(1, 5):
    for t in ('story', 'toy', 'code', 'field', 'log'):
        PAGES.append('chapters/ch1/f%d/#%s' % (k, t))
VIEWPORTS = [(1024, 768, False), (1180, 820, False), (768, 1024, True), (1440, 900, False)]

def watch(ctx, base, bag):
    def onreq(r):
        u = r.url
        if not (u.startswith(base) or u.startswith('data:') or u.startswith('blob:') or u == 'about:blank'): bag['external'].append(u)
    def onresp(r):
        if r.status >= 400: bag['status'].append('%d %s' % (r.status, r.url))
    ctx.on('request', onreq); ctx.on('response', onresp)
def page_watch(pg, bag):
    pg.on('console', lambda m: bag['console'].append(m.type + ': ' + m.text) if m.type == 'error' else None)
    pg.on('pageerror', lambda e: bag['console'].append('pageerror: ' + str(e)))

async def audit_pages(br, base, vp, offline):
    w, h, touch = vp; tag = '%dx%d%s' % (w, h, '-offline' if offline else '')
    ctx = await br.new_context(viewport={'width': w, 'height': h}, has_touch=touch, service_workers='allow')
    bag = {'external': [], 'status': [], 'console': []}; watch(ctx, base, bag)
    pg = await ctx.new_page(); page_watch(pg, bag)
    if offline:
        await pg.goto(base); await pg.wait_for_function('navigator.serviceWorker && navigator.serviceWorker.controller', timeout=20000)
        n = await pg.evaluate("""async () => { for (let i = 0; i < 100; i++) { const c = await caches.open('tpf-v1.1.2'); const k = await c.keys(); if (k.length >= self.PRE_N) return k.length; await new Promise(r => setTimeout(r, 200)); } const c = await caches.open('tpf-v1.1.1'); return (await c.keys()).length; }""".replace('self.PRE_N', str(PRE_N)))
        ok(tag + ' SW precached all', n >= PRE_N, '%s of %s' % (n, PRE_N))
        await ctx.set_offline(True)
    for p in (PAGES[:6] if QUICK else PAGES):
        await pg.goto('about:blank')
        try:
            await pg.goto(base + p, wait_until='load')
        except Exception as e:
            ok(tag + ' load ' + p, False, e); continue
        await pg.wait_for_timeout(450)
        a = await pg.evaluate(AUDIT)
        ok(tag + ' overflow ' + p, a['overflow'] == 0, a['wide'])
        ok(tag + ' touch ' + p, not a['small'], a['small'][:4])
        ok(tag + ' images ' + p, not a['broken'], a['broken'])
        ok(tag + ' katex ' + p, a['katex'] == 0, a['katex'])
        ok(tag + ' title ' + p, 'Proof Foundry' in a['title'], a['title'])
        ic = await pg.evaluate(ICON_CHECK)
        ok(tag + ' every tab/nav button has an SVG icon ' + p, not ic['missing'] and ic['n'] >= 6, ic)
        if '#' in p and p.endswith('#story'): ok(tag + ' lesson has 5 tabs with icons ' + p, await pg.locator('.tabbar .tab svg.ic').count() == 5)
        if not offline:
            c = await pg.evaluate(CONTRAST); ok(tag + ' contrast AA ' + p, not c['bad'] and c['checked'] > 5, c['bad'][:4])
        if p == '' and not offline and w == 1024:
            await pg.screenshot(path=os.path.join(SHOTS, 'hub-1024.png'))
    ok(tag + ' console clean', not bag['console'], bag['console'][:3])
    ok(tag + ' no bad status', not bag['status'], bag['status'][:3])
    ok(tag + ' no external requests', not bag['external'], bag['external'][:3])
    await ctx.close()

# ---------- walkthroughs ----------
async def fresh(br, base, w=1024, h=768):
    ctx = await br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
    bag = {'external': [], 'status': [], 'console': []}; watch(ctx, base, bag)
    pg = await ctx.new_page(); page_watch(pg, bag)
    return ctx, pg, bag
P3 = [['act', 'placePin', {'deg': d}] for d in (0, 50, 110, 170, 235, 300)]
def strips(k, order): return [['set', 'k', k]] + [['act', 'place', {'strip': 's%d' % s, 'slot': i}] for i, s in enumerate(order)]
WRONG = {  # one honest wrong attempt per mission; each must leave the mission unwon
  'f1': {'M1': [['set', 'mode', 'primes'], ['set', 'n', 39], ['act', 'pin']],
         'M2': [['set', 'mode', 'primes'], ['set', 'n', 41], ['act', 'factor', [41, 42]]],
         'M3': [['set', 'mode', 'circle'], ['act', 'clear'], ['act', 'commit', 31]] + P3[:5],
         'M4': [['set', 'mode', 'circle'], ['act', 'clear'], ['act', 'commit', 30]] + P3 + [['act', 'reason', 'centre']]},
  'f2': {'M1': [['act', 'list', [2, 3, 5, 7, 11, 13]], ['act', 'build'], ['act', 'claim', '61']],
         'M2': [['act', 'list', [2, 3, 5]], ['act', 'build']],
         'M3': [['act', 'tag', {'line': 1, 'tag': 'rem1'}], ['act', 'tag', {'line': 2, 'tag': 'defN'}], ['act', 'tag', {'line': 3, 'tag': 'hasfactor'}], ['act', 'tag', {'line': 4, 'tag': 'notlisted'}], ['act', 'tag', {'line': 5, 'tag': 'contra'}], ['act', 'reject']],
         'M4': [['act', 'list', [2, 3, 5, 7, 11, 13, 17]], ['act', 'build'], ['act', 'factor', [19, 97, 278]]]},
  'f3': {'M1': strips(2, [1, 0, 2, 3, 4, 5, 6]), 'M2': strips(3, [0, 1, 3, 2, 4, 5, 6]),
         'M3': [['set', 'k', 4], ['act', 'flag', 's2'], ['act', 'test', {'a': 3, 'b': 1}]],
         'M4': [['set', 'k', 2], ['act', 'test', {'a': 99, 'b': 71}]]},
  'f4': {'M1': [['set', 'preset', 'm1'], ['act', 'place', {'r1': 1, 'c1': 2, 'r2': 1, 'c2': 3}], ['act', 'place', {'r1': 1, 'c1': 4, 'r2': 2, 'c2': 4}]],
         'M2': [['set', 'preset', 'mutilated'], ['set', 'colours', True], ['act', 'prove', {'dark': 30, 'light': 32, 'reason': 'symmetry'}]],
         'M3': [['set', 'preset', 'floor'], ['act', 'remove', {'r': 1, 'c': 2}], ['act', 'remove', {'r': 2, 'c': 1}], ['act', 'remove', {'r': 5, 'c': 5}]],
         'M4': [['set', 'preset', 'gomory'], ['act', 'remove', {'r': 1, 'c': 1}], ['act', 'remove', {'r': 4, 'c': 4}], ['act', 'gomory']]},
}
def mutate(a):
    if isinstance(a, bool): return a
    if isinstance(a, (int, float)): return a - 1
    if isinstance(a, dict): return {k: (v + 7 if isinstance(v, (int, float)) and not isinstance(v, bool) else v) for k, v in a.items()}
    if isinstance(a, list): return [mutate(x) for x in a] if any(isinstance(x, (int, float)) for x in a) else list(reversed(a))
    return a
RUN = "(H, steps) => { for (const s of steps) H[s[0]].apply(H, s.slice(1)); return true; }"

async def walk_lessons(br, base):
    ctx, pg, bag = await fresh(br, base)
    await pg.goto(base + 'checkrides.html'); await pg.wait_for_timeout(300)
    ok('Book cloaked at start', 'CLOAKED' in await pg.inner_text('body'))
    await pg.goto(base + 'deck/'); await pg.wait_for_timeout(300)
    ok('CODEX all encrypted at start', await pg.locator('.cx.enc').count() == 19, await pg.locator('.cx.enc').count())
    for k in range(1, 5):
        L = 'f%d' % k
        await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/%s/#toy' % L)
        await pg.wait_for_function('window.TPF_QZ && TPF_QZ.toy && window[TPF_QZ.toy.hook] && window[TPF_QZ.toy.hook].ready')
        hook = await pg.evaluate('TPF_QZ.toy.hook'); ok(L + ' hook name', hook.startswith('TPF_TOY_'), hook)
        ok(L + ' no solve() for students', await pg.evaluate('typeof window[TPF_QZ.toy.hook].solve') == 'undefined')
        ok(L + ' answer ribbon hidden for students', await pg.locator('.answer-ribbon').count() == 0)
        sw = pg.locator('#pane-toy [role=switch]').first
        ok(L + ' break-one-rule switch present', await sw.count() == 1)
        await sw.click(); ok(L + ' break rule on', await sw.get_attribute('aria-checked') == 'true')
        await sw.click(); ok(L + ' break rule off', await sw.get_attribute('aria-checked') == 'false')
        for m in ('M1', 'M2', 'M3', 'M4'):
            steps = await pg.evaluate('id => TPF_QZ.toy.missions[id].steps', m)
            await pg.evaluate('() => window[TPF_QZ.toy.hook].reset(0)')
            await pg.evaluate('(a) => (' + RUN + ')(window[TPF_QZ.toy.hook], a)', WRONG[L][m])
            st = await pg.evaluate('id => window[TPF_QZ.toy.hook].mission(id)', m)
            ok('%s %s fails on a wrong attempt' % (L, m), not st['done'], st)
            await pg.evaluate('() => window[TPF_QZ.toy.hook].reset(0)')
            await pg.evaluate('(a) => (' + RUN + ')(window[TPF_QZ.toy.hook], a)', steps)
            st = await pg.evaluate('id => window[TPF_QZ.toy.hook].mission(id)', m)
            ok('%s %s wins' % (L, m), st['done'] and st['stars'] >= 1 and st['par'], st)
        ok(L + ' lesson complete (M1-M3)', await pg.evaluate('TPF.store.lessonDone(%d)' % k))
        if k == 1: await pg.screenshot(path=os.path.join(SHOTS, 'toy-f1-1024.png'))
        # Forge Job
        await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/%s/#field' % L)
        await pg.wait_for_function('window.TPF_FIELD && TPF_FIELD.ready')
        r0 = await pg.evaluate('TPF_FIELD.check()'); ok(L + ' Forge Job blank scores 0', r0['stars'] == 0, r0['stars'])
        await pg.evaluate('() => { const a = TPF_QZ.field.answers; const ids = Object.keys(a); TPF_FIELD.set(ids[0], a[ids[0]]); }')
        await pg.evaluate("() => { const a = TPF_QZ.field.answers; for (const id of Object.keys(a)) if (typeof a[id] === 'number') TPF_FIELD.set(id, a[id] + 7); }")
        r1 = await pg.evaluate('TPF_FIELD.check()'); ok(L + ' Forge Job wrong numbers score 0', r1['stars'] == 0, r1['stars'])
        await pg.evaluate('() => { const a = TPF_QZ.field.answers; for (const id of Object.keys(a)) TPF_FIELD.set(id, a[id]); }')
        await pg.click('#forge-check')
        r2 = await pg.evaluate('TPF_FIELD.state()'); ok(L + ' Forge Job scores 3 stars', r2['stars'] == 3, r2)
        ok(L + ' Forge Job UI message', 'scored' in (await pg.inner_text('#forge-msg')).lower())
        # proof log + plate flip
        await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/%s/#log' % L); await pg.wait_for_timeout(300)
        ok(L + ' plate flipped (vaulted)', 'flipped' in (await pg.get_attribute('#plate-card', 'class') or ''))
        # story: dots, cup, legend
        await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/%s/#story' % L); await pg.wait_for_timeout(300)
        panels = await pg.evaluate('TPF_LESSON.panels.length'); ok(L + ' 10 panels', panels == 10, panels)
        cupi = await pg.evaluate('TPF_LESSON.panels.findIndex(p => p.cup)')
        for i in range(panels):
            await pg.click('.dot[data-i="%d"]' % i)
            if i == cupi:
                await pg.click('#coffee-cup'); ok(L + ' coffee cup found', await pg.evaluate('TPF.store.hasCup(TPF_LESSON.panels[%d].id)' % i))
            if L == 'f3' and i == 8:
                ok('f3/p9 LEGEND stamp', await pg.locator('.legend-stamp').count() == 1)
            if L == 'f1' and i == 0: await pg.screenshot(path=os.path.join(SHOTS, 'story-f1-1024.png'))
    await pg.goto(base + 'deck/'); await pg.wait_for_timeout(300)
    ok('CODEX all decrypted after 4 lessons', await pg.locator('.cx.enc').count() == 0)
    await pg.click('[data-sc=deep]') if await pg.locator('[data-sc=deep]').count() else None
    ok('DEEP CODEX visible', await pg.locator('.cx-deep').first.is_visible() if await pg.locator('.cx-deep').count() else False)
    ftool = pg.locator('button', has_text='ƒ').first
    await ftool.click(); ok('ƒ tools popup opens', await pg.locator('#f-tools').is_visible())
    await pg.screenshot(path=os.path.join(SHOTS, 'codex-1024.png'))
    ok('walk-lessons console clean', not bag['console'], bag['console'][:3])
    return ctx, pg, bag

async def walk_ride(ctx, pg, bag, base):
    await pg.goto(base + 'chapters/ch1/ride.html?tier=T1&from=checkrides')
    await pg.wait_for_function('window.TPF_RIDE && TPF_RIDE.ready')
    await pg.evaluate("TPF_RIDE.start('T1', 1)"); await pg.wait_for_timeout(250)
    ok('splash canvas shown', await pg.locator('canvas').count() >= 1)
    await pg.screenshot(path=os.path.join(SHOTS, 'ride-splash-1024.png'))
    st = await pg.evaluate('TPF_RIDE.skipSplash()'); await pg.wait_for_timeout(200)
    st = await pg.evaluate('TPF_RIDE.state()'); ok('splash skip -> item', st['phase'] == 'item', st['phase'])
    ok('return link to checkrides', 'checkrides.html' in (await pg.get_attribute('#return-link', 'href') or ''))
    await pg.screenshot(path=os.path.join(SHOTS, 'ride-item-1024.png'))
    # splash auto-ends after 2.5 s
    await pg.evaluate("TPF_RIDE.start('T1', 5)"); await pg.wait_for_timeout(2900)
    ok('splash ends by itself', (await pg.evaluate('TPF_RIDE.state()'))['phase'] == 'item')
    seen_ids, seen_fmt = set(), set()
    for t in ('T1', 'T2', 'T3', 'T4'):
        pool = await pg.evaluate('t => TPF_RIDE_DATA.ITEMS.filter(i => i.tier === t).map(i => i.id)', t)
        got = set(); perfect = False
        for seed in range(80):
            s = await pg.evaluate("([t, s]) => TPF_RIDE.start(t, s, {splash: false})", [t, seed])
            if not s: ok(t + ' open', False); break
            while (await pg.evaluate('TPF_RIDE.state()'))['phase'] == 'item':
                inst = await pg.evaluate('TPF_RIDE.instance()')
                got.add(inst['id']); seen_fmt.add(inst['fmt'])
                if inst['fmt'] == 'mc' and 'mc-ui' not in seen_fmt:
                    await pg.click('[data-choice="%d"]' % inst['answer']['choice']); await pg.click('#ride-submit'); seen_fmt.add('mc-ui')
                else:
                    await pg.evaluate('a => TPF_RIDE.answer(a)', inst['answer']); await pg.evaluate('TPF_RIDE.submit()')
                if await pg.locator('#ride .katex-error').count(): ok('ride katex ' + inst['id'], False)
                await pg.evaluate('TPF_RIDE.next()')
            res = await pg.evaluate('TPF.store.ride(%r)' % t)
            perfect = perfect or bool(res.get('perfect'))
            if got >= set(pool) and seed >= 1: break
        seen_ids |= got
        ok(t + ' every item drawn and answered', got >= set(pool), sorted(set(pool) - got))
        ok(t + ' passed', await pg.evaluate('TPF.store.ridePassed(%r)' % t))
        if t == 'T3':
            ok('T3 perfect', perfect)
            await pg.goto(base + 'checkrides.html'); await pg.wait_for_timeout(300)
            ok('The Book uncloaked after perfect T3', 'CLOAKED' not in await pg.inner_text('body') and 'The Book' in await pg.inner_text('body'))
            await pg.goto(base + 'chapters/ch1/ride.html?tier=T4'); await pg.wait_for_function('window.TPF_RIDE && TPF_RIDE.ready')
    ok('all 30 items answered', len(seen_ids) == 30, len(seen_ids))
    ok('all 9 formats seen', len(seen_fmt - {'mc-ui'}) == 9, sorted(seen_fmt))
    ok('MC answered through the UI', 'mc-ui' in seen_fmt)
    # hint economics
    await pg.goto(base + 'chapters/ch1/ride.html?tier=T1'); await pg.wait_for_function('window.TPF_RIDE && TPF_RIDE.ready')
    s0 = await pg.evaluate("TPF_RIDE.start('T1', 3, {splash: false})"); ok('T1 restart', bool(s0), s0)
    ok('hint taken', await pg.evaluate('TPF_RIDE.hint()'))
    st = await pg.evaluate('TPF_RIDE.state()'); ok('hint costs 25 fuel', st['fuel'] == 75, st['fuel'])
    inst = await pg.evaluate('TPF_RIDE.instance()'); await pg.evaluate('a => TPF_RIDE.answer(a)', inst['answer'])
    r = await pg.evaluate('TPF_RIDE.submit()'); ok('hinted credit capped at 0.5', r['ok'] and r['credit'] == 0.5, r)
    c = await pg.evaluate(CONTRAST); ok('contrast ride feedback (ok, hinted)', not c['bad'], c['bad'][:4])
    await pg.evaluate('TPF_RIDE.next()'); await pg.wait_for_timeout(120); c = await pg.evaluate(CONTRAST); ok('contrast ride item', not c['bad'], c['bad'][:4])
    await pg.evaluate('TPF_RIDE.answer({})'); await pg.evaluate('TPF_RIDE.submit()'); await pg.wait_for_timeout(120); c = await pg.evaluate(CONTRAST); ok('contrast ride feedback (bad)', not c['bad'], c['bad'][:4])
    # failing run
    await pg.evaluate("TPF_RIDE.start('T2', 9, {splash: false})")
    while (await pg.evaluate('TPF_RIDE.state()'))['phase'] == 'item':
        await pg.evaluate('TPF_RIDE.answer({})'); await pg.evaluate('TPF_RIDE.submit()'); await pg.evaluate('TPF_RIDE.next()')
    ok('blank run fails', 'NOT YET' in await pg.inner_text('#ride'))
    c = await pg.evaluate(CONTRAST); ok('contrast ride result (not yet)', not c['bad'], c['bad'][:4])
    ok('failed rerun keeps pass', await pg.evaluate("TPF.store.ridePassed('T2')"))
    ok('walk-ride console clean', not bag['console'], bag['console'][:3])

async def walk_save(br, base, pg_src):
    code = await pg_src.evaluate('TPF.save.encode(TPF.store.raw())')
    ok('save code format', re.fullmatch(r'TPF1\.[A-Za-z0-9_-]+\.[0-9a-f]{6}', code) is not None, code[:40])
    ctx, pg, bag = await fresh(br, base)
    await pg.goto(base); await pg.wait_for_timeout(200)
    ok('fresh store empty', not await pg.evaluate('TPF.store.lessonDone(1)'))
    await pg.click('#btn-save'); bad = code[:-1] + ('0' if code[-1] != '0' else '1')
    await pg.fill('#restore-code', bad); await pg.click('#save-restore'); await pg.wait_for_timeout(100)
    ok('corrupt code rejected', not await pg.evaluate('TPF.store.lessonDone(1)'), await pg.inner_text('#save-msg'))
    await pg.fill('#restore-code', code); await pg.click('#save-restore'); await pg.wait_for_timeout(150)
    ok('restore merges progress', await pg.evaluate('TPF.store.lessonDone(1) && TPF.store.lessonDone(4) && TPF.store.ridePassed("T3")'))
    await pg.reload(); await pg.wait_for_timeout(200)
    ok('restored progress persists', await pg.evaluate('TPF.store.lessonDone(2)'))
    await pg.click('#btn-save'); await pg.click('#save-undo'); await pg.wait_for_timeout(150)
    ok('undo restore', not await pg.evaluate('TPF.store.lessonDone(1)'))
    ok('walk-save console clean', not bag['console'], bag['console'][:3])
    await ctx.close()

async def walk_modes(br, base):
    ctx, pg, bag = await fresh(br, base)
    await pg.goto(base); await pg.wait_for_timeout(200)
    before = await pg.evaluate("localStorage.getItem('tpf.v1')")
    bl = pg.locator('#build-label'); box = await bl.bounding_box()
    await pg.mouse.move(box['x'] + 5, box['y'] + 5); await pg.mouse.down(); await pg.wait_for_timeout(1200); await pg.mouse.up()
    ok('short press does nothing', await pg.locator('#pass-modal').count() == 0)
    await pg.mouse.down(); await pg.wait_for_timeout(3250); await pg.mouse.up()
    ok('3 s long-press opens Professor passcode', await pg.locator('#pass-modal').count() == 1)
    await pg.fill('#pass-in', 'wrong-1'); await pg.click('#pass-go'); await pg.wait_for_timeout(300)
    ok('lockout 2 s', 'Locked for 2' in await pg.inner_text('#pass-msg') or 'Locked for 1' in await pg.inner_text('#pass-msg'), await pg.inner_text('#pass-msg'))
    ok('unlock disabled while locked', await pg.is_disabled('#pass-go'))
    await pg.wait_for_timeout(2100)
    await pg.fill('#pass-in', 'wrong-2'); await pg.click('#pass-go'); await pg.wait_for_timeout(300)
    ok('lockout doubles to 4 s', re.search(r'Locked for [34] s', await pg.inner_text('#pass-msg')) is not None, await pg.inner_text('#pass-msg'))
    await pg.wait_for_timeout(4200)
    await pg.fill('#pass-in', ADMIN); await pg.click('#pass-go'); await pg.wait_for_timeout(500)
    ok('Professor banner', 'PROFESSOR MODE' in (await pg.inner_text('#mode-banner')))
    bh = await pg.evaluate("parseInt(getComputedStyle(document.documentElement).getPropertyValue('--banner-h'))")
    ok('--banner-h follows banner', bh > 20, bh)
    await pg.goto(base + 'chapters/ch1/f1/#toy'); await pg.wait_for_function('window.TPF_TOY_BREAKIT_PRIMES')
    ok('Professor: banner persists across pages', await pg.locator('#mode-banner').count() == 1)
    tb = await pg.evaluate("[getComputedStyle(document.querySelector('.tabbar')).top, document.querySelector('#mode-banner').getBoundingClientRect().height]")
    ok('tabbar sticks below banner', abs(float(tb[0].replace('px', '')) - tb[1]) <= 1, tb)
    await pg.click('[data-ans=show]'); ok('SHOW ANSWERS', await pg.locator('[data-ans=list]').first.is_visible())
    await pg.click('[data-ans=plug]'); await pg.wait_for_timeout(200)
    ok('PLUG THEM IN (toy)', 'M1, M2, M3, M4' in await pg.inner_text('[data-ans=msg]'), await pg.inner_text('[data-ans=msg]'))
    await pg.screenshot(path=os.path.join(SHOTS, 'prof-toy-1024.png'))
    ok('Professor solve() available', await pg.evaluate("typeof TPF_TOY_BREAKIT_PRIMES.solve") == 'function')
    await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f1/#field'); await pg.wait_for_function('window.TPF_FIELD')
    await pg.click('[data-ans=plug]'); await pg.wait_for_timeout(200)
    ok('PLUG THEM IN (Forge Job)', '3 ★' in await pg.inner_text('[data-ans=msg]'), await pg.inner_text('[data-ans=msg]'))
    await pg.goto(base + 'chapters/ch1/ride.html?tier=T4'); await pg.wait_for_function('window.TPF_RIDE')
    ok('Professor opens cloaked tier', await pg.evaluate("!!TPF_RIDE.start('T4', 1, {splash:false})"))
    ok('Professor ride solve()', (await pg.evaluate('TPF_RIDE.solve()'))['ok'])
    await pg.goto(base + 'admin/'); await pg.wait_for_timeout(300)
    txt = await pg.inner_text('body'); ok('admin console renders bank', 'S1' in txt and 'B6' in txt and 'badge' in txt.lower())
    after = await pg.evaluate("localStorage.getItem('tpf.v1')")
    ok('Professor writes are read-only', after == before, (before, after))
    await pg.click('#mode-exit'); await pg.wait_for_timeout(200)
    ok('exit Professor', await pg.locator('#mode-banner').count() == 0)
    ok('--banner-h back to 0', await pg.evaluate("parseInt(getComputedStyle(document.documentElement).getPropertyValue('--banner-h'))") == 0)
    # admin console blocked for students
    await pg.goto(base + 'admin/'); await pg.wait_for_timeout(200)
    ok('admin console locked for students', 'B6' not in await pg.inner_text('body'))
    # demo via header button
    await pg.goto(base); await pg.click('#btn-demo'); await pg.fill('#pass-in', DEMO); await pg.click('#pass-go'); await pg.wait_for_timeout(400)
    ok('Demo banner via DEMO MODE', 'DEMO MODE' in await pg.inner_text('#mode-banner'))
    await pg.click('#mode-exit')
    # magic link
    from urllib.parse import quote
    await pg.goto(base + 'checkrides.html?demo=' + quote(DEMO) + '&from=hub'); await pg.wait_for_timeout(500)
    ok('magic link stripped', 'demo=' not in pg.url and 'from=hub' in pg.url, pg.url)
    ok('magic link enters Demo', await pg.locator('#mode-banner').count() == 1)
    ok('Demo return link to hub', await pg.locator('#return-link').count() == 1)
    await pg.screenshot(path=os.path.join(SHOTS, 'demo-checkrides-1024.png'))
    await pg.click('#mode-exit')
    await pg.goto(base + '?demo=nope'); await pg.wait_for_timeout(400)
    ok('bad magic link stripped, no mode', 'demo=' not in pg.url and await pg.locator('#mode-banner').count() == 0, pg.url)
    # return links
    await pg.goto(base + 'deck/?from=ch1f2'); await pg.wait_for_timeout(200)
    ok('return link CODEX -> I.2', 'chapters/ch1/f2/?ret=1' in (await pg.get_attribute('#return-link', 'href') or ''))
    await pg.goto(base + 'toys.html'); await pg.wait_for_timeout(200)
    href = await pg.locator('a[href*="f2/"][href*="from=toys"]').first.get_attribute('href')
    await pg.goto(base + href); await pg.wait_for_timeout(300)
    ok('return link lesson -> toys', 'toys.html' in (await pg.get_attribute('#return-link', 'href') or ''))
    await pg.click('#return-link'); await pg.wait_for_timeout(300)
    ok('return lands on toys (ret stripped)', 'toys.html' in pg.url and 'ret=1' not in pg.url, pg.url)
    ok('walk-modes console clean', not bag['console'], bag['console'][:3])
    await ctx.close()


# ---------- v1.1: layout fit, icons, contrast ----------
CONTRAST = open(os.path.join(ROOT, 'tools', 'contrast.js'), encoding='utf8').read()
FIT_VPS = [(1024, 690), (1180, 740)]   # usable iPad Safari/Chrome heights (chrome eats 70-100 px of 768 / 820)
ICON_CHECK = """() => { const sel = '.tabbar .tab, .navbtn, .ride-tiers .btn, .mode-tabs .btn, .nav-sq'; const all = Array.from(document.querySelectorAll(sel)); return { n: all.length, missing: all.filter(e => !e.querySelector('svg.ic')).map(e => (e.id || e.className) + ' ' + e.textContent.trim().slice(0, 14)) }; }"""
FIT_JS = r"""() => { const q = s => document.querySelector(s); const ih = innerHeight, iw = innerWidth;
  const inside = e => { if (!e) return false; const r = e.getBoundingClientRect(); return r.top >= -0.5 && r.left >= -0.5 && r.bottom <= ih + 0.5 && r.right <= iw + 0.5 && r.width > 0; };
  const nx = q('#story-next') || q('#story-to-toy'); const dots = Array.from(document.querySelectorAll('.dot'));
  const caps = q('.story-caps'); const chip = q('.panel-chip'); const img = q('#panel-img');
  return { scrollOK: document.documentElement.scrollHeight <= ih + 2, sh: document.documentElement.scrollHeight, ih,
    header: inside(q('#topbar')), tabs: inside(q('.tabbar')), img: inside(q('.panel-img')), prev: inside(q('#story-prev')), next: inside(nx), dots: dots.length > 0 && dots.every(inside), count: inside(q('#story-count')),
    capsOK: !caps || caps.scrollHeight <= caps.clientHeight + 1, capsIn: inside(caps),
    chip: chip ? chip.textContent : null, fit: img ? getComputedStyle(img).objectFit : null, oldBack: !!Array.from(document.querySelectorAll('#pane-story button, #pane-story a')).find(b => /^\s*(←\s*)?back\s*$/i.test(b.textContent)), oldCaption: !!q('#pane-story .kicker') }; }"""
async def layout_fit(br, base):
    for (w, h) in FIT_VPS:
        tag = 'fit %dx%d' % (w, h)
        ctx = await br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
        bag = {'external': [], 'status': [], 'console': []}; watch(ctx, base, bag)
        pg = await ctx.new_page(); page_watch(pg, bag)
        for k in range(1, 5):
            await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f%d/#story' % k); await pg.wait_for_timeout(250)
            n = await pg.evaluate('TPF_LESSON.panels.length'); code = await pg.evaluate('TPF_LESSON.code'); sheets = await pg.evaluate('TPF_LESSON.panels.map(p => p.sheet)')
            for i in range(n):
                await pg.click('.dot[data-i="%d"]' % i); m = await pg.evaluate(FIT_JS); nm = '%s I.%d panel %d' % (tag, k, i + 1)
                ok(nm + ' no vertical scroll', m['scrollOK'], '%s>%s' % (m['sh'], m['ih']))
                ok(nm + ' header+tabs visible', m['header'] and m['tabs'], m)
                ok(nm + ' art within viewport', m['img'], m)
                ok(nm + ' nav row (arrows, dots, counter) within viewport', m['prev'] and m['next'] and m['dots'] and m['count'], m)
                ok(nm + ' dialogue fits without inner scroll', m['capsOK'] and m['capsIn'], m)
                ok(nm + ' chip + contain', m['chip'] == '%s P%02d · %s' % (code, i + 1, sheets[i]) and m['fit'] == 'contain', (m['chip'], m['fit']))
                ok(nm + ' old BACK button and caption removed', not m['oldBack'] and not m['oldCaption'], m)
            # keyboard + counter
            await pg.click('.dot[data-i="0"]'); await pg.keyboard.press('ArrowRight'); await pg.wait_for_timeout(60)
            ok(tag + ' I.%d ArrowRight advances' % k, (await pg.inner_text('#story-count')).strip() == '2 / %d' % n, await pg.inner_text('#story-count'))
            await pg.keyboard.press('ArrowLeft'); await pg.wait_for_timeout(60)
            ok(tag + ' I.%d ArrowLeft goes back' % k, (await pg.inner_text('#story-count')).strip() == '1 / %d' % n)
            await pg.click('.dot[data-i="%d"]' % (n - 1)); ok(tag + ' I.%d last panel offers TOY link' % k, await pg.locator('#story-to-toy').count() == 1)
            # toy visuals are capped by height
            await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f%d/#toy' % k); await pg.wait_for_timeout(400)
            tall = await pg.evaluate("() => Array.from(document.querySelectorAll('.toy-svg, .board-svg')).filter(s => s.getBoundingClientRect().height > innerHeight * 0.52 + 2).map(s => Math.round(s.getBoundingClientRect().height))")
            ok(tag + ' I.%d toy visuals capped by height' % k, not tall, tall)
        ok(tag + ' console clean', not bag['console'], bag['console'][:3]); ok(tag + ' no external requests', not bag['external'], bag['external'][:3])
        await ctx.close()

async def contrast_states(br, base):
    ctx = await br.new_context(viewport={'width': 1024, 'height': 768}, service_workers='block')
    pg = await ctx.new_page()
    async def chk(name):
        c = await pg.evaluate(CONTRAST); ok('contrast ' + name, not c['bad'], c['bad'][:4])
    await pg.goto(base); await pg.wait_for_timeout(200)
    await pg.click('#btn-save'); await pg.wait_for_timeout(150); await chk('save panel modal')
    await pg.keyboard.press('Escape')
    await pg.click('#btn-demo'); await pg.fill('#pass-in', 'nope-nope'); await pg.click('#pass-go'); await pg.wait_for_timeout(300); await chk('passcode modal (wrong)')
    await pg.goto(base + 'chapters/ch1/f1/#toy'); await pg.wait_for_function('window.TPF_TOY_BREAKIT_PRIMES && TPF_TOY_BREAKIT_PRIMES.ready')
    await pg.evaluate("() => { const H = TPF_TOY_BREAKIT_PRIMES; H.reset(0); for (const s of TPF_QZ.toy.missions.M1.steps) H[s[0]].apply(H, s.slice(1)); }"); await pg.wait_for_timeout(300); await chk('toy after a win')
    await pg.click('#t1-break'); await pg.wait_for_timeout(150); await chk('toy break-one-rule on')
    await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f2/#toy'); await pg.wait_for_timeout(400); await chk('f2 toy')
    await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f4/#toy'); await pg.wait_for_timeout(400); await chk('f4 toy')
    await pg.goto('about:blank'); await pg.goto(base + 'chapters/ch1/f1/#field'); await pg.wait_for_function('window.TPF_FIELD && TPF_FIELD.ready'); await pg.click('#forge-check'); await pg.wait_for_timeout(200); await chk('forge feedback (bad)')
    await pg.evaluate("() => { const a = TPF_QZ.field.answers; for (const id of Object.keys(a)) TPF_FIELD.set(id, a[id]); }"); await pg.click('#forge-check'); await pg.wait_for_timeout(200); await chk('forge feedback (ok)')
    await ctx.close()


# ---------- v1.1.1: the SHIPPED Demo hash (real Demo passcode supplied only through env TPF_DEMO_CHECK at runtime) ----------
async def shipped_demo_check(br, base):
    real = os.environ.get('TPF_DEMO_CHECK')
    if not real:
        print('SKIP shipped Demo-hash check (set env TPF_DEMO_CHECK to the real Demo passcode to run it; the 4 checks inside are then counted)')
        return
    ok('shipped Demo check: passcode supplied via env TPF_DEMO_CHECK', True)
    restore_shipped()
    ctx, pg, bag = await fresh(br, base)
    await pg.goto(base); await pg.wait_for_timeout(200)
    await pg.click('#btn-demo'); await pg.fill('#pass-in', 'wrong-' + secrets.token_hex(4)); await pg.click('#pass-go'); await pg.wait_for_timeout(400)
    ok('shipped Demo hash: wrong passcode does not unlock', await pg.locator('#mode-banner').count() == 0 and await pg.locator('#pass-modal').count() == 1)
    await pg.wait_for_timeout(2300)
    await pg.fill('#pass-in', real); await pg.click('#pass-go'); await pg.wait_for_timeout(500)
    ok('shipped Demo hash: real Demo passcode unlocks Demo mode', await pg.locator('#mode-banner').count() == 1 and 'DEMO MODE' in await pg.inner_text('#mode-banner'))
    ok('shipped Demo check console clean', not bag['console'], bag['console'][:3])
    await ctx.close()
    # re-inject the random per-run dev hashes for the remaining walkthroughs
    subprocess.run([sys.executable, os.path.join(ROOT, 'tools', 'inject_hashes.py')], env=env, check=True, capture_output=True)

# ---------- greps ----------
def repo_files():
    try:
        out = subprocess.run(['git', 'ls-files', '-co', '--exclude-standard'], cwd=ROOT, capture_output=True, text=True).stdout.split()
    except OSError:
        out = []
    if not out:  # no git metadata (e.g. an extracted release archive): walk the tree instead
        skip = {'.git', '.venv', 'node_modules', '__pycache__', 'shots'}
        for d, dirs, fs in os.walk(ROOT):
            dirs[:] = [x for x in dirs if x not in skip]
            out += [os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, '/') for f in fs if f not in ('items.json', '.DS_Store') and not f.endswith('.pyc')]
    return [f for f in out if not f.startswith('assets/vendor/') and not f.endswith(('.jpg', '.png', '.woff2', '.pdf')) and os.path.isfile(os.path.join(ROOT, f))]
def greps():
    files = repo_files(); me = os.path.relpath(__file__, ROOT)
    banned = re.compile(r'not\s+in\s+(the\s+)?' + 'book' + r'|outside\s+(of\s+)?the\s+' + 'book', re.I)
    secret = re.compile(r'(ghp_[A-Za-z0-9]{20,}|github_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|xox[bp]-|' + 'Gerry' + '|' + 'Hendley' + r'|(password|passcode)\s*[:=]\s*["\'][^"\'\s]{4,}["\'])', re.I)
    calc = re.compile(r'\b(derivative|integral|calculus|differentiat\w*)\b', re.I)
    nb = ns = nc = 0; hits_b, hits_s, hits_c = [], [], []
    for f in files:
        txt = open(os.path.join(ROOT, f), encoding='utf8', errors='ignore').read()
        if f != me:
            for m in banned.finditer(txt): hits_b.append(f)
            for m in secret.finditer(txt): hits_s.append('%s: %s' % (f, m.group(0)[:30]))
        if ADMIN in txt or DEMO in txt: hits_s.append(f + ': dev passcode')
        if f.startswith(('chapters/', 'data/', 'archive/records', 'assets/js/deck-data', 'assets/js/vault-data')):
            for m in calc.finditer(txt): hits_c.append('%s: %s' % (f, m.group(0)))
        nb += 1
    ok('forbidden-copy grep (%d files)' % nb, not hits_b, hits_b[:5])
    ok('secret / owner grep (%d files)' % nb, not hits_s, hits_s[:5])
    ok('calculus vocabulary grep', not hits_c, hits_c[:5])
    return nb

PRE_N = 0
async def main():
    global PRE_N
    os.makedirs(SHOTS, exist_ok=True)
    sw = open(os.path.join(ROOT, 'sw.js'), encoding='utf8').read()
    PRE_N = len(re.findall(r"^\s+'\./[^']*'", sw, re.M))
    httpd, base = serve()
    t0 = time.time()
    async with async_playwright() as p:
        br = await p.chromium.launch()
        for vp in ([] if '--walk' in sys.argv else (VIEWPORTS[:1] if '--ui' in sys.argv else VIEWPORTS)):
            for off in ((False,) if '--ui' in sys.argv else (False, True)):
                n0 = R['pass'] + len(R['fail'])
                await audit_pages(br, base, vp, off)
                print('audit %dx%d %s: %d checks, %d failing so far' % (vp[0], vp[1], 'offline' if off else 'online', R['pass'] + len(R['fail']) - n0, len(R['fail'])), flush=True)
        async def guard(name, coro):
            try: return await coro
            except Exception as e: ok(name + ' crashed', False, repr(e)); return None
        a0 = R['pass']
        if '--walk' not in sys.argv:
            n0 = R['pass'] + len(R['fail']); await guard('layout-fit', layout_fit(br, base)); print('layout fit: %d checks, %d failing so far' % (R['pass'] + len(R['fail']) - n0, len(R['fail'])), flush=True)
            await guard('contrast-states', contrast_states(br, base))
            await guard('shipped-demo', shipped_demo_check(br, base))
        if '--ui' in sys.argv:
            await br.close(); httpd.shutdown(); print('ui: %d passed, %d failed' % (R['pass'], len(R['fail'])))
            for f in R['fail'][:60]: print('  FAIL', f)
            restore_shipped(); sys.exit(1 if R['fail'] else 0)
        r = await guard('walk-lessons', walk_lessons(br, base))
        if r:
            ctx, pg, bag = r
            await guard('walk-ride', walk_ride(ctx, pg, bag, base))
            await guard('walk-save', walk_save(br, base, pg))
            await ctx.close()
        await guard('walk-modes', walk_modes(br, base))
        print('walkthroughs: %d passed' % (R['pass'] - a0), flush=True)
        await br.close()
    httpd.shutdown()
    nfiles = greps()
    # leave the repo with throwaway hashes nobody knows (real ones are injected from env before publish)
    clean = {k: v for k, v in os.environ.items() if k not in ('TPF_ADMIN_PASSWORD', 'TPF_DEMO_PASSCODE')}
    restore_shipped()
    print('test_v1: %d passed, %d failed (%.0f s)' % (R['pass'], len(R['fail']), time.time() - t0))
    for f in R['fail'][:40]: print('  FAIL', f)
    sys.exit(1 if R['fail'] else 0)
asyncio.run(main())
