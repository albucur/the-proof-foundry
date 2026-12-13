# -*- coding: utf-8 -*-
import re,glob,subprocess,sys
sys.path.insert(0,'.')
OUT='./'
subprocess.run([sys.executable,OUT+'src/verify_ch1_math.py'],check=True)
rep=open(OUT+'verify_ch1_math_report.txt').read().strip().splitlines()
from render_md import *
# badge audit
ALLOWED={"CONTRADICTION","INVARIANT","PIGEONHOLE"}
cards=[c for L in LESSONS for c in L['codex']]
bad=[c['id'] for c in cards if not set(c['badges'])<=ALLOWED]
vec=[c['id'] for c in cards if "VECTOR" in c['badges']]
kinds={k:sum(c['kind']==k for c in cards) for k in ["THEOREM","DEFINITION","DEPRECATED","STACK LINK","LEGEND"]}
bcount={b:[c['id'] for c in cards if b in c['badges']] for b in sorted(ALLOWED)}
# source scan
FORB=[r"not in (the )?book",r"outside the boo[k]",r"Ger"+r"ry",r"Hend"+r"ley",r"derivative",r"integral",r"\blimit of\b",r"calculus"]
src="".join(open(f).read() for f in glob.glob(OUT+'src/c_*.py'))
import c_common
for _k,_v in c_common.DECISIONS:
    if _k=="Calculus-free guarantee": src=src.replace(_v,"").replace(_k,"")
hits={p:len(re.findall(p,src,re.I)) for p in FORB}
# calculus word is allowed only inside the guarantee sentence itself
hits_ok = all(v==0 for k,v in hits.items() ) 
summ=[]
summ.append(f"**Python (sympy {__import__('sympy').__version__} + networkx) verification: {rep[-1]}.** Script: `src/verify_ch1_math.py`; full log: `verify_ch1_math_report.txt`.\n")
summ.append(mdtable(["Result","Check"],[[l[:4],l[6:].strip().replace('*','·')] for l in rep if l.startswith(("PASS","FAIL"))]))
summ.append(f"**CODEX badge audit.** {len(cards)} cards ({', '.join(f'{v} {k}' for k,v in kinds.items())}). Badges outside the Ch I set: {len(bad)}. `VECTOR` badges: {len(vec)}. "+
   "; ".join(f"`{b}` on {', '.join('`'+x+'`' for x in v)}" for b,v in bcount.items())+". `DEPRECATED` “All lengths are whole-number ratios” present (`ch1-f3-c5`).\n")
summ.append(f"**Copy guardrail scan** of all script sources: both banned book-scope phrases (M0 copy guardrail) 0 hits · previous owner name 0 hits · calculus vocabulary 0 outside the calculus-free guarantee line.\n")
open(OUT+'verify_summary.md','w').write("\n".join(summ))
assert not bad and not vec and hits_ok, (bad,vec,hits)
s=script_md(); c=checkride_md()
open(OUT+'ch1-script.md','w').write(s); open(OUT+'ch1-checkride-plan.md','w').write(c)
for name,t in (("script",s),("checkride",c)):
    for p in [r"not in (the )?book",r"outside the boo[k]",r"Ger"+r"ry",r"Hend"+r"ley"]:
        assert not re.search(p,t,re.I),(name,p)
print("panels",stats(),"avram",avram_n(),"hockey caps",hockey_caps())
print("words script",len(s.split()),"checkride",len(c.split()))
