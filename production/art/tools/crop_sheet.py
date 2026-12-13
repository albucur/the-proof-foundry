#!/usr/bin/env python3
"""crop_sheet.py - slice a 2x2 story sheet into 4 panels (576x432, JPEG q80).
Usage: python3 crop_sheet.py SHEET.jpg OUT1 OUT2 OUT3 OUT4
Finds the white centre gutters and outer border by scanning for near-white
rows/columns, then trims each quadrant to a centred 4:3 crop."""
import sys
from PIL import Image, ImageStat

def is_white_line(img, idx, axis, thr=232, frac=0.80):
    w, h = img.size
    if axis == 'col':
        px = [img.getpixel((idx, y)) for y in range(0, h, 2)]
    else:
        px = [img.getpixel((x, idx)) for x in range(0, w, 2)]
    good = sum(1 for p in px if min(p) >= thr)
    return good / len(px) >= frac

def gutter(img, axis):
    w, h = img.size
    n = w if axis == 'col' else h
    lo, hi = int(n * 0.38), int(n * 0.62)
    runs, cur = [], None
    for i in range(lo, hi):
        if is_white_line(img, i, axis):
            cur = [i, i] if cur is None else [cur[0], i]
        else:
            if cur: runs.append(cur); cur = None
    if cur: runs.append(cur)
    if not runs:
        return n // 2 - 3, n // 2 + 3
    mid = n / 2
    runs.sort(key=lambda r: (-(r[1] - r[0]), abs((r[0] + r[1]) / 2 - mid)))
    return runs[0][0], runs[0][1]

def edge(img, axis, start, step, limit):
    i = start
    while 0 <= i < limit and abs(i - start) < limit * 0.06 and is_white_line(img, i, axis, frac=0.6):
        i += step
    return i

def trim_box(img, box, pad=3):
    x0, y0, x1, y1 = box
    sub = img.crop(box)
    w, h = sub.size
    l = edge(sub, 'col', 0, 1, w); r = edge(sub, 'col', w - 1, -1, w)
    t = edge(sub, 'row', 0, 1, h); b = edge(sub, 'row', h - 1, -1, h)
    return (x0 + l + pad, y0 + t + pad, x0 + r - pad + 1, y0 + b - pad + 1)

def to43(img, size=(576, 432)):
    w, h = img.size
    tw = min(w, int(h * 4 / 3)); th = int(tw * 3 / 4)
    l = (w - tw) // 2; t = (h - th) // 2
    return img.crop((l, t, l + tw, t + th)).resize(size, Image.LANCZOS)

def crop_sheet(path, outs, size=(576, 432), q=80):
    img = Image.open(path).convert('RGB')
    w, h = img.size
    cx0, cx1 = gutter(img, 'col'); cy0, cy1 = gutter(img, 'row')
    boxes = [(0, 0, cx0, cy0), (cx1 + 1, 0, w, cy0), (0, cy1 + 1, cx0, h), (cx1 + 1, cy1 + 1, w, h)]
    for box, out in zip(boxes, outs):
        p = to43(img.crop(trim_box(img, box)), size)
        p.save(out, 'JPEG', quality=q, optimize=True)
    return (cx0, cx1, cy0, cy1)

if __name__ == '__main__':
    print(crop_sheet(sys.argv[1], sys.argv[2:6]))
