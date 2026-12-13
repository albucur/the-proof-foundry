"""Chapter I math verification (sympy + networkx). Every number shown in ch1-script.md / ch1-checkride-plan.md."""
import itertools, math
import sympy as sp
from sympy import isprime, factorint, Rational, sqrt, binomial, symbols, expand, simplify, nsimplify
import networkx as nx

R=[]  # (name, ok, detail)
def check(name, ok, detail=""):
    R.append((name, bool(ok), detail)); 
    if not ok: print("FAIL:", name, detail)

n,k,p,a,b,x = symbols('n k p a b x', integer=True)
f = lambda m: m*m+m+41
# --- Lesson 1
check("n^2+n+41 prime for n=0..39", all(isprime(f(i)) for i in range(40)))
check("n=40 -> 1681 = 41^2", f(40)==1681==41**2)
check("n=41 -> 1763 = 41*43", f(41)==1763==41*43)
check("n=82 -> 6847 = 41*167", f(82)==6847==41*167 and isprime(167))
check("n=41k factorization", expand(41*(41*k**2+k+1)-((41*k)**2+41*k+41))==0)
check("40^2+40+41 = 40*41+41", 40**2+40+41==40*41+41)
check("n^2-n+41 prime n=1..40, composite at 41", all(isprime(i*i-i+41) for i in range(1,41)) and 41*41-41+41==1681)
lucky=[q for q in range(2,200) if isprime(q) and all(isprime(i*i+i+q) for i in range(q-1))]
check("Euler lucky numbers = 2,3,5,11,17,41", lucky==[2,3,5,11,17,41], str(lucky))
check("n^2+n+17 prime n=0..15; n=16 -> 289=17^2", all(isprime(i*i+i+17) for i in range(16)) and 16*16+16+17==289==17**2)
check("(p-1)^2+(p-1)+p = p^2", expand((p-1)**2+(p-1)+p-p**2)==0)
def moser(m): return 1+binomial(m,2)+binomial(m,4)
check("circle regions 1,2,4,8,16,31,57", [moser(i) for i in range(1,8)]==[1,2,4,8,16,31,57])
check("quartic form", expand((n**4-6*n**3+23*n**2-18*n+24)/24-(1+binomial(n,2)+binomial(n,4)).expand(func=True))==0)
# exact geometric count: regions = 1 + chords + sum over interior crossing points (lines through it - 1)
def regions(pts):
    chords=list(itertools.combinations(range(len(pts)),2))
    P={}
    for (i,j),(u,v) in itertools.combinations(chords,2):
        if len({i,j,u,v})<4: continue
        A,B,C,D=[sp.Point(*pts[t]) for t in (i,j,u,v)]
        s1=sp.Segment(A,B); s2=sp.Segment(C,D)
        I=s1.intersection(s2)
        if I:
            q=I[0]; key=(sp.nsimplify(sp.simplify(q.x)),sp.nsimplify(sp.simplify(q.y)))
            P.setdefault(key,set()).update({(i,j),(u,v)})
    return 1+len(chords)+sum(len(s)-1 for s in P.values())
def rat_pt(t): t=Rational(t); return ((1-t**2)/(1+t**2), 2*t/(1+t**2))
gen6=[rat_pt(t) for t in (0,Rational(1,3),Rational(4,5),Rational(3,2),Rational(-7,3),Rational(-2,5))]
check("6 generic points on circle -> 31 regions (exact geometry)", regions(gen6)==31)
hexa=[(sp.cos(sp.pi*j/3),sp.sin(sp.pi*j/3)) for j in range(6)]
check("regular hexagon pins -> 30 regions (3 long diagonals concur)", regions(hexa)==30)
check("glass quotes 31*18=558, 30*18=540, 32*18=576", (31*18,30*18,32*18)==(558,540,576))
check("mc traps 32,30,16,15 distinct from 31 and derived", 2**5==32 and moser(5)==16 and binomial(6,4)==15 and len({31,32,30,16,15})==5)
# --- Lesson 2
prim=lambda L: math.prod(L)+1
check("Euclid numbers 3,7,31,211,2311 prime", [prim([2,3,5,7,11,13][:i]) for i in range(1,6)]==[3,7,31,211,2311] and all(isprime(v) for v in [3,7,31,211,2311]))
check("2*3*5*7*11*13+1 = 30031 = 59*509", prim([2,3,5,7,11,13])==30031==59*509 and isprime(59) and isprime(509))
check("smallest prime factor of 30031 is 59", min(factorint(30031))==59)
check("30031 mod each listed prime = 1", all(30031%q==1 for q in [2,3,5,7,11,13]))
check("30031 mod 17 = 9 (17 does not divide)", 30031%17==9)
check("510511 = 19*97*277", prim([2,3,5,7,11,13,17])==510511==19*97*277)
check("{3,5,7}: 106 = 2*53", prim([3,5,7])==106==2*53)
check("{2,3,5}: 31 prime", prim([2,3,5])==31 and isprime(31))
check("2*3*5*7+1 = 211 prime", prim([2,3,5,7])==211 and isprime(211))
check("2^11-1 = 2047 = 23*89; 2^p-1 prime p=2,3,5,7", 2**11-1==2047==23*89 and all(isprime(2**q-1) for q in (2,3,5,7)))
# --- Lesson 3
check("(2k+1)^2 = 4k^2+4k+1", expand((2*k+1)**2-(4*k**2+4*k+1))==0)
check("a=2k in a^2=2b^2 -> b^2=2k^2", sp.solve(sp.Eq((2*k)**2,2*b**2),b**2)==[2*k**2])
check("a=3k in a^2=3b^2 -> b^2=3k^2", sp.solve(sp.Eq((3*k)**2,3*b**2),b**2)==[3*k**2])
check("squares mod 3 in {0,1}; mod 4 in {0,1}", {i*i%3 for i in range(3)}=={0,1} and {i*i%4 for i in range(4)}=={0,1})
check("sqrt(4)=2/1 witness, b=1 odd", sqrt(4)==2)
check("sqrt2, sqrt3 irrational (sympy)", sqrt(2).is_rational is False and sqrt(3).is_rational is False)
check("7/5 squared = 49/25 = 1.96", Rational(7,5)**2==Rational(49,25) and float(Rational(49,25))==1.96)
check("99/70 squared = 9801/4900; 99^2-2*70^2 = 1", Rational(99,70)**2==Rational(9801,4900) and 99**2-2*70**2==1)
pell=[(3,2),(7,5),(17,12),(41,29),(99,70),(239,169)]
check("Pell near-misses a^2-2b^2 = +-1", all(abs(A*A-2*B*B)==1 for A,B in pell))
check("next near-miss after 41/29 is 99/70", [ (A,B) for A in range(42,240) for B in range(30,170) if abs(A*A-2*B*B)==1][0]==(99,70))
d=70*sqrt(2); check("70*sqrt2 = 98.9949...; 99 overshoots by 0.0051 cm", abs(float(d)-98.99495)<1e-5 and round(99-float(d),4)==0.0051)
check("sqrt2 * sqrt2 = 2 (rational)", sqrt(2)*sqrt(2)==2)
near=[m for m in range(1,200) if abs(m*math.sqrt(2)-round(m*math.sqrt(2)))<0.01]
check("smallest n with n*sqrt2 within 0.01 of an integer is 70", near[0]==70, str(near[:3]))
# --- Lesson 4
def board(N, removed=(), diag=False):
    G=nx.Graph(); cells=[(r,c) for r in range(1,N+1) for c in range(1,N+1) if (r,c) not in removed]
    S=set(cells); G.add_nodes_from(cells)
    steps=[(0,1),(1,0)]+([(1,1),(1,-1)] if diag else [])
    for (r,c) in cells:
        for dr,dc in steps:
            if (r+dr,c+dc) in S: G.add_edge((r,c),(r+dr,c+dc))
    return G,cells
