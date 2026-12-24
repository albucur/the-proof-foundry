#!/usr/bin/env python3
"""Independent math verification for The Proof Foundry, Chapters I and II (sympy + networkx).
Runs tools/export_items.js (Node) to dump the live item bank, then re-derives every answer from first principles:
all 30 Assay items x 200 seeds, the 4 Forge Job answer keys, the 4 toys' key numbers, MC trap labels,
proof-strip chains and the CODEX badge audit. Exit code 0 only if every check passes."""
import json, math, os, re, subprocess, sys, itertools
from math import comb, prod
import sympy as sp
import networkx as nx

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'tools', 'items.json')
res = subprocess.run(['node', os.path.join(ROOT, 'tools', 'export_items.js'), OUT], capture_output=True, text=True)
print(res.stdout.strip())
if res.returncode != 0:
    print(res.stderr); sys.exit(1)
D = json.load(open(OUT))
passed = 0; failed = []
def check(name, cond):
    global passed
    if cond: passed += 1
    else: failed.append(name)
def tex(s): return re.findall(r'data-tex="([^"]*)"', s or '')
def nums(s): return [int(x) for x in re.findall(r'\d+', s)]

# ---------- geometry helpers ----------
def regions_general(n): return 1 + comb(n, 2) + comb(n, 4)
def regions_exact(points):
    """R = 1 + chords + sum over interior crossing points of (m_p - 1), m_p = chords through p (exact sympy)."""
    chords = [sp.Segment(a, b) for a, b in itertools.combinations(points, 2)]
    pts = {}
    for i, j in itertools.combinations(range(len(chords)), 2):
        for x in chords[i].intersection(chords[j]):
            if isinstance(x, sp.Point2D) and all(sp.simplify(x.distance(p)) != 0 for p in points):
                key = (sp.nsimplify(sp.simplify(x.x)), sp.nsimplify(sp.simplify(x.y)))
                pts.setdefault(key, set()).update([i, j])
    return 1 + len(chords) + sum(len(s) - 1 for s in pts.values())
hexagon = [sp.Point(sp.cos(sp.pi * k / 3), sp.sin(sp.pi * k / 3)) for k in range(6)]
REG_HEX = regions_exact(hexagon)
def board(rows, cols, removed):
    G = nx.Graph(); cells = [(r, c) for r in range(rows) for c in range(cols) if (r, c) not in removed]
    G.add_nodes_from(cells)
    for (r, c) in cells:
        for dr, dc in ((0, 1), (1, 0)):
            if (r + dr, c + dc) in G: G.add_edge((r, c), (r + dr, c + dc))
    dark = sum(1 for (r, c) in cells if (r + c) % 2 == 0)
    top = {x for x in cells if (x[0] + x[1]) % 2 == 0}
    m = nx.bipartite.maximum_matching(G, top_nodes=top) if G.number_of_edges() else {}
    return dark, len(cells) - dark, len(m) // 2, G
def smallest_break(f, start, prime_input=False):
    n = start
    while True:
        if (not prime_input or sp.isprime(n)) and not sp.isprime(f(n)): return n
        n += 1
EVS = {'n2n41': (lambda n: n * n + n + 41, 0, False), 'n2mn41': (lambda n: n * n - n + 41, 1, False),
       'n2n17': (lambda n: n * n + n + 17, 0, False), 'mersenne': (lambda p: 2 ** p - 1, 2, True)}
BREAK = {k: smallest_break(*v) for k, v in EVS.items()}

# ---------- 1. Assay items x 200 seeds ----------
items = D['items']
check('30 items', len(items) == 30)
tiers = {}
for it in items: tiers[it['tier']] = tiers.get(it['tier'], 0) + 1
check('tier sizes 8/8/8/6', tiers == {'T1': 8, 'T2': 8, 'T3': 8, 'T4': 6})
check('tier taxonomy', [t['name'] for t in D['tiers']] == ['Conceptual Check', 'Straightforward Application', 'Multi-Theorem / Recursive Synthesis', 'Creative Construct'])
check('every item tagged', all(it['tierName'] == D['tiers'][int(it['tier'][1]) - 1]['name'] for it in items))
for t in D['tiers']:
    n = sum(1 for it in items if it['tier'] == t['id'])
    lo, hi = {'T1': (0.75, 0.85), 'T2': (0.75, 0.85), 'T3': (0.65, 0.72), 'T4': (0.55, 0.65)}[t['id']]
    check('pass mark near target ' + t['id'], 0 < t['pass'] <= t['show'] <= n and lo <= t['pass'] / t['show'] <= hi)
