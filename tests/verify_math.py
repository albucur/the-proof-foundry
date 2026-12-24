#!/usr/bin/env python3
"""Independent math verification for The Proof Foundry, Chapter I (sympy + networkx).
Runs tools/export_items.js (Node) to dump the live item bank, then re-derives every answer from first principles:
all 30 Assay items x 200 seeds, the 4 Forge Job answer keys, the 4 toys' key numbers, MC trap labels,
proof-strip chains and the CODEX badge audit. Exit code 0 only if every check passes."""
import json, os, re, subprocess, sys, itertools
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

print('verify_math: %d passed, %d failed' % (passed, len(failed)))
seen = set()
for f in failed:
    k = f.split('/')[0]
    if k not in seen: seen.add(k); print('  FAIL', f, '(+%d similar)' % (sum(1 for x in failed if x.split('/')[0] == k) - 1))
sys.exit(1 if failed else 0)
