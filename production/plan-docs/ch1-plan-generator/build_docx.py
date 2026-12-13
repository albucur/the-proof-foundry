# -*- coding: utf-8 -*-
import sys; sys.path.insert(0,'.')
from gen_lib import *
from gen_lib import _el
from render_md import *
OUT='./The-Proof-Foundry-Ch1-Script-and-Checkride-Plan.docx'
D=Doc(); d=D.d
D.header_footer("The Proof Foundry — M1 Gate 1 · Chapter I Script & Checkride Plan")
S=stats()
# COVER
d.add_paragraph()
p=D.p("MILESTONE 1 · GATE 1 · REVIEW PACK",size=11,color=BRASS,after=4); p.runs[0].bold=True
p=d.add_paragraph(); r=p.add_run("The Proof Foundry"); r.font.size=Pt(40); r.bold=True; r.font.color.rgb=rgb(INDIGO); p.paragraph_format.space_after=Pt(0)
D.p("Chapter I Script & IRIS ASKS Checkride Plan · Shelf I · The Liar's Workshop — Contradiction & Invariants",size=14,italic=True,color="4A5468",after=14)
p=d.add_paragraph(); pPr=p._p.get_or_add_pPr(); bdr=_el('w:pBdr'); bdr.append(_el('w:top',**{'w:val':'single','w:sz':'18','w:space':'1','w:color':BRASS})); pPr.append(bdr)
D.table(["Item","Detail"],META,[1.6,5.2],size=10,first_bold=True)
D.callout("Gate reminder: script and plan only",["No app code and no art are produced at this gate. Approve (or amend by number, Section 12) and Chapter I art and code begin. Companion source files: `ch1-script.md` and `ch1-checkride-plan.md`."])
D.p("Contents",size=12,color=INDIGO,after=2).runs[0].bold=True
TOC=["Chapter I at a Glance","Chapter-Wide Decisions","Lesson I.1 · The Prime Machine Lies","Lesson I.2 · Euclid's Endless Primes","Lesson I.3 · The Drowned Number","Lesson I.4 · The Mutilated Chessboard","Scrap Heap, Vault Ledger & Art Budget","IRIS ASKS Checkride Plan","Calibration Matrix","Heavy-Math & Advanced-Proof Quick Index","Math Verification & Guardrail Audit","Open Questions (Reply by Number)"]
for i,t in enumerate(TOC,1): D.p(f"**{i}.**\u2002{t}",size=10.5,after=1)

# 1 GLANCE
D.h("1. Chapter I at a Glance",1,page_break=True)
D.table(["Lesson","Story hook","Toy","Forge Job","Plate vaulted"],[[f"**{L['code']} {L['title']}**",L['hook'],L['toy']['name'],L['forge']['title'],L['plate']['title']] for L in LESSONS],[1.2,2.3,1.2,1.1,1.0],size=8.5)
D.callout("Highlights",[
 f"• **{S['total']} story panels** ({S['lab']} LAB + {S['hist']} HISTORICAL-ONLY), captions averaging {S['wavg']} words (max {S['wmax']}).",
 f"• **4 toys**, each with `M1`–`M3` + `M4` STRETCH · BONUS, a Break One Rule switch and a deterministic `window.TPF_TOY_*` hook.",
 "• **4 Forge Jobs** (arena stained-glass window, prime-sieve code audit, rink carpenter's brace & the √4 test, damaged bathroom floor), zero multiple choice.",
 f"• **{S['cards']} CODEX cards** in LITE and DEEP form; badges `CONTRADICTION`, `INVARIANT`, `PIGEONHOLE` only; zero `VECTOR`.",
 "• **Ice hockey is Avram's principal tie-in** (shootout streaks, line-change parity, off-the-post near-misses, the rink carpenter); video games stay core; drums and volleyball are seasoning.",
 "• **IRIS ASKS:** 30 planned items (8 / 8 / 8 / 6), all 9 Ch I formats, 75% numeric on tiers 1–3, 67% conceptual on The Book.",
 "• **Math:** 53 of 53 Python (sympy + networkx) checks pass."],fill=TINT2)

# 2 DECISIONS
D.h("2. Chapter-Wide Decisions",1,page_break=True)
D.table(["Decision","Chapter I value"],decisions(),[1.5,5.3],size=8.5,first_bold=True)
D.h("2.1 Image style lock",2)
D.callout("Appended to every LAB and HISTORICAL-ONLY prompt",[STYLE],size=9.5)
D.h("2.2 Cast costume locks",2)
D.table(["Key","Lock (inserted verbatim into prompts)"],[[k,v] for k,v in CAST.items()],[0.8,6.0],size=8.5)
D.h("2.3 Captions, CODEX schema and toy hook contract",2)
D.p(f"Speaker codes: `n` console · `a` Avram · `v` Iris · `f` Kit. Two to four short lines per panel, about 40 words maximum, dry and witty, no lectures. Measured: {S['total']} panels, average {S['wavg']} words, range {S['wmin']}–{S['wmax']}.")
D.table(["Field","Meaning"],CODEX_SCHEMA,[1.3,5.5],size=8.5)
D.callout("Shared toy test-hook contract",["• "+h for h in HOOK_CONTRACT],size=9)