dark=lambda rc:(rc[0]+rc[1])%2==0
def maxmatch(G,cells,bip=True):
    if bip:
        top=[c for c in cells if dark(c)]
        return len(nx.bipartite.hopcroft_karp_matching(G,top_nodes=top))//2
    return len(nx.max_weight_matching(G,maxcardinality=True))
G,c=board(8,{(1,1),(8,8)})
check("mutilated 8x8: 62 squares, 30 dark / 32 light", len(c)==62 and sum(map(dark,c))==30)
check("mutilated 8x8: max dominoes = 30 (not 31)", maxmatch(G,c)==30)
Gd,cd=board(8,{(1,1),(8,8)},diag=True)
check("Break-One-Rule: diagonal dominoes allowed -> 31-domino tiling exists", maxmatch(Gd,cd,bip=False)==31)
allc=[(r,c2) for r in range(1,9) for c2 in range(1,9)]
ok=all(maxmatch(*board(8,{u,v}))==31 for u in allc if dark(u) for v in allc if not dark(v))
check("Gomory: every (dark,light) removal from 8x8 is tileable (1024 cases)", ok)
G4,c4=board(4,{(1,1),(4,3)})
check("toy M1: 4x4 minus (1,1)&(4,3) tileable (7 dominoes)", maxmatch(G4,c4)==7)
GA,cA=board(6,{(1,1),(6,6)})
check("floor A: 6x6 opp corners: 16 dark / 18 light, imbalance 2, untileable", sum(map(dark,cA))==16 and len(cA)-16==18 and maxmatch(GA,cA)==16)
GB,cB=board(6,{(1,1),(1,6)})
check("floor B: 6x6 adjacent corners tileable with 17 panels", maxmatch(GB,cB)==17 and len(cB)==34)
check("floor B cost 17*$14 = $238", 17*14==238)
GC,cC=board(6,{(1,2),(2,1),(5,5),(6,6)})
check("floor C: balanced 16/16 yet max 15 panels (corner trapped)", sum(map(dark,cC))==16 and len(cC)==32 and maxmatch(GC,cC)==15 and GC.degree((1,1))==0)
cnt=[sum(1 for i in range(10) for j in range(10) if (i+j)%4==r) for r in range(4)]
check("10x10 diagonal 4-colouring counts 25,26,25,24 (unequal -> no 1x4 tiling)", cnt==[25,26,25,24], str(cnt))
check("Zero-Divider: a=b => a-b=0", simplify((a-b).subs(a,b))==0)
check("1=2 chain identities hold before the illegal step", expand((a+b)*(a-b)-(a**2-b**2))==0 and expand(b*(a-b)-(a*b-b**2))==0)
check("x=3 variant divides by x-3 = 0", (x-3).subs(x,3)==0 and expand((x-3)*(x+3)-(x**2-9))==0)
check("31 dominoes x 2 = 62", 31*2==62)
fails=[r for r in R if not r[1]]
print(f"{len(R)} checks, {len(R)-len(fails)} passed, {len(fails)} failed")
with open('/workspace/proof-foundry-m1-plan/verify_ch1_math_report.txt','w') as fh:
    for nm,okk,dt in R: fh.write(f"{'PASS' if okk else 'FAIL'}  {nm}{('  ['+dt+']') if dt else ''}\n")
    fh.write(f"\n{len(R)} checks, {len(R)-len(fails)} passed, {len(fails)} failed\n")
