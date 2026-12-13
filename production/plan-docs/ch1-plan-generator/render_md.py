# -*- coding: utf-8 -*-
import re
from c_common import *
from c_l12 import L1,L2
from c_l34 import L3,L4
from c_checkride import TIERS,ITEMS
from c_extra import OPEN_QS,MODEL_SHEETS,HANDOFF
LESSONS=[L1,L2,L3,L4]
FMT_ALL=["tools","commit","bug","plan","mc","argue","break","illegal","proof_strip"]

def prompt(p,full=True):
    s=p['scene']
    if p['cast']: s+=" Cast: "+"; ".join(f"{CAST[k]}, {e}" for k,e in p['cast'])+"."
    if p['sheet']=="HISTORICAL-ONLY": s+=" Historical-only sheet: no lab characters."
    return s+(" "+STYLE if full else " [Style lock §0.1]")
def words(p): return sum(len(t.split()) for _,t in p['caps'])
def avram_n(): return sum(1 for L in LESSONS for p in L['panels'] if any(k=='avram' for k,_ in p['cast']))
def hockey_caps(): 
    kw=re.compile(r"goal|shootout|scoreboard|line change|ice|puck|rink",re.I)
    return [p['id'] for L in LESSONS for p in L['panels'] if any(kw.search(t) for _,t in p['caps'])]
def esc(t): return str(t).replace("|","\\|").replace("\n","<br>")
def mdtable(h,rows):
    o=["| "+" | ".join(h)+" |","|"+"|".join("---" for _ in h)+"|"]
    for r in rows: o.append("| "+" | ".join(esc(c) for c in r)+" |")
    return "\n".join(o)+"\n"
def decisions():
    out=[]
    for k,v in DECISIONS: out.append([k,v.replace("{AVRAM_N}",str(avram_n()))])
    return out
def stats():
    pan=[p for L in LESSONS for p in L['panels']]
    return dict(total=len(pan),lab=sum(p['sheet']=="LAB" for p in pan),hist=sum(p['sheet']!="LAB" for p in pan),
      wavg=round(sum(map(words,pan))/len(pan),1),wmax=max(map(words,pan)),wmin=min(map(words,pan)),
      cards=sum(len(L['codex']) for L in LESSONS))