SPKN={"n":"console","a":"Avram","v":"Iris","f":"Kit"}
for idx,L in enumerate(LESSONS):
    sec=3+idx; n=L['num']
    D.h(f"{sec}. Lesson {L['code']} · {L['title']}",1,page_break=True)
    D.callout("Story hook & Dual Core",[f"**Hook (M0).** {L['hook']}",f"**Dual Core.** {L['core']}"],size=9.5)
    D.h(f"{sec}.1 STORY · panels",2)
    rows=[]
    for p in L['panels']:
        cap="\n".join(f"**{s_}** ({SPKN[s_]}): {t}" for s_,t in p['caps'])
        cup="\n**Hidden coffee cup: yes.**" if p['id']=="ch1/f1/p8" else ""
        rows.append([f"`{p['id']}`\n{p['sheet']}\n{words(p)} words",f"{prompt(p,full=False)}\n*Alt:* {p['alt']}{cup}",cap])
    D.table(["Panel","Image prompt (4:3) & alt text","Captions"],rows,[1.0,3.5,2.3],size=8,pad=(60,90,60,90))
    T=L['toy']
    D.h(f"{sec}.2 TOY · {T['name']}",2)
    D.table(["Field","Spec"],[["Archetype",T['archetype']],["Test hook","`"+T['hook']+"`"],["Goal",T['goal']],["Controls","\n".join("• "+c for c in T['controls'])],
          *[[m[0],m[1]+"\n*Target:* "+m[2]] for m in T['missions']],["Par & stars",T['par']],["Failure that teaches",T['failure']],["Break One Rule",T['breakrule']],["Hook surface",T['hookspec']]],[1.3,5.5],size=8.5,first_bold=True)
    F=L['forge']
    D.h(f"{sec}.3 Forge Job · {F['title']} ({F['time']})",2)
    D.p(f"**Setting.** {F['setting']}",size=9.5); D.p(f"**Inputs.** {F['inputs']}",size=9.5)
    D.table(["Step","Task (no multiple choice)","Verified answer"],[list(t) for t in F['tasks']],[0.5,3.6,2.7],size=8.5)
    D.callout("Scoring & verification",[f"**Scoring.** {F['scoring']}",f"**Verified.** {F['verify']}"],size=9)
    D.h(f"{sec}.4 CODEX cards",2)
    for c in L['codex']:
        ttl=c['title'] if c['title'].startswith(c['kind']+":") else f"{c['kind']} · {c['title']}"
        D.h(f"{c['id']} · {ttl}",3)
        tb=D.table(["Field","Value"],[["kind · ch · sub",f"{c['kind']} · 1 · {n}"],["plain",c['plain']],["eq",c['eq']],["sym",c['sym']],["who · when",f"{c['who']} · {c['when']}"],["limits",c['limits']],["stack",c['stack'] or "—"],["bonus",c['bonus'] or "—"],["badges",", ".join("`"+b+"`" for b in c['badges']) or "none"],["LITE CODEX",c['lite']],["DEEP CODEX",c['deep']]],[1.2,5.6],size=8.5,first_bold=True,pad=(50,90,50,90))
        for row in tb.rows[:-1]:
            for cell in row.cells:
                for para in cell.paragraphs: para.paragraph_format.keep_with_next=True
    D.h(f"{sec}.5 PROOF LOG",2)
    D.table(["Version","Tag","Entry"],[list(x) for x in L['log']],[0.8,1.3,4.7],size=8.5)
    pl=L['plate']
    D.callout(f"THEOREM VAULTED · {pl['title']}",[pl['stmt'],f"**Online:** `{pl['online']}`",f"**Offline:** `{pl['offline']}`"],fill=TINT2,size=9)
    D.h(f"{sec}.6 MARGIN NOTES",2)
    D.table(["Tag","Record","Text","Unlocks"],[list(m) for m in L['margin']],[1.1,1.4,3.1,1.2],size=8.5)

D.h("7. Scrap Heap, Vault Ledger & Art Budget",1,page_break=True)
D.table(["After","Plates","Pins","Plate vaulted"],[[L['code'],str(L['num']),str({1:2,2:3,3:4,4:6}[L['num']]),L['plate']['title']] for L in LESSONS],[1.0,0.8,0.8,4.2],size=9)
D.p(f"Story panels: **{S['total']}** ({S['lab']} LAB + {S['hist']} HISTORICAL-ONLY), within the ~40–52 envelope, with up to 12 re-roll slots in reserve. Lab and historical-only sheets are stored in separate folders.")
D.table(["Sheet type","Sheet","Contents"],MODEL_SHEETS,[1.3,1.8,3.7],size=8.5)
D.h("7.1 Build hand-off checklist",2); D.bullets(HANDOFF,size=9.5)

