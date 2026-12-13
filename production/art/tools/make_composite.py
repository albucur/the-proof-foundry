#!/usr/bin/env python3
"""make_composite.py - build a cast-reference composite (the generator accepts at most 4 reference images per call,
so the approved cast model sheets are pasted side by side into ONE image and passed as a single reference).

Usage:
    python3 production/art/tools/make_composite.py OUT.jpg SHEET1.jpg SHEET2.jpg [SHEET3.jpg ...]
Example (this is how lab-cast-composite-ch1.jpg was made: Iris, Kit Lemma, Troublemakers):
    python3 production/art/tools/make_composite.py production/art/ch1/model-sheets/lab-cast-composite-ch1.jpg \
        production/art/ch1/model-sheets/model-sheet-iris.jpg production/art/ch1/model-sheets/model-sheet-kit-lemma.jpg \
        production/art/ch1/model-sheets/model-sheet-troublemakers-ch1.jpg
No new generation, only a PIL paste: every sheet is scaled to the same height (default 640 px) with a thin white gutter."""
import sys
from PIL import Image

def main(out, ins, height=640, gap=8):
    ims = []
    for p in ins:
        im = Image.open(p).convert('RGB')
        ims.append(im.resize((round(im.width * height / im.height), height), Image.LANCZOS))
    W = sum(i.width for i in ims) + gap * (len(ims) - 1)
    canvas = Image.new('RGB', (W, height), 'white')
    x = 0
    for i in ims:
        canvas.paste(i, (x, 0)); x += i.width + gap
    canvas.save(out, 'JPEG', quality=88, optimize=True)
    print('wrote', out, canvas.size)

if __name__ == '__main__':
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    main(sys.argv[1], sys.argv[2:])
