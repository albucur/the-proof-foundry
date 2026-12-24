#!/usr/bin/env python3
"""M1 stage checks: stage.html across four iPad-landscape style viewports.
Run: .venv/bin/python tools/test_stage_m1.py   (writes tools/shots/m1-*.png)"""
import base64, functools, http.server, os, re, sys, threading
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'tools', 'shots'); os.makedirs(SHOTS, exist_ok=True)
VIEWPORTS = [(1024, 768), (1180, 820), (1366, 1024), (1440, 900)]
NEW_FILES = ['stage.html', 'assets/js/stage-shell.js', 'assets/js/stage-m1-demo.js', 'assets/css/stage.css',
             'assets/css/stage-tokens.css', 'assets/css/stage-fonts.css', 'assets/icons/go-ring.svg']
results = {}; current = ['static']

def ok(name, cond, extra=''):
    r = results.setdefault(current[0], [0, 0]); r[0 if cond else 1] += 1
    if not cond: print('  FAIL [%s] %s %s' % (current[0], name, extra))

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

AUDIT = r'''() => {
  const stage = document.getElementById('stage'), k = +stage.dataset.scale;
  const shown = e => { if (e.closest('[hidden],.katex-mathml')) return false; const s = getComputedStyle(e);
    return s.visibility !== 'hidden' && s.display !== 'none' && e.getClientRects().length > 0; };
  const name = e => e.tagName.toLowerCase() + '.' + (e.getAttribute('class') || '') + ' "' + (e.textContent || '').trim().slice(0, 30) + '"';
  const out = { k, small: [], targets: [], cut: [], outside: [], minPx: 999, minScreenPx: 999, minHit: 999, texts: 0, buttons: 0 };
  for (const e of stage.querySelectorAll('*')) {
    const own = [...e.childNodes].some(n => n.nodeType === 3 && n.textContent.replace(/[\s\u200b]/g, ''));
    if (!(own || e.tagName === 'INPUT') || !shown(e)) continue;
    const px = parseFloat(getComputedStyle(e).fontSize); out.texts++;
    out.minPx = Math.min(out.minPx, px); out.minScreenPx = Math.min(out.minScreenPx, px * k);
    if (px < 16 || px * k < 15.99) out.small.push(name(e) + ' ' + px + 'px x' + k);
  }
  for (const e of stage.querySelectorAll('button,a[href],input,[tabindex]:not(.scrollp),[role=button]')) {
    if (!shown(e)) continue;
    const r = e.getBoundingClientRect(), w = e.offsetWidth, h = e.offsetHeight; out.buttons++;
    out.minHit = Math.min(out.minHit, r.width, r.height);
    if (Math.min(w, h, r.width, r.height) < 43.9) out.targets.push(name(e) + ' logical ' + w + 'x' + h + ' screen ' + r.width.toFixed(1) + 'x' + r.height.toFixed(1));
  }
  for (const e of stage.querySelectorAll('[data-nocut],button,.kicker,.title,p,h2,h3,span,.say .txt')) {
    if (!shown(e) || !e.clientWidth || e.closest('.katex')) continue;
    if (e.scrollWidth > e.clientWidth + 1 || (e.tagName === 'BUTTON' && e.scrollHeight > e.clientHeight + 1))
      out.cut.push(name(e) + ' ' + e.scrollWidth + '>' + e.clientWidth);
  }
  for (const e of stage.querySelectorAll('button,img,p,h1,h2,.formula,.dialog')) {
    if (!shown(e) || e.closest('.scrollp')) continue;
    const r = e.getBoundingClientRect();
    let box = e.closest('.dialog,.panel,.board,.top,.body') || stage; if (box === e) box = stage;
    const b = box.getBoundingClientRect();
    if (r.left < b.left - 1 || r.right > b.right + 1 || r.top < b.top - 1 || r.bottom > b.bottom + 1) out.outside.push(name(e));
  }
  const d = document.documentElement;
  out.page = [d.scrollWidth, d.scrollHeight, innerWidth, innerHeight];
  out.katexErrors = document.querySelectorAll('.katex-error').length;
  return out;
}'''

def audit(pg, label):
    pg.evaluate('document.fonts.ready'); pg.wait_for_timeout(120)
    a = pg.evaluate(AUDIT); sw, sh, iw, ih = a['page']
    ok(label + ': no page scroll', sw <= iw and sh <= ih, a['page'])
    ok(label + ': fonts >= 16px (computed and on screen), %d texts' % a['texts'], not a['small'] and a['texts'] > 5, a['small'][:5])
    ok(label + ': targets >= 44px (logical and screen)', not a['targets'] and a['buttons'] > 3, a['targets'][:5])
    ok(label + ': no clipped text', not a['cut'], a['cut'][:5])
    ok(label + ': nothing outside its frame', not a['outside'], a['outside'][:5])
    ok(label + ': no .katex-error', a['katexErrors'] == 0)
    return a