def script_md():
    S=stats(); o=[]
    o.append(f"# {TITLE}\n\n## {SHELF}\n")
    o.append(mdtable(["Item","Detail"],META))
    o.append("> **Gate reminder.** This is a script and plan only. No app code and no art are produced at this gate. Everything below is written so the M1 build needs zero additional writing.\n")
    o.append("## 0 · Chapter-Wide Decisions\n")
    o.append(mdtable(["Decision","Chapter I value"],decisions()))
    o.append("### 0.1 Image style lock (appended to every prompt)\n\n"+STYLE+"\n")
    o.append("### 0.2 Cast costume locks (inserted verbatim into prompts)\n")
    o.append(mdtable(["Key","Lock"],[[k,v] for k,v in CAST.items()]))
    o.append("### 0.3 Caption conventions\n\nSpeaker codes: `n` console · `a` Avram · `v` Iris · `f` Kit. Two to four short lines per panel, about 40 words maximum, dry and witty, no lectures. "
             f"Measured: {S['total']} panels, average {S['wavg']} words, range {S['wmin']}–{S['wmax']}.\n")
    o.append("### 0.4 CODEX schema\n"); o.append(mdtable(["Field","Meaning"],CODEX_SCHEMA))
    o.append("### 0.5 Shared toy test-hook contract\n"); o+= [f"- {h}" for h in HOOK_CONTRACT]; o.append("")
    for L in LESSONS:
        n=L['num']
        o.append(f"## {n} · Lesson {L['code']} · {L['title']}\n")
        o.append(f"**Story hook (M0).** {L['hook']}\n\n**Dual Core.** {L['core']}\n")
        o.append(f"### {n}.1 STORY · panels\n")
        for p in L['panels']:
            o.append(f"#### `{p['id']}` · {p['sheet']}\n")
            o.append(f"- **Image prompt (4:3):** {prompt(p)}")
            o.append(f"- **Alt text:** {p['alt']}")
            o.append(f"- **Captions** ({words(p)} words):")
            for s_,t in p['caps']: o.append(f"  - `{s_}:` {t}")
            if p['id']=="ch1/f1/p8": o.append("- **Hidden coffee cup:** yes (Chapter I's only cup).")
            o.append("")
        T=L['toy']
        o.append(f"### {n}.2 TOY · {T['name']}\n")
        o.append(mdtable(["Field","Spec"],[["Archetype",T['archetype']],["Test hook","`"+T['hook']+"`"],["Goal",T['goal']],["Controls","\n".join("• "+c for c in T['controls'])],
          *[[m[0],m[1]+"\nTarget: "+m[2]] for m in T['missions']],["Par & stars",T['par']],["Failure that teaches",T['failure']],["Break One Rule",T['breakrule']],["Hook surface",T['hookspec']]]))
        F=L['forge']
        o.append(f"### {n}.3 Forge Job · {F['title']} ({F['time']})\n")
        o.append(f"**Setting.** {F['setting']}\n\n**Inputs.** {F['inputs']}\n")
        o.append(mdtable(["Step","Task (no multiple choice)","Verified answer"],[list(t) for t in F['tasks']]))
        o.append(f"**Scoring.** {F['scoring']}\n\n**Verification.** {F['verify']}\n")
        o.append(f"### {n}.4 CODEX cards\n")
        for c in L['codex']:
            o.append(f"#### `{c['id']}` · "+(c['title'] if c['title'].startswith(c['kind']+":") else f"{c['kind']} · {c['title']}")+"\n")
            rows=[["id",c['id']],["ch","1"],["sub",str(n)],["kind",c['kind']],["title",c['title']],["plain",c['plain']],["eq",c['eq']],["sym",c['sym']],["who",c['who']],["when",c['when']],["limits",c['limits']],["stack",c['stack'] or "—"],["bonus",c['bonus'] or "—"],["badges",", ".join("`"+b+"`" for b in c['badges']) or "none"],["LITE CODEX",c['lite']],["DEEP CODEX",c['deep']]]
            o.append(mdtable(["Field","Value"],rows))
        o.append(f"### {n}.5 PROOF LOG\n")
        o.append(mdtable(["Version","Tag","Entry"],[list(x) for x in L['log']]))
        pl=L['plate']
        o.append(f"**THEOREM VAULTED plate · {pl['title']}.** {pl['stmt']}\n\n- Online: `{pl['online']}`\n- Offline: `{pl['offline']}`\n")
        o.append(f"### {n}.6 MARGIN NOTES\n")
        o.append(mdtable(["Tag","Record","Text","Unlocks"],[list(m) for m in L['margin']]))
    o.append("## 5 · Scrap Heap & Vault Ledger\n")
    o.append(mdtable(["After","Plates","Pins","Plate vaulted"],[[f"{L['code']}",str(L['num']),str({1:2,2:3,3:4,4:6}[L['num']]),L['plate']['title']] for L in LESSONS]))
    o.append("## 6 · Art Budget & Model Sheets\n")
    o.append(f"Story panels: **{S['total']}** ({S['lab']} LAB + {S['hist']} HISTORICAL-ONLY), within the ~40–52 envelope; up to 12 re-roll slots in reserve. Lab and historical-only sheets live in separate folders (`art/sheets/lab/`, `art/sheets/historical/`).\n")
    o.append(mdtable(["Sheet type","Sheet","Contents"],MODEL_SHEETS))
    o.append("## 7 · Build Hand-off Checklist\n"); o+=[f"- {h}" for h in HANDOFF]; o.append("")
    o.append("## 8 · Math Verification & Guardrail Audit\n")
    o.append(open('./verify_summary.md').read())
    o.append("## 9 · OPEN QUESTIONS (defaults used)\n")
    for i,(q,a) in enumerate(OPEN_QS,1): o.append(f"{i}. {q} **Default:** {a}")
    o.append("")
    return "\n".join(o)

