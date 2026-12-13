import re
from docx import Document
from docx.shared import Pt, RGBColor, Inches, Emu
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.enum.table import WD_TABLE_ALIGNMENT
from docx.enum.section import WD_SECTION
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

INDIGO="1B2A4A"; BRASS="B8860B"; GOLD="C69214"; TINT="F6F4EE"; TINT2="EEF2F8"; INK="1F242D"; GRID="C9CED8"
FONT="Calibri"; MONO="Consolas"
def rgb(h): return RGBColor.from_string(h)

def _el(tag, **attrs):
    e=OxmlElement(tag)
    for k,v in attrs.items(): e.set(qn(k),str(v))
    return e

MATHCH=set("²³√πθ≤≥≠→°Σ×−·∤≡ⁿˣ⁰⁻⁹⁶⁴ᵖ¹")
def is_math(t):
    if any(c in MATHCH for c in t): return True
    if ' + ' in t or ' = ' in t or '^' in t or ' > ' in t or ' < ' in t: return True
    if len(t)<=3: return True
    if re.match(r'(sin|cos|log|mod |f\(|a·f)',t): return True
    if re.search(r'\d',t) and not re.search(r'[/_.{}<>?%]',t): return True
    if re.fullmatch(r'[\d,\s.:/]+',t): return True
    return False
TOK=re.compile(r'(\*\*\*.+?\*\*\*|\*\*.+?\*\*|\*[^*]+?\*|`[^`]+?`)')
def rich(p, text, size=None, color=INK, bold=False, italic=False):
    for part in TOK.split(text):
        if not part: continue
        b,i,m=bold,italic,False; mathrun=False
        if part.startswith('***'): part=part[3:-3]; b=True; i=True
        elif part.startswith('**'): part=part[2:-2]; b=True
        elif part.startswith('`'):
            part=part[1:-1]
            if is_math(part): mathrun=True
            else: m=True
        elif part.startswith('*'): part=part[1:-1]; i=True
        r=p.add_run(part); r.bold=b; r.italic=i
        r.font.color.rgb=rgb(color)
        if size: r.font.size=Pt(size)
        if mathrun:
            r.font.color.rgb=rgb("2B3A67" if color==INK else color)
        if m:
            r.font.name=MONO; r._element.rPr.rFonts.set(qn('w:eastAsia'),MONO)
            r._element.rPr.rFonts.set(qn('w:hAnsi'),MONO); r._element.rPr.rFonts.set(qn('w:ascii'),MONO)
            r.font.size=Pt((size or 10.5)-1); r.font.color.rgb=rgb("3A2A6A" if color==INK else color)
    return p