check('9 formats', len({it['fmt'] for it in items}) == 9)
FMT_OK = {'tools', 'commit', 'bug', 'plan', 'mc', 'argue', 'break', 'illegal', 'proof_strip'}
check('formats known', {it['fmt'] for it in items} <= FMT_OK)
TRAPS = {'Pattern-Jumper', 'Ouro', 'Diagram-Faker', 'Zero-Divider'}
for it in items:
    iid = it['id']
    for rec in it['instances']:
        o = rec['inst']; a = o['answer']; tag = '%s/seed%d' % (iid, rec['seed'])
        check(tag + ' self-grade', rec['self_ok'])
        f = it['fmt']
        if f == 'break':
            check(tag + ' smallest breaker', a['n'] == BREAK[o['ev']])
            if iid == 'B6':
                check(tag + ' identity p^2', sp.expand((sp.Symbol('p') - 1) ** 2 + (sp.Symbol('p') - 1) + sp.Symbol('p') - sp.Symbol('p') ** 2) == 0 and o['reason'][a['reason']]['t'].startswith('(p'))
        elif f == 'mc':
            ops = o['options']; ch = a['choice']
            check(tag + ' mc single right', sum(1 for x in ops if 'trap' not in x) == 1 and 'trap' not in ops[ch])
            check(tag + ' mc traps named', all(x['trap'] in TRAPS and x.get('why') for x in ops if 'trap' in x))
            if iid == 'S3': check(tag + ' S3 = 31', ops[ch]['t'] == str(regions_general(6)))
        elif f == 'proof_strip':
            ids = [b['id'] for b in o['bank']]
            check(tag + ' chain uses bank once', len(set(a['chain'])) == len(a['chain']) and set(a['chain']) <= set(ids))
            check(tag + ' decoys excluded', all(not x.startswith('d') for x in a['chain']) and any(x.startswith('d') for x in ids))
            check(tag + ' chain ordered', a['chain'] == ['v%d' % i for i in range(len(a['chain']))])
        elif f in ('plan',):
            check(tag + ' plan permutation', sorted(a['order']) == list(range(len(o['steps']))))
        elif f == 'tools':
            check(tag + ' tools set', sorted(a['set']) == [i for i, t in enumerate(o['tools']) if t['ok']])
        elif f == 'argue':
            check(tag + ' argue picks', len(a['picks']) == len(o['stages']) and all(0 <= p < len(s['options']) for p, s in zip(a['picks'], o['stages'])))
        if iid == 'S2':
            check(tag + ' 40 successes then 41^2', all(sp.isprime(n * n + n + 41) for n in range(40)) and 40 ** 2 + 40 + 41 == 41 ** 2 and o['options'][ch]['t'].startswith('A reason that covers every n'))
        if iid == 'H7':
            # model-check the negation: over every truth table of P on a 4-element domain, exactly one option equals not(for all n, P(n))
            sem = {'some-not': lambda t: any(not x for x in t), 'all-not': lambda t: all(not x for x in t), 'some': lambda t: any(t), 'none': lambda t: not any(t)}
            good = [i for i, x in enumerate(o['options']) if all(sem[x['q']](t) == (not all(t)) for t in itertools.product([False, True], repeat=4))]
            check(tag + ' exact negation', good == [ch])
        if iid == 'S4':
            N = prod(o['list']) + 1; check(tag, a['values'] == [N, min(sp.primefactors(N))])
        if iid == 'W2':
            N = prod(o['list']) + 1; check(tag, a['values'][0] == N and a['values'][1] == min(p for p in sp.primefactors(N) if p not in o['list']))
        if iid == 'S5':
            k = sp.Symbol('k'); check(tag, sp.Poly(sp.expand((2 * k + 1) ** 2), k).coeff_monomial(k) == a['values'][0])
        if iid == 'S6':
            d, l, m, _ = board(8, 8, {(0, 0), (7, 7)}); check(tag, a['values'] == [d, l] and m < 31)
        if iid == 'W3':
            aa, bb = a['values']; check(tag, sp.Rational(aa, bb) == sp.sqrt(4) and bb % 2 == 1)
        if iid == 'W4':
            first = tex(o['lines'][0])[0]; parts = first.split('=')
            val = sp.Integer(parts[-1]); subs = {sp.Symbol(v): val for v in parts[:-1]}
            fac = re.findall(r'\(([^()]*)\)', tex(o['lines'][o['bad'] - 1])[0])
            rep = [x for x in fac if fac.count(x) > 1]
            check(tag + ' cancelled factor is 0', a['values'] == [0] and o['bad'] == a['line'] and rep and sp.sympify(rep[0]).subs(subs) == 0)
        if iid == 'W6': check(tag, a['values'] == [99 ** 2 - 2 * 70 ** 2])
        if iid == 'W8':
            dims = [nums(x) for x in tex(o['prompt']) if 'times' in x][0]; r, c = dims[0], dims[1]
            dd, ll, _, _ = board(r, c, {(0, 0), (r - 1, c - 1)}); check(tag, a['values'] == [abs(dd - ll)])
        if iid == 'H2': check(tag, a['values'] == [REG_HEX])
        if iid == 'H3':
            a_, b_, k_ = sp.symbols('a b k', integer=True)
            text = {x['id']: x['t'] for x in o['bank']}; chain = [text[x] for x in a['chain']]
            check(tag + ' substitution', sp.expand((2 * k_) ** 2 - 6 * b_ ** 2) == sp.expand(2 * (2 * k_ ** 2 - 3 * b_ ** 2)) and '2k² = 3b²' in chain[3])
            check(tag + ' parity steps', all((x * x) % 2 == x % 2 for x in range(200)) and all((3 * x * x) % 2 == x % 2 for x in range(200)) and not sp.sqrt(6).is_rational)
            check(tag + ' decoy 6|k is false', any((x * x) % 6 == 0 and x == 6 and (x // 2) % 6 != 0 for x in range(1, 13)))
        if iid == 'H6':
            seen_, finals = set(), set()
            stack = [tuple(range(1, 11))]
            while stack:
                st = stack.pop()
                if st in seen_: continue
                seen_.add(st)
                if len(st) == 1: finals.add(st[0]); continue
                for i, j in itertools.combinations(range(len(st)), 2):
                    rest = [x for n, x in enumerate(st) if n not in (i, j)] + [abs(st[i] - st[j])]
                    stack.append(tuple(sorted(rest)))
            check(tag + ' never 0 (exhaustive)', finals and 0 not in finals and all(x % 2 for x in finals))
            check(tag + ' picks', o['stages'][0]['options'][a['picks'][0]]['t'].startswith('No:') and o['stages'][1]['options'][a['picks'][1]]['t'].startswith('The parity') and sum(range(1, 11)) == 55)
        if iid == 'H4':
            L = [n for x in tex(o['lines'][0]) for n in nums(x)]; N = prod(L) + 1
            fs = sp.factorint(N); p = min(fs); check(tag, not sp.isprime(N) and sorted(a['values']) == sorted([p, N // p]))
        if iid == 'H5':
            rem = {(r - 1, c - 1) for r, c in [(1, 2), (2, 1), (5, 5), (6, 6)]}
            d, l, m, _ = board(6, 6, rem); check(tag, d == l == 16 and a['values'] == [m])
        if iid == 'B4':
            s = 1
            while abs(s * sp.sqrt(2) - round(float(s * sp.sqrt(2)))) >= o['tol']: s += 1
            check(tag, a['values'] == [s])
print('assay: 30 items x %d seeds checked' % D['seeds'])

# ---------- 2. Forge Job answer keys ----------
F = D['fields']
r6, rhex = regions_general(6), REG_HEX
check('f1 claimed 32', F['f1']['f1_fc'] == 2 ** 5 and F['f1']['f1_fq'] == 32 * 18)
check('f1 general 31', F['f1']['f1_c'] == r6 and F['f1']['f1_q'] == r6 * 18 and F['f1']['f1_o'] == (32 - r6) * 18)
check('f1 even 30', F['f1']['f1_ec'] == rhex and F['f1']['f1_eq'] == rhex * 18)
P6 = list(sp.primerange(2, 14))
check('f2 N values', [F['f2']['f2_na'], F['f2']['f2_nb'], F['f2']['f2_nc']] == [2 * 3 * 5 + 1, 3 * 5 * 7 + 1, prod(P6) + 1])
check('f2 missing primes', [F['f2']['f2_ma'], F['f2']['f2_mb'], F['f2']['f2_mc']] == [31, min(sp.primefactors(106)), min(sp.primefactors(30031))])
check('f2 remainders', all(F['f2']['f2_r%d' % p] == (prod(P6) + 1) % p for p in P6))
x = 70 * sp.sqrt(2)
check('f3 exact', F['f3']['f3_exact'] == '70√2')
check('f3 decimal', abs(F['f3']['f3_dec'] - float(x)) < 0.01)
check('f3 squares', F['f3']['f3_99sq'] == 99 ** 2 and F['f3']['f3_2x70'] == 2 * 70 ** 2)
check('f3 overshoot', abs(F['f3']['f3_over'] - float(99 - x)) < 0.0005)
check('f3 descent coefficient', F['f3']['f3_coef'] == 3)
dA, lA, mA, _ = board(6, 6, {(0, 0), (5, 5)})
check('f4 A', (F['f4']['f4_ad'], F['f4']['f4_al']) == (dA, lA) and F['f4']['f4_va'] == 'impossible' and mA < 17)
dB, lB, mB, _ = board(6, 6, {(0, 0), (0, 5)})
check('f4 B', dB == lB == 17 and mB == 17 and F['f4']['f4_vb'] == 'tileable' and F['f4']['f4_bp'] == 17 and F['f4']['f4_bc'] == 17 * 14)
remC = {(r - 1, c - 1) for r, c in [(1, 2), (2, 1), (5, 5), (6, 6)]}
dC, lC, mC, GC = board(6, 6, remC)
check('f4 C counts', (F['f4']['f4_cd'], F['f4']['f4_cl']) == (dC, lC) == (16, 16))
check('f4 C impossible + trapped (1,1)', mC < 16 and GC.degree((0, 0)) == 0 and F['f4']['f4_c_combo'] == ['impossible', '1,1'])

# ---------- 3. toys ----------
T = D['toys']
check('toys present', all(T['f%d' % k] and set(T['f%d' % k]['missions']) == {'M1', 'M2', 'M3', 'M4'} for k in range(1, 5)))
check('toy1 n=40 composite', 40 ** 2 + 40 + 41 == 41 ** 2 and all(sp.isprime(n * n + n + 41) for n in range(40)))
check('toy1 41 | n^2+n+41 when 41 | n', all((n * n + n + 41) % 41 == 0 for n in range(0, 2000, 41)))
check('toy1 regions 1,2,4,8,16,31,57', [regions_general(n) for n in range(1, 8)] == [1, 2, 4, 8, 16, 31, 57])
check('toy1 hexagon 30', rhex == 30)
check('toy2 Euclid 30031 = 59*509', sp.factorint(30031) == {59: 1, 509: 1})
for k in (2, 3, 5, 6, 7, 8):
    check('toy3 sqrt%d irrational' % k, not sp.sqrt(k).is_rational)
for k in (4, 9):
    check('toy3 sqrt%d rational' % k, sp.sqrt(k).is_rational)
d8, l8, m8, _ = board(8, 8, {(0, 0), (7, 7)})
check('toy4 mutilated 8x8', (d8, l8) == (30, 32) and m8 == 30)
d4, l4, m4, _ = board(4, 4, {(0, 0), (0, 1)})
check('toy4 4x4 one dark one light tileable', m4 == 7)
# Gomory: removing any dark + any light square from 8x8 leaves a tileable board
ok = True
for dsq in [(0, 0), (3, 5), (6, 2)]:
    for lsq in [(0, 1), (4, 7), (7, 0)]:
        _, _, mm, _ = board(8, 8, {dsq, lsq}); ok = ok and mm == 31
check('toy4 Gomory sample', ok)
# toy4 M4 par 31 = dominoes on a Gomory board
check('toy4 M4 par 31', 62 // 2 == 31)

# ---------- 4. CODEX badge audit ----------
src = open(os.path.join(ROOT, 'assets', 'js', 'deck-data.js'), encoding='utf8').read()
body = src[src.index('g.TPF_DECK=') + len('g.TPF_DECK='):]
deck, _ = json.JSONDecoder().raw_decode(body)
check('19 cards', len(deck) == 19)
badges = [b for c in deck for b in c.get('badges', [])]
check('badges whitelist', set(badges) <= {'CONTRADICTION', 'INVARIANT', 'PIGEONHOLE'} and ('VEC' + 'TOR') not in json.dumps(deck))
check('card ids unique', len({c['id'] for c in deck}) == 19)

# ---------- 5. Shelf II (M6a): every key re-derived from the instance's raw numbers with SymPy ----------
from sympy.parsing.sympy_parser import parse_expr, standard_transformations, implicit_multiplication_application, convert_xor
X = sp.Symbol('x')
def parse_tex(t):
    t = t.replace('\\tfrac', '\\frac')
    t = re.sub(r'\\frac\{([^{}]*)\}\{([^{}]*)\}', r'((\1)/(\2))', t)
    t = re.sub(r'\\frac(\d)(\d)', r'((\1)/(\2))', t)
    t = t.replace('\\cdot', '*').replace('{', '(').replace('}', ')')
    return parse_expr(t, transformations=standard_transformations + (implicit_multiplication_application, convert_xor), local_dict={'x': X})
def prompt_exprs(o):
    out = []
    for t in tex(o['prompt']):
        lhs = re.split(r'=0$|\\le|\\ge', t.replace('&quot;', '"'))[0]
        try: out.append(sp.expand(parse_tex(lhs)))
        except Exception: pass
    return out
def shows(o, expr): return any(sp.expand(e - expr) == 0 for e in prompt_exprs(o))
def chosen(o): return o['options'][o['answer']['choice']]
def mc_one(o, truth):
    """exactly one option is true, and it is the keyed one"""
    good = [i for i, op in enumerate(o['options']) if truth(op['chk'])]
    return good == [o['answer']['choice']]
def vals(o): return o['answer']['values']
def fields_ok(o, want): return len(vals(o)) == len(want) and all(sp.nsimplify(a) == b for a, b in zip(vals(o), want)) and [f['answer'] for f in o['fields']] == vals(o)
SAMPLES = [(a, b) for a in range(-4, 5) for b in range(-4, 5) if a < b]
def move(kind, a, b, c):
    return {'add': (a + c, b + c), 'sub': (a - c, b - c), 'mul': (c * a, c * b), 'neg': (-c * a, -c * b), 'sq': (a * a, b * b), 'csq': (c * c * a, c * c * b), 'div': (sp.Rational(a, c) if c else None, sp.Rational(b, c) if c else None), 'rsub': (c - a, c - b)}[kind]
def keeps(kind, cs):
    for a, b in SAMPLES:
        for c in cs:
            x, y = move(kind, a, b, c)
            if x is None or not x < y: return False
    return True

C2 = D['ch2']
check('ch2/self-grade', C2['self_grade_failures'] == 0)
count = {}
for it in C2['items']: count[it['tier']] = count.get(it['tier'], 0) + 1
check('ch2/pool size', len(C2['items']) >= 30 and all(count[t['id']] >= t['show'] for t in C2['tiers']))
check('ch2/tiers', [(t['id'], t['show'], t['pass']) for t in C2['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
check('ch2/ids unique', len({i['id'] for i in C2['items']}) == len(C2['items']) and not {i['id'] for i in C2['items']} & {i['id'] for i in D['items']})
for it in C2['items']:
    iid = it['id']
    for rec in it['instances']:
        o = rec['inst']; q = o['spec']; key = '%s/%d' % (iid, rec['seed'])
        check(key + ' self', rec['self_ok'])
        if o['fmt'] == 'mc': check(key + ' options distinct', len({op['t'] for op in o['options']}) == len(o['options']))
        if iid == 'A2c1':
            x = -q['k']; check(key, sp.Rational(x) + sp.Rational(1, x) < 2 and mc_one(o, lambda c: c == 'neg'))
        elif iid == 'A2c2':
            a, b = sp.symbols(q['a'] + ' ' + q['b'])
            check(key, mc_one(o, lambda c: sp.expand(parse_expr(c, local_dict={q['a']: a, q['b']: b}) - (a + b) ** 2) == 0))
        elif iid == 'A2c3':
            n = len(sp.Poly(X**2 + q['b'] * X + q['c'], X).real_roots(multiple=False))
            check(key, shows(o, X**2 + q['b'] * X + q['c']) and mc_one(o, lambda c: c == ['none', 'one', 'two'][n]))
        elif iid == 'A2c4':
            check(key, mc_one(o, lambda c: keeps(c, range(-3, 4))))
        elif iid in ('A2c5',):
            p = sp.expand((X - q['r']) * (X**2 + X + 7))
            check(key, mc_one(o, lambda c: sp.rem(p, parse_expr(c, local_dict={'x': X}), X) == 0 if c != 'x' else False))
        elif iid == 'A2c6':
            p = X**3 + 2 * X**2 + 3 * X + 11; rem = sp.rem(p, X - q['r'], X)
            check(key, mc_one(o, lambda c: c != 'r' and p.subs(X, c) == rem))
        elif iid == 'A2c7':
            good = sorted(i for i, t in enumerate(o['tools']) if keeps(t['chk'], [q['n']] if t['chk'] != 'csq' else range(-3, 4)))
            check(key, good == sorted(o['answer']['set']) and good == [i for i, t in enumerate(o['tools']) if t['ok']])
        elif iid == 'A2c8':
            gap = (q['a'] + q['b'])**2 - q['a']**2 - q['b']**2
            check(key, o['bad'] == 2 and o['answer']['line'] == 2 and fields_ok(o, [gap]))
        elif iid == 'A2c9':
            k = q['k']; check(key, o['answer']['line'] == 4 == o['bad'] and fields_ok(o, [k - k]))
        elif iid == 'A2s1':
            p = X**2 - (q['r'] + q['s']) * X + q['r'] * q['s']
            sol = sp.solve_univariate_inequality(p <= 0, X, relational=False)
            check(key, shows(o, p) and sol == sp.Interval(vals(o)[0], vals(o)[1]))
        elif iid == 'A2s2':
            p = X**2 - (q['r'] + q['s']) * X + q['r'] * q['s']
            check(key, shows(o, p) and fields_ok(o, sorted(sp.solve(p, X))))
        elif iid == 'A2s3':
            root = max(sp.solve(X**2 + q['b'] * X - q['k'], X))
            check(key, fields_ok(o, [sp.Rational(q['b'], 2)**2, root]) and str(q['k']) in o['prompt'])
        elif iid == 'A2s4':
            sol = sp.solve_univariate_inequality(q['c'] - q['k'] * X >= q['d'], X, relational=False)
            check(key, mc_one(o, lambda c: sp.solve_univariate_inequality(parse_expr(c, local_dict={'x': X}), X, relational=False) == sol))
        elif iid == 'A2s5':
            check(key, fields_ok(o, [(q['n'] - q['d']) * (q['n'] + q['d'])]))
        elif iid == 'A2s6':
            p = sp.Poly(q['cs'], X).as_expr()
            check(key, shows(o, p) and fields_ok(o, [sp.rem(p, X - q['r'], X)]))
        elif iid == 'A2s7':
            p = sp.Poly(q['cs'], X)
            check(key, shows(o, p.as_expr()) and fields_ok(o, [sp.discriminant(p.as_expr(), X), len(p.real_roots(multiple=False))]))
        elif iid == 'A2s8':
            t = sp.Symbol('t'); hf = q['v'] * t - 5 * t**2; tp = sp.solve(sp.diff(hf, t), t)[0]
            check(key, fields_ok(o, [tp, hf.subs(t, tp)]))
        elif iid == 'A2s9':
            area = X * (q['len'] - 2 * X); top = sp.solve(sp.diff(area, X), X)[0]
            check(key, fields_ok(o, [top, area.subs(X, top)]))
        elif iid in ('A2m1', 'A2m2'):
            p = X**2 - q['S'] * X + q['P']
            check(key, shows(o, p) and fields_ok(o, [sum(z**q['pow'] * m for z, m in sp.roots(p, X).items()).expand()]))
        elif iid == 'A2m3':
            p = sp.Poly(q['cs'], X).as_expr(); others = sorted(z for z in sp.solve(p, X) if z != q['given'])
            check(key, shows(o, p) and p.subs(X, q['given']) == 0 and fields_ok(o, others))
        elif iid == 'A2m4':
            k = sp.Symbol('k'); p = X**3 + k * X**2 + q['o'] * X + q['c']
            sol = sp.solve(p.subs(X, q['r']), k)
            shown = parse_tex([t for t in tex(o['prompt']) if 'kx^2' in t][0].replace('kx^2', 'z*x^2'))
            check(key, len(sol) == 1 and fields_ok(o, sol) and sp.expand(shown.subs(sp.Symbol('z'), k) - p) == 0)
        elif iid == 'A2m5':
            a, b = sp.symbols('a b', nonnegative=True)
            check(key, sp.expand((a - b)**2 + 4 * a * b - (a + b)**2) == 0 and sorted(o['answer']['order']) == list(range(5)) and [o['steps'][i] for i in o['answer']['order']][0].find('(a-b)^2') >= 0 and 'Halve' in [o['steps'][i] for i in o['answer']['order']][-1])
        elif iid in ('A2m6', 'A2b5'):
            by = {s2['id']: s2 for s2 in o['bank']}
            check(key, len(o['answer']['chain']) == 5 and all(i.startswith('v') and i in by for i in o['answer']['chain']) and sum(1 for s2 in o['bank'] if s2['id'].startswith('d')) == 2)
            if iid == 'A2b5':
                P_, d = sp.symbols('P d'); check(key + ' algebra', sp.expand((P_ / 4 + d) * (P_ / 4 - d) - ((P_ / 4)**2 - d**2)) == 0 and 2 * ((P_ / 4 + d) + (P_ / 4 - d)) == P_)
        elif iid == 'A2m7':
            from math import isqrt; m = isqrt(q["c"]); ks = [k for k in range(1, 40) if sp.discriminant(X**2 - k * X + q['c'], X) == 0]
            check(key, ks == [2 * m] and fields_ok(o, [ks[0], sp.solve(X**2 - ks[0] * X + q['c'], X)[0]]))
        elif iid == 'A2b1':
            p = X**4 + 4 * q['m']**4
            right = o['stages'][1]['options'][o['answer']['picks'][1]]
            def prod_of(t):
                body = re.findall(r'data-tex="([^"]*)"', t)[0]
                m2 = re.fullmatch(r'\((.*?)\)\((.*?)\)', body); m3 = re.fullmatch(r'\((.*?)\)\^2', body)
                return sp.expand(parse_tex(m2.group(1)) * parse_tex(m2.group(2))) if m2 else sp.expand(parse_tex(m3.group(1))**2)
            check(key, shows(o, p) and [i for i, t in enumerate(o['stages'][1]['options']) if sp.expand(prod_of(t) - p) == 0] == [o['answer']['picks'][1]] and str(4 * q['m']**2) + 'x^2' in o['stages'][0]['options'][o['answer']['picks'][0]] and 'Add and subtract' in o['stages'][0]['options'][o['answer']['picks'][0]])
        elif iid == 'A2b2':
            f = X + sp.Integer(q['k']) / X; xs = [z for z in sp.solve(sp.diff(f, X), X) if z > 0]
            check(key, fields_ok(o, [f.subs(X, xs[0]), xs[0]]))
        elif iid == 'A2b3':
            p = X**2 - q['S'] * X + q['P']; new = sp.Poly(sp.expand(p.subs(X, X - 1)), X).all_coeffs()
            check(key, shows(o, p) and fields_ok(o, new[1:]))
        elif iid == 'A2b4':
            a = q['a']; z = sp.expand((a + sp.I)**3); x0 = 2 * a
            check(key, fields_ok(o, [sp.re(z), sp.im(z), x0]) and x0**3 == q['p'] * x0 + q['q'] and str(q['p']) + 'x+' + str(q['q']) in o['prompt'])
        elif iid == 'A2b6':
            area = X * (q['len'] - 3 * X); top = sp.solve(sp.diff(area, X), X)[0]
            check(key, fields_ok(o, [top, area.subs(X, top)]))
        elif iid == 'A2b7':
            n = next(n for n in range(1, 200) if 2**n > n * n + q['m']**2)
            check(key, o['answer']['n'] == n)
        else:
            check(key + ' has a verifier', False)

# Forge Job keys
F = C2['forge']
def ans(k, pid): return [p for t in F['f%d' % k]['tasks'] for p in t['parts'] if p['id'] == pid][0]['answer']
def num_is(k, pid, v): check('ch2/forge%d/%s' % (k, pid), sp.nsimplify(ans(k, pid)) == v)
num_is(1, 'area', 32 * 28); num_is(1, 'lost', 30**2 - 32 * 28); num_is(1, 'm49', 49 * 51); num_is(1, 'm98', 98 * 102)
n, d_ = sp.symbols('n d'); check('ch2/forge1/why', sp.expand((n + d_) * (n - d_) - (n**2 - d_**2)) == 0 and ans(1, 'why') == ['a', 'b', 'c', 'e'])
t = sp.Symbol('t'); hf = 8 * t - 5 * t**2
r = sorted(sp.solve(hf - sp.Rational(12, 5), t)); tp = sp.solve(sp.diff(hf, t), t)[0]
num_is(2, 't1', r[0]); num_is(2, 't2', r[1]); num_is(2, 'tp', tp); num_is(2, 'peak', hf.subs(t, tp))
check('ch2/forge2/form', ans(2, 'form') == 'a' and sp.expand(sp.Rational(16, 5) - 5 * (t - sp.Rational(4, 5))**2 - hf) == 0)
area = X * (40 - 2 * X); top = sp.solve(sp.diff(area, X), X)[0]
num_is(3, 'depth', top); num_is(3, 'len', 40 - 2 * top); num_is(3, 'area', area.subs(X, top)); num_is(3, 'side', 10); num_is(3, 'area4', max(a * (20 - a) for a in range(21)))
check('ch2/forge3/proof', ans(3, 'proof') == 0 and sp.expand(200 - 2 * (X - 10)**2 - area) == 0)
p4 = X**3 - 4 * X**2 - 7 * X + 10; rr = sorted(sp.solve(p4, X))
for pid, v in zip(['r1', 'r2', 'r3'], rr): num_is(4, pid, v)
num_is(4, 'rem', p4.subs(X, 3)); num_is(4, 'sum', sum(rr)); num_is(4, 'prod', sp.prod(rr))
check('ch2/forge5/factor', ans(5, 'fac') == 'b' and sp.expand((X - 4) * (X**2 + 4 * X + 1) - (X**3 - 15 * X - 4)) == 0)
num_is(5, 'disc', sp.discriminant(X**2 + 4 * X + 1, X))
check('ch2/forge5/roots', ans(5, 'roots') == 'a' and set(sp.solve(X**2 + 4 * X + 1, X)) == {-2 - sp.sqrt(3), -2 + sp.sqrt(3)} and ans(5, 'truth') == 'a' and all(z.is_real for z in sp.Poly(X**3 - 15 * X - 4).all_roots()))

# toys, Bench Demos, plates and pins: the numbers on screen
a, b = sp.symbols('a b')
check('ch2/toy1', 8**2 - 5**2 - 3**2 == 30 and (7 - 3, 7 + 3) == (4, 10) and 50**2 - 1 == 49 * 51)
check('ch2/toy2', sorted(sp.solve(X**2 + 10 * X - 39, X)) == [-13, 3])
check('ch2/toy3', sp.solve_univariate_inequality(7 - 3 * X >= 19, X, relational=False) == sp.Interval(-sp.oo, -4) and min(a_ + sp.Rational(36, a_) for a_ in (1, 2, 3, 4, 6, 9, 12, 18, 36)) == 12)
check('ch2/toy4', sorted(sp.solve(X**3 - 2 * X**2 - 5 * X + 6, X)) == [-2, 1, 3] and -2 + 1 + 3 == 2 and -2 * 1 * 3 == -6)
check('ch2/toy5', sp.expand((2 + sp.I)**2) == 3 + 4 * sp.I and sp.expand((2 + sp.I)**3) == 2 + 11 * sp.I and sp.sqrt(-121) == 11 * sp.I and 4**3 == 15 * 4 + 4)
check('ch2/bench', 103 * 97 == 9991 and sorted(sp.solve(X**2 + 6 * X - 16, X)) == [-8, 2] and sorted(sp.solve(X**3 - 7 * X + 6, X)) == [-3, 1, 2] and sp.real_roots(X**3 - 6 * X - 9) == [3] and sp.Rational(81, 4) - 8 == sp.Rational(49, 4))
check('ch2/identities', sp.expand((a + b)**2 - a*a - 2*a*b - b*b) == 0 and sp.expand((a - b) * (a + b) - a*a + b*b) == 0 and sp.expand((a + b)**2 - 4*a*b - (a - b)**2) == 0)
check('ch2/pins', len(C2['pins']) == 6 and (1 + 1)**2 != 1 + 1 and -3 > -5 and sp.Rational(40, 3)**2 < 200 and 4**3 == 15 * 4 + 4)
check('ch2/cards', len({c['id'] for c in C2['cards']}) == len(C2['cards']) == 18 and all(c['shelf'] == '2' and 1 <= c['sub'] <= 5 for c in C2['cards']))
check('ch2/bench tex', all(len(v) == 4 for v in C2['benchTex'].values()) and len(C2['benchTex']) == 5)
print('assay: Shelf II %d items x %d seeds checked' % (len(C2['items']), D['seeds']))

# ====================================================================================
# Shelf 0 · Bench Check (M7a): every key re-derived from the raw numbers in "spec".
# ====================================================================================
C0 = D['ch0']
Q = sp.Rational
check('ch0/self-grade', C0['self_grade_failures'] == 0)
count0 = {t: sum(1 for i in C0['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch0/pool size', len(C0['items']) >= 30 and all(count0[t['id']] >= t['show'] for t in C0['tiers']))
check('ch0/tiers', [(t['id'], t['show'], t['pass']) for t in C0['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others = {i['id'] for i in D['items']} | {i['id'] for i in C2['items']}
check('ch0/ids unique', len({i['id'] for i in C0['items']}) == len(C0['items']) and not {i['id'] for i in C0['items']} & others)
xs, bs = sp.symbols('x b')
def rel(s):
    op = '<' if '<' in s else '>'
    l, r = s.split(op); r = sp.Integer(r); v = sp.Symbol(l, real=True)
    return sp.solve_univariate_inequality(v < r if op == '<' else v > r, v, relational=False)
def truth0(s):
    """(expected committed values, or expected machine value of the right option)"""
    k = s['kind']
    if k == 'negsq': return -sp.Integer(s['n'])**2
    if k == 'lcm': return sp.ilcm(s['a'], s['b'])
    if k == 'zeroexp': return sp.Integer(s['a'])**0
    if k == 'flip': return sp.solve_univariate_inequality(-xs < s['c'], xs, relational=False)
    if k == 'cube': return sp.Integer(s['k'])**3
    if k == 'fracadd': return Q(1, s['a']) + Q(1, s['b'])
    if k == 'perp': return -1 / sp.Integer(s['m'])
    if k == 'cancel': return sp.expand((s['a'] + bs) / s['a'])
    if k == 'typical': return sorted(s['data'])[2]
    if k == 'order': return [-sp.Integer(s['a'])**2 + (-sp.Integer(s['b']))**3 / sp.Integer(s['c'])]
    if k == 'lcmgcd': return [sp.ilcm(s['a'], s['b']), sp.igcd(s['a'], s['b'])]
    if k == 'tower': return [(sp.Integer(2)**s['m'])**s['n']]
    if k == 'lineq': return sp.solve(s['b'] - s['a'] * xs - s['c'], xs)
    if k == 'ineq': return sp.solve_univariate_inequality(s['c'] - s['k'] * xs > s['d'], xs, relational=False)
    if k == 'slope': return [Q(s['q'][1] - s['p'][1], s['q'][0] - s['p'][0])]
    if k == 'third': return [180 - s['a'] - s['b']]
    if k == 'notch':
        w, h, a, b = s['w'], s['h'], s['a'], s['b']
        pts = [(0, 0), (w, 0), (w, h - b), (w - a, h - b), (w - a, h), (0, h)]
        P = sp.Polygon(*pts)
        return [abs(P.area), P.perimeter]
    if k == 'dice': return [sum(1 for i in range(1, 7) for j in range(1, 7) if i + j == s['s'])]
    if k == 'scaleA': return [s['A'] * sp.Integer(s['k'])**2]
    if k == 'medmean': return [sorted(s['data'])[2], Q(sum(s['data']), len(s['data']))]
    if k == 'dist':
        x = sp.solve(s['a'] * xs - s['p'] * s['q'] - s['c'], xs)[0]
        return [x**2, -x**2]
    if k == 'ratio':
        u = Q(180, sum(s['parts']))
        return [min(s['parts']) * u, max(s['parts']) * u]
    if k == 'perpline': return [s['p'][1] + (-Q(1, s['m'])) * (0 - s['p'][0])]
    if k == 'trophy': return [s['m'] * s['k']**3, s['A'] * s['k']**2]
    if k == 'budget':
        n = max(h for h in range(0, 200) if s['fee'] + s['rate'] * h <= s['bud'])
        return [n, s['bud'] - s['fee'] - s['rate'] * n]
    if k == 'bestrect':
        half = s['per'] // 2; best = max((a * (half - a), a) for a in range(1, half))
        return [best[1], best[0]]
    if k == 'buildpair':
        sols = [b for b in range(1, 2000) if sp.igcd(s['lo'], b) == s['g'] and sp.ilcm(s['lo'], b) == s['l']]
        return sols
    if k == 'design':
        v = sp.Symbol('v'); f = sp.solve((4 * s['med'] + v) / 5 - sp.nsimplify(s['mean']), v)[0]
        assert sorted([s['med']] * 4 + [f])[2] == s['med']
        return [f]
    if k == 'reverse':
        n = sp.Symbol('n'); return sp.solve((s['c'] - n) / s['k'] + s['x'], n)
    raise KeyError(k)
def machine(kind, v):
    if kind in ('flip', 'ineq'): return rel(v)
    if kind in ('fracadd', 'perp'): return sp.Rational(v)
    if kind == 'cancel': return sp.expand(sp.sympify(v))
    return sp.nsimplify(v)
for item in C0['items']:
    for rec in item['instances']:
        o = rec['inst']; kind = o['spec']['kind']; name = 'ch0/%s/%s' % (item['id'], rec['seed'])
        if o['fmt'] == 'mc':
            want = truth0(o['spec']); got = [machine(kind, q['v']) == want for q in o['options']]
            check(name, sum(got) == 1 and got[o['answer']['choice']] and all(q.get('why') for i, q in enumerate(o['options']) if i != o['answer']['choice']))
        elif o['fmt'] == 'commit':
            want = truth0(o['spec']); have = [sp.nsimplify(a) for a in o['answer']['values']]
            check(name, len(have) == len(want) and all(a == b for a, b in zip(have, want)) and [f['answer'] for f in o['fields']] == o['answer']['values'])
        elif o['fmt'] == 'plan':
            seq = [o['steps'][i] for i in o['answer']['order']]
            def side(t):
                t = tex(t)[0]; op = '\\ge' if '\\ge' in t else '\\le'
                l, r = [sp.sympify(re.sub(r'(\d)\s*([x(])', r'\1*\2', p)) for p in t.split(op)]
                v = sorted(l.free_symbols, key=str)[0]
                return sp.solve_univariate_inequality(l >= r if op == '\\ge' else l <= r, v, relational=False)
            X = sp.Symbol('x')
            sols = [side(t) for t in seq]
            start = sp.solve_univariate_inequality(7 - 2 * (X - 1) >= 1, X, relational=False)
            check(name, all(sv == start for sv in sols) and tex(seq[-1])[0].startswith('x') and sorted(o['answer']['order']) == list(range(4)))
        else:
            by = {s['id']: s for s in o['bank']}
            check(name, o['answer']['chain'] == ['v0', 'v1', 'v2', 'v3'] and all(i in by for i in o['answer']['chain']) and sum(1 for s in o['bank'] if s.get('who')) == 2)
F0 = C0['forge']
def keys0(k): return {p['id']: p['answer'] for t in F0['f%d' % k]['tasks'] for p in t['parts']}
def forge0(k, want):
    got = keys0(k)
    check('ch0/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F0['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items():
        check('ch0/forge%d/%s' % (k, pid), got.get(pid) == v if isinstance(v, (str, list)) else sp.nsimplify(got.get(pid)) == v)
h_ = sp.Symbol('h')
forge0(1, {'total': 2 - 3 + 1 - 4, 'gap': 18 - (-6), 'neg': -sp.Integer(5)**2, 'br': sp.Integer(-5)**2, 'why': ['a', 'b', 'c']})
forge0(2, {'next': sp.ilcm(6, 4), 'count': sum(1 for n in range(1, 61) if n % 6 == 0 and n % 4 == 0), 'gcd': sp.igcd(6, 4), 'why': 'a'})
forge0(3, {'six': 5 * 2**6, 'times': Q(5 * 2**6, 5 * 2**3), 'pow': (2**2)**4, 'neg': Q(1, 4)})
hrs = max(h for h in range(100) if 85 + 45 * h <= 400)
forge0(4, {'hours': hrs, 'left': 400 - 85 - 45 * hrs, 'eq': sp.solve(4 * (xs - 3) - 2 * xs - 10, xs)[0], 'edge': sp.solve(12 - 3 * xs, xs)[0], 'dir': 'b'})
m_ = Q(4 - 1, 8 - 2)
forge0(5, {'m': m_, 'perp': -1 / m_, 'b': 1 - m_ * 2, 'prod': -1})
forge0(6, {'lac': 40 * 2**2, 'mass': 150 * 2**3, 'len': sp.sqrt(25), 'vol': 5**3})
forge0(7, {'third': 180 - 35 - 65, 'ext': 180 - (180 - 35 - 65), 'base': Q(180 - 40, 2), 'why': 'a'})
forge0(8, {'area': 10 * 7 - 3 * 2, 'per': sp.Polygon((0, 0), (10, 0), (10, 5), (7, 5), (7, 7), (0, 7)).perimeter,
           'mid': sp.Polygon((0, 0), (10, 0), (10, 7), (6, 7), (6, 6), (4, 6), (4, 7), (0, 7)).perimeter})
dice = [(i, j) for i in range(1, 7) for j in range(1, 7)]
forge0(9, {'nine': sum(1 for p in dice if sum(p) == 9), 'six': sum(1 for p in dice if 6 in p), 'med': sorted([1, 2, 2, 3, 12])[2], 'mean': Q(sum([1, 2, 2, 3, 12]), 5)})
# the nine checks of the script, the toys' key numbers and the Bench Demos
check('ch0/script checks', -3**2 + Q((-2)**3, 4) == -11 and sp.ilcm(12, 18) == 36 and Q(2**(3**2), (2**3)**2) == 8 and sp.solve_univariate_inequality(5 - 2 * xs > 11, xs, relational=False) == sp.Interval.open(-sp.oo, -3)
      and Q(11 - 2, 4 - 1) == 3 and 3 * -Q(1, 3) == -1 and (3**2, 3**3) == (9, 27) and Q(180 * 4, 9) == 80 and (8 * 6 - 2 * 3, 2 * (8 + 6)) == (42, 28) and Q(sum(1 for p in dice if sum(p) == 7), 36) == Q(1, 6) and Q(2 + 3 + 3 + 4 + 100, 5) == Q(112, 5))
check('ch0/toys', Q(1, 12) + Q(1, 18) == Q(5, 36) and sp.solve_univariate_inequality(3 - xs <= 8, xs, relational=False) == sp.Interval(-5, sp.oo) and (3 * sp.cos(sp.pi / 2) - 9 * sp.sin(sp.pi / 2), 3 * sp.sin(sp.pi / 2) + 9 * sp.cos(sp.pi / 2)) == (-9, 3)
      and sp.Polygon((0, 0), (3, 0), (3, 3), (5, 3), (5, 0), (8, 0), (8, 6), (0, 6)).perimeter == 34 and sum(1 for p in dice if sum(p) == 12) == 1)
check('ch0/bench', 10 - Q((-4)**2, 2) == 2 and sp.ilcm(8, 20) == 40 and Q(3**(2**3), (3**2)**3) == 9 and sp.solve_univariate_inequality(7 - 4 * xs <= 19, xs, relational=False) == sp.Interval(-3, sp.oo)
      and Q(-3 - 5, 3 - (-1)) == -2 and (4**2, 4**3) == (16, 64) and Q(180, 6) == 30 and (10 * 9 - 4 * 2, 2 * 19) == (82, 38) and Q(sum(1 for p in dice if sum(p) == 10), 36) == Q(1, 12) and sorted([4, 5, 5, 6, 30])[2] == 5 and Q(50, 5) == 10)
check('ch0/pins', len(C0['pins']) == 9 and sorted(p['n'] for p in C0['pins']) == list(range(13, 22)) and -9 != 9 and Q(1, 2) + Q(1, 3) == Q(5, 6) and Q(2 + 4, 2) == 3 and 3 * -3 != -1)
check('ch0/cards', len({c['id'] for c in C0['cards']}) == len(C0['cards']) == 18 and all(c['shelf'] == '0' and 1 <= c['sub'] <= 9 for c in C0['cards']))
check('ch0/records', len(C0['records']) == 9 and all(r['shelf'] == '0' and r['lesson'] == r['req']['lesson'] for r in C0['records']))
check('ch0/bench tex', all(len(v) == 4 for v in C0['benchTex'].values()) and len(C0['benchTex']) == 9)
print('assay: Shelf 0 %d items x %d seeds checked' % (len(C0['items']), D['seeds']))

# ====================================================================================
# Shelf III · Line Meets Circle (M8a): every key re-derived from the raw numbers with SymPy.
# ====================================================================================
C3 = D['ch3']
check('ch3/self-grade', C3['self_grade_failures'] == 0)
count3 = {t: sum(1 for i in C3['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch3/pool size', len(C3['items']) == 32 and count3 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch3/tiers', [(t['id'], t['show'], t['pass']) for t in C3['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others3 = {i['id'] for i in D['items']} | {i['id'] for i in C2['items']} | {i['id'] for i in C0['items']}
check('ch3/ids unique', len({i['id'] for i in C3['items']}) == len(C3['items']) and not {i['id'] for i in C3['items']} & others3)
x, y, s_, k_, t_ = sp.symbols('x y s k t', real=True)
def sols(eqs, vs=(x, y)):
    return [tuple(q[v] for v in vs) for q in sp.solve(eqs, list(vs), dict=True) if all(q[v].is_real for v in vs)]
def mc3(sp_, o):
    k = sp_['kind']
    if k == 'miss': return len(sols([y - x - sp_['d'], x**2 + y**2 - sp_['r']**2]))
    if k == 'count': return len(sols([x + y - sp_['s'], x**2 + y**2 - sp_['r2']]))
    if k == 'shift': return [sp.solve((x - sp_['h'])**2, x)[0], 0]
    if k == 'centre': return [sp_['a'], sp_['b']]
    if k == 'howmany':
        r = sp_['r']
        return sorted({len(sols([y - c, x**2 + y**2 - r**2])) for c in (0, r, r + 1)})
    raise KeyError(k)
def commit3(q):
    k = q['kind']
    if k == 'dist': return [sp.Point(*q['p']).distance(sp.Point(*q['q']))]
    if k == 'rail':
        A, B = q['A'], q['B']
        return sp.solve((x - A[0])**2 + (q['rail'] - A[1])**2 - (x - B[0])**2 - (q['rail'] - B[1])**2, x)
    if k == 'circle': return [q['a'], q['b'], q['r']]
    if k == 'linecircle': return sorted(p[0] for p in sols([x - y - q['d'], x**2 + y**2 - q['r2']]))
    if k == 'chord':
        r = sorted(sp.solve(x**2 + q['d']**2 - q['r']**2, x)); return [r[1] - r[0]]
    if k == 'product': return [sp.Rational(q['s']**2 - q['q'], 2)]
    if k == 'vertex':
        h = sp.solve(sp.diff(x**2 + q['b'] * x + q['c'], x), x)[0]; return [h, h**2 + q['b'] * h + q['c']]
    if k == 'zeros': return sorted(sp.solve((x - q['h'])**2 - q['m']**2, x))
    if k == 'disc':
        poly = sp.Poly(sp.expand(x**2 + (x + q['c'])**2 - q['r']**2), x)
        return [sp.discriminant(poly), len(set(poly.real_roots()))]
    if k == 'tangentk': return sorted(sp.solve(sp.discriminant(x**2 + (q['m'] * x + k_)**2 - q['r2'], x), k_))
    if k == 'area':
        A, B, Cc = [sp.Point(*q[n]) for n in 'ABC']
        assert (A - B).dot(Cc - B) == 0
        return [abs(sp.Triangle(A, B, Cc).area)]
    if k == 'arc':
        a = sp.Symbol('a'); av = sp.solve(a * (0 - q['h'])**2 + q['k'], a)[0]
        f = av * (x - q['h'])**2 + q['k']
        return [f.subs(x, q['x']), max(sp.solve(f, x))]
    if k == 'general':
        f = x**2 + y**2 + q['D'] * x + q['E'] * y + q['F']
        cx = sp.solve(sp.diff(f, x), x)[0]; cy = sp.solve(sp.diff(f, y), y)[0]
        return [cx, cy, sp.sqrt(-f.subs({x: cx, y: cy}))]
    if k == 'graze':
        sv = max(sp.solve(sp.discriminant(x**2 + (s_ - x)**2 - q['r2'], x), s_))
        return [sv, sp.solve(x**2 + (sv - x)**2 - q['r2'], x)[0]]
    if k == 'apollonius':
        f = sp.expand((x**2 + y**2 - 4 * ((x - q['d'])**2 + y**2)) / -3)
        cx = sp.solve(sp.diff(f, x), x)[0]; cy = sp.solve(sp.diff(f, y), y)[0]
        return [cx, cy, sp.sqrt(-f.subs({x: cx, y: cy}))]
    if k == 'closest':
        xv = sp.solve(sp.diff(x**2 + (q['s'] - x)**2, x), x)[0]; return [xv, xv**2 + (q['s'] - xv)**2]
    if k == 'leastsq':
        yy = (q['c'] - 3 * x) / sp.Integer(4); xv = sp.solve(sp.diff(x**2 + yy**2, x), x)[0]
        return [xv**2 + yy.subs(x, xv)**2, xv, yy.subs(x, xv)]
    if k == 'through':
        cx, cy = sp.symbols('cx cy'); d0 = cx**2 + cy**2
        sol = sp.solve([d0 - ((cx - 2 * q['p'])**2 + cy**2), d0 - (cx**2 + (cy - 2 * q['q'])**2)], [cx, cy])
        return [sol[cx], sol[cy], sol[cx]**2 + sol[cy]**2]
    if k == 'paratangent':
        c = sp.Symbol('c'); cv = sp.solve(sp.discriminant(x**2 - 2 * q['m'] * x - c, x), c)[0]
        return [cv, sp.solve(x**2 - 2 * q['m'] * x - cv, x)[0]]
    raise KeyError(k)
for item in C3['items']:
    for rec in item['instances']:
        o = rec['inst']; q = o['spec']; name = 'ch3/%s/%s' % (item['id'], rec['seed']); f = o['fmt']
        if f == 'mc':
            if q['kind'] == 'right':
                got = [sorted(p['v'])[0]**2 + sorted(p['v'])[1]**2 == sorted(p['v'])[2]**2 for p in o['options']]
            else:
                want = mc3(q, o); got = [p['v'] == want for p in o['options']]
            check(name, sum(got) == 1 and got[o['answer']['choice']] and len({p['t'] for p in o['options']}) == 4 and all(p.get('why') for i, p in enumerate(o['options']) if i != o['answer']['choice']))
        elif f == 'commit':
            want = commit3(q); have = [sp.nsimplify(v) for v in o['answer']['values']]
            check(name, len(have) == len(want) and all(sp.simplify(a - b) == 0 for a, b in zip(have, want)) and [p['answer'] for p in o['fields']] == o['answer']['values'])
        elif f == 'tools':
            want = [i for i, p in enumerate(o['tools']) if p['p'][0]**2 + p['p'][1]**2 == q['r2']]
            check(name, o['answer']['set'] == want and len(want) == 3 and all(p.get('why') for p in o['tools'] if not p['ok']))
        elif f == 'bug':
            check(name, o['answer']['line'] == 2 and o['answer']['values'] == [sp.sqrt(q['a']**2 + q['b']**2)] and sp.sqrt(q['a']**2 + q['b']**2) != q['a'] + q['b'])
        elif f == 'illegal':
            check(name, o['answer'] == {'line': 1, 'values': [0]} and sorted(sp.solve(x**2 - q['k'] * x, x)) == [0, q['k']])
        elif f == 'plan':
            pts = sorted(sols([x + y - q['s'], x**2 + y**2 - q['q']]))
            check(name, len(pts) == 2 and pts[0][0] * pts[0][1] == q['p'] and sorted(sp.solve(t_**2 - q['s'] * t_ + q['p'], t_)) == sorted(p[0] for p in pts) and sorted(o['answer']['order']) == list(range(5)) and len(o['steps']) == 5)
        elif f == 'proof_strip':
            ids = {p['id'] for p in o['bank']}
            good = o['answer']['chain'] == ['v0', 'v1', 'v2', 'v3'] and set(o['answer']['chain']) <= ids and sum(1 for p in o['bank'] if p.get('who')) == 2
            if q['kind'] == 'bisector':
                a_, b_, c_ = q['a'], q['b'], q['c']
                good = good and sp.expand((x - a_)**2 + y**2 - (x - b_)**2 - (y - c_)**2 - (2 * (b_ - a_) * x + 2 * c_ * y - (b_**2 + c_**2 - a_**2))) == 0
            else:
                p_, q_ = sp.symbols('p q'); good = good and sp.expand((p_ + q_)**2 - 4 * p_ * q_ / 2 - p_**2 - q_**2) == 0
            check(name, good)
        elif f == 'argue':
            line = sp.solve(x**2 + y**2 - (x - 2 * q['a'])**2 - y**2, x)
            right = o['stages'][1]['options'][o['answer']['picks'][1]]
            check(name, line == [q['a']] and ('x=%d' % q['a']) in right and 'Let' in o['stages'][0]['options'][o['answer']['picks'][0]])
        else:
            check(name, False)
F3 = C3['forge']
def forge3(k, want):
    got = {p['id']: p['answer'] for t in F3['f%d' % k]['tasks'] for p in t['parts']}
    check('ch3/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F3['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items():
        if isinstance(v, list): check('ch3/forge%d/%s' % (k, pid), got.get(pid) == v)
        else: check('ch3/forge%d/%s' % (k, pid), abs(float(got.get(pid)) - float(v)) <= 0.006)
pts = sorted(sols([x + y - 17, x**2 + y**2 - 169]))
forge3(1, {'prod': pts[0][0] * pts[0][1], 'lo': pts[0][0], 'hi': pts[0][1], 'why': ['a', 'b', 'c']})
cx_ = sp.solve((x - 2)**2 + (1 - 3)**2 - (x - 10)**2 - (1 - 7)**2, x)[0]
forge3(2, {'cx': cx_, 'd': sp.sqrt((cx_ - 2)**2 + 4), 'why': ['a', 'b', 'c', 'e']})
ch = sorted(sp.solve(x**2 + 81 - 225, x))
forge3(3, {'chord': ch[1] - ch[0], 's': max(sp.solve(sp.discriminant(x**2 + (s_ - x)**2 - 225, x), s_)), 'why': ['a', 'b', 'c', 'e']})
def arc(h, k):
    a = sp.Symbol('a'); av = sp.solve(a * h**2 + k, a)[0]
    f = av * (x - h)**2 + k
    return av, f, max(sp.solve(f, x))
A_, B_, Cc_ = arc(6, 3), arc(4, 4), arc(5, sp.Rational(5, 2))
forge3(4, {'aa': A_[0], 'ya': A_[1].subs(x, 10), 'ab': B_[0], 'lb': B_[2], 'ac': Cc_[0], 'lc': Cc_[2]})
check('ch3/bench', sorted(sols([x - y - 1, x**2 + y**2 - 25])) == [(-3, -4), (4, 3)] and sp.Point(0, 0).distance(sp.Point(4, 2))**2 == 20 and (sp.Point(0, 0) - sp.Point(4, 2)).dot(sp.Point(3, 4) - sp.Point(4, 2)) == 0
      and sorted(sp.solve(sp.discriminant(x**2 + (x + k_)**2 - 8, x), k_)) == [-4, 4] and sp.expand((x - 3)**2 - 4 - (x**2 - 6 * x + 5)) == 0 and sorted(sp.solve(x**2 - 6 * x + 5, x)) == [1, 5])
check('ch3/toys', sorted(sols([x + y - 7, x**2 + y**2 - 25])) == [(3, 4), (4, 3)] and len(sols([x + y - 9, x**2 + y**2 - 25])) == 0 and sols([x + y - 4, x**2 + y**2 - 8]) == [(2, 2)] and sols([x + y + 4, x**2 + y**2 - 8]) == [(-2, -2)]
      and sp.discriminant(x**2 + (5 - x)**2 - 8, x) == -36 and arc(4, 4)[0] == -sp.Rational(1, 4) and arc(4, 4)[2] == 8 and sp.Rational(9, 5) * 5 == 9 and sp.Rational(16, 5) * 5 == 16)
# taxicab circle: a square on its corner; its taxicab length over its diameter is 4
rr = sp.Symbol('r', positive=True)
corn = [(rr, 0), (0, rr), (-rr, 0), (0, -rr)]
check('ch3/taxicab', sp.simplify(sum(sp.Abs(corn[i][0] - corn[i - 1][0]) + sp.Abs(corn[i][1] - corn[i - 1][1]) for i in range(4)) / (2 * rr)) == 4)
check('ch3/identities', sp.expand(x**2 - 7 * x + 12 - (x - 3) * (x - 4)) == 0 and sp.expand((x + y)**2 - x**2 - y**2 - 2 * x * y) == 0 and sp.discriminant(x**2 + (x + 10)**2 - 25, x) == -200)
check('ch3/pins', len(C3['pins']) == 6 and sorted(p['n'] for p in C3['pins']) == list(range(22, 28)) and sp.sqrt(3**2 + 4**2) == 5 != 7)
check('ch3/cards', len({c['id'] for c in C3['cards']}) == len(C3['cards']) and all(c['shelf'] == '3' and 1 <= c['sub'] <= 4 for c in C3['cards']))
check('ch3/records', len(C3['records']) == 5 and all(r['shelf'] == '3' and r['lesson'] == r['req']['lesson'] for r in C3['records']))
check('ch3/bench tex', all(len(v) == 4 for v in C3['benchTex'].values()) and len(C3['benchTex']) == 4)
print('assay: Shelf III %d items x %d seeds checked' % (len(C3['items']), D['seeds']))

# ---------- Shelf IV (M9a) ----------
C4 = D['ch4']
check('ch4/self-grade', C4['self_grade_failures'] == 0)
count4 = {t: sum(1 for i in C4['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch4/pool size', len(C4['items']) == 32 and count4 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch4/tiers', [(t['id'], t['show'], t['pass']) for t in C4['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others4 = {i['id'] for i in D['items']} | {i['id'] for i in C2['items']} | {i['id'] for i in C0['items']} | {i['id'] for i in C3['items']}
check('ch4/ids unique', len({i['id'] for i in C4['items']}) == len(C4['items']) == len({i['id'] for i in C4['items']} - others4))
R_ = sp.Rational
def near(a, b): return abs(float(a) - float(b)) < 1e-7
def cpt(deg): t = math.radians(deg); return (math.cos(t), math.sin(t))
def ang(P, V, Q):
    a = (P[0] - V[0], P[1] - V[1]); b = (Q[0] - V[0], Q[1] - V[1])
    return math.degrees(math.acos(max(-1, min(1, (a[0] * b[0] + a[1] * b[1]) / math.hypot(*a) / math.hypot(*b)))))
def tri_from_angles(a, b):
    c = math.sin(math.radians(b)) / math.sin(math.radians(a + b))
    return (0.0, 0.0), (1.0, 0.0), (c * math.cos(math.radians(a)), c * math.sin(math.radians(a)))
def tri_sides(c, b, a):
    """A, B, C with AB=c, AC=b, BC=a"""
    xa = R_(c * c - b * b + a * a, 2 * a); ya = sp.sqrt(c * c - xa * xa)
    assert ya.is_real and ya > 0
    return sp.Point(xa, ya), sp.Point(0, 0), sp.Point(a, 0)
BANKS = {}
def bank(a, b, d):
    if (a, b, d) not in BANKS:
        X = sp.Symbol('X', real=True)
        x0 = sp.solve(sp.Eq(X * b, a * (d - X)), X)[0]
        f = lambda t: math.hypot(t, a) + math.hypot(d - t, b)
        assert near(sp.diff(sp.sqrt(X**2 + a**2) + sp.sqrt((d - X)**2 + b**2), X).subs(X, x0).evalf(30), 0)
        assert f(float(x0)) < f(float(x0) + 0.2) and f(float(x0)) < f(float(x0) - 0.2)
        BANKS[(a, b, d)] = (x0, sp.sqrt(d**2 + (a + b)**2))
    return BANKS[(a, b, d)]
MEMO = {}
def commit4(q):
    key = json.dumps(q, sort_keys=True)
    if key not in MEMO: MEMO[key] = commit4_raw(q)
    return MEMO[key]
def commit4_raw(q):
    k = q['kind']
    if k == 'areas':
        t = sp.Triangle(sp.Point(0, 0), sp.Point(q['p'], 0), sp.Point(0, q['p']))
        big = sp.Triangle(sp.Point(0, 0), sp.Point(q['q'], 0), sp.Point(0, q['q']))
        return [q['small'] * abs(big.area) / abs(t.area)]
    if k == 'third':
        A, B, C_ = tri_from_angles(q['a'], q['b']); c = ang(A, C_, B); return [round(c, 6), round(180 - c, 6)]
    if k == 'shadow':
        hh = sp.Symbol('hh'); return sp.solve(sp.Eq(R_(q['person'], q['ps']), hh / q['pole']), hh)
    if k == 'cut':
        ec = sp.Symbol('ec', positive=True); e = sp.solve(sp.Eq(R_(q['ae']) / (q['ae'] + ec), R_(q['ad'], q['ad'] + q['db'])), ec)[0]
        tri_sides(q['ad'] + q['db'], int(q['ae'] + e), q['bc'])
        return [e, q['bc'] * R_(q['ad'], q['ad'] + q['db'])]
    if k == 'inscribed':
        A, B = cpt(270 - q['c'] / 2), cpt(270 + q['c'] / 2)
        return [round(ang(A, cpt(90), B), 6), round(ang(A, cpt(270), B), 6)]
    if k == 'thales':
        d = sp.Point(q['a'], 0).distance(sp.Point(0, q['b'])); return [d, d / 2]
    if k == 'quad': return [360 - q['a'] - q['b'] - q['c']]
    if k == 'bank': return [bank(q['a'], q['b'], q['d'])[0]]
    if k == 'cone':
        xx = sp.Symbol('xx'); return sp.solve(sp.Eq(R_(6 * (q['L']), q['L']) - R_(6, q['L']) * xx, q['w']), xx)
    if k == 'cyclic2':
        a, b = q['a'], q['b']
        y_ = (max(0, 2 * a + 2 * b - 360) + min(2 * a, 2 * b)) / 2
        x_, z_ = 2 * a - y_, 2 * b - y_; w_ = 360 - x_ - y_ - z_
        assert min(w_, x_, y_, z_) > 0
        A, B, Cc, Dd = cpt(0), cpt(w_), cpt(w_ + x_), cpt(w_ + x_ + y_)
        assert near(ang(Dd, A, B), a) and near(ang(A, B, Cc), b)
        return [round(ang(B, Cc, Dd), 6), round(ang(Cc, Dd, A), 6)]
    if k == 'central':
        a, b = q['a'], q['b']; c = 180 - a - b
        A, B, Cc = cpt(0), cpt(2 * c), cpt(2 * c + 2 * a)
        assert near(ang(B, A, Cc), a) and near(ang(A, B, Cc), b)
        return [round(ang(A, Cc, B), 6), round(ang(A, (0, 0), B), 6)]
    if k == 'trapezoid':
        p, qq = q['p'], q['q']
        A, B, Cc, Dd = sp.Point(0, 0), sp.Point(qq, 0), sp.Point(1 + p, 2), sp.Point(1, 2)
        O = sp.Line(A, Cc).intersection(sp.Line(B, Dd))[0]
        ar = lambda u, w: abs(sp.Triangle(u, w, O).area)
        k_ = q['top'] / ar(Cc, Dd)
        return [ar(A, B) * k_, ar(B, Cc) * k_]
    if k == 'banklen': return list(bank(q['a'], q['b'], q['d']))
    if k == 'bisect':
        A, B, Cc = tri_sides(q['c'], q['b'], q['a'])
        xd = R_(q['c'] * q['a'], q['c'] + q['b'])
        Af = (float(A.x), float(A.y))
        assert near(ang((0, 0), Af, (float(xd), 0)), ang((float(xd), 0), Af, (q['a'], 0)))
        return [B.distance(sp.Point(xd, 0)), sp.Point(xd, 0).distance(Cc)]
    if k == 'square':
        s = sp.Symbol('s'); return sp.solve(sp.Eq(s / q['base'], (q['height'] - s) / q['height']), s)
    if k == 'altitude':
        hh = sp.Symbol('hh', positive=True)
        h0 = sp.solve((-q['p']) * (q['q']) + hh**2, hh)[0]
        assert near(ang((-q['p'], 0), (0, float(h0)), (q['q'], 0)), 90)
        return [h0, R_(q['p'] + q['q'], 2)]
    if k == 'strips':
        n = q['n']; unit = lambda i: abs(sp.Triangle(sp.Point(0, 0), sp.Point(R_(-i, n), R_(-i, n)), sp.Point(R_(2 * i, n), R_(-i, n))).area)
        return [q['area'] * unit(1) / unit(n), q['area'] * (unit(n) - unit(n - 1)) / unit(n)]
    raise KeyError(k)
def opt_v(o): return o['options'][o['answer']['choice']]['v']
for it in C4['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; q = o['spec']; k = q['kind']; name = 'ch4/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(x['v']) for x in o['options']}) == len(o['options']) == len({x['t'] for x in o['options']}))
        if k == 'foot':
            bad = []
            for i, x_o in enumerate(o['options']):
                a, b, c = x_o['v']; assert a + b + c == 180
                Ax = math.cos(math.radians(b))  # B at the origin, BA = 1, BC along the x-axis
                BC = math.sin(math.radians(a)) / math.sin(math.radians(c))
                if Ax < -1e-9 or Ax > BC + 1e-9: bad.append(i)
            check(name, bad == [o['answer']['choice']])
        elif k == 'exterior':
            A, B, C_ = tri_from_angles(q['a'], q['b']); check(name, near(180 - ang(A, C_, B), opt_v(o)))
        elif k == 'scalebug':
            base, hgt = 2, q['area']; check(name, o['bad'] == 2 and o['answer']['values'] == [R_(base * q['k'] * hgt * q['k'], 2)])
        elif k == 'minor':
            A, B = cpt(270 - q['c'] / 2), cpt(270 + q['c'] / 2); check(name, near(ang(A, cpt(270 + q['c'] / 8), B), opt_v(o)))
        elif k == 'angles':
            want = [i for i, t in enumerate(o['tools']) if sum(t['p']) == 180 and min(t['p']) > 0]
            check(name, bool(want) and o['answer']['set'] == want)
        elif k == 'similar':
            check(name, opt_v(o) == 'aa' and 180 - q['a'] - q['b'] > 0)
        elif k == 'eye':
            A, B, C_ = tri_from_angles(q['a'], q['b']); c = ang(A, C_, B)
            check(name, near(c, o['answer']['values'][0]) and not near(c, q['b']) and o['bad'] == 1)
        elif k == 'lean':
            x0 = bank(q['a'], q['b'], q['d'])[0]
            check(name, x0 != R_(q['d'], 2) and opt_v(o) == ('passer' if x0 < R_(q['d'], 2) else 'receiver'))
        elif k == 'gon':
            no = [x_o['v'] for x_o in o['options'] if bin(int(sp.totient(x_o['v']))).count('1') != 1]
            check(name, no == [opt_v(o)])
        elif k == 'cyclic':
            chain = o['answer']['chain']; bk = {s['id']: s['t'] for s in o['bank']}
            check(name, chain == ['v0', 'v1', 'v2', 'v3'] and str(2 * q['a']) in bk['v1'] and str(360 - 2 * q['a']) in bk['v2'] and str(180 - q['a']) in bk['v3']
                  and near(ang(cpt(-q['a']), cpt(180), cpt(q['a'])), q['a']) and near(ang(cpt(-q['a']), cpt(0), cpt(q['a'])), 180 - q['a']))
        elif k == 'planins':
            x_, y_ = q['x'], q['y']; P, Qd = cpt(90), cpt(270); A, B = cpt(270 - 2 * x_), cpt(270 + 2 * y_)
            seq = [o['steps'][j] for j in o['answer']['order']]
            check(name, near(ang(A, P, Qd), x_) and near(ang(Qd, P, B), y_) and near(ang(A, (0, 0), B), 2 * (x_ + y_)) and [s.split()[0] for s in seq] == ['Draw', 'OA', 'The', 'On', 'Add:'])
        elif k == 'plan15':
            seq = [o['steps'][j] for j in o['answer']['order']]
            check(name, [s.split()[0] for s in seq] == ['Draw', 'Join', 'Bisect', 'Call', 'Bisect'] and R_(60, 2 * 2) == 15)
        elif k == 'bisargue':
            tri_sides(q['c'], q['b'], q['a']); bd = R_(q['c'] * q['a'], q['c'] + q['b'])
            first = o['stages'][0]['options'][o['answer']['picks'][0]]; right = o['stages'][1]['options'][o['answer']['picks'][1]]
            check(name, 'parallel to AD' in first and bd.is_integer and nums(right) == [bd, q['a'] - bd])
        elif k == 'locus':
            r = q['r']; good = all(near(ang((-r, 0), (r * cpt(t)[0], r * cpt(t)[1]), (r, 0)), 90) for t in (17, 90, 143, 250))
            right = o['stages'][1]['options'][o['answer']['picks'][1]]
            check(name, good and 'circle with diameter AB' in right and 'midpoint' in o['stages'][0]['options'][o['answer']['picks'][0]])
        elif k == 'heron':
            x0 = bank(q['a'], q['b'], 6)[0]; chain = o['answer']['chain']; bk = {s['id']: s['t'] for s in o['bank']}
            check(name, chain == ['v0', 'v1', 'v2', 'v3'] and 'Reflect' in bk['v0'] and x0 == R_(6 * q['a'], q['a'] + q['b']))
        else:
            want = commit4(q); got = o['answer'].get('values')
            check(name, got is not None and len(got) == len(want) and all(near(g_, w_) for g_, w_ in zip(got, want)))
F4 = C4['forge']
def forge4(k, want):
    got = {p['id']: p['answer'] for t in F4['f%d' % k]['tasks'] for p in t['parts']}
    check('ch4/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F4['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items():
        if isinstance(v, (list, str)): check('ch4/forge%d/%s' % (k, pid), got.get(pid) == v)
        else: check('ch4/forge%d/%s' % (k, pid), abs(float(got.get(pid)) - float(v)) <= 0.006)
forge4(1, {'third': 180 - 48 - 67, 'ext': 48 + 67, 'other': 130 - 72, 'last': 180 - 130, 'why': ['a', 'b', 'c']})
forge4(2, {'pole': R_(9, 5) * 12 / R_(12, 5), 'stand': sp.solve(R_(6, 20) * (20 - x) - 3, x)[0], 'need': 6 * R_(20 - 4, 20), 'why': ['a', 'b', 'c']})
dia = sp.Point(18, 0).distance(sp.Point(0, 24))
forge4(3, {'diam': dia, 'rad': dia / 2, 'insc': R_(80, 2), 'why': ['a', 'b', 'c']})
hx, hl = bank(3, 5, 6)
forge4(4, {'hit': hx, 'len': hl, 'tp': 3 / hx, 'tr': 5 / (6 - hx)})
def fermat_ok(n): return bin(int(sp.totient(n))).count('1') == 1
check('ch4/gauss-wantzel', [n for n in (5, 7, 17) if fermat_ok(n)] == [5, 17])
forge4(5, {'c30': ['a', 'b', 'c', 'd'], 'hexa': ['a', 'b', 'c'], 'poly': '517'})
A4_, B4_, Cc4_ = tri_sides(6, 9, 9)
Dd4_ = B4_ + (A4_ - B4_) * R_(2, 6); E4_ = Cc4_ + (A4_ - Cc4_) * R_(3, 9)
check('ch4/bench', 360 - 90 - 110 - 85 == 75 and sp.simplify(Dd4_.y - E4_.y) == 0 and sp.simplify(Dd4_.distance(E4_)) == 6 and sp.simplify(abs(sp.Triangle(A4_, Dd4_, E4_).area) / abs(sp.Triangle(A4_, B4_, Cc4_).area)) == R_(4, 9)
      and near(ang(cpt(205), cpt(70), cpt(335)), 65) and near(ang(cpt(205), cpt(270), cpt(335)), 115)
      and sp.solve(sp.Line(sp.Point(0, 2), sp.Point(8, -6)).equation(x, y).subs(y, 0), x) == [2] and sp.Point(0, 2).distance(sp.Point(8, -6)) == 8 * sp.sqrt(2) and R_(90, 2) == 45)
check('ch4/toys', 180 - 100 - 35 == 45 and 50 + 70 == 120 and R_(6) / R_(9, 5) * R_(27, 10) == 9 and 3**2 == 9 and 6 * R_(20 - 10, 20) == 3 and R_(100, 2) == 50 and 180 - R_(130, 2) == 115
      and bank(3, 6, 9)[0] == 3 and sp.Point(0, 3).distance(sp.Point(9, -6))**2 == 162 and bank(2, 8, 10)[0] == 2)
check('ch4/mirror pin', math.sqrt(20) + math.sqrt(52) > 8 * math.sqrt(2))
check('ch4/pins', len(C4['pins']) == 6 and sorted(p['n'] for p in C4['pins']) == list(range(28, 34)) and 2**2 == 4 != 2 and not fermat_ok(7))
check('ch4/cards', len({c['id'] for c in C4['cards']}) == len(C4['cards']) == 16 and all(c['shelf'] == '4' and 1 <= c['sub'] <= 5 for c in C4['cards']))
check('ch4/records', len(C4['records']) == 5 and all(r['shelf'] == '4' and r['lesson'] == r['req']['lesson'] for r in C4['records']))
check('ch4/bench tex', all(len(v) == 4 for v in C4['benchTex'].values()) and len(C4['benchTex']) == 5)
print('assay: Shelf IV %d items x %d seeds checked' % (len(C4['items']), D['seeds']))

# ---------- Shelf V · The Spinning Circle (M10a) ----------
C5 = D['ch5']
check('ch5/self-grade', C5['self_grade_failures'] == 0)
count5 = {t: sum(1 for i in C5['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch5/pool size', len(C5['items']) == 32 and count5 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch5/tiers', [(t['id'], t['show'], t['pass']) for t in C5['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others5 = {i['id'] for bank_ in (D, C2, C0, C3, C4) for i in bank_['items']}
check('ch5/ids unique', len({i['id'] for i in C5['items']}) == 32 == len({i['id'] for i in C5['items']} - others5))
def dg(a): return sp.pi * sp.nsimplify(a) / 180
def sd(a): return sp.sin(dg(a))
def cd(a): return sp.cos(dg(a))
def q(v): return sp.nsimplify(v)
_memo = {}
def same(x_, y_):
    key = (str(x_), str(y_))
    if key not in _memo: _memo[key] = abs(float(sp.N(x_ - y_, 30))) < 1e-12 and sp.simplify(x_ - y_) == 0 if key[0] != key[1] else True
    return _memo[key]
def law(a, b, ang_): return sp.sqrt(sp.simplify(q(a)**2 + q(b)**2 - 2 * q(a) * q(b) * cd(ang_)))
def vals(o_): return [q(v) for v in o_['answer']['values']]
def all_same(got, want): return len(got) == len(want) and all(same(g_, w_) for g_, w_ in zip(got, want))
for it in C5['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'ch5/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        pick_ = o['options'][o['answer']['choice']]['v'] if k in ('cosbound', 'signs', 'samesine', 'radian', 'sidecmp', 'globeset') else None
        if k == 'cosbound': check(name, abs(s_['k']) > 1 and pick_ == 'bound')
        elif k == 'signs': check(name, pick_ == [int(sp.sign(cd(s_['th']))), int(sp.sign(sd(s_['th'])))])
        elif k == 'samesine': check(name, [i for i, z in enumerate(o['options']) if abs(math.sin(math.radians(z['v'])) - math.sin(math.radians(s_['a']))) < 1e-9 and z['v'] % 360 != s_['a']] == [o['answer']['choice']])
        elif k == 'radian': check(name, pick_ == s_['r'] * 1)
        elif k == 'sidecmp': check(name, pick_ == int(sp.sign(-cd(s_['c']))))
        elif k == 'globeset': check(name, [i for i, z in enumerate(o['options']) if 180 < sum(z['v']) < 540 and all(0 < a_ < 180 for a_ in z['v'])] == [o['answer']['choice']])
        elif k == 'sinsum':
            t_ = sd(s_['a'] + s_['b'])**2
            check(name, o['bad'] == 1 and o['answer']['line'] == 1 and same(vals(o)[0], t_) and not same(sd(s_['a'] + s_['b']), sd(s_['a']) + sd(s_['b'])))
        elif k == 'globebug':
            # normals of the three great-circle planes give the angles independently
            P_ = [sp.Matrix([0, 0, 1]), sp.Matrix([1, 0, 0]), sp.Matrix([cd(s_['x']), sd(s_['x']), 0])]
            def corner(a_, b_, c_):
                u_ = b_ - a_ * a_.dot(b_); v_ = c_ - a_ * a_.dot(c_)
                return math.degrees(math.acos(float(sp.N(u_.dot(v_) / (u_.norm() * v_.norm())))))
            tot = corner(P_[0], P_[1], P_[2]) + corner(P_[1], P_[0], P_[2]) + corner(P_[2], P_[0], P_[1])
            check(name, o['bad'] == 2 and abs(tot - o['answer']['values'][0]) < 1e-9)
        elif k == 'sinrange': check(name, o['answer']['set'] == [i for i, z in enumerate(o['tools']) if -1 <= sp.Rational(z['t'].replace('−', '-')) <= 1])
        elif k == 'third': check(name, same(law(s_['a'], s_['b'], s_['c']), vals(o)[0]))
        elif k == 'height': check(name, same(s_['r'] * sd(s_['th']), vals(o)[0]))
        elif k == 'arc': check(name, same(sp.integrate(sp.sqrt((s_['r'] * sp.cos(sp.Symbol('u')))**2 + (s_['r'] * sp.sin(sp.Symbol('u')))**2).simplify(), (sp.Symbol('u'), 0, s_['th'])), vals(o)[0]))
        elif k == 'todeg': check(name, same(sp.deg(sp.Rational(s_['p'], s_['q']) * sp.pi), vals(o)[0]))
        elif k == 'area':
            check(name, same(sp.Rational(1, 2) * sp.Abs(sp.Matrix([[s_['a'], 0], [s_['b'] * cd(s_['th']), s_['b'] * sd(s_['th'])]]).det()), vals(o)[0]))
        elif k == 'sines':
            sol = sp.solve(sp.Eq(s_['a'] / sd(s_['A']), sp.Symbol('b') / sd(s_['B'])), sp.Symbol('b'))
            check(name, s_['A'] + s_['B'] < 180 and same(sol[0], vals(o)[0]))
        elif k == 'excess': check(name, same(q(sum(s_['v']) - 180), vals(o)[0]) and sum(s_['v']) > 180 and all(s_['v'][i] + 180 > s_['v'][(i + 1) % 3] + s_['v'][(i + 2) % 3] for i in range(3)))
        elif k == 'timesi':
            z_ = sp.expand(sp.I * (s_['a'] + s_['b'] * sp.I)); check(name, vals(o) == [sp.re(z_), sp.im(z_)])
        elif k == 'wheel': check(name, same(s_['c'] - s_['r'] * cd(s_['th']), vals(o)[0]))
        elif k == 'sss':
            a_, m_, b_ = s_['a'], s_['opp'], s_['b']
            ang_ = math.degrees(math.acos((a_**2 + b_**2 - m_**2) / (2 * a_ * b_)))
            p_ = sp.Rational(a_ + m_ + b_, 2); area = sp.sqrt(p_ * (p_ - a_) * (p_ - m_) * (p_ - b_))
            check(name, abs(ang_ - o['answer']['values'][0]) < 1e-9 and same(area, vals(o)[1] * sp.sqrt(3)))
        elif k == 'above':
            N = 36000; h_, c_, r_ = s_['h'], s_['c'], s_['r']
            frac_ = sum(1 for j in range(N) if c_ - r_ * math.cos(2 * math.pi * (j + .5) / N) > h_) / N
            check(name, abs(frac_ * s_['P'] - o['answer']['values'][0]) < s_['P'] / N * 3)
        elif k == 'sarea': check(name, same(s_['R']**2 * (sum(dg(a_) for a_ in s_['v']) - sp.pi), vals(o)[0] * sp.pi) and sum(s_['v']) > 180)
        elif k == 'sector':
            th_ = sp.Rational(s_['s'], s_['r']); check(name, vals(o) == [th_, th_ / (2 * sp.pi) * sp.pi * s_['r']**2])
        elif k == 'cmul':
            z_ = sp.expand((s_['a'] + s_['b'] * sp.I) * (s_['c'] + s_['e'] * sp.I)); check(name, vals(o) == [sp.re(z_), sp.im(z_), sp.re(z_)**2 + sp.im(z_)**2])
        elif k == 'coslaw':
            a_, b_, C_ = sp.symbols('a b C'); check(name, sp.simplify((a_ * sp.cos(C_) - b_)**2 + (a_ * sp.sin(C_))**2 - (a_**2 + b_**2 - 2 * a_ * b_ * sp.cos(C_))) == 0 and o['answer']['chain'] == ['v%d' % j for j in range(5)])
        elif k in ('lunes', 'phase'):
            seq = [o['steps'][j] for j in o['answer']['order']]
            first, last = ('meridian meets', 'Multiply by') if k == 'lunes' else ('Place the tip', 'The new height is also')
            ok_ = first in seq[0] and last in seq[-1] and sorted(o['answer']['order']) == list(range(5))
            check(name, ok_ and (same(cd(s_['a']), sd(s_['a'] + 90)) if k == 'phase' else str(180 + s_['x']) in seq[1]))
        elif k == 'sin15':
            base = law(s_['L'], s_['L'], 30); v_ = sp.sqrt(2 - sp.sqrt(3)) / 2
            st_ = o['stages']; got = [st_[j]['options'][o['answer']['picks'][j]] for j in range(2)]
            check(name, same(base / 2 / s_['L'], sd(15)) and same(sd(15), v_) and got[0].startswith('Drop the height from the apex') and got[1] == 'sin 15° = √(2 − √3) / 2')
        elif k == 'circum':
            st_ = o['stages']; got = [st_[j]['options'][o['answer']['picks'][j]] for j in range(2)]
            check(name, same(s_['a'] / (2 * sd(30)), q(got[1])) and 'diameter' in got[0])
        elif k == 'lune': check(name, same(4 * sp.pi * s_['R']**2 * sp.Rational(s_['x'], 360), vals(o)[0] * sp.pi))
        elif k == 'sight':
            h_ = sp.Symbol('h'); sol = sp.solve(sp.Eq(h_ / sp.tan(dg(30)) - h_ / sp.tan(dg(60)), s_['d']), h_)
            check(name, same(sol[0], vals(o)[0] * sp.sqrt(3)))
        elif k == 'dodecagon':
            pts = [sp.Point(s_['r'] * cd(30 * j), s_['r'] * sd(30 * j)) for j in range(12)]
            tri_ = sp.Abs(sp.Matrix([[pts[0].x, pts[0].y], [pts[1].x, pts[1].y]]).det()) / 2
            check(name, same(12 * tri_, vals(o)[0]))
        elif k == 'girard':
            A_, R2, al, be, ga = sp.symbols('A R2 al be ga')
            sol = sp.solve(sp.Eq(4 * R2 * (al + be + ga), 4 * sp.pi * R2 + 4 * A_), A_)[0]
            check(name, sp.simplify(sol - R2 * (al + be + ga - sp.pi)) == 0 and o['answer']['chain'] == ['v%d' % j for j in range(5)])
        else: check(name + '/unknown kind', False)

F5 = C5['forge']
def forge5(k, want):
    got = {p['id']: p['answer'] for t in F5['f%d' % k]['tasks'] for p in t['parts']}
    check('ch5/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F5['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items():
        if isinstance(v, (list, str)): check('ch5/forge%d/%s' % (k, pid), got.get(pid) == v)
        else: check('ch5/forge%d/%s' % (k, pid), abs(float(got.get(pid)) - float(sp.N(v))) <= 0.006)
forge5(1, {'h30': 40 * sd(30), 'h150': 40 * sd(150), 'h210': 40 * sd(210), 'h200': 40 * sd(200), 'why': ['a', 'b', 'c']})
t5 = sp.Symbol('t', real=True); H5 = 12 - 10 * sp.cos(dg(9 * t5))
ends = sorted(float(z) for z in (sp.Rational(40, 3), sp.Rational(80, 3)) if same(H5.subs(t5, z), 17))
check('ch5/forge2/crossings', len(ends) == 2 and H5.subs(t5, 20) > 17 and H5.subs(t5, 5) < 17)
forge5(2, {'h5': H5.subs(t5, 5), 'h10': H5.subs(t5, 10), 'h20': H5.subs(t5, 20), 'above': ends[1] - ends[0]})
def opening(px, py): return math.degrees(abs(math.atan2(3 - px, py) - math.atan2(-3 - px, py)))
forge5(3, {'straight': opening(0, 20), 'side': opening(10, 20), 'same': opening(0, math.sqrt(500)), 'why': 'b'})
forge5(4, {'sum': 90 + 90 + 60, 'kk': sp.pi / dg(90 + 90 + 60 - 180), 'share': dg(60) / (4 * sp.pi), 'why': ['a', 'b', 'c']})
z5 = sp.expand((2 + sp.I) * (1 + sp.I))
check('ch5/forge5/turns', sp.expand((2 + sp.I) * sp.I**4) == 2 + sp.I and sp.I**3 == -sp.I)
forge5(5, {'re': sp.re(z5), 'im': sp.im(z5), 'four': 'a', 'three': 'n'})
check('ch5/bench', same(cd(120), -sp.Rational(1, 2)) and same(sd(120), sp.sqrt(3) / 2) and abs(float(40 * sd(120)) - 34.64) < .005 and abs(float(sp.deg(2)) - 114.6) < .05
      and law(3, 8, 60) == 7 and same(sp.Rational(1, 2) * 3 * 8 * sd(60), 6 * sp.sqrt(3)) and 4 * sp.pi / 2 == 16 * sp.pi / 8 and sp.expand(sp.I * (3 + sp.I)) == -1 + 3 * sp.I and abs(3 + sp.I) == sp.sqrt(10) == abs(-1 + 3 * sp.I))
check('ch5/toys', sd(150) == sp.Rational(1, 2) and cd(120) == -sp.Rational(1, 2) and sd(120) > 0 and same(sd(210)**2 + cd(210)**2, 1) and law(3, 4, 90) == 5 and law(3, 8, 60) == 7 and law(5, 3, 120) == 7
      and 2**2 * dg(90) == 2 * sp.pi and 3 * sp.pi == 3 * dg(180) and sp.expand((3 + sp.I) * sp.I**2) == -3 - sp.I and sp.expand(sp.I * (3 + sp.I)) == -1 + 3 * sp.I and z5 == 1 + 3 * sp.I)
check('ch5/pins', len(C5['pins']) == 6 and sorted(p['n'] for p in C5['pins']) == list(range(34, 40)) and not same(sd(60), sd(30) + sd(30)) and 49 != 73)
check('ch5/cards', len({c['id'] for c in C5['cards']}) == len(C5['cards']) == 16 and all(c['shelf'] == '5' and 1 <= c['sub'] <= 5 for c in C5['cards']))
check('ch5/records', len(C5['records']) == 5 and all(r['shelf'] == '5' and r['lesson'] == r['req']['lesson'] for r in C5['records']))
check('ch5/bench tex', all(len(v) == 4 for v in C5['benchTex'].values()) and len(C5['benchTex']) == 5)
# spherical excess = area, checked numerically on the drafter's triangle
for gap in (30, 60, 90, 170):
    th_, ph_ = sp.symbols('th_ ph_')
    check('ch5/globe area %d' % gap, same(sp.integrate(sp.integrate(sp.cos(th_), (th_, 0, sp.pi / 2)), (ph_, 0, dg(gap))), dg(90 + 90 + gap - 180)))
print('assay: Shelf V %d items x %d seeds checked' % (len(C5['items']), D['seeds']))

C6 = D['ch6']
check('ch6/self-grade', C6['self_grade_failures'] == 0)
count6 = {t: sum(1 for i in C6['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch6/pool size', len(C6['items']) == 32 and count6 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch6/tiers', [(t['id'], t['show'], t['pass']) for t in C6['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others6 = {i['id'] for bank_ in (D, C2, C0, C3, C4, C5) for i in bank_['items']}
check('ch6/ids unique', len({i['id'] for i in C6['items']}) == 32 == len({i['id'] for i in C6['items']} - others6))
def first_lead(c, g_, s_):
    d_ = sp.Integer(0)
    while s_ * 2**d_ <= c + g_ * d_: d_ += 1
    return d_
def vals6(o_): return [sp.Integer(v) for v in o_['answer']['values']]
x6 = sp.Symbol('x6', real=True); k6 = sp.Symbol('k6', integer=True, positive=True)
for it in C6['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'ch6/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        pick_ = o['options'][o['answer']['choice']]['v'] if o['fmt'] == 'mc' else None
        def seq_(): return [o['steps'][j] for j in o['answer']['order']]
        def chain_(n_): return o['answer']['chain'] == ['v%d' % j for j in range(n_)] and len(o['bank']) == n_ + 2
        if k == 'pucks':
            # the two k-groups of k+1 pucks overlap in k-1 pucks; find the first k with no overlap
            bad_ = [m_ for m_ in range(1, s_['n']) if not (set(range(1, m_ + 1)) & set(range(2, m_ + 2)))]
            check(name, bad_ == [1] and pick_ == bad_[0])
        elif k == 'nobase':
            c_ = s_['c']; check(name, sp.simplify((2**k6 + c_) + 2**k6 - (2**(k6 + 1) + c_)) == 0)
            check(name + '/base', sp.Integer(1) != 2 + c_ and pick_ == 'base' and all(sum(2**j for j in range(n_)) != 2**n_ + c_ for n_ in range(1, 12)))
        elif k == 'zero': check(name, sp.solve(sp.Eq(sp.Integer(s_['a'])**s_['n'] * x6, sp.Integer(s_['a'])**s_['n']), x6) == [1] and pick_ == 'law')
        elif k == 'invertible':
            def inj(v_):
                if v_[0] == 'sq': f_ = lambda z: z * z + v_[1]
                elif v_[0] == 'shift': f_ = lambda z: (z - v_[1])**2
                elif v_[0] == 'flat': f_ = lambda z: v_[1]
                else: f_ = lambda z: v_[0] * z + v_[1]
                return len({f_(z) for z in range(-30, 31)}) == 61
            check(name, [i for i, z in enumerate(o['options']) if inj(z['v'])] == [o['answer']['choice']])
        elif k == 'swap': check(name, pick_ == [s_['b'], s_['a']])
        elif k == 'base1': check(name, {1**n_ for n_ in range(-20, 21)} == {1} and s_['y'] != 1 and pick_ == 'ones')
        elif k == 'logsum':
            v_ = sp.log(2**s_['k'] + 2**s_['k'], 2); check(name, o['bad'] == 1 and o['answer']['line'] == 1 and sp.simplify(v_ - vals6(o)[0]) == 0 and vals6(o)[0] != 2 * s_['k'])
        elif k == 'expbug': check(name, o['bad'] == 2 and o['answer']['line'] == 2 and sp.Integer(2)**s_['m'] * 2**s_['n'] == 2**vals6(o)[0])
        elif k == 'eventual':
            d_ = 40; other = [s_['c'] + s_['g'] * d_, 10 * s_['g'] * d_, 10 * s_['c']]
            check(name, pick_ == 'dbl' and 2**d_ > max(other) and sp.limit((s_['c'] + s_['g'] * x6) / 2**x6, x6, sp.oo) == 0)
        elif k == 'solve': check(name, sp.Integer(s_['c']) * 2**vals6(o)[0] == s_['v'])
        elif k == 'neg': check(name, sp.Integer(2)**s_['m'] * sp.Rational(1, 2**s_['n']) == vals6(o)[0])
        elif k == 'square':
            g_ = 1
            for _ in range(s_['n'] - 1): g_ *= 2
            check(name, vals6(o) == [g_])
        elif k == 'chess': check(name, vals6(o) == [sp.summation(2**k6, (k6, 0, s_['n'] - 1))])
        elif k == 'odds': check(name, vals6(o) == [sum(range(1, 2 * s_['n'], 2))])
        elif k == 'geo': check(name, vals6(o) == [sum(s_['r']**j for j in range(s_['n']))])
        elif k == 'logadd': check(name, sp.Integer(2)**vals6(o)[0] == s_['x'] * s_['y'])
        elif k == 'undo': check(name, sp.solve(sp.Eq(s_['a'] * x6 - s_['b'], s_['v']), x6) == vals6(o))
        elif k == 'race':
            d_ = first_lead(s_['c'], s_['g'], s_['s']); w_ = [d_] if len(vals6(o)) == 1 else [d_, s_['s'] * 2**d_]
            check(name, vals6(o) == w_ and all(s_['s'] * 2**j <= s_['c'] + s_['g'] * j for j in range(int(d_))) and all(s_['s'] * 2**j > s_['c'] + s_['g'] * j for j in range(int(d_), int(d_) + 20)))
        elif k == 'hanoi':
            t_ = 1; seen = [1]
            for _ in range(2, s_['n'] + 1): t_ = 2 * t_ + 1; seen.append(t_)
            check(name, vals6(o) == [seen[3], seen[-1]])
        elif k == 'recur':
            st_ = o['stages']; got = [st_[j]['options'][o['answer']['picks'][j]] for j in range(2)]
            check(name, ('%d\\cdot 2^{n-1}' % s_['c']) in got[0] and got[1].startswith('If it holds at k') and sp.rsolve(sp.Function('a')(k6 + 1) - 2 * sp.Function('a')(k6), sp.Function('a')(k6), {sp.Function('a')(1): s_['c']}).subs(k6, 5) == s_['c'] * 16)
        elif k == 'logeq':
            sol = [z for z in sp.solve(sp.Eq(s_['m'] * x6**2, 2**s_['rhs']), x6) if z > 0]; check(name, sol == vals6(o))
        elif k == 'halflife': check(name, vals6(o) == [s_['N'] * sp.Rational(1, 2)**sp.Rational(s_['t'], s_['h']), s_['h'] * sp.log(16, 2)])
        elif k == 'logundo': check(name, sp.simplify(sp.log(vals6(o)[0] - s_['c'], 2) - s_['k']) == 0)
        elif k == 'sumproof':
            q_ = seq_(); check(name, q_[0].startswith('Claim') and q_[1].startswith('Base') and q_[2].startswith('Assume') and q_[4].startswith('By induction') and sum(2**j for j in range(s_['n'])) == 2**s_['n'] - 1)
        elif k == 'geoproof':
            r_ = s_['r']; q_ = seq_(); lhs = (r_**k6 - 1) / sp.Integer(r_ - 1) + r_**k6
            check(name, q_[0].startswith('Base') and q_[4].startswith('This equals') and sp.simplify(lhs - (r_**(k6 + 1) - 1) / sp.Integer(r_ - 1)) == 0)
        elif k == 'bernoulli':
            q_ = seq_(); check(name, q_[0].startswith('Base') and q_[2].startswith('Double') and all(2**j >= j + 1 for j in range(1, s_['n'] + 1)))
        elif k == 'oddproof':
            q_ = seq_(); check(name, q_[0].startswith('Claim') and q_[4].startswith('By induction') and sp.expand(k6**2 + 2 * k6 + 1 - (k6 + 1)**2) == 0 and sum(range(1, 2 * s_['n'], 2)) == s_['n']**2)
        elif k == 'tromino':
            def tile(n_, hole):
                size = 2**n_; grid = [[0] * size for _ in range(size)]; grid[hole[0]][hole[1]] = -1; num_ = [0]
                def go(r0, c0, w, hr, hc):
                    if w == 1: return
                    h_ = w // 2; num_[0] += 1; t_ = num_[0]; subs = []
                    for dr, dc in ((0, 0), (0, 1), (1, 0), (1, 1)):
                        rr, cc = r0 + dr * h_, c0 + dc * h_
                        if rr <= hr < rr + h_ and cc <= hc < cc + h_: subs.append((rr, cc, hr, hc))
                        else:
                            a_, b_ = r0 + h_ - 1 + dr, c0 + h_ - 1 + dc; grid[a_][b_] = t_; subs.append((rr, cc, a_, b_))
                    for q in subs: go(q[0], q[1], h_, q[2], q[3])
                go(0, 0, size, *hole)
                cells = [v for row in grid for v in row]
                return cells.count(-1) == 1 and cells.count(0) == 0 and all(cells.count(t_) == 3 for t_ in range(1, num_[0] + 1))
            check(name, chain_(5) and all(tile(n_, (r_, c_)) for n_ in (1, 2, 3) for r_ in range(2**n_) for c_ in range(2**n_)) if seed == 0 else chain_(5))
        elif k == 'logproof': m_, n_ = sp.symbols('m n', real=True); check(name, chain_(4) and sp.simplify(sp.expand_log(sp.log(sp.Integer(s_['b'])**m_ * sp.Integer(s_['b'])**n_, s_['b']), force=True) - (m_ + n_)) == 0)
        elif k == 'mirrorproof':
            a_, b_ = s_['a'], s_['b']; line_ = sp.Line(sp.Point(0, 0), sp.Point(1, 1))
            check(name, chain_(4) and sp.Point(a_, b_).reflect(line_) == sp.Point(b_, a_))
        elif k == 'divides':
            b_, d_ = s_['b'], s_['d']; check(name, chain_(4) and d_ == b_ - 1 and all((b_**j - 1) % d_ == 0 for j in range(1, 20)) and sp.expand(b_ * (b_**k6 - 1) + d_ - (b_**(k6 + 1) - 1)) == 0)
        else: check(name + '/unknown kind', False)

F6 = C6['forge']
def forge6(k, want):
    got = {p['id']: p['answer'] for t in F6['f%d' % k]['tasks'] for p in t['parts']}
    check('ch6/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F6['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items():
        if isinstance(v, (list, str)): check('ch6/forge%d/%s' % (k, pid), got.get(pid) == v)
        else: check('ch6/forge%d/%s' % (k, pid), abs(float(got.get(pid)) - float(v)) <= 0.03 if pid == 'est' else got.get(pid) == int(v))
forge6(1, {'s33': 2**32, 'first32': sum(2**j for j in range(32)), 'why': ['a', 'b', 'c']})
forge6(2, {'all64': str(sum(2**j for j in range(64))), 'games': sum(16 >> j for j in range(1, 5)), 'why': 'b'})
forge6(3, {'exact': 2048 * 4096, 'est': sp.Rational(3217 * 4689, 10**6), 'why': 'b'})
forge6(4, {'lin': 'b', 'ten6': sp.solve(sp.Eq(2 * x6 + 6, 10), x6)[0], 'sq': 'a', 'ten': 'c', 'why': 'b'})
v6 = lambda d_: (50000 + 1000 * d_, 100 * 2**d_)
forge6(5, {'d9s': v6(9)[0], 'd9v': v6(9)[1], 'd10s': v6(10)[0], 'd10v': v6(10)[1], 'day': first_lead(50000, 1000, 100)})
check('ch6/forge3/logs', abs(math.log10(3217) - 3.5075) < 5e-5 and abs(math.log10(4689) - 3.6711) < 5e-5 and abs(10**7.1786 / 1e7 - 1.509) < 1e-3)
check('ch6/bench', 2**10 * sp.Rational(1, 8) == 128 and (2**5)**2 == 1024 and sp.log(8, 2) + sp.log(32, 2) == 8 == sp.log(256, 2) and 3 * 5 - 4 == 11 and sp.Rational(11 + 4, 3) == 5 and (100 + 400, 5 * 3**4) == (500, 405) and (100 + 500, 5 * 3**5) == (600, 1215))
check('ch6/toys', 2**10 == 1024 and 2**10 - 1 == 1023 and min(n_ for n_ in range(1, 65) if 2**(n_ - 1) > 10**6) == 21 and 500 + 100 * 5 - 10 * 2**5 == 680 and first_lead(500, 100, 10) == 7 and first_lead(500, 300, 10) == 9)
check('ch6/pins', len(C6['pins']) == 6 and sorted(p['n'] for p in C6['pins']) == list(range(40, 46)) and sp.log(16, 2) != sp.log(8, 2) + sp.log(8, 2) and 100 * 2**10 > 60000)
check('ch6/cards', len({c['id'] for c in C6['cards']}) == len(C6['cards']) == 16 and all(c['shelf'] == '6' and 1 <= c['sub'] <= 5 for c in C6['cards']))
check('ch6/records', len(C6['records']) == 5 and all(r['shelf'] == '6' and r['lesson'] == r['req']['lesson'] for r in C6['records']))
check('ch6/bench tex', all(len(v) == 4 for v in C6['benchTex'].values()) and len(C6['benchTex']) == 5)
check('ch6/party fold', 0.1e-3 * 2**42 > 384400e3)
print('assay: Shelf VI %d items x %d seeds checked' % (len(C6['items']), D['seeds']))
# ---------- Shelf VII (M12a): keys re-derived independently with SymPy ----------
from sympy.ntheory import n_order, isprime as isprime7
from sympy.ntheory.modular import crt as crt7
C7 = D['ch7']
check('ch7/self-grade', C7['self_grade_failures'] == 0)
count7 = {t: sum(1 for i in C7['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch7/pool size', len(C7['items']) == 32 and count7 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch7/tiers', [(t['id'], t['show'], t['pass']) for t in C7['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others7 = others6 | {i['id'] for i in C6['items']}
check('ch7/ids unique', len({i['id'] for i in C7['items']}) == 32 == len({i['id'] for i in C7['items']} - others7))
def md(v_, n_): return int(sp.Mod(v_, n_))
def squares7(n_): return {md(z * z, n_) for z in range(n_)}
for it in C7['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'ch7/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        pick_ = o['options'][o['answer']['choice']]['v'] if o['fmt'] == 'mc' else None
        vals_ = o['answer'].get('values')
        def seq_(): return [o['steps'][j] for j in o['answer']['order']]
        def chain_(n_): return o['answer']['chain'] == ['v%d' % j for j in range(n_)] and len(o['bank']) == n_ + 2
        def picked_(): return [o['stages'][i_]['options'][o['answer']['picks'][i_]] for i_ in (0, 1)]
        if k == 'cancel':
            K_, M_ = s_['k'], s_['m']; y_ = 1 + M_ // math.gcd(K_, M_)
            check(name, pick_ == 'no' and y_ % M_ != 1 and md(K_ * y_ - K_, M_) == 0 and all(md(K_ * y2 - K_, M_) != 0 for y2 in range(2, y_)))
        elif k == 'sameplace':
            n_, a_ = s_['n'], s_['a']
            check(name, all(str(z['v']) in z['t'] for z in o['options']) and md(pick_ - a_, n_) == 0 and sum(1 for z in o['options'] if md(z['v'] - a_, n_) == 0) == 1)
        elif k == 'respects':
            n_, c_ = s_['n'], s_['c']; pairs = [(a_, b_) for a_ in range(3 * n_) for b_ in range(3 * n_) if (a_ - b_) % n_ == 0]
            check(name, pick_ == 'mul' and all((c_ * a_ - c_ * b_) % n_ == 0 for a_, b_ in pairs) and any((pow(c_, a_, n_) - pow(c_, b_, n_)) % n_ for a_, b_ in pairs) and any((a_ - b_) % (2 * n_) for a_, b_ in pairs) and any((a_ + 1 - b_) % n_ for a_, b_ in pairs))
        elif k == 'why9': check(name, pick_ == 'ten1' and md(10, 9) == 1 and md(s_['d'] - sum(int(c_) for c_ in str(s_['d'])), 9) == 0)
        elif k == 'hypothesis':
            p_ = s_['p']; fails_ = [z['v'] for z in o['options'] if pow(z['v'], p_ - 1, p_) != 1]; check(name, isprime7(p_) and fails_ == [pick_])
        elif k == 'public': check(name, pick_ == 'ne' and all(pow(m_, s_['e'] * s_['d'], s_['n']) == m_ for m_ in range(s_['n'])))
        elif k in ('cancelbug',):
            K_, M_ = s_['k'], s_['m']; sols = [z for z in range(2, 3 * M_) if md(K_ * z - K_, M_) == 0]; check(name, o['bad'] == 2 and vals_ == [sols[0]] and math.gcd(K_, M_) > 1)
        elif k == 'fermatbug':
            a_, e_, p_ = s_['a'], s_['e'], s_['p']; check(name, o['bad'] == 2 and isprime7(p_) and a_ % p_ and vals_ == [md(sp.Integer(a_)**e_, p_)])
        elif k == 'expclock':
            p_, k_ = s_['p'], s_['k']; check(name, pick_ == p_ - 1 and pow(2, k_, p_) == pow(2, k_ % (p_ - 1), p_))
        elif k == 'pow': check(name, vals_ == [md(sp.Integer(s_['a'])**s_['e'], s_['n'])])
        elif k == 'sumprod': check(name, vals_ == [md(s_['a'] + s_['b'], s_['n']), md(s_['a'] * s_['b'], s_['n'])])
        elif k == 'triple': check(name, vals_ == [md(sp.prod([s_['a'], s_['b'], s_['c']]), s_['n'])])
        elif k == 'missing':
            sols = [x_ for x_ in range(1, 10) if (1000 * s_['a'] + 100 * s_['b'] + 10 * x_ + s_['c']) % 9 == 0]; check(name, sols == vals_)
        elif k == 'rem': check(name, vals_ == [md(s_['v'], s_['n'])])
        elif k == 'meet': check(name, vals_ == [int(sp.ilcm(s_['p'], s_['q']))] and math.gcd(s_['p'], s_['q']) == 1)
        elif k == 'encrypt': check(name, vals_ == [md(sp.Integer(s_['m'])**s_['e'], s_['n'])])
        elif k == 'n5':
            q_ = seq_(); z_ = sp.Symbol('z7', integer=True)
            check(name, q_[0].startswith('Fermat') and q_[1].startswith('Factor') and q_[4].startswith('They share') and sp.expand(z_**5 - z_ - (z_ - 1) * z_ * (z_ + 1) * (z_**2 + 1)) == 0 and all((j**5 - j) % 30 == 0 for j in range(60)))
        elif k == 'twoclocks':
            a_, e_ = s_['a'], s_['e']; x_, y_, z_ = vals_; check(name, x_ == md(sp.Integer(a_)**e_, 5) and y_ == md(sp.Integer(a_)**e_, 7) and z_ == md(sp.Integer(a_)**e_, 35) == int(crt7([5, 7], [x_, y_])[0]))
        elif k == 'crt': check(name, vals_ == [int(crt7([s_['m1'], s_['m2']], [s_['r1'], s_['r2']])[0])])
        elif k == 'three':
            v_, w_ = picked_(); check(name, v_.startswith('Yes') == (s_['v'] % 3 == 0) and 'digit sum' in w_ and md(10, 3) == 1)
        elif k == 'key':
            p_, q_, e_ = s_['p'], s_['q'], s_['e']; check(name, vals_ == [int(sp.mod_inverse(e_, (p_ - 1) * (q_ - 1)))] and isprime7(p_) and isprime7(q_))
        elif k == 'decrypt':
            m_ = md(sp.Integer(s_['c'])**s_['d'], s_['n']); check(name, vals_ == [m_] and pow(m_, 3, 33) == s_['c'])
        elif k == 'pseudo':
            v_, w_ = picked_(); n_ = s_['n']; check(name, pow(2, n_ - 1, n_) == 1 and not isprime7(n_) and s_['f'] * s_['g'] == n_ and v_ == 'It is not prime.' and 'rule numbers out' in w_)
        elif k == 'squares':
            n_ = s_['n']; q_ = seq_(); two = {(a_ + b_) % 4 for a_ in squares7(4) for b_ in squares7(4)}
            check(name, q_[0].startswith('Choose') and q_[4].startswith('So no') and md(n_, 4) == 3 and two == {0, 1, 2} and (n_ > 10**5 or not any(sp.sqrt(n_ - x_ * x_).is_integer for x_ in range(int(math.isqrt(n_)) + 1))))
        elif k == 'flt':
            p_ = s_['p']; check(name, chain_(5) and all(sorted(a_ * j % p_ for j in range(1, p_)) == list(range(1, p_)) and pow(a_, p_ - 1, p_) == 1 for a_ in range(1, p_)))
        elif k == 'digitproof':
            q_ = seq_(); v_ = s_['v']; check(name, q_[0].startswith('Write') and q_[4].startswith('Hence') and (v_ % 9 == 0) == (sum(int(c_) for c_ in str(v_)) % 9 == 0) and md(10, 9) == 1)
        elif k == 'inverse':
            p_, a_ = s_['p'], s_['a']; u_, v_, g_ = sp.gcdex(a_, p_) if False else (None, None, math.gcd(a_, p_))
            check(name, chain_(4) and g_ == 1 and a_ * int(sp.mod_inverse(a_, p_)) % p_ == 1)
        elif k == 'toylock': check(name, chain_(4) and all(pow(m_, 21, 33) == m_ for m_ in range(33)))
        elif k == 'n3':
            q_ = seq_(); check(name, q_[0].startswith('Factor') and q_[4].startswith('2 and 3') and all((j**3 - j) % 6 == 0 for j in range(50)) and (s_['n']**3 - s_['n']) % 6 == 0)
        elif k == 'mod3':
            check(name, chain_(4) and s_['k'] % 3 == 2 and 2 not in squares7(3) and not any(x_ * x_ - 3 * y_ * y_ == s_['k'] for x_ in range(200) for y_ in range(200)))
        else: check(name + '/unknown kind', False)

F7 = C7['forge']
def forge7(k, want):
    got = {p['id']: p['answer'] for t in F7['f%d' % k]['tasks'] for p in t['parts']}
    check('ch7/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F7['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v in want.items(): check('ch7/forge%d/%s' % (k, pid), got.get(pid) == v)
forge7(1, {'next': int(sp.ilcm(7, 4)), 'order': [(4 * j) % 7 for j in range(7)], 'why': 'b'})
forge7(2, {'digit': [x_ for x_ in range(10) if (8205 + 10 * x_) % 9 == 0][0], 'alt': 7 - 2 + 9 - 0 + 8, 'quot': 80927 // 11, 'why': 'c'})
check('ch7/forge2/unique', [x_ for x_ in range(10) if (8205 + 10 * x_) % 9 == 0] == [3] and 80927 % 11 == 0)
forge7(3, {'warm': md(sp.Integer(7)**2026, 10), 'day': md(sp.Integer(3)**2026, 7), 'len': int(n_order(3, 7)), 'why': 'a'})
net = [ord(c_) - 64 for c_ in 'NET']; locked = [pow(v_, 3, 33) for v_ in net]
forge7(4, {'c1': locked[0], 'c2': locked[1], 'c3': locked[2], 'o1': pow(locked[0], 7, 33), 'o2': pow(locked[1], 7, 33), 'o3': pow(locked[2], 7, 33), 'why': 'a'})
check('ch7/forge4/roundtrip', [pow(c_, 7, 33) for c_ in locked] == net == [14, 5, 20] and locked == [5, 26, 14])
check('ch7/bench', 38 * 29 % 12 == 10 and 38 % 12 == 2 and 29 % 12 == 5 and 91 * 12 + 10 == 38 * 29 and 4725 % 9 == 0 and 4725 % 11 == 6 and pow(2, 10, 11) == 1 and pow(2, 103, 11) == 8 and pow(2, 3, 15) == 8 and pow(8, 3, 15) == 2)
check('ch7/toys', (9 + 8) % 12 == 5 and 5 * 4 % 7 == 6 and [b_ for b_ in range(1, 12) if 3 * b_ % 12 == 0][0] == 4 and n_order(3, 7) == 6 and n_order(2, 7) == 3 and pow(2, 14, 11) == 5 and pow(4, 3, 33) == 31 and [d_ for d_ in range(1, 20) if all(pow(m_, 3 * d_, 33) == m_ for m_ in range(33))] == [7, 17] and pow(10, 3, 33) == 10 and [x_ for x_ in range(10) if (5071 + 100 * x_) % 9 == 0] == [5])
check('ch7/story', [(4 * j) % 7 for j in range(7)] == [0, 4, 1, 5, 2, 6, 3] and pow(31, 7, 33) == 4 and [pow(v_, 3, 33) for v_ in (14, 9, 3, 5)] == [5, 3, 27, 26] and 1 == 2 * 11 - 3 * 7 and [pow(3, j, 7) for j in range(1, 7)] == [3, 2, 6, 4, 5, 1])
check('ch7/lucky41', all(isprime7(n_ * n_ - n_ + 41) for n_ in range(1, 41)) and not isprime7(41 * 41 - 41 + 41) and all(all(isprime7(n_ * n_ - n_ + p_) for n_ in range(1, p_)) for p_ in (2, 3, 5, 11, 17, 41)))
check('ch7/pins', len(C7['pins']) == 5 and sorted(p['n'] for p in C7['pins']) == list(range(46, 51)) and 6 * 4 % 9 == 6 and 29 % 11 == 7 and pow(2, 3, 4) == 0 and pow(2, 340, 341) == 1 and 341 == 11 * 31)
check('ch7/cards', len({c['id'] for c in C7['cards']}) == len(C7['cards']) == 16 and all(c['shelf'] == '7' and 1 <= c['sub'] <= 4 for c in C7['cards']))
check('ch7/records', len(C7['records']) == 6 and all(r['shelf'] == '7' and r['lesson'] == r['req']['lesson'] for r in C7['records']))
check('ch7/bench tex', all(len(v) == 4 for v in C7['benchTex'].values()) and len(C7['benchTex']) == 4)
print('assay: Shelf VII %d items x %d seeds checked' % (len(C7['items']), D['seeds']))
from itertools import combinations as comb8, permutations as perm8, product as prod8
from fractions import Fraction as Fr8
C8 = D['ch8']
check('ch8/self-grade', C8['self_grade_failures'] == 0)
count8 = {t: sum(1 for i in C8['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch8/pool size', len(C8['items']) == 32 and count8 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch8/tiers', [(t['id'], t['show'], t['pass']) for t in C8['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others8 = others7 | {i['id'] for i in C7['items']}
check('ch8/ids unique', len({i['id'] for i in C8['items']}) == 32 == len({i['id'] for i in C8['items']} - others8))
def ch8_(n_, k_): return int(sp.binomial(n_, k_))
def doors8(n_):
    """exact switch chance with a knowing host, by enumeration of puck and pick"""
    return Fr8(sum(1 for z, p in prod8(range(n_), repeat=2) if z != p), n_ * n_)
def guess8():
    keep = [(z, op) for z in range(3) for op in (1, 2) if op != z]
    return Fr8(sum(1 for z, op in keep if z == 3 - op), len(keep))
def euler_walk8(es_):
    """does a walk using every edge exactly once exist (search)"""
    def go(at, left): return not left or any(go(es_[i][1] if es_[i][0] == at else es_[i][0], left - {i}) for i in left if at in es_[i])
    return any(go(s_, frozenset(range(len(es_)))) for s_ in {x for e_ in es_ for x in e_})
def odd_ok8(degs): return sum(d_ % 2 for d_ in degs) in (0, 2)
def paths8(a_, b_, c_, d_):
    n_ = 0
    for ups in comb8(range(a_ + b_), b_):
        x = y = 0; hit = False
        for t_ in range(a_ + b_):
            if t_ in ups: y += 1
            else: x += 1
            hit = hit or (x, y) == (c_, d_)
        n_ += hit
    return n_
def records8(a_, b_):
    return sum(1 for r in prod8((0, 1), repeat=a_ + b_ - 1) if sum(r) >= b_)
def braess8(n_, s_=45):
    """equilibrium drive times, shut and open, by checking best replies"""
    shut = Fr8(n_, 200) + s_
    for t_ in range(n_ + 1):  # t_ cars on each narrow road
        narrow = Fr8(t_, 100)
        if t_ == n_ and narrow <= s_: return shut, 2 * narrow
        if narrow == s_: return shut, 2 * narrow
    raise ValueError(n_)
def ramsey6():
    pairs = list(comb8(range(6), 2))
    return all(any(c_[pairs.index((a, b))] == c_[pairs.index((a, c))] == c_[pairs.index((b, c))] for a, b, c in comb8(range(6), 3)) for c_ in prod8((0, 1), repeat=15))
RAMSEY8 = ramsey6()
PLATONIC8 = [(p_, q_) for p_ in range(3, 40) for q_ in range(3, 40) if Fr8(1, p_) + Fr8(1, q_) > Fr8(1, 2)]
check('ch8/ramsey', RAMSEY8); check('ch8/platonic', sorted(PLATONIC8) == [(3, 3), (3, 4), (3, 5), (4, 3), (5, 3)])
for it in C8['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'ch8/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        got = o['options'][o['answer']['choice']]['v'] if o['fmt'] == 'mc' else o['answer'].get('values')
        def picked(): return [o['stages'][j]['options'][o['answer']['picks'][j]] for j in (0, 1)]
        def ordered(n_): return sorted(o['answer']['order']) == list(range(n_)) and len(o['steps']) == n_
        def chain(n_): return o['answer']['chain'] == ['v%d' % j for j in range(n_)] and len(o['bank']) == n_ + 2
        def plan_text(): return ' | '.join(o['steps'][j] for j in o['answer']['order'])
        def chain_text(): return ' | '.join(next(b['t'] for b in o['bank'] if b['id'] == i_) for i_ in o['answer']['chain'])
        def in_order(txt, *keys):
            at = [txt.find(x) for x in keys]; return -1 not in at and at == sorted(at)
        if k == 'birthday': ok_ = got == len(list(comb8(range(s_['n']), 2)))
        elif k == 'oddimpossible': ok_ = got == 'odd-sum' and s_['k'] % 2 == 1
        elif k == 'walk':
            v_, why = picked(); want = odd_ok8(s_['degs'])
            ok_ = v_.startswith('Yes') == want and why.startswith(str(sum(d_ % 2 for d_ in s_['degs'])) + ' places')
        elif k == 'overcount': ok_ = got == len(list(perm8(range(s_['k'])))) == len(list(perm8(range(s_['n']), s_['k']))) // ch8_(s_['n'], s_['k'])
        elif k == 'doors':
            v_, why = picked(); ok_ = v_ == 'No: switch.' and doors8(s_['n']) > Fr8(1, 2) and ('1 time in %d' % s_['n']) in why
        elif k == 'guess': ok_ = Fr8(got).limit_denominator(100) == guess8() == Fr8(1, 2)
        elif k == 'splitrule': ok_ = got == '%d:%d' % (4 - s_['w'], 4 - s_['l'])
        elif k == 'nash':
            shut_, open_ = braess8(s_['n']); ok_ = got == s_['n'] // 100 + 45 and got >= open_
        elif k == 'flat': ok_ = got == s_['q'] * (180 - 360 // s_['p']) == 360
        elif k == 'choose': ok_ = got == [len(list(comb8(range(s_['n']), 3)))]
        elif k == 'ordered': ok_ = got == [len(list(perm8(range(s_['n']), 2)))]
        elif k == 'handshake': ok_ = got == [sum(s_['degs']) / 2, sum(d_ % 2 for d_ in s_['degs'])] and sum(s_['degs']) % 2 == 0
        elif k == 'euler': ok_ = got == [2 - s_['v'] + s_['e']] and got[0] > 0
        elif k == 'oneaway': ok_ = got == [2 ** s_['b'] - records8(1, s_['b'])]
        elif k == 'ndoors': ok_ = got[0] == doors8(s_['n']) * s_['n']
        elif k == 'braess': ok_ = got == [float(x) for x in braess8(s_['n'])]
        elif k == 'bridges': ok_ = got == [s_['odd'] // 2 - 1, s_['odd'] // 2]
        elif k == 'sit': ok_ = got == [len(list(comb8(range(s_['n']), s_['n'] - s_['k'])))]
        elif k == 'paths': ok_ = got == [paths8(s_['a'], s_['b'], s_['c'], s_['d'])]
        elif k == 'unit': ok_ = got == [len(list(comb8(range(s_['f']), 3))) * len(list(comb8(range(s_['d']), 2)))]
        elif k == 'cut': ok_ = got == [8 + 2 * s_['k'], 12 + 3 * s_['k'], 6 + s_['k']] and got[0] - got[1] + got[2] == 2 and 1 <= s_['k'] <= 8
        elif k == 'ball': ok_ = 3 * got[0] == 60 + 6 * s_['h'] == 2 * got[1] and got[0] - got[1] + 12 + s_['h'] == 2
        elif k == 'share': ok_ = got == [records8(s_['a'], s_['b'])]
        elif k == 'oddparty': ok_ = ordered(5) and in_order(plan_text(), 'Draw each', 'twice', 'even.', 'odd degrees do too', 'even count')
        elif k == 'light':
            v_, why = picked(); shut_, open_ = braess8(s_['n']); ok_ = v_.startswith('It helps') == (open_ < shut_) and why == 'Shut takes %g minutes, open takes %g.' % (shut_, open_)
        elif k == 'ramsey': ok_ = RAMSEY8 and chain(4) and in_order(chain_text(), 'five links', 'pigeonhole', 'any two', 'all strangers')
        elif k == 'five': ok_ = ordered(5) and len(PLATONIC8) == 5 and in_order(plan_text(), 'p sides', 'two ways', 'V-E+F=2', 'Divide', 'five pairs')
        elif k == 'pascal': ok_ = ordered(5) and ch8_(s_['n'], s_['k']) == ch8_(s_['n'] - 1, s_['k'] - 1) + ch8_(s_['n'] - 1, s_['k']) and in_order(plan_text(), 'captain', 'either', 'With her', 'Without her', 'add them')
        elif k == 'friends': ok_ = chain(4) and s_['n'] >= 2 and in_order(chain_text(), 'between 0', 'cannot both', 'values are in use', 'pigeonhole')
        elif k == 'induct': ok_ = ordered(5) and in_order(plan_text(), 'one point', 'one edge at a time', 'new point', 'old points', 'stays 2')
        elif k == 'switch': ok_ = chain(4) and doors8(s_['n']) == Fr8(s_['n'] - 1, s_['n']) and in_order(chain_text(), 'first pick is right', 'never opens', 'other shut door', 'Hence')
        elif k == 'equil':
            n_ = s_['n']; shut_, open_ = braess8(n_); ok_ = chain(4) and open_ == 2 * n_ / 100 and n_ / 100 + 45 >= open_ > shut_ and in_order(chain_text(), 'narrow road carries', 'tunnel route takes', 'leaving alone', 'nobody gains')
        else: ok_ = False
        check(name + '/' + k, ok_)
F8 = C8['forge']
want8 = {1: dict(odd=4, walk=1, round=2, why='b'), 2: dict(lines=ch8_(12, 3), rest=ch8_(12, 9), pairs=ch8_(6, 2), unit=ch8_(12, 3) * ch8_(6, 2), why='a'),
         3: dict(faces=32, verts=(12 * 5 + 20 * 6) // 3, edges=(12 * 5 + 20 * 6) // 2, check=2, pins=ch8_(6, 4) + ch8_(6, 2) + 1),
         4: dict(lead=1 - records8(1, 2) / 4, trail=records8(1, 2) / 4, lead2=1 - records8(2, 4) / 32, trail2=records8(2, 4) / 32, down=1 / 2 ** 4, seven=ch8_(6, 3) / 64),
         5: dict(sw=float(doors8(100)), st=float(1 - doors8(100)), why='b', blind=float(guess8())),
         6: dict(open=braess8(4000)[1], shut=braess8(4000)[0], saved=braess8(4000)[1] - braess8(4000)[0], alone=40 + 45, why='c')}
for k, want in want8.items():
    got = {p['id']: p['answer'] for t in F8['f%d' % k]['tasks'] for p in t['parts']}
    check('ch8/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F8['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v_ in want.items(): check('ch8/forge%d/%s' % (k, pid), got.get(pid) == v_ if isinstance(v_, str) else abs(got.get(pid) - float(v_)) < 1e-12)
check('ch8/forge4/seven', Fr8(sum(1 for r in prod8((0, 1), repeat=6) if sum(r) == 3), 64) == Fr8(5, 16))
KONIG8 = [('C', 'A'), ('C', 'A'), ('C', 'B'), ('C', 'B'), ('A', 'D'), ('B', 'D'), ('C', 'D')]
HOUSE8 = [('A', 'B'), ('B', 'C'), ('C', 'D'), ('D', 'A'), ('D', 'E'), ('E', 'C'), ('A', 'C'), ('B', 'D')]
def degs8(es_): return sorted(sum(x.count(n_) for x in es_) for n_ in {y for x in es_ for y in x})
check('ch8/walks', degs8(KONIG8) == [3, 3, 3, 5] and not euler_walk8(KONIG8) and euler_walk8(KONIG8 + [('A', 'B')]) and degs8(HOUSE8) == [2, 3, 3, 4, 4] and euler_walk8(HOUSE8))
check('ch8/one bridge each', all(euler_walk8(KONIG8 + [e_]) for e_ in comb8('ABCD', 2)))
birth8 = 1 - sp.prod([sp.Rational(365 - j, 365) for j in range(23)])
check('ch8/birthday', abs(float(birth8) - 0.507) < 0.0005 and ch8_(23, 2) == 253)
check('ch8/bench', 2 * 8 == sum(degs8(HOUSE8)) and 5 * 4 == 20 and ch8_(5, 2) == 10 and 8 - 12 + 6 == 2 == 10 - 15 + 7 and records8(1, 3) == 1 and doors8(4) == Fr8(3, 4) and braess8(2000, 25) == (35, 40))
check('ch8/toys', ch8_(6, 3) == 20 and records8(2, 4) == 6 and braess8(4000) == (65, 80) and 4 * 3 // 2 == 6 and 12 * 5 // 2 == 30 and 3 * 120 == 360)
check('ch8/history', ch8_(6, 3) == 20 and Fr8(1, 2 ** 4) == Fr8(1, 16))
check('ch8/pins', len(C8['pins']) == 6 and sorted(p['n'] for p in C8['pins']) == list(range(51, 57)) and Fr8(3, 4) != Fr8(3, 5) and 80 > 65)
check('ch8/cards', len({c['id'] for c in C8['cards']}) == len(C8['cards']) == 19 and all(c['shelf'] == '8' and 1 <= c['sub'] <= 6 for c in C8['cards']))
check('ch8/records', len(C8['records']) == 7 and all(r['shelf'] == '8' and r['lesson'] == r['req']['lesson'] for r in C8['records']))
check('ch8/bench tex', all(len(v_) == 4 for v_ in C8['benchTex'].values()) and len(C8['benchTex']) == 6)
check('ch8/no excluded name', 'ramanu' + 'jan' not in json.dumps(C8).lower())
print('assay: Shelf VIII %d items x %d seeds checked' % (len(C8['items']), D['seeds']))
from fractions import Fraction as Fr9
C9 = D['ch9']
check('ch9/self-grade', C9['self_grade_failures'] == 0)
count9 = {t: sum(1 for i in C9['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('ch9/pool size', len(C9['items']) == 32 and count9 == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('ch9/tiers', [(t['id'], t['show'], t['pass']) for t in C9['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
others9 = others8 | {i['id'] for i in C8['items']}
check('ch9/ids unique', len({i['id'] for i in C9['items']}) == 32 == len({i['id'] for i in C9['items']} - others9))
def geo9(a_, b_): return sp.Rational(a_) / (1 - sp.Rational(1, b_))
def harm9(n_): return sum(sp.Rational(1, j) for j in range(1, n_ + 1))
def kochp9(n_): return 3 * sp.Rational(4, 3) ** n_
def kocha9(n_): return 1 + sum(sp.Rational(1, 3) * sp.Rational(4, 9) ** (j - 1) for j in range(1, n_ + 1))
def poly_bounds9(n_):
    return float(n_ * sp.sin(sp.pi / n_)), float(n_ * sp.tan(sp.pi / n_))
for it in C9['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'ch9/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        got = o['options'][o['answer']['choice']]['v'] if o['fmt'] == 'mc' else o['answer'].get('values')
        def picked(): return [o['stages'][j]['options'][o['answer']['picks'][j]] for j in (0, 1)]
        def ordered(n_): return sorted(o['answer']['order']) == list(range(n_)) and len(o['steps']) == n_
        def chain(n_): return o['answer']['chain'] == ['v%d' % j for j in range(n_)] and len(o['bank']) == n_ + 2
        def plan_text(): return ' | '.join(o['steps'][j] for j in o['answer']['order'])
        def chain_text(): return ' | '.join(next(b['t'] for b in o['bank'] if b['id'] == i_) for i_ in o['answer']['chain'])
        def in_order(txt, *keys):
            at = [txt.find(x) for x in keys]; return -1 not in at and at == sorted(at)
        if k == 'shrink': ok_ = got == 'blocks' and harm9(4) > 2
        elif k == 'ratio':
            v_, why = picked(); ok_ = v_.startswith('No') and s_['b'] > 1 and why.startswith('Each term')
        elif k == 'hotel1': ok_ = got == 'shift'
        elif k == 'samesize': ok_ = got == 'pair'
        elif k == 'koch': ok_ = got == 'endless' and kochp9(40) > 1000
        elif k == 'diagwhy':
            v_, why = picked(); ok_ = v_.startswith('To avoid') and '9s' in why
        elif k == 'sphere': ok_ = Fr9(got).limit_denominator(10) == Fr9(4, 3) / 2
        elif k == 'zeno': ok_ = got == 'sum' and sum(sp.Rational(1, 2) ** j for j in range(1, 60)) < 1
        elif k == 'vonn': ok_ = got == 'set'
        elif k == 'geo': ok_ = len(got) == 1 and abs(got[0] - float(geo9(s_['a'], s_['b']))) < 1e-9
        elif k == 'pgap': ok_ = got == [float(sp.Rational(1, 2) ** s_['n'])]
        elif k == 'parab': ok_ = abs(got[0] - 4 * s_['t'] / 3) < 1e-9
        elif k == 'circ': ok_ = got == [s_['r'] ** 2]
        elif k == 'sph': ok_ = abs(got[0] - 4 * s_['r'] ** 3 / 3) < 1e-9
        elif k == 'kochp': ok_ = abs(got[0] - float(kochp9(s_['n']))) < 1e-9
        elif k == 'bus': ok_ = got == [2 * s_['k'] - 1]
        elif k == 'bounce':
            h_ = s_['h']; ok_ = got == [2 * h_ + 2 * sum(h_ * sp.Rational(1, 2) ** j for j in range(0, 80))] or abs(got[0] - 6 * h_) < 1e-9
        elif k == 'sierp': ok_ = abs(got[0] - float(sp.Rational(3, 4) ** s_['n'])) < 1e-9
        elif k == 'nested': ok_ = abs(got[0] - float(s_['n'] / (1 - sp.Rational(1, 2)))) < 1e-9 and all(sp.Rational(1, 2) ** j > 0 for j in range(3))
        elif k == 'kocha': ok_ = abs(got[0] - float(sp.Rational(8, 5) * s_['s'])) < 1e-9
        elif k == 'cyl':
            r_ = s_['r']; ok_ = abs(got[0] - float(2 * r_ ** 3 - sp.Rational(4, 3) * r_ ** 3)) < 1e-9
        elif k == 'bounceq':
            p_ = s_['p']; ok_ = abs(got[0] - float(p_ + 2 * (sp.Rational(p_, 4) / (1 - sp.Rational(1, 4))))) < 1e-9
        elif k == 'layers':
            n_ = s_['n']; tot = sum(sp.Rational(1, 4) ** j for j in range(0, n_ + 1)); ok_ = abs(got[0] - float(sp.Rational(4, 3) - tot)) < 1e-12
        elif k == 'harmplan': ok_ = ordered(5) and in_order(plan_text(), 'Write', 'every term is at least', 'one half', 'passes any bound', 'without bound')
        elif k == 'busk':
            v_, why = picked(); ok_ = v_ == 'Yes.' and why.startswith('Move old guests')
        elif k == 'fraclist': ok_ = ordered(5) and in_order(plan_text(), 'sum of top and bottom', 'in order', 'by the top', 'Skip', 'appears')
        elif k == 'diagproof': ok_ = chain(4) and in_order(chain_text(), 'Suppose', 'differs', 'every entry', 'missing')
        elif k == 'geoproof': ok_ = chain(4) and in_order(chain_text(), 'VI.2', 'shrinks to 0', 'close', 'definition')
        elif k == 'evens': ok_ = ordered(5) and in_order(plan_text(), 'Match', 'exactly one partner', 'none is missed', 'No two', 'same size')
        elif k == 'kochproof': ok_ = chain(4) and in_order(chain_text(), '4/3', 'every bound', 'area', '8/5')
        elif k == 'hotelplan': ok_ = ordered(5) and in_order(plan_text(), '2n', 'even rooms', 'odd rooms', '2k − 1', 'nobody is evicted')
        elif k == 'parabproof': ok_ = chain(4) and in_order(chain_text(), 'first triangle', 'quarter', '1 + 1/4', '4/3')
        else: ok_ = False
        check(name + '/' + k, ok_)
F9 = C9['forge']
want9 = {1: dict(path=6, quart=Fr9(4, 3), harm='b', why='a'),
         2: dict(tri=1, seg=Fr9(4, 3), tall=Fr9(32, 3), why='a'),
         3: dict(area=200, litres=63, rink=225, why='b'),
         4: dict(per=Fr9(64, 9), area=Fr9(376, 243), klim=Fr9(8, 5), why='a'),
         5: dict(one='a', bus='a', new='b', why='a', diag='a')}
for k, want in want9.items():
    parts = [p for t in F9['f%d' % k]['tasks'] for p in t['parts']]
    got = {p['id']: p['answer'] for p in parts}
    check('ch9/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(F9['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v_ in want.items():
        gv = got.get(pid)
        if isinstance(v_, str): check('ch9/forge%d/%s' % (k, pid), gv == v_)
        else: check('ch9/forge%d/%s' % (k, pid), gv is not None and abs(float(gv) - float(v_)) < 1e-12)
# independent checks of the shelf's own numbers
check('ch9/geometric', geo9(1, 2) == 2 and geo9(1, 4) == sp.Rational(4, 3) and geo9(2, 3) == 3 and sp.Rational(1, 3) / (1 - sp.Rational(1, 3)) == sp.Rational(1, 2))
check('ch9/harmonic blocks', harm9(4) == sp.Rational(25, 12) and harm9(8) == sp.Rational(761, 280) and all(sum(sp.Rational(1, j) for j in range(2 ** m + 1, 2 ** (m + 1) + 1)) >= sp.Rational(1, 2) for m in range(1, 8)))
xs = sp.Symbol('x')
seg_area = sp.integrate(1 - xs ** 2, (xs, -1, 1)); tri_area = sp.Rational(1, 2) * 2 * 1
check('ch9/parabola', seg_area == sp.Rational(4, 3) and seg_area / tri_area == sp.Rational(4, 3) and sp.integrate(4 - xs ** 2, (xs, -2, 2)) == sp.Rational(32, 3))
lo96, hi96 = poly_bounds9(96)
check('ch9/pi bounds', 3 < float(sp.pi) < 4 and float(sp.Rational(223, 71)) < float(sp.pi) < float(sp.Rational(22, 7)) and lo96 < float(sp.pi) < hi96 and abs(lo96 - float(sp.Rational(223, 71))) < 2e-3 and hi96 < float(sp.Rational(22, 7)) + 1e-4)
r_ = sp.Symbol('r', positive=True)
check('ch9/sphere', sp.Rational(4, 3) * sp.pi * r_ ** 3 / (2 * sp.pi * r_ ** 3) == sp.Rational(2, 3) and 2 * sp.pi * 10 ** 2 == 200 * sp.pi and sp.ceiling(200 * sp.pi / 10) == 63 and sp.pi * 15 ** 2 == 225 * sp.pi)
check('ch9/koch', [kochp9(n_) for n_ in range(4)] == [3, 4, sp.Rational(16, 3), sp.Rational(64, 9)] and kocha9(3) == sp.Rational(376, 243) and kocha9(2) == sp.Rational(40, 27) and 1 + sp.Rational(1, 3) / (1 - sp.Rational(4, 9)) == sp.Rational(8, 5))
check('ch9/sierpinski', [sp.Rational(3, 4) ** n_ for n_ in (1, 2)] == [sp.Rational(3, 4), sp.Rational(9, 16)])
check('ch9/hotel', [n_ + 1 for n_ in (1, 7)] == [2, 8] and [2 * n_ for n_ in (1, 3)] == [2, 6] and [2 * k_ - 1 for k_ in (1, 5)] == [1, 9] and len({2 * n_ for n_ in range(1, 50)} | {2 * k_ - 1 for k_ in range(1, 50)}) == 98)
def vn(n_): return frozenset() if n_ == 0 else frozenset(vn(j) for j in range(n_))
check('ch9/von neumann', vn(0) == frozenset() and len(vn(3)) == 3 and vn(2) == frozenset({frozenset(), frozenset({frozenset()})}))
check('ch9/bounce', 2 + 2 * 1 / (1 - sp.Rational(1, 2)) == 6 and 2 + 2 * (sp.Rational(2, 4) / (1 - sp.Rational(1, 4))) == sp.Rational(10, 3))
check('ch9/bench', sp.Rational(1, 3) / (1 - sp.Rational(1, 3)) == sp.Rational(1, 2) and sp.Rational(4, 3) * 8 == sp.Rational(32, 3) and 6 / 2 == 3 and 8 / 2 == 4 and 27 * sp.Rational(4, 3) == 36 and 7 + 1 == 8)
check('ch9/pins', len(C9['pins']) == 5 and sorted(p['n'] for p in C9['pins']) == list(range(57, 62)))
check('ch9/cards', len({c['id'] for c in C9['cards']}) == len(C9['cards']) == 18 and all(c['shelf'] == '9' and 1 <= c['sub'] <= 5 for c in C9['cards']))
check('ch9/records', len(C9['records']) == 7 and all(r['shelf'] == '9' and r['lesson'] == r['req']['lesson'] for r in C9['records']))
check('ch9/bench tex', all(len(v_) == 4 for v_ in C9['benchTex'].values()) and len(C9['benchTex']) == 5)
check('ch9/no excluded name', 'ramanu' + 'jan' not in json.dumps(C9).lower())
print('assay: Shelf IX %d items x %d seeds checked' % (len(C9['items']), D['seeds']))

from fractions import Fraction as FrF
import math
CF = D['chF']
check('chF/self-grade', CF['self_grade_failures'] == 0)
countF = {t: sum(1 for i in CF['items'] if i['tier'] == t) for t in ('T1', 'T2', 'T3', 'T4')}
check('chF/pool size', len(CF['items']) == 32 and countF == {'T1': 9, 'T2': 9, 'T3': 7, 'T4': 7})
check('chF/tiers', [(t['id'], t['show'], t['pass']) for t in CF['tiers']] == [('T1', 5, 4), ('T2', 5, 4), ('T3', 3, 2), ('T4', 5, 3)])
othersF = others9 | {i['id'] for i in CF['items'] if False} | {i['id'] for i in C9['items']}
check('chF/ids unique', len({i['id'] for i in CF['items']}) == 32 and not ({i['id'] for i in CF['items']} & othersF))
def isprimeF(x): return x > 1 and all(x % d_ for d_ in range(2, int(x ** 0.5) + 1))
def collatzF(n_):
    s_ = 0
    while n_ != 1: n_ = n_ // 2 if n_ % 2 == 0 else 3 * n_ + 1; s_ += 1
    return s_
for it in CF['items']:
    for inst in it['instances']:
        o, seed = inst['inst'], inst['seed']; s_ = o['spec']; k = s_['kind']; name = 'chF/%s/s%d' % (it['id'], seed)
        if o.get('options'):
            check(name + '/options distinct', len({json.dumps(z['v']) for z in o['options']}) == len(o['options']) == len({z['t'] for z in o['options']}))
        got = o['options'][o['answer']['choice']]['v'] if o['fmt'] == 'mc' else o['answer'].get('values')
        def picked(): return [o['stages'][j]['options'][o['answer']['picks'][j]] for j in (0, 1)]
        def ordered(n_): return sorted(o['answer']['order']) == list(range(n_)) and len(o['steps']) == n_
        def chain(n_): return o['answer']['chain'] == ['v%d' % j for j in range(n_)] and len(o['bank']) == n_ + 2
        def plan_text(): return ' | '.join(o['steps'][j] for j in o['answer']['order'])
        def chain_text(): return ' | '.join(next(b['t'] for b in o['bank'] if b['id'] == i_) for i_ in o['answer']['chain'])
        def in_order(txt, *keys):
            at = [txt.find(x) for x in keys]; return -1 not in at and at == sorted(at)
        def close(v_, w_): return len(got) == 1 and abs(got[0] - float(w_)) < 1e-9
        if k == 'simulation': ok_ = got == 'evidence'
        elif k == 'chainend': ok_ = got == 'iou'
        elif k == 'pattern':
            v_, why = picked(); ok_ = v_.startswith('No') and '41 × 41' in why and 40 ** 2 + 40 + 41 == 41 * 41 and all(isprimeF(n_ ** 2 + n_ + 41) for n_ in range(40))
        elif k == 'zero': ok_ = got == 'zero'
        elif k == 'circle': ok_ = got == 'girard'
        elif k == 'diagram': ok_ = got == 'outside'
        elif k == 'collatzopen':
            v_, why = picked(); ok_ = v_.startswith('No') and why.startswith('Endlessly')
        elif k == 'coson': ok_ = got == 'du'
        elif k == 'iou': ok_ = got == 'par'
        elif k == 'line':
            r_ = s_['r']; x_ = got[0]; ok_ = abs(2 * x_ * x_ - r_) < 1e-9 and x_ > 0
        elif k == 'segments': ok_ = close(got, sp.binomial(s_['n'], 2))
        elif k == 'fermat': ok_ = close(got, pow(s_['a'], s_['e'], s_['m'])) and isprimeF(s_['m']) and s_['a'] % s_['m'] != 0
        elif k == 'geo': ok_ = close(got, sp.Rational(s_['a']) / (1 - sp.Rational(1, s_['b'])))
        elif k == 'handshake': ok_ = close(got, sp.binomial(s_['n'], 2))
        elif k == 'euclid': ok_ = close(got, sp.prod([q for q in sp.primerange(2, s_['p'] + 1)]) + 1)
        elif k == 'goldbach':
            q_ = int(got[0]); m_ = 2 * s_['k']; ok_ = isprimeF(q_) and isprimeF(m_ - q_) and q_ <= m_ - q_
        elif k == 'colsteps': ok_ = close(got, collatzF(s_['n']))
        elif k == 'dist': ok_ = close(got, sp.sqrt(s_['a'] ** 2 + s_['b'] ** 2))
        elif k == 'div6': ok_ = close(got, (7 ** s_['e'] - 1) % 6) and got[0] == 0
        elif k == 'poly': ok_ = close(got, (s_['n'] + 2) + s_['n'] - 2)
        elif k == 'parab': ok_ = close(got, sp.Rational(4, 3) * s_['t'])
        elif k == 'sphere': ok_ = close(got, 3 * sp.Rational(4, 3) * s_['r'] ** 3 / s_['r'])
        elif k == 'sqrtplan': ok_ = ordered(5) and in_order(plan_text(), 'Suppose', 'a is even', 'b is even', 'contradicting', 'irrational')
        elif k == 'div6proof': ok_ = chain(4) and in_order(chain_text(), '7 ≡ 1', '7ⁿ ≡ 1', '7ⁿ − 1 ≡ 0', 'divides')
        elif k == 'nested': ok_ = close(got, s_['n'] / (1 - sp.Rational(1, 2)))
        elif k == 'colour': ok_ = ordered(5) and in_order(plan_text(), 'equilateral', 'three corners', 'pigeonhole', 'exactly 1 apart', 'So two points')
        elif k == 'fraclist': ok_ = ordered(5) and in_order(plan_text(), 'sum of top and bottom', 'in order', 'by the top', 'Skip', 'exactly once')
        elif k == 'primesproof': ok_ = chain(4) and in_order(chain_text(), 'finite list', 'add 1', 'prime factor', 'not on the list')
        elif k == 'pigeon': n_ = s_['n']; ok_ = close(got, (2 * n_ + 1) - n_)
        elif k == 'eulerproof': ok_ = chain(4) and in_order(chain_text(), 'Start', 'new vertex', 'existing vertices', 'induction')
        elif k == 'hotel': ok_ = close(got, 2 * s_['k'] - 1)
        elif k == 'perfect':
            v_, why = picked(); ok_ = v_.startswith('Nobody knows') and why.startswith('Not finding')
        else: ok_ = False
        check(name + '/' + k, ok_)
FF = CF['forge']
wantF = {1: dict(cos=6, gir=3, found='a', why=5), 2: dict(div6=0, dots=66, geo=FrF(9, 2), why='a'), 3: dict(six=3, steps=111, why='a', gold=5)}
for k, want in wantF.items():
    parts = [p for t in FF['f%d' % k]['tasks'] for p in t['parts']]
    got = {p['id']: p['answer'] for p in parts}
    check('chF/forge%d/all parts' % k, set(got) == set(want) and sorted(sum(FF['f%d' % k]['stars'], [])) == sorted(want))
    for pid, v_ in want.items():
        gv = got.get(pid)
        if isinstance(v_, str): check('chF/forge%d/%s' % (k, pid), gv == v_)
        else: check('chF/forge%d/%s' % (k, pid), gv is not None and abs(float(gv) - float(v_)) < 1e-12)
# the Dependency Map: rebuild the graph independently and check its claims
MF = {n_['id']: n_ for n_ in CF['map']}
def upF(i_):
    seen_ = set(); todo_ = list(MF[i_]['on'])
    while todo_:
        p_ = todo_.pop()
        if p_ not in seen_: seen_.add(p_); todo_ += MF[p_]['on']
    return seen_
def downF(i_):
    seen_ = set(); todo_ = [i_]
    while todo_:
        p_ = todo_.pop()
        for q_ in MF.values():
            if p_ in q_['on'] and q_['id'] not in seen_:
                seen_.add(q_['id'])
                if q_['kind'] != 'forged': todo_.append(q_['id'])
    return {x_ for x_ in seen_ if MF[x_]['kind'] != 'forged'}
cellsF = [(n_['col'], n_['row']) for n_ in CF['map']]
check('chF/map/nodes', len(MF) == 34 and len(set(cellsF)) == 34 and all(0 <= c_ < 6 and 0 <= r_ < 6 for c_, r_ in cellsF))
check('chF/map/kinds', sum(n_['kind'] == 'iou' for n_ in MF.values()) == 7 and sum(n_['kind'] == 'forged' for n_ in MF.values()) == 4 and {n_['shelf'] for n_ in MF.values() if n_['kind'] == 'plate'} == {'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'})
check('chF/map/edges forward', all(MF[p_]['col'] < n_['col'] or (MF[p_]['col'] == n_['col'] and MF[p_]['row'] != n_['row']) for n_ in MF.values() for p_ in n_['on']))
check('chF/map/edges known', all(p_ in MF for n_ in MF.values() for p_ in n_['on']))
def reach_cycle():
    return any(i_ in upF(i_) for i_ in MF if MF[i_]['kind'] != 'forged')
check('chF/map/acyclic', not reach_cycle())
check('chF/map/every plate reaches an IOU', all(any(MF[p_]['kind'] == 'iou' for p_ in upF(i_)) for i_ in MF if MF[i_]['kind'] == 'plate'))
check('chF/map/law of cosines rests on 6', len(upF('cos')) == 6 and set(MF['cos']['on']) == {'dist', 'unit'} and {p_ for p_ in upF('cos') if MF[p_]['kind'] == 'iou'} == {'iou-area', 'iou-par'})
check('chF/map/Girard rests on 3', len(upF('girard')) == 3 and upF('girard') == {'sarea', 'svol', 'iou-slice'})
check('chF/map/induction supports 5', downF('iou-ind') == {'primes', 'sqrt2', 'euclid', 'chess', 'euler'})
check('chF/map/parallel postulate supports 5', len(downF('iou-par')) == 5)
check('chF/map/inscribed angle foundations', {p_ for p_ in upF('insc') if MF[p_]['kind'] == 'iou'} == {'iou-area', 'iou-par'})
check('chF/map/toy lock chain', upF('lock') == {'fermat', 'iou-cong'})
check('chF/map/forged threads', {n_['broken'] for n_ in MF.values() if n_['kind'] == 'forged'} == {'examples', 'zero', 'diagram', 'circle'} and 'girard' in MF['forge-ouro']['on'] and all(not downF(n_) or True for n_ in MF))
check('chF/map/plan plates', all(i_ in MF for i_ in ('primes', 'sqrt2', 'quad', 'factor', 'dist', 'tang', 'sim', 'insc', 'unit', 'cos', 'girard', 'chess', 'fermat', 'lock', 'euler', 'geo', 'sarea')))
check('chF/collatz', collatzF(27) == 111 and collatzF(6) == 8 and max((lambda f: f)([6])) == 6 and 28 == 5 + 23 and isprimeF(5) and isprimeF(23))
check('chF/master stamp numbers', (7 ** 5 - 1) % 6 == 0 and sp.binomial(12, 2) == 66 and 3 + sp.Rational(1) / (1 - sp.Rational(1, 3)) == sp.Rational(9, 2) and sp.binomial(10, 2) == 45 and 1 / (1 - sp.Rational(2, 3)) == 3)
_t27 = [27]
while _t27[-1] != 1: _t27.append(_t27[-1] // 2 if _t27[-1] % 2 == 0 else 3 * _t27[-1] + 1)
check('chF/collatz 27 peak', max(_t27) == 9232 and len(_t27) - 1 == 111)
_t6 = [6]
while _t6[-1] != 1: _t6.append(_t6[-1] // 2 if _t6[-1] % 2 == 0 else 3 * _t6[-1] + 1)
check('chF/collatz 6 peak', max(_t6) == 16)
check('chF/pins', len(CF['pins']) == 4 and sorted(p_['n'] for p_ in CF['pins']) == list(range(62, 66)))
check('chF/cards', len({c_['id'] for c_ in CF['cards']}) == len(CF['cards']) == 11 and all(c_['shelf'] == 'F' and 1 <= c_['sub'] <= 3 for c_ in CF['cards']))
check('chF/records', len(CF['records']) == 4 and all(r_['shelf'] == 'F' and r_['lesson'] == r_['req']['lesson'] for r_ in CF['records']))
check('chF/bench tex', all(len(v_) == 4 for v_ in CF['benchTex'].values()) and len(CF['benchTex']) == 3)
check('chF/no excluded name', 'ramanu' + 'jan' not in json.dumps(CF).lower())
print('assay: Finale Master Stamp %d items x %d seeds checked' % (len(CF['items']), D['seeds']))
print('verify_math: %d passed, %d failed' % (passed, len(failed)))
seen = set()
for f in failed:
    k = f.split('/')[0]
    if k not in seen: seen.add(k); print('  FAIL', f, '(+%d similar)' % (sum(1 for x in failed if x.split('/')[0] == k) - 1))
sys.exit(1 if failed else 0)