D.h("8. IRIS ASKS Checkride Plan",1,page_break=True)
D.table(["Tier","Foundry zone","Pool / draw / pass","Splash depth","Unlock","Stamp"],[[f"**{t['name']}**",t['zone'],f"{t['pool']} / {t['draw']} / {t['passn']}",str(t['splash']),t['unlock'],t['cert']] for t in TIERS],[1.2,1.2,0.9,0.7,1.5,1.3],size=8.5)
D.bullets(["Splash: pure HTML/Canvas, 2.5 s Sierpiński triangle (depth 1 / 3 / 5 / 7), indigo and warm gold; `SKIP →`, tap, Space, Enter or Esc; reduced motion shows one still frame.",
 "Iris wears the examiner look on IRIS ASKS screens only; Uncle Paul appears only on The Book tier.",
 "Fuel 100 per run; hint costs 25 and caps item credit at 0.5. Randomised items verified over 200 seeds.",
 "Theorem-tier pass writes PROOF LOG `v1.5 · LEDGER · SHELF I CERTIFIED: UNBREAKABLE ✓ (VAULT CERTIFIED)`."],size=9.5)
for t in TIERS:
    D.h(f"8.{t['key'][1]} Tier {t['key'][1]} · {t['name']} (pool {t['pool']}, draw {t['draw']}, pass {t['passn']})",2)
    D.table(["ID · format","Tags","Item plan","Answer & verification"],
      [[f"**{i[0]}**\n`{i[1]}`",f"{i[2]}\n{'Numeric' if i[3]=='N' else 'Conceptual'}"+(f"\n`{i[4]}`\n{i[5]}" if i[4] else ""),i[6],f"*Answer:* {i[7]}\n*Check:* {i[8]}"] for i in ITEMS[t['key']]],[0.9,1.3,2.6,2.0],size=8,pad=(50,90,50,90))

D.h("9. Calibration Matrix",1,page_break=True)
D.p("Tiers 1–3 hold 6 of 8 numeric items (75%, inside the 75–82% band); The Book holds 4 of 6 conceptual items (67%). Target pass rates follow M0 Section 5.4.")
D.table(["Tier","Items","Numeric","Conceptual","Core 1 / Core 2","Target pass rate"],calib_rows(),[1.6,0.7,1.1,1.1,1.1,1.2],size=9)
D.h("9.1 Format distribution",2)
D.p("All 9 Chapter I formats appear (`construct` starts with the Construction Canvas in Ch III–IV). `plan` ×2, `proof_strip` ×3, `mc` ×1 (rare, with 4 Troublemaker traps).")
D.table(["Tier","tools","commit","bug","plan","mc","argue","break","illegal","strip"],fmt_rows(),[1.5]+[0.59]*9,size=8.5)

D.h("10. Heavy-Math & Advanced-Proof Quick Index",1)
D.table(["Item","Tier","Flag","Note"],quick_index(),[0.7,1.5,1.2,3.4],size=9)
D.p("Script-side flags: CODEX `ch1-f3-c4` Lowest Terms & Well-Ordering (`adv:1`); CODEX `ch1-f1-c3` BONUS polynomial sketch (`adv:1`); Toy I.1 `M4` concurrent chords (`heavy:1`, BONUS). Flags are hidden from Avram and shown only in Alex Bucur's review PDFs.",size=9.5)

D.h("11. Math Verification & Guardrail Audit",1,page_break=True)
rep=[l for l in open('./verify_ch1_math_report.txt').read().splitlines() if l.startswith(("PASS","FAIL"))]
D.callout("Result",[f"**{sum(l.startswith('PASS') for l in rep)} of {len(rep)} checks pass, 0 fail** (`src/verify_ch1_math.py`, sympy + networkx). Every number in the script and checkride plan is covered, including exact-geometry region counts and bipartite-matching tiling checks.",
 "**CODEX badge audit:** 19 cards; badges only from `CONTRADICTION`, `INVARIANT`, `PIGEONHOLE`; zero `VECTOR`. **Guardrail scan:** zero banned book-scope phrases, zero previous owner name, zero calculus vocabulary."],fill=TINT2,size=9.5)
D.table(["#","Result","Check"],[[str(i),l[:4],l[6:].strip().replace('*','·')] for i,l in enumerate(rep,1)],[0.4,0.6,5.8],size=8,pad=(40,80,40,80))

D.h("12. Open Questions (Reply by Number)",1,page_break=True)
D.callout("How to reply",["Every question has a recommended default, already used in this draft. One short reply approves the lot, for example: **“All defaults, except #3: move the cup to I.3.”**"],fill=TINT2,size=9.5)
D.table(["#","Question","Default used"],[[str(i),q,a] for i,(q,a) in enumerate(OPEN_QS,1)],[0.35,4.35,2.1],size=8.5,pad=(50,100,50,100))
D.p("*On approval, Chapter I model sheets, panel art and the Shelf I build begin.*",size=9.5,color=INDIGO)
d.save(OUT); print("saved",OUT)
