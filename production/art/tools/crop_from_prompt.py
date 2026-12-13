#!/usr/bin/env python3
"""crop_from_prompt.py - cut one raw 2x2 story sheet into its four finished panels.

The first line of every prompt file in production/art/ch1/prompts/ looks like
    PANELS: ch1/f1/p1, ch1/f1/p2, ch1/f1/p3, ch1/f1/p4
(upper-left, upper-right, lower-left, lower-right). This script reads that line, finds the sheet
production/art/<chapter>/raw-sheets/<name>.jpg, and writes 576x432 JPEG q80 panels to assets/art/<id>.jpg.

Usage (from the repo root):
    python3 production/art/tools/crop_from_prompt.py lab-sheet-01            # writes into assets/art/
    python3 production/art/tools/crop_from_prompt.py reroll-sheet-A --out /tmp/panels   # try it elsewhere first
    python3 production/art/tools/crop_from_prompt.py lab-sheet-01 --chapter ch1 --dry
Needs Pillow (requirements.txt)."""
import argparse, os, sys
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.abspath(os.path.join(HERE, '..', '..', '..'))
sys.path.insert(0, HERE)
from crop_sheet import crop_sheet  # noqa: E402

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('name', help='sheet name without extension, e.g. lab-sheet-01, hist-sheet-01, reroll-sheet-A')
    ap.add_argument('--chapter', default='ch1', help='folder under production/art/ (default ch1)')
    ap.add_argument('--out', default=os.path.join(ROOT, 'assets', 'art'), help='output root (default assets/art)')
    ap.add_argument('--dry', action='store_true', help='only print the plan')
    a = ap.parse_args()
    base = os.path.join(ROOT, 'production', 'art', a.chapter)
    with open(os.path.join(base, 'prompts', a.name + '.txt'), encoding='utf8') as fh:
        first = fh.readline().strip()
    if not first.startswith('PANELS:'):
        sys.exit('first line of the prompt must start with PANELS: (got %r)' % first)
    ids = [x.strip() for x in first[len('PANELS:'):].split(',')]
    if len(ids) != 4:
        sys.exit('expected 4 panel ids, got %r' % ids)
    sheet = os.path.join(base, 'raw-sheets', a.name + '.jpg')
    outs = [os.path.join(a.out, i + '.jpg') for i in ids]
    print('sheet :', os.path.relpath(sheet, ROOT))
    for i, o in zip(ids, outs):
        print('panel :', i, '->', o)
    if a.dry:
        return
    for o in outs:
        os.makedirs(os.path.dirname(o), exist_ok=True)
    print('gutters (x0,x1,y0,y1):', crop_sheet(sheet, outs))

if __name__ == '__main__':
    main()
