#!/usr/bin/env python3
"""M3 Chapter I lesson stage checks: index.html across four viewports.
Run: .venv/bin/python tools/test_stage_m3.py   (writes tools/shots/m3-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright
import test_stage_m1 as m1
from test_stage_m1 import ok, audit, act, body_text, modal_open, ROOT, SHOTS, VIEWPORTS

NEW_FILES = ['index.html', 'assets/js/stage-ch1-data.js', 'assets/js/stage-ch1-toys.js', 'assets/js/stage-ch1-bench.js',
             'assets/js/stage-lesson.js', 'assets/css/stage-lesson.css', 'assets/js/stage-hub.js']
OLD = 'av' + 'ram'
RETIRED = re.compile('break one|remove one' + ' axiom|iris' + ' asks|check' + ' ?ride|all-up' + ' test', re.I)
NOTES = {2: "Why 1 isn't prime", 3: 'Lowest terms is what stops the descent', 4: 'Edge-sharing dominoes always cross colors'}

SPILL = r'''() => [...document.querySelectorAll('#stage .lsn,#stage .lleft,#stage .lview,#stage .lright,#stage .rail,#stage .vctl,#stage .lctl,#stage .panel-head,#stage .board-wrap,#stage .strips,#stage .chips')]
  .filter(e => e.getClientRects().length && !e.matches('.board-wrap') && (e.scrollHeight > e.clientHeight + 2 || e.scrollWidth > e.clientWidth + 2))
  .map(e => e.className + ' ' + e.scrollWidth + 'x' + e.scrollHeight + ' in ' + e.clientWidth + 'x' + e.clientHeight)'''
SVGFIT = r'''() => { const out = []; for (const s of document.querySelectorAll('#stage .lview svg.geo')) {
  const f = s.getBoundingClientRect(), t = [...s.querySelectorAll('text')].map(x => [x.textContent, x.getBoundingClientRect()]);
  t.forEach(([n, a], i) => { if (a.left < f.left - 1 || a.right > f.right + 1 || a.top < f.top - 2 || a.bottom > f.bottom + 2) out.push('outside: ' + n);
    t.slice(i + 1).forEach(([m, b]) => { if (a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom - 5 && b.top < a.bottom - 5) out.push('overlap: ' + n + ' / ' + m); }); }); }
  return out; }'''

def check(pg, label):
    audit(pg, label)
    sp = pg.evaluate(SPILL); ok(label + ': no spill', not sp, sp[:3])
    sv = pg.evaluate(SVGFIT); ok(label + ': figure labels clear', not sv, sv[:3])
    html = pg.evaluate('document.documentElement.outerHTML')
    ok(label + ': no old hero name in DOM', OLD not in html.lower())
    ok(label + ': no retired wording', not RETIRED.search(body_text(pg) + html), RETIRED.findall(body_text(pg) + html)[:3])
    ok(label + ': art is whole 4:3', pg.evaluate("[...document.querySelectorAll('#stage img.lart')].every(i => i.complete && i.naturalWidth * 3 === i.naturalHeight * 4 && Math.abs((i.clientWidth - 8) / (i.clientHeight - 8) - 4 / 3) < 0.01)"))

def text(pg, sel='.lsn'): return pg.inner_text(sel)
def kind(pg): return pg.get_attribute('.lsn', 'data-kind')
def saved(pg, expr): return pg.evaluate(expr)
def acts(pg, *names):
    for n in names: act(pg, n)
def done(pg, k, m): return pg.evaluate('([k,m]) => TPF.store.missionDone(k,m)', [k, m])
def open_lesson(pg, k, section=None):
    pg.evaluate('([k,s]) => TPFStageLesson.open(k, s || undefined)', [k, section])
    pg.wait_for_selector('.lsn[data-lesson="%d"]' % k)
def set_range(pg, sel, v):
    pg.eval_on_selector(sel, "(e, v) => { e.value = v; e.dispatchEvent(new Event('input')); e.dispatchEvent(new Event('change')); }", str(v))

# ---------- toys: every mission through the real controls ----------
def toy1(pg, label, shot):
    pg.wait_for_selector('[data-act="n-slider"]'); check(pg, label + ' M1')
    set_range(pg, '[data-act="n-slider"]', 41); act(pg, 'pin'); ok(label + ': n=41 is not the first', not done(pg, 1, 'M1'))
    act(pg, 'n-m1'); ok(label + ': 1,681 = 41 x 41', '41 × 41' in text(pg, '.lview')); act(pg, 'pin'); ok(label + ': M1 saved', done(pg, 1, 'M1'))
    act(pg, 'mission-M2'); act(pg, 'n-p1'); pg.fill('[data-act="factor"]', '7'); act(pg, 'factor-check'); ok(label + ': wrong factor refused', pg.locator('[data-act="tiles-t1"]').count() == 0)
    pg.fill('[data-act="factor"]', '41'); n = int(pg.input_value('[data-act="n-slider"]'))
    if n != 41: set_range(pg, '[data-act="n-slider"]', 41)
    pg.fill('[data-act="factor"]', '43'); act(pg, 'factor-check'); check(pg, label + ' M2 tiles')
    acts(pg, *['tiles-t%d' % i for i in range(1, 6)]); ok(label + ': M2 saved', done(pg, 1, 'M2'))
    act(pg, 'mission-M3'); ok(label + ': pins locked before commit', pg.is_disabled('[data-act="pin-add"]')); check(pg, label + ' M3')
    pg.fill('[data-act="guess"]', '32'); act(pg, 'commit')
    for i in range(6): act(pg, 'pin-add')
    ok(label + ': 31 panes, M3 saved', done(pg, 1, 'M3') and '31' in text(pg, '.lview')); check(pg, label + ' M3 six pins')
    act(pg, 'mission-M4'); act(pg, 'pin-even'); ok(label + ': 30 panes, M4 saved', done(pg, 1, 'M4') and 'Panes: 30' in pg.inner_html('.lview'))

def toy2(pg, label, shot):
    ok(label + ': note', NOTES[2] in text(pg)); check(pg, label + ' M1')
    acts(pg, *['prime-%d' % p for p in (2, 3, 5, 7, 11, 13)]); act(pg, 'build')
    ok(label + ': 30,031 = 59 x 509, M1 saved', done(pg, 2, 'M1') and '59 × 509' in pg.inner_html('.lview')); check(pg, label + ' built')
    if shot: shot('2-toy')
    act(pg, 'mission-M2'); act(pg, 'list-clear'); acts(pg, 'prime-3', 'prime-5', 'prime-7', 'build'); ok(label + ': M2 saved', done(pg, 2, 'M2'))
    act(pg, 'mission-M3'); check(pg, label + ' M3 proof')
    act(pg, 'line-p4'); ok(label + ': too early refused', 'Too early' in text(pg))
    acts(pg, 'line-decoy', *['line-p%d' % i for i in range(6)]); ok(label + ': M3 saved', done(pg, 2, 'M3')); check(pg, label + ' M3 done')
    act(pg, 'mission-M4'); act(pg, 'list-clear'); acts(pg, *['prime-%d' % p for p in (2, 3, 5, 7, 11, 13, 17)]); act(pg, 'build'); ok(label + ': M4 saved', done(pg, 2, 'M4'))

def toy3(pg, label, shot):
    ok(label + ': note', NOTES[3] in text(pg)); check(pg, label + ' M1')
    acts(pg, *['strip-s%d' % i for i in range(7)]); ok(label + ': sqrt2 chain, M1 saved', done(pg, 3, 'M1')); check(pg, label + ' M1 done')
    act(pg, 'mission-M2'); acts(pg, *['strip-s%d' % i for i in range(7)]); ok(label + ': sqrt3 chain, M2 saved', done(pg, 3, 'M2'))
    act(pg, 'mission-M3'); acts(pg, *['strip-s%d' % i for i in range(6)]); ok(label + ': sqrt4 strip refuses', 'Refuses to snap' in text(pg))
    pg.fill('[data-act="wit-a"]', '2'); pg.fill('[data-act="wit-b"]', '1'); check(pg, label + ' M3 witness'); act(pg, 'witness'); ok(label + ': M3 saved', done(pg, 3, 'M3'))
    act(pg, 'mission-M4'); check(pg, label + ' M4')
    acts(pg, *['a-p10'] * 5, *['a-p1'] * 8, *['b-p10'] * 4, 'b-p1'); ok(label + ': 99/70, M4 saved', done(pg, 3, 'M4')); check(pg, label + ' M4 done')

def place(pg, pairs):
    for a, b in pairs: acts(pg, 'sq-%d-%d' % a, 'sq-%d-%d' % b)
def tiling(n, cut):
    free = [(r, c) for r in range(n) for c in range(n) if (r, c) not in cut]
    def go(left, acc):
        if not left: return acc
        a = left[0]
        for b in ((a[0], a[1] + 1), (a[0] + 1, a[1])):
            if b in left:
                res = go([x for x in left if x not in (a, b)], acc + [(a, b)])
                if res is not None: return res
    return go(free, [])

def toy4(pg, label, shot):
    ok(label + ': note', NOTES[4] in text(pg)); check(pg, label + ' M1')
    place(pg, tiling(4, {(0, 0), (3, 2)})); ok(label + ': 4x4 tiled, M1 saved', done(pg, 4, 'M1'))
    act(pg, 'mission-M2'); check(pg, label + ' M2')
    pg.fill('[data-act="dark"]', '30'); pg.fill('[data-act="light"]', '32'); act(pg, 'prove'); ok(label + ': proof needs color', not done(pg, 4, 'M2'))
    act(pg, 'colours'); act(pg, 'prove'); ok(label + ': M2 saved', done(pg, 4, 'M2')); check(pg, label + ' M2 colored')
    act(pg, 'mission-M3'); acts(pg, 'sq-0-1', 'sq-1-0', 'sq-4-4', 'sq-5-5', 'check-board'); ok(label + ': trap found, M3 saved', done(pg, 4, 'M3')); check(pg, label + ' M3')
    act(pg, 'mission-M4'); acts(pg, 'sq-0-0', 'sq-0-1', 'check-board'); ok(label + ': Gomory tiling, M4 saved', done(pg, 4, 'M4') and pg.locator('.geo .domino').count() == 31); check(pg, label + ' M4')

TOYS = {1: toy1, 2: toy2, 3: toy3, 4: toy4}
# ---------- Forge Job answers, typed by hand ----------
def forge(pg, k, label):
    def fill(**kw):
        for a, v in kw.items(): pg.fill('[data-act="%s"]' % a, v)
    def build(key, ids): acts(pg, *['%s-%s' % (key, i) for i in ids])
    def task(n): act(pg, 'task-%d' % n); check(pg, '%s forge task %d' % (label, n))
    check(pg, label + ' forge task 1')
    if k == 1:
        fill(f1_fc='32', f1_fq='$576'); task(2); fill(f1_c='31', f1_q='558', f1_o='18'); task(3); fill(f1_ec='30', f1_eq='540'); build('f1_why3', 'abcd'); task(4); build('f1_why', 'abc')
    elif k == 2:
        fill(f2_na='31', f2_nb='106', f2_nc='30,031'); task(2); fill(f2_ma='31', f2_mb='2', f2_mc='509'); task(3)
        fill(**{'f2_r%d' % p: '1' for p in (2, 3, 5, 7, 11, 13)}); task(4); build('f2_bug', 'abc')
    elif k == 3:
        fill(f3_exact='70'); act(pg, 'root'); fill(f3_dec='98.99'); task(2); fill(f3_99sq='9801', f3_2x70='9800', f3_over='0.005')
        task(3); build('f3_t3', 'abcd'); task(4); fill(f3_coef='3'); build('f3_t4', 'abc'); task(5); act(pg, 'f3_tap-4')
    else:
        fill(f4_ad='16', f4_al='18'); act(pg, 'f4_va-impossible'); task(2); act(pg, 'f4_vb-tileable'); fill(f4_bp='17', f4_bc='238')
        task(3); fill(f4_cd='16', f4_cl='16'); act(pg, 'f4_vc-impossible'); act(pg, 'f4_trap-1-1'); task(4); build('f4_why', 'ab')
    act(pg, 'forge-check')
    ok(label + ': forge scores 3 stars and saves', pg.evaluate('k => TPF.store.fieldStars(k)', k) == 3 and '★★★' in text(pg))
    check(pg, label + ' forge graded')

def run(br, base, w, h, shots):
    m1.current[0] = '%dx%d' % (w, h)
    ctx = br.new_context(viewport={'width': w, 'height': h}, service_workers='block')
    pg = ctx.new_page(); errors, external = [], []
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') and 'blocked by Playwright' not in m.text else None)
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:', 'blob:')) else None)
    pg.goto(base + 'index.html'); pg.wait_for_selector('.vhub')
    def snap(n):
        pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(350); pg.screenshot(path=os.path.join(SHOTS, 'm3-%s.png' % n))
    shot = snap if shots else None

    for k in (1, 2, 3, 4):
        L = 'I.%d' % k
        act(pg, 'lesson-%d' % k); pg.wait_for_selector('.lsn')
        ok(L + ': opens on the stage', pg.evaluate('location.pathname + location.hash').endswith('index.html#/shelf/1/%d' % k))
        total = 14 if k == 4 else 13
        ok(L + ': beat counter', 'Beat 1 of %d' % total in text(pg))
        if k == 1: ok('I.1 starts with the chapter opening', kind(pg) == 'opening' and 'CHAPTER I OPENS' in text(pg).upper())
        bad = []
        for i in range(10):
            check(pg, '%s picture %d' % (L, i + 1))
            src = pg.get_attribute('img.lart', 'src')
            if not src.endswith('f%d/p%d.jpg' % (k, i + 1)): bad.append(src)
            if k == 1 and i == 0 and shot: shot('1-story')
            if k == 1 and i == 7:
                act(pg, 'cup'); ok('coffee cup saved', pg.evaluate("TPF.store.hasCup('ch1/f1/p8')"))
            act(pg, 'beat-next')
        ok(L + ': ten pictures in order', not bad, bad[:3])
        ok(L + ': toy follows the story', kind(pg) == 'toy')
        ok(L + ': no rule switch in toy', pg.locator('.lsn input[type=checkbox], .lsn [role=switch]').count() == 0 and not re.search('rule switch|break (one|the) rule|fake proof', text(pg), re.I))
        TOYS[k](pg, L + ' toy', shot)
        ok(L + ': plate vaulted by missions', pg.evaluate('k => TPF.store.lessonDone(k)', k))
        act(pg, 'beat-next'); ok(L + ': Bench Demo sits right before the Forge Job', kind(pg) == 'bench' and pg.locator('.lright .katex').count() > 0)
        for s in range(4):
            check(pg, '%s bench step %d' % (L, s + 1))
            if k == 4 and s == 2:
                act(pg, 'sq-0-1'); ok('I.4 bench: 13 against 11', 'Dark 13 · Light 11' in text(pg))
            if k == 3 and s == 2 and shot: shot('3-bench')
            if s < 3: act(pg, 'bench-next')
        ok(L + ': bench ends', pg.is_disabled('[data-act="bench-next"]'))
        act(pg, 'beat-next'); ok(L + ': Forge Job', kind(pg) == 'forge')
        if k == 1:
            act(pg, 'forge-check'); ok('empty forge earns nothing', pg.evaluate('TPF.store.fieldStars(1)') == 0 and 'No star yet' in text(pg))
        forge(pg, k, L)
        ok(L + ': unlock feedback shown', pg.locator('.unlock').count() == 1 and 'Margin Note' in text(pg, '.unlock'), text(pg))
        if k == 4:
            if shot: shot('4-forge')
            act(pg, 'sec-toy'); act(pg, 'mission-M3'); shot and shot('4-toy'); act(pg, 'sec-forge')
            act(pg, 'beat-next'); ok('closing beat after I.4', kind(pg) == 'closing' and '4 of 4 plates vaulted' in text(pg)); check(pg, 'closing')
        act(pg, 'home'); pg.wait_for_selector('.vhub')
        ok(L + ': hub progress', '%d of 4 plates vaulted' % k in text(pg, '.vplate') and '%d of 4 Forge Jobs' % k in text(pg, '.vplate') and '%d of 4' % k in text(pg, '[data-act="shelf-1"]'))
        st = [t.strip() for t in pg.locator('.vlessons .st').all_inner_texts()]
        ok(L + ': lesson card vaulted', st[k - 1] == 'Vaulted', st)
        if k < 4: ok(L + ': NEXT points on', 'CONTINUE' in text(pg, '[data-act="open-shelf"]') and (act(pg, 'open-shelf') or pg.wait_for_selector('.lsn[data-lesson="%d"]' % (k + 1))))
        if k < 4: act(pg, 'home'); pg.wait_for_selector('.vhub')
    ok('all pins earned', pg.evaluate('TPF.store.pins().join()') == '1,2,3,4,5,6')
    ok('every card and margin note open', pg.evaluate('TPF_DECK.every(TPF.store.cardOpen) && TPF_RECORDS.every(TPF.store.recordOpen)'))
    before = pg.evaluate("localStorage.getItem('tpf.v1')")
    pg.reload(); pg.wait_for_selector('.vhub')
    ok('progress survives reload', pg.evaluate("localStorage.getItem('tpf.v1')") == before and '4 of 4 plates vaulted' in text(pg, '.vplate') and 'REVISIT' in text(pg, '[data-act="open-shelf"]'))

    # hub toy drawer opens every toy on the stage
    for k in (1, 2, 3, 4):
        acts(pg, 'drawer-toys', 'toy-%d' % k); pg.wait_for_selector('.lsn[data-lesson="%d"]' % k)
        ok('toy drawer %d opens the stage toy' % k, kind(pg) == 'toy' and '#/shelf/1/%d' % k in pg.url and '/chapters/' not in pg.url)
        act(pg, 'back'); pg.wait_for_selector('.tcard'); ok('Back reopens the toy drawer %d' % k, modal_open(pg) and pg.locator('.tcard').count() == 4); act(pg, 'close')

    # player name, live in the open lesson
    open_lesson(pg, 1, 'story')
    act(pg, 'sec-story'); act(pg, 'beat-next'); ok('default name in story', 'AVI' in text(pg).upper())
    for k, section in ((1, 'story'), (2, 'bench'), (3, 'story'), (4, 'bench'), (1, 'forge')):
        open_lesson(pg, k, section)
        if section == 'story': act(pg, 'beat-next'); act(pg, 'beat-next'); act(pg, 'beat-next'); act(pg, 'beat-next')
        acts(pg, 'name'); pg.fill('#tpf-name', 'Maximiliana Q.'); act(pg, 'name-save')
        ok('I.%d %s: name swaps at once' % (k, section), not re.search(r'\bAvi\b', body_text(pg), re.I)); check(pg, 'long name I.%d %s' % (k, section))
        acts(pg, 'name'); pg.fill('#tpf-name', 'Sam'); act(pg, 'name-save')
    open_lesson(pg, 2, 'bench'); ok('Sam speaks in the Bench Demo', 'SAM' in text(pg).upper())

    # pop-up, Back Trail, position after reload
    open_lesson(pg, 3, 'bench'); act(pg, 'bench-next') if pg.is_enabled('[data-act="bench-next"]') else act(pg, 'bench-back')
    where = text(pg, '.lright .panel-head')
    act(pg, 'term'); ok('plate pop-up', modal_open(pg)); check_a = audit(pg, 'plate pop-up')
    act(pg, 'home'); pg.wait_for_selector('.vhub'); act(pg, 'back'); pg.wait_for_selector('.lsn'); pg.wait_for_selector('.overlay .dialog'); ok('Back restores lesson and pop-up', modal_open(pg) and '#/shelf/1/3' in pg.url)
    act(pg, 'back'); ok('Back closes pop-up, same beat', not modal_open(pg) and text(pg, '.lright .panel-head') == where)
    pg.reload(); pg.wait_for_selector('.lsn'); ok('reload keeps the beat', text(pg, '.lright .panel-head') == where)

    ok('no console or page errors', not errors, errors[:5])
    ok('no external requests', not external, external[:5])
    ctx.close()

def static_checks():
    for f in NEW_FILES:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no hardwired hero name', OLD not in s.lower())
        # stage-hub.js and stage-lesson.js name the retired words only inside the filters that remove them
        if f not in ('assets/js/stage-hub.js', 'assets/js/stage-lesson.js'):
            ok(f + ': no retired wording', not RETIRED.search(s), RETIRED.findall(s))
        ok(f + ': no external URL', not re.search(r'(src|href)\s*=\s*["\']https?:|url\(\s*["\']?(https?:)?//', s))
        ok(f + ': no jump to old pages', not re.search(r'location\.(href|assign|replace)\s*[=(]\s*["\']chapters/', s))

def montage(browser):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm3-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-story', '2-toy', '3-bench', '4-toy'))
    pg = browser.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm3-ch1-montage.png')); pg.close()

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
