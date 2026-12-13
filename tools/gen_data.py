# -*- coding: utf-8 -*-
"""Generate Chapter I data files from the approved script sources (docs/plans/src).
Run: python3 tools/gen_data.py   (idempotent; never writes secrets)"""
import json, os, re, sys, html
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(ROOT, 'docs', 'plans', 'src'))
import c_l12, c_l34  # noqa
LESSONS = [c_l12.L1, c_l12.L2, c_l34.L3, c_l34.L4]

SUP = {'²':'2','³':'3','ⁿ':'n','⁻':'-','¹':'1','⁸':'8','⁰':'0','⁹':'9','⁶':'6','⁴':'4','ᵖ':'p','ˣ':'x'}
SUB = {'₁':'1','₂':'2','ₖ':'k','ᵢ':'i'}
CODEY = re.compile(r"(\b(act|set|state|mission)\(|\(\)|\[\]|ch1/|PRIMES|^adv|^tpf\.)")

def is_code(s):
    if CODEY.search(s): return True
    return False

def tex(s):
    t = s
    t = re.sub(r'(\d),(\d{3})', r'\1{,}\2', t)
    t = re.sub(r'(\d),(\d{3})', r'\1{,}\2', t)
    # words -> text
    def word(m):
        w = m.group(0)
        if w == 'mod': return r'\bmod '
        if w in ('C',): return w
        if w == 'cm': return r'\,\text{cm}'
        if w == 'tp': return 'tp'
        return r'\text{' + w + '}'
    t = re.sub(r'[A-Za-z]{2,}', word, t)
    # sqrt
    t = re.sub(r'√([0-9]+|[a-zA-Z])', r'\\sqrt{\1}', t)
    t = t.replace('√', r'\surd ')
    out = []; i = 0
    while i < len(t):
        ch = t[i]
        if ch in SUP:
            j = i; run = ''
            while j < len(t) and t[j] in SUP: run += SUP[t[j]]; j += 1
            out.append('^{' + run + '}'); i = j; continue
        if ch in SUB:
            j = i; run = ''
            while j < len(t) and t[j] in SUB: run += SUB[t[j]]; j += 1
            out.append('_{' + run + '}'); i = j; continue
        out.append(ch); i += 1
    t = ''.join(out)
    rep = [('−','-'),('×',r'\times '),('·',r'\cdot '),('⋯',r'\cdots '),('…',r'\dots '),('⇒',r'\Rightarrow '),('→',r'\to '),
           ('≠',r'\ne '),('≥',r'\ge '),('≤',r'\le '),('≈',r'\approx '),('∈',r'\in '),('÷',r'\div '),('″',"''"),('′',"'"),('–',r'\text{–}'),
           (' | ',r' \mid ')]
    for a, b in rep: t = t.replace(a, b)
    t = re.sub(r'(?<!\\)\{(?=\d|\s)', r'\\{', t) if re.search(r'\{\d+,', s) or s.startswith('{') else t
    if s.startswith('{') or re.search(r'∈ \{', s):
        t = t.replace('\\{2', '\\{2').rstrip()
        if t.endswith('}') and not t.endswith('\\}'): t = t[:-1] + '\\}'
    return t

def md(s, plain=False):
    # authoring notes about the badge audit belong in the admin console, not on cards
    s = re.sub(r'\s*\((Scalar card|[^()]*)\s*:?[^()]*no vector-type badge[^()]*\)', '', s) if isinstance(s, str) else s
    """Markdown-ish (backticks, bold, italic) -> safe HTML with [data-tex] spans."""
    if s is None: return ''
    parts = re.split(r'(\x60[^\x60]+\x60)', s)
    out = []
    for p in parts:
        if p.startswith('\x60') and p.endswith('\x60') and len(p) > 1:
            inner = p[1:-1]
            if is_code(inner) or inner in ('BONUS:',):
                out.append('<code>' + html.escape(inner) + '</code>')
            else:
                TEXS.add(tex(inner)); out.append('<span data-tex="' + html.escape(tex(inner), quote=True) + '">' + html.escape(inner) + '</span>')
        else:
            e = html.escape(p, quote=False)
            e = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', e)
            e = re.sub(r'(?<![\w*])\*([^*]+?)\*(?![\w*])', r'<i>\1</i>', e)
            out.append(e)
    return ''.join(out)

TEXS = set()
SPK = {'n':'console','a':'Avram','v':'Iris','f':'Kit'}
PINS = [
 dict(n=1, lesson=1, claim='n² + n + 41 is always prime', killer='n = 40 → 1,681 = 41²', tex_claim=r'n^2+n+41\ \text{always prime}', tex_killer=r'n=40:\ 1{,}681=41^2'),
 dict(n=2, lesson=1, claim='Circle regions double', killer='6 pins → 31, not 32', tex_claim=r'1,2,4,8,16,\dots', tex_killer=r'6\ \text{pins}\to 31'),
 dict(n=3, lesson=2, claim="Euclid's number is always prime", killer='30,031 = 59 × 509', tex_claim=r'p_1\cdots p_k+1\ \text{prime?}', tex_killer=r'30{,}031=59\times 509'),
 dict(n=4, lesson=3, claim='√2 = 99/70', killer='9,801 ≠ 9,800', tex_claim=r'\sqrt{2}=\tfrac{99}{70}', tex_killer=r'9{,}801\ne 9{,}800'),
 dict(n=5, lesson=4, claim="Try harder and it'll fit", killer='30 dark vs 32 light', tex_claim=r'\text{31 dominoes, 62 squares}', tex_killer=r'30\ \text{dark}\ne 32\ \text{light}'),
 dict(n=6, lesson=4, claim='1 = 2', killer='÷ (a − b) = ÷ 0', tex_claim=r'1=2', tex_killer=r'\div(a-b)=\div 0'),
]

