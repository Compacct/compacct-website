"""Check that every internal link and asset reference in dist/ points to a file that exists.
Usage: python -I tools/check_links.py dist
"""
import collections
import glob
import os
import re
import sys

root = sys.argv[1] if len(sys.argv) > 1 else 'dist'
pages = glob.glob(os.path.join(root, '**', '*.html'), recursive=True)
print('html pages:', len(pages))
bad = collections.defaultdict(set)
for p in pages:
    html = open(p, encoding='utf-8').read()
    for m in re.finditer(r'(?:href|src)="(/[^"#?]*)(?:#[^"]*)?"', html):
        url = m.group(1)
        if url.startswith('//'):
            continue
        path = os.path.join(root, url.lstrip('/'))
        if not (os.path.isfile(path) or os.path.isfile(os.path.join(path, 'index.html'))):
            bad[url].add(os.path.relpath(p, root).replace(os.sep, '/'))
for url, ps in sorted(bad.items()):
    print('MISSING', url, '<-', sorted(ps)[:3], f'({len(ps)} pages)')
print('distinct missing targets:', len(bad))