def checkride_md():
    o=[f"# The Proof Foundry · Chapter I Checkride Plan (IRIS ASKS)\n\n## {SHELF}\n"]
    o.append(mdtable(["Item","Detail"],META))
    o.append("> Plan level for Alex Bucur's approval: item intents, formats, tags and verified answers. Full item code and the 200-seed generators are written at build time.\n")
    o.append("## 1 · Tier Ladder, Splash & Economy\n")
    o.append(mdtable(["Tier","Foundry zone","Pool / draw / pass","Splash (Sierpiński depth)","Unlock","Stamp"],[[t['name'],t['zone'],f"{t['pool']} / {t['draw']} / {t['passn']}",str(t['splash']),t['unlock'],t['cert']] for t in TIERS]))
    o+=["- Splash: pure HTML/Canvas, 2.5 s, indigo and warm gold; `SKIP →`, tap, Space, Enter or Esc; `prefers-reduced-motion` shows one still frame.",
        "- Iris wears the **examiner look** (glasses low, hair pinned up, brass clipboard, Break-It Hammer) on IRIS ASKS screens only. Uncle Paul appears only on The Book tier.",
        "- Fuel 100 per run; each hint costs 25 and caps that item's credit at 0.5. Pass rules `5/4 · 4/3 · 3/2 · 3/2`.",
        "- Draws are seeded; randomised items (S4, W2, H3, B4 variants) are verified over 200 seeds by `tests/verify_math.py`.",
        "- On a Theorem-tier pass: PROOF LOG `v1.5 · LEDGER · SHELF I CERTIFIED: UNBREAKABLE ✓ (VAULT CERTIFIED)`.\n"]
    o.append("## 2 · Per-Tier Item Plan\n")
    for t in TIERS:
        it=ITEMS[t['key']]
        o.append(f"### {t['key'][1]} · {t['name']} (pool {t['pool']}, draw {t['draw']}, pass {t['passn']})\n")
        o.append(mdtable(["ID","Format","Core","N/C","Flag","Item plan","Verified answer","Concept & math verification"],
          [[i[0],"`"+i[1]+"`",i[2],"Numeric" if i[3]=="N" else "Conceptual",(i[4]+" — "+i[5]) if i[4] else "—",i[6],i[7],i[8]] for i in it]))
    o.append("## 3 · Calibration Matrix\n"); o.append(calib_md())
    o.append("## 4 · Heavy-Math & Advanced-Proof Quick Index\n")
    o.append(mdtable(["Item","Tier","Flag","Note"],quick_index()))
    o.append("Script-side flags: CODEX `ch1-f3-c4` Lowest Terms & Well-Ordering (`adv:1`); CODEX `ch1-f1-c3` BONUS polynomial sketch (`adv:1`); Toy I.1 `M4` concurrent chords (`heavy:1`, BONUS). Flags are hidden from Avram and shown only in Alex Bucur's review PDFs.\n")
    o.append("## 5 · Math Verification\n")
    o.append(open('./verify_summary.md').read())
    o.append("## 6 · Open Questions\n\nSee `ch1-script.md` Section 9 (questions 10 and 11 cover checkride calibration and item B3).\n")
    return "\n".join(o)

def calib_rows():
    rows=[]
    tgt={"T1":"75–82% pass","T2":"75–82% pass","T3":"75–82% pass","T4":"~67% pass"}
    for t in TIERS:
        it=ITEMS[t['key']]; nn=sum(i[3]=="N" for i in it); c=len(it)-nn
        c1=sum(i[2]=="Core 1" for i in it)
        rows.append([t['name'],str(len(it)),f"{nn} ({round(100*nn/len(it))}%)",f"{c} ({round(100*c/len(it))}%)",f"{c1} / {len(it)-c1}",tgt[t['key']]])
    allit=[i for k in ITEMS for i in ITEMS[k]]; nn=sum(i[3]=="N" for i in allit)
    rows.append(["All tiers",str(len(allit)),f"{nn} ({round(100*nn/len(allit))}%)",f"{len(allit)-nn} ({round(100*(len(allit)-nn)/len(allit))}%)",f"{sum(i[2]=='Core 1' for i in allit)} / {sum(i[2]=='Core 2' for i in allit)}","—"])
    return rows
def fmt_rows():
    rows=[]
    for t in TIERS:
        it=ITEMS[t['key']]; rows.append([t['name']]+[str(sum(i[1]==f for i in it)) for f in FMT_ALL])
    allit=[i for k in ITEMS for i in ITEMS[k]]
    rows.append(["Total"]+[str(sum(i[1]==f for i in allit)) for f in FMT_ALL]); return rows
def calib_md():
    return ("**Numeric vs Conceptual share and target pass rates.** Tiers 1–3 hold 6 of 8 numeric items (75%, inside the 75–82% band); The Book holds 4 of 6 conceptual (67%).\n\n"+
      mdtable(["Tier","Items","Numeric","Conceptual","Core 1 / Core 2","Target pass rate"],calib_rows())+
      "\n**Format distribution.** All 9 Chapter I formats appear (`construct` starts in Ch III–IV). `plan` ×2, `proof_strip` ×3, `mc` ×1 (rare, 4 Troublemaker traps).\n\n"+
      mdtable(["Tier"]+["`"+f+"`" for f in FMT_ALL],fmt_rows()))
def quick_index():
    return [[i[0],t['name'],i[4],i[5]] for t in TIERS for i in ITEMS[t['key']] if i[4]]