class Doc:
    def __init__(s):
        d=s.d=Document()
        sec=d.sections[0]
        sec.page_width=Inches(8.5); sec.page_height=Inches(11)
        for a in ('left_margin','right_margin'): setattr(sec,a,Inches(0.85))
        sec.top_margin=Inches(0.9); sec.bottom_margin=Inches(0.85)
        sec.header_distance=Inches(0.4); sec.footer_distance=Inches(0.4)
        s.W=8.5-1.7
        st=d.styles['Normal']; st.font.name=FONT; st.font.size=Pt(10.5); st.font.color.rgb=rgb(INK)
        st.element.rPr.rFonts.set(qn('w:eastAsia'),FONT)
        st.paragraph_format.space_after=Pt(6); st.paragraph_format.line_spacing=1.12
        for lvl,sz,col,sb,sa in ((1,19,INDIGO,18,8),(2,14,INDIGO,14,5),(3,11.5,BRASS,10,3)):
            h=d.styles[f'Heading {lvl}']; h.font.name=FONT; h.font.size=Pt(sz); h.font.bold=True
            h.font.color.rgb=rgb(col); h.font.italic=False
            rf=h.element.rPr.rFonts
            for k in ('w:ascii','w:hAnsi','w:eastAsia','w:cs'): rf.set(qn(k),FONT)
            for k in ('w:asciiTheme','w:hAnsiTheme','w:eastAsiaTheme','w:cstheme'):
                if rf.get(qn(k)) is not None: del rf.attrib[qn(k)]
            pf=h.paragraph_format; pf.keep_with_next=True; pf.space_before=Pt(sb); pf.space_after=Pt(sa)
        s.d.styles['Heading 1'].paragraph_format.page_break_before=False
        lb=d.styles['List Bullet']; lb.font.name=FONT; lb.font.size=Pt(10.5)
        lb.paragraph_format.space_after=Pt(3)

    def h(s,text,lvl=1,page_break=False):
        p=s.d.add_heading('',level=lvl)
        if page_break: p.paragraph_format.page_break_before=True
        rich(p,text,color=INDIGO if lvl<3 else BRASS, bold=True)
        p.paragraph_format.keep_with_next=True
        if lvl==1:
            pPr=p._p.get_or_add_pPr(); bdr=_el('w:pBdr')
            bdr.append(_el('w:bottom',**{'w:val':'single','w:sz':'12','w:space':'4','w:color':BRASS})); pPr.append(bdr)
        return p
    def p(s,text,size=None,italic=False,align=None,after=None,keep=False,color=INK):
        p=s.d.add_paragraph(); rich(p,text,size=size,italic=italic,color=color)
        if align: p.alignment=align
        if after is not None: p.paragraph_format.space_after=Pt(after)
        if keep: p.paragraph_format.keep_with_next=True
        return p
    def bullets(s,items,size=None):
        for t in items:
            p=s.d.add_paragraph(style='List Bullet'); rich(p,t,size=size)
    def numbered(s,items):
        for i,t in enumerate(items,1):
            p=s.d.add_paragraph(); p.paragraph_format.left_indent=Inches(0.3); p.paragraph_format.first_line_indent=Inches(-0.3)
            p.paragraph_format.space_after=Pt(3); rich(p,f"**{i}.**\u2002"+t)

    def _cell_fmt(s,cell,fill=None,w=None,pad=(80,110,80,110)):
        tcPr=cell._tc.get_or_add_tcPr()
        if w is not None:
            tcW=tcPr.find(qn('w:tcW'))
            if tcW is None: tcW=_el('w:tcW'); tcPr.append(tcW)
            tcW.set(qn('w:w'),str(int(w*1440))); tcW.set(qn('w:type'),'dxa')
        if fill:
            tcPr.append(_el('w:shd',**{'w:val':'clear','w:color':'auto','w:fill':fill}))
        mar=_el('w:tcMar')
        for side,v in zip(('top','left','bottom','right'),pad):
            mar.append(_el(f'w:{side}',**{'w:w':str(v),'w:type':'dxa'}))
        tcPr.append(mar)

    def _tbl_props(s,t,widths,borders=True):
        tbl=t._tbl; tblPr=tbl.tblPr
        lay=_el('w:tblLayout',**{'w:type':'fixed'}); tblPr.append(lay)
        tw=tblPr.find(qn('w:tblW'))
        if tw is None: tw=_el('w:tblW'); tblPr.append(tw)
        tw.set(qn('w:w'),str(int(sum(widths)*1440))); tw.set(qn('w:type'),'dxa')
        if borders:
            b=_el('w:tblBorders')
            for side in ('top','left','bottom','right','insideH','insideV'):
                b.append(_el(f'w:{side}',**{'w:val':'single','w:sz':'4','w:space':'0','w:color':GRID}))
            tblPr.append(b)
        grid=tbl.tblGrid
        for gc,wd in zip(grid.findall(qn('w:gridCol')),widths): gc.set(qn('w:w'),str(int(wd*1440)))

    def _row_props(s,row,header=False):
        trPr=row._tr.get_or_add_trPr()
        trPr.append(_el('w:cantSplit'))
        if header: trPr.append(_el('w:tblHeader'))

    def table(s,headers,rows,widths,size=9,first_bold=False,zebra=True,pad=(80,110,80,110)):
        tot=sum(widths); widths=[w*s.W/tot for w in widths]
        t=s.d.add_table(rows=1,cols=len(headers)); t.alignment=WD_TABLE_ALIGNMENT.CENTER
        t.autofit=False
        s._tbl_props(t,widths)
        hr=t.rows[0]; s._row_props(hr,header=True)
        for c,txt,w in zip(hr.cells,headers,widths):
            s._cell_fmt(c,fill=INDIGO,w=w)
            p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(0); p.paragraph_format.keep_with_next=True
            rich(p,txt,size=size,color="FFFFFF",bold=True)
        for ri,r in enumerate(rows):
            row=t.add_row(); s._row_props(row)
            for ci,(c,txt,w) in enumerate(zip(row.cells,r,widths)):
                s._cell_fmt(c,fill=(TINT if (zebra and ri%2==1) else None),w=w,pad=pad)
                lines=txt.split('\n') if isinstance(txt,str) else txt
                for li,line in enumerate(lines):
                    p=c.paragraphs[0] if li==0 else c.add_paragraph()
                    p.paragraph_format.space_after=Pt(2); p.paragraph_format.line_spacing=1.05
                    rich(p,line,size=size,bold=(first_bold and ci==0))
        s.d.add_paragraph().paragraph_format.space_after=Pt(2)
        return t

    def callout(s,title,lines,fill=TINT,border=BRASS,size=10):
        t=s.d.add_table(rows=1,cols=1); t.alignment=WD_TABLE_ALIGNMENT.CENTER
        s._tbl_props(t,[s.W],borders=False)
        tblPr=t._tbl.tblPr; b=_el('w:tblBorders')
        b.append(_el('w:left',**{'w:val':'single','w:sz':'36','w:space':'0','w:color':border}))
        for side in ('top','bottom','right','insideH','insideV'): b.append(_el(f'w:{side}',**{'w:val':'nil'}))
        tblPr.append(b)
        row=t.rows[0]; s._row_props(row)
        c=row.cells[0]; s._cell_fmt(c,fill=fill,w=s.W,pad=(130,220,130,200))
        p=c.paragraphs[0]; p.paragraph_format.space_after=Pt(4); p.paragraph_format.keep_with_next=True
        rich(p,title,size=size+1,color=INDIGO,bold=True)
        for line in lines:
            bullet=line.startswith('• ')
            q=c.add_paragraph(); q.paragraph_format.space_after=Pt(3)
            if bullet:
                q.paragraph_format.left_indent=Inches(0.2); q.paragraph_format.first_line_indent=Inches(-0.15)
            rich(q,line,size=size)
        s.d.add_paragraph().paragraph_format.space_after=Pt(4)

    def header_footer(s,header_text):
        sec=s.d.sections[0]; sec.different_first_page_header_footer=True
        hp=sec.header.paragraphs[0]; hp.alignment=WD_ALIGN_PARAGRAPH.RIGHT
        r=hp.add_run(header_text); r.font.size=Pt(8.5); r.font.color.rgb=rgb(INDIGO); r.italic=True
        pPr=hp._p.get_or_add_pPr(); bdr=_el('w:pBdr')
        bdr.append(_el('w:bottom',**{'w:val':'single','w:sz':'6','w:space':'3','w:color':BRASS})); pPr.append(bdr)
        fp=sec.footer.paragraphs[0]; fp.alignment=WD_ALIGN_PARAGRAPH.CENTER
        def run(t):
            r=fp.add_run(t); r.font.size=Pt(8.5); r.font.color.rgb=rgb(INDIGO); return r
        def field(code):
            r=run(''); r._r.append(_el('w:fldChar',**{'w:fldCharType':'begin'}))
            r2=run(''); it=_el('w:instrText'); it.set(qn('xml:space'),'preserve'); it.text=f' {code} '; r2._r.append(it)
            r3=run(''); r3._r.append(_el('w:fldChar',**{'w:fldCharType':'separate'}))
            run('1')
            r5=run(''); r5._r.append(_el('w:fldChar',**{'w:fldCharType':'end'}))
        run('Page '); field('PAGE'); run(' of '); field('NUMPAGES')
    def page_break(s):
        s.d.add_paragraph().add_run().add_break(WD_BREAK.PAGE)
