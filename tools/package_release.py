#!/usr/bin/env python3
"""Package a release exactly the way the publish step expects it.

Usage (from the repo root, after the QA gate is green):
    python3 tools/package_release.py 1.1.2 --out ../releases --qa "math 13640/13640; tex 166/0 bad; test_v1 2335/2335"
Writes into --out:
    site-v<VERSION>.tar.gz           FLAT tar: files sit at the archive root (no wrapper folder), same layout as the repo root
    site-v<VERSION>.tar.gz.sha256    "<sha256>  site-v<VERSION>.tar.gz" (checkable with: sha256sum -c)
    site-v<VERSION>.tar.gz.manifest.txt   header (version, date, sha, size, file count, QA summary) + sorted file list
Excluded: .git, .venv, node_modules, tools/shots, tools/items.json (generated), __pycache__, *.pyc, *.log, .DS_Store.
Hard limits: every file < 50 MB, the archive < 95 MB (the script fails otherwise). Nothing is pushed anywhere."""
import argparse, datetime, hashlib, os, sys, tarfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SKIP_DIRS = {'.git', '.venv', 'node_modules', '__pycache__', 'shots'}
SKIP_FILES = {'items.json', '.DS_Store'}

def files():
    out = []
    for d, dirs, fs in os.walk(ROOT):
        rel = os.path.relpath(d, ROOT)
        dirs[:] = sorted(x for x in dirs if x not in SKIP_DIRS)
        for f in sorted(fs):
            if f in SKIP_FILES or f.endswith(('.pyc', '.log')):
                continue
            if rel == 'tools' and f == 'items.json':
                continue
            out.append(os.path.normpath(os.path.join(rel, f)).replace(os.sep, '/'))
    return sorted(out)

def sha(path):
    h = hashlib.sha256()
    with open(path, 'rb') as fh:
        for chunk in iter(lambda: fh.read(1 << 20), b''):
            h.update(chunk)
    return h.hexdigest()

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('version'); ap.add_argument('--out', required=True); ap.add_argument('--qa', default='(not recorded)')
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    name = 'site-v%s.tar.gz' % a.version
    arc = os.path.join(a.out, name)
    fl = files()
    big = [(f, os.path.getsize(os.path.join(ROOT, f))) for f in fl if os.path.getsize(os.path.join(ROOT, f)) >= 50 * 1024 * 1024]
    if big:
        sys.exit('files over 50 MB: %r' % big)
    with tarfile.open(arc, 'w:gz') as tar:
        for f in fl:
            ti = tar.gettarinfo(os.path.join(ROOT, f), arcname=f)
            ti.uid = ti.gid = 0; ti.uname = ti.gname = ''
            with open(os.path.join(ROOT, f), 'rb') as fh:
                tar.addfile(ti, fh)
    size = os.path.getsize(arc)
    if size >= 95 * 1024 * 1024:
        sys.exit('archive is %d bytes, over the 95 MB limit' % size)
    digest = sha(arc)
    with open(arc + '.sha256', 'w') as fh:
        fh.write('%s  %s\n' % (digest, name))
    sizes = sorted(((os.path.getsize(os.path.join(ROOT, f)), f) for f in fl), reverse=True)
    with open(arc + '.manifest.txt', 'w') as fh:
        fh.write('The Proof Foundry release v%s\nBuilt: %s\nArchive: %s\nSHA-256: %s\nSize: %d bytes\nFiles: %d\nQA: %s\n' % (
            a.version, datetime.datetime.now().strftime('%Y-%m-%d %H:%M %Z').strip(), name, digest, size, len(fl), a.qa))
        fh.write('Largest files:\n' + ''.join('  %10d  %s\n' % s for s in sizes[:8]))
        fh.write('\nFile list (sorted):\n' + ''.join(f + '\n' for f in fl))
    print('archive', arc, size, 'bytes,', len(fl), 'files, sha256', digest)

if __name__ == '__main__':
    main()