def body_text(pg):
    return pg.evaluate("document.getElementById('stage').innerText + ' ' + [...document.querySelectorAll('#stage [alt],#stage [aria-label]')].map(e => (e.getAttribute('alt')||'') + ' ' + (e.getAttribute('aria-label')||'')).join(' ')")

def scroll_top(pg): return pg.evaluate("document.querySelector('.scrollp').scrollTop")
def modal_open(pg): return pg.locator('.overlay:not(.namebox) .dialog').count() == 1
def board_mode(pg): return pg.get_attribute('.board', 'data-mode')
def act(pg, a): pg.click('[data-act="%s"]' % a)
def route(pg): return pg.evaluate('location.hash')

def run(browser, base, w, h, shots):
    current[0] = '%dx%d' % (w, h)
    ctx = browser.new_context(viewport={'width': w, 'height': h}, has_touch=True)
    pg = ctx.new_page(); errors, external, bad = [], [], []
    pg.on('console', lambda m: errors.append(m.text) if m.type in ('error', 'warning') else None)
    pg.on('pageerror', lambda e: errors.append(str(e)))
    pg.on('request', lambda r: external.append(r.url) if not r.url.startswith((base, 'data:')) else None)
    pg.on('requestfailed', lambda r: bad.append(r.url))
    pg.on('response', lambda r: bad.append('%d %s' % (r.status, r.url)) if r.status >= 400 else None)
    def shot(name):
        if shots: pg.wait_for_timeout(200); pg.screenshot(path=os.path.join(SHOTS, 'm1-%s.png' % name))

    pg.goto(base + 'stage.html'); pg.wait_for_selector('.hub')
    ok('default route is #/home', route(pg) == '#/home')
    home = audit(pg, 'home')
    ok('home: stage fills the screen', pg.evaluate("(() => { const r = document.getElementById('stage').getBoundingClientRect(); return Math.abs(r.width - innerWidth) < 1.5 && Math.abs(r.height - innerHeight) < 1.5; })()"))
    ok('home: 11 shelves, 6 drawers (M2 hub)', pg.locator('.shelf').count() == 11 and pg.locator('.drawer').count() == 6)
    ok('home: default name Avi', re.search(r'\bAvi\b', body_text(pg)) is not None)
    ok('home: action board', board_mode(pg) == 'action')
    ok('home: no Back on a fresh trail', pg.locator('[data-act="back"]').is_hidden())
    shot('1-home')

    act(pg, 'open-shelf'); pg.wait_for_selector('.play')
    ok('shelf route', route(pg) == '#/shelf/1/1')
    audit(pg, 'lesson')
    ok('lesson: panel starts at top', scroll_top(pg) == 0)
    ok('lesson: panel overflows', pg.evaluate("(() => { const e = document.querySelector('.scrollp'); return e.scrollHeight > e.clientHeight + 40; })()"))
    ok('lesson: up disabled, down enabled', pg.is_disabled('[data-act="up"]') and pg.is_enabled('[data-act="down"]'))
    ok('lesson: art loaded at 4:3, uncropped', pg.evaluate("(() => { const i = document.querySelector('.art'); return i.complete && i.naturalWidth / i.naturalHeight === 4/3 && Math.abs(i.clientWidth / i.clientHeight - 4/3) < 0.02; })()"))
    ok('lesson: pulsing Go ring', board_mode(pg) == 'action' and pg.locator('.ring').is_visible() and pg.evaluate("getComputedStyle(document.querySelector('.say .txt')).animationName") == 'tpf-pulse')
    ok('lesson: formula rendered', pg.locator('.scrollp .katex').count() == 1)
    shot('2-lesson')
    act(pg, 'down'); pg.wait_for_timeout(600); moved = scroll_top(pg)
    ok('down button scrolls', moved > 40, moved)
    act(pg, 'up') if pg.is_enabled('[data-act="up"]') else None; pg.wait_for_timeout(600)
    ok('up button scrolls back', scroll_top(pg) < moved)
    act(pg, 'next-panel'); ok('next picture, text at top', 'p2.jpg' in pg.get_attribute('.art', 'src') and scroll_top(pg) == 0)
    audit(pg, 'lesson picture 2')
    act(pg, 'next-panel'); audit(pg, 'lesson picture 3'); ok('last picture disables →', pg.is_disabled('[data-act="next-panel"]'))
    act(pg, 'prev-panel'); act(pg, 'prev-panel'); ok('back to picture 1', 'p1.jpg' in pg.get_attribute('.art', 'src'))

    act(pg, 'opt-all'); ok('wrong answer: stays on action', board_mode(pg) == 'action' and pg.locator('.options .no').count() == 1); audit(pg, 'wrong answer')
    act(pg, 'opt-div'); audit(pg, 'other wrong answer')
    act(pg, 'opt-forty')
    ok('right answer: NEXT', board_mode(pg) == 'next' and pg.locator('[data-act="next"]').is_visible() and pg.locator('.ring').is_hidden())
    ok('right answer: toast', pg.locator('.toast').is_visible())
    ok('toast sits in the bottom bar and covers no control', pg.evaluate("(() => { const t = document.querySelector('.toast').getBoundingClientRect(), b = document.querySelector('.board').getBoundingClientRect(); return t.top >= b.top && t.bottom <= b.bottom + 1 && [...document.querySelectorAll('button')].filter(e => e.getClientRects().length).every(e => { const r = e.getBoundingClientRect(); return r.right <= t.left || r.left >= t.right || r.bottom <= t.top || r.top >= t.bottom; }); })()"))
    audit(pg, 'answered'); shot('3-answered')
    pg.wait_for_timeout(3700)

    act(pg, 'term'); ok('CODEX pop-up opens from term chip', modal_open(pg))
    audit(pg, 'modal')
    nos = pg.evaluate("[...document.querySelectorAll('.dialog,.dialog *')].filter(e => !e.closest('.katex') && ['auto','scroll'].includes(getComputedStyle(e).overflowY) || e.matches('.dialog,.cols') && e.scrollHeight > e.clientHeight + 1).length")
    ok('modal: no internal scroll, two columns', nos == 0 and pg.locator('.cols>div').count() == 2, nos)
    ok('modal: focus on CLOSE', pg.evaluate('document.activeElement.dataset.act') == 'close')
    ok('modal: body and board inert', pg.evaluate("document.querySelector('.body').inert && document.querySelector('.board').inert"))
    shot('4-modal')
    pg.keyboard.press('Escape'); ok('Escape closes', not modal_open(pg))
    act(pg, 'next'); ok('NEXT opens the plate', modal_open(pg))
    act(pg, 'close'); ok('CLOSE closes', not modal_open(pg))
    act(pg, 'term'); pg.mouse.click(5, h / 2); ok('backdrop closes', not modal_open(pg))

    # Back Trail: home -> lesson (picture 2, answered) -> plate -> Home -> Back
    act(pg, 'next-panel'); act(pg, 'term'); act(pg, 'home'); pg.wait_for_selector('.hub')
    ok('trail: Home from open plate', route(pg) == '#/home' and not modal_open(pg))
    ok('trail: Back names the plate', 'CODEX plate' in pg.inner_text('[data-act="back"]'))
    audit(pg, 'home with Back')
    act(pg, 'back'); pg.wait_for_selector('.play')
    ok('trail: Back restores route and plate', route(pg) == '#/shelf/1/1' and modal_open(pg))
    ok('trail: picture and answer restored', 'p2.jpg' in pg.get_attribute('.art', 'src') and board_mode(pg) == 'hint')
    act(pg, 'back'); ok('trail: Back closes the plate step', not modal_open(pg) and route(pg) == '#/shelf/1/1' and board_mode(pg) == 'next')
    act(pg, 'back'); pg.wait_for_selector('.hub'); ok('trail: Back reaches home, trail empty', route(pg) == '#/home' and pg.locator('[data-act="back"]').is_hidden())
    act(pg, 'open-shelf'); act(pg, 'term'); pg.reload(); pg.wait_for_selector('.play')
    ok('trail: reload keeps route and plate', modal_open(pg) and route(pg) == '#/shelf/1/1')
    act(pg, 'close'); pg.go_back(); pg.wait_for_selector('.hub'); ok('browser back works', route(pg) == '#/home')

    # player name
    act(pg, 'open-shelf'); act(pg, 'name'); audit(pg, 'name dialog')
    ok('name dialog prefilled Avi', pg.input_value('#tpf-name') == 'Avi')
    pg.fill('#tpf-name', '  Sam  '); act(pg, 'name-save')
    t = body_text(pg)
    ok('name updates at once', re.search(r'\bSam\b', t) and not re.search(r'\bAvi\b', t) and pg.inner_text('.line.player .who').upper() == 'SAM')
    ok('name is in the board and chip', pg.inner_text('[data-act="name"]').strip() == 'Sam')
    pg.reload(); pg.wait_for_selector('.play')
    ok('name persists across reload', pg.evaluate("localStorage.getItem('tpf_player_name')") == 'Sam' and re.search(r'\bSam\b', body_text(pg)) and not re.search(r'\bAvi\b', body_text(pg)))
    act(pg, 'term'); ok('name in the plate', 'Sam' in pg.inner_text('.dialog'))
    act(pg, 'name'); pg.keyboard.press('Escape'); ok('Escape closes name dialog only', modal_open(pg) and pg.locator('.namebox').is_hidden())
    act(pg, 'name'); pg.fill('#tpf-name', 'Wwwwwwwwwwwwww'); act(pg, 'name-save')
    audit(pg, 'widest name, plate'); act(pg, 'close'); audit(pg, 'widest name, lesson'); act(pg, 'home'); audit(pg, 'widest name, home')
    act(pg, 'name'); pg.fill('#tpf-name', '   '); act(pg, 'name-save')
    ok('blank name falls back to Avi', pg.inner_text('[data-act="name"]').strip() == 'Avi')
    act(pg, 'name'); pg.fill('#tpf-name', '<img src=x>'); act(pg, 'name-save')
    ok('markup is stripped', pg.evaluate("TPFStage.getPlayerName()") == 'img src=x' and pg.locator('#stage img[src=x]').count() == 0)
    ok('stored junk is sanitised', pg.evaluate("TPFStage.setPlayerName('  A {{PLAYER}}  <b> ')") == 'A PLAYER b')
    act(pg, 'sound'); ok('sound toggles', pg.get_attribute('[data-act="sound"]', 'aria-pressed') == 'false')

    pg.set_viewport_size({'width': 1024, 'height': 700}); pg.wait_for_timeout(200); audit(pg, 'after resize (Safari bar)')
    ok('zero console errors and warnings', not errors, errors[:5])
    ok('zero external requests', not external, external[:5])
    ok('zero failed or 4xx requests', not bad, bad[:5])
    print('  %s: smallest text %.0fpx logical, %.2fpx on screen at home (scale %.4f); smallest home target %.1fpx' % (current[0], home['minPx'], home['minScreenPx'], home['k'], home['minHit']))
    ctx.close()