def unlock_key(text, k):
    t = text.lower()
    m = re.search(r'toy (m\d)', t)
    if m: return dict(lesson=k, kind='toy', mission=m.group(1).upper())
    if 'forge job' in t: return dict(lesson=k, kind='field')
    if 'cup' in t: return dict(lesson=k, kind='cup')
    return dict(lesson=k, kind='lesson')

def build():
    lessons = []; deck = []; records = []; prooflog = []
    for L in LESSONS:
        k = L['num']
        panels = []
        for p in L['panels']:
            num = int(p['id'].split('/p')[1])
            panels.append(dict(id=p['id'], n=num, sheet=p['sheet'], alt=p['alt'],
                               img='assets/art/ch1/f%d/p%d.jpg' % (k, num),
                               caps=[dict(s=s, who=SPK[s], t=t) for s, t in p['caps']],
                               cup=(p['id'] == 'ch1/f1/p8')))
        toy = dict(L['toy']); forge = dict(L['forge'])
        toy_html = {kk: (md(v) if isinstance(v, str) else [md(x) for x in v] if isinstance(v, list) and v and isinstance(v[0], str) else v) for kk, v in toy.items()}
        toy_html['missions'] = [dict(id=m[0], task=md(m[1]), target=md(m[2])) for m in toy.get('missions', [])]
        forge_html = dict(title=forge['title'], time=forge['time'], setting=md(forge['setting']), inputs=md(forge['inputs']),
                          tasks=[dict(n=t[0], q=md(t[1]), a=md(t[2])) for t in forge['tasks']],
                          scoring=md(forge.get('scoring', '')), verify=md(forge.get('verify', '')))
        for c in L['codex']:
            cc = dict(id=c['id'], ch=1, sub=k, kind=c['kind'], title=c['title'], badges=list(c.get('badges') or []))
            for f in ('plain', 'eq', 'sym', 'who', 'when', 'limits', 'stack', 'bonus', 'lite', 'deep'):
                v = c.get(f, '') or ''
                if v in ('—', '-'): v = ''
                v = re.sub(r'\s*\(Scalar card: no vector-type badge[^()]*\)', '', v)  # audit note -> admin console only
                cc[f] = md(v)
                cc[f + '_raw'] = v
            deck.append(cc)
        for i, (ver, tag, entry) in enumerate(L['log']):
            prooflog.append(dict(lesson=k, v=ver, tag=tag, html=md(entry)))
        for i, (tag, rec, text, unl) in enumerate(L['margin']):
            records.append(dict(id='ch1f%d-mn%d' % (k, i + 1), lesson=k, tag=tag, title=md(rec), title_raw=rec, html=md(text), unlock_text=unl, req=unlock_key(unl, k)))
        plate = dict(L['plate']); plate['stmt_html'] = md(plate['stmt'])
        lessons.append(dict(num=k, code=L['code'], title=L['title'], hook=md(L['hook']), core=md(L['core']), panels=panels,
                            toy=toy_html, forge=forge_html, plate=plate,
                            log=[x for x in prooflog if x['lesson'] == k],
                            margin=[r for r in records if r['lesson'] == k],
                            codex=[c['id'] for c in L['codex']]))
    return lessons, deck, records, prooflog

def js(name, obj):
    return '/* generated by tools/gen_data.py from docs/plans/src — do not hand-edit */\n(function(g){g.%s=%s;})(typeof window!=="undefined"?window:globalThis);\n' % (name, json.dumps(obj, ensure_ascii=False, indent=0))

def main():
    lessons, deck, records, prooflog = build()
    os.makedirs(os.path.join(ROOT, 'data', 'ch1'), exist_ok=True)
    def w(rel, txt):
        p = os.path.join(ROOT, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, 'w', encoding='utf-8').write(txt)
    w('data/ch1/lessons.json', json.dumps(lessons, ensure_ascii=False, indent=1))
    w('data/ch1/codex.json', json.dumps(deck, ensure_ascii=False, indent=1))
    w('data/ch1/vault.json', json.dumps(dict(pins=PINS, plates=[dict(lesson=l['num'], title=l['plate']['title']) for l in lessons]), ensure_ascii=False, indent=1))
    w('data/ch1/prooflog.json', json.dumps(prooflog, ensure_ascii=False, indent=1))
    for l in lessons:
        w('chapters/ch1/f%d/story.js' % l['num'], js('TPF_LESSON', l))
    w('assets/js/deck-data.js', js('TPF_DECK', deck))
    w('archive/records.js', js('TPF_RECORDS', records))
    w('assets/js/vault-data.js', js('TPF_VAULT', dict(pins=PINS, plates=[dict(lesson=l['num'], title=l['plate']['title'], stmt_html=l['plate']['stmt_html']) for l in lessons])))
    # list of all tex strings for KaTeX validation
    texs = sorted(TEXS)
    w('tools/out-tex.json', json.dumps(list(texs) + [p['tex_claim'] for p in PINS] + [p['tex_killer'] for p in PINS], ensure_ascii=False))
    print('lessons', len(lessons), 'panels', sum(len(l['panels']) for l in lessons), 'cards', len(deck), 'records', len(records), 'log', len(prooflog), 'tex', len(texs))

if __name__ == '__main__':
    main()