def static_checks():
    banned = re.compile(r'not\s+in\s+(the\s+)?' + 'book' + r'|outside\s+(of\s+)?the\s+' + 'book', re.I)
    secret = re.compile(r'ghp_[A-Za-z0-9]{20,}|github' + r'_pat_|sk-[A-Za-z0-9]{20,}|AKIA[0-9A-Z]{16}|PRIVATE KEY|' + 'VECT' + 'OR badge')
    for f in NEW_FILES:
        s = open(os.path.join(ROOT, f), encoding='utf8').read()
        ok(f + ': no hardwired hero name', ('Av' + 'ram').lower() not in s.lower())
        ok(f + ': no banned copy or secrets', not banned.search(s) and not secret.search(s))
        ok(f + ': no external URL', not re.search(r'(src|href)\s*=\s*["\']https?:|url\(\s*["\']?(https?:)?//', s))

def montage(browser):
    cells = ''.join('<img src="data:image/png;base64,%s">' % base64.b64encode(open(os.path.join(SHOTS, 'm1-%s.png' % n), 'rb').read()).decode()
                    for n in ('1-home', '2-lesson', '3-answered', '4-modal'))
    pg = browser.new_page(viewport={'width': 2376, 'height': 1656})
    pg.set_content('<body style="margin:0;padding:4px;background:#c9ced9;display:grid;grid-template-columns:1180px 1180px;gap:8px">' + cells)
    pg.screenshot(path=os.path.join(SHOTS, 'm1-stage-montage.png')); pg.close()

def main():
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/' % srv.server_address[1]
    static_checks()
    with sync_playwright() as p:
        br = p.chromium.launch()
        for w, h in VIEWPORTS:
            run(br, base, w, h, shots=(w, h) == (1180, 820))
        montage(br); br.close()
    srv.shutdown()
    for k, (p_, f_) in results.items(): print('%-10s %d passed, %d failed' % (k, p_, f_))
    fails = sum(v[1] for v in results.values())
    print('TOTAL %d passed, %d failed' % (sum(v[0] for v in results.values()), fails))
    sys.exit(1 if fails else 0)

if __name__ == '__main__':
    main()
