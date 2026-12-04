"""Generates the site's Lottie animations (original artwork, no third-party assets).

    python tools/build_lottie.py

Writes public/lottie/crm-pipeline.json and public/lottie/methodology.json.
Both are 640x400, 30 fps, and start and end fully transparent so they loop without a visible jump.
"""
import json
import math
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'public' / 'lottie'
W, H, FR = 640, 400, 30

# ---------- tiny Lottie toolkit ----------
EASE = {
    'io': ({'x': 0.42, 'y': 0}, {'x': 0.58, 'y': 1}),
    'out': ({'x': 0.2, 'y': 0}, {'x': 0.2, 'y': 1}),
    'lin': ({'x': 0.5, 'y': 0.5}, {'x': 0.5, 'y': 0.5}),
}


def rgb(hex_):
    h = hex_.lstrip('#')
    return [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)] + [1]


def v(x):
    return {'a': 0, 'k': x}


def anim(keys):
    """keys: [(frame, value[, ease_name])]. Ease belongs to the segment that starts at that key."""
    out = []
    clean = []
    for k in keys:
        if clean and clean[-1][0] == k[0]:
            clean[-1] = k
        else:
            clean.append(k)
    for n, k in enumerate(clean):
        t, val = k[0], k[1]
        val = val if isinstance(val, list) else [val]
        kf = {'t': t, 's': val}
        if n < len(clean) - 1:
            o, i = EASE[k[2] if len(k) > 2 else 'io']
            kf['o'], kf['i'] = o, i
        out.append(kf)
    return {'a': 1, 'k': out}


def rect(w, h, x, y, r=0):
    return {'ty': 'rc', 'd': 1, 's': v([w, h]), 'p': v([x, y]), 'r': v(r)}


def ell(d, x, y):
    return {'ty': 'el', 'd': 1, 's': v([d, d]), 'p': v([x, y])}


def path(points, closed=False):
    n = len(points)
    return {'ty': 'sh', 'ks': v({'i': [[0, 0]] * n, 'o': [[0, 0]] * n, 'v': points, 'c': closed})}


def fill(c, o=100):
    return {'ty': 'fl', 'c': v(rgb(c)), 'o': o if isinstance(o, dict) else v(o), 'r': 1}


def stroke(c, w, o=100, dash=None):
    s = {'ty': 'st', 'c': v(rgb(c)), 'o': o if isinstance(o, dict) else v(o), 'w': v(w), 'lc': 2, 'lj': 2}
    if dash:
        s['d'] = [{'n': 'd', 'nm': 'dash', 'v': v(dash)}, {'n': 'g', 'nm': 'gap', 'v': v(dash)}]
    return s


def trim(end):
    return {'ty': 'tm', 's': v(0), 'e': end, 'o': v(0), 'm': 1}


def gtr(p=(0, 0), s=(100, 100), o=100):
    return {'ty': 'tr', 'p': p if isinstance(p, dict) else v(list(p)), 'a': v([0, 0]),
            's': s if isinstance(s, dict) else v(list(s)), 'r': v(0),
            'o': o if isinstance(o, dict) else v(o), 'sk': v(0), 'sa': v(0)}


def group(name, items, **tr):
    return {'ty': 'gr', 'nm': name, 'it': items + [gtr(**tr)]}


class Comp:
    def __init__(self, name, total):
        self.name, self.total, self.layers = name, total, []

    def layer(self, name, shapes, pos=(0, 0), scale=None, opacity=None):
        p = pos if isinstance(pos, dict) else v(list(pos) + [0])
        s = scale if scale is not None else v([100, 100, 100])
        o = opacity if opacity is not None else v(100)
        self.layers.append({
            'ddd': 0, 'ty': 4, 'nm': name, 'sr': 1,
            'ks': {'o': o, 'r': v(0), 'p': p, 'a': v([0, 0, 0]), 's': s},
            'ao': 0, 'shapes': list(reversed(shapes)),  # first shape in a layer is drawn on top, so list back-to-front
             'ip': 0, 'op': self.total, 'st': 0, 'bm': 0,
        })

    def json(self):
        layers = list(reversed(self.layers))  # first layer in the file is the top one
        for i, l in enumerate(layers):
            l['ind'] = i + 1
        return {'v': '5.7.0', 'fr': FR, 'ip': 0, 'op': self.total, 'w': W, 'h': H, 'nm': self.name,
                'ddd': 0, 'assets': [], 'layers': layers, 'markers': []}


def fade(t_in0, t_in1, t_out0, t_out1, total):
    return anim([(0, 0), (t_in0, 0), (t_in1, 100), (t_out0, 100), (t_out1, 0), (total, 0)])


def scale_pop(t0, t1, t2, hold_to, total, peak=125):
    return anim([(0, [0, 0, 100]), (t0, [0, 0, 100], 'out'), (t1, [peak, peak, 100]), (t2, [100, 100, 100]),
                 (hold_to, [100, 100, 100]), (total, [100, 100, 100])])


# ---------- CRM: customer pipeline ----------
def crm():
    T = 300
    c = Comp('COMPACCT CRM pipeline', T)
    lane_x = [98 + i * 148 for i in range(4)]            # lane centres
    rows = [134, 212, 290]
    head = ['#0a58c2', '#2a7fe0', '#55c3f5', '#1f9d62']

    lanes = []
    for i, cx in enumerate(lane_x):
        items = [group('lane', [rect(136, 290, cx, 205, 16), fill('#ffffff', 68), stroke('#dbe6f5', 1.5)])]
        items.append(group('head', [rect(72, 10, cx, 80, 5), fill(head[i])]))
        for ry in rows:
            items.append(group('slot', [rect(112, 60, cx, ry, 12), stroke('#bcd0ec', 1.5, 80, dash=5)]))
        lanes += items
    c.layer('lanes', lanes)

    def card_shapes(avatar, won=False):
        sh = [
            group('card', [rect(112, 60, 0, 0, 12), fill('#ffffff'), stroke('#dbe6f5', 1.5)]),
            group('avatar', [ell(28, -32, 0), fill(avatar)]),
            group('l1', [rect(46, 7, 14, -8, 3.5), fill('#c9d7ee')]),
            group('l2', [rect(30, 6, 6, 8, 3), fill('#e1e9f6')]),
        ]
        if won:
            sh.append(group('won', [rect(112, 60, 0, 0, 12), stroke('#1f9d62', 3, anim([(0, 0), (160, 0), (176, 100), (T, 100)]))]))
        return sh

    def card(name, avatar, row, lanes_path, appear, fade_out=255, won=False):
        """lanes_path: [(frame_arrive, lane_index)]; card waits in each lane until the next move starts."""
        y = rows[row]
        keys = [(0, [lane_x[0], y, 0])]
        cur = 0
        for t_move, lane in lanes_path:
            keys.append((t_move, [lane_x[cur], y, 0]))
            keys.append((t_move + 22, [lane_x[lane], y, 0]))
            cur = lane
        keys.append((T, [lane_x[cur], y, 0]))
        c.layer(name, card_shapes(avatar, won), pos=anim(keys),
                scale=anim([(0, [88, 88, 100]), (appear, [88, 88, 100], 'out'), (appear + 14, [100, 100, 100]), (T, [100, 100, 100])]),
                opacity=fade(appear, appear + 14, fade_out, fade_out + 30, T))

    card('card C', '#fde428', 2, [(110, 1)], appear=34)
    card('card B', '#6a4fd0', 1, [(64, 1), (120, 2)], appear=20)
    card('card A', '#0a58c2', 0, [(40, 1), (90, 2), (140, 3)], appear=6, won=True)

    # success badge + burst on card A's arrival in the last lane
    bx, by = lane_x[3] + 52, rows[0] - 30
    badge = [
        group('disc', [ell(26, 0, 0), fill('#1f9d62')]),
        group('tick', [path([[-6, 0], [-1.5, 5], [6.5, -5]]), trim(anim([(0, 0), (166, 0, 'out'), (178, 100), (T, 100)])), stroke('#ffffff', 3.2)]),
    ]
    c.layer('won badge', badge, pos=(bx, by), scale=scale_pop(162, 171, 180, T, T, 135), opacity=fade(0, 1, 255, 285, T))
    cols = ['#fde428', '#0a58c2', '#55c3f5', '#1f9d62']
    for k in range(8):
        a = k * math.pi / 4 + 0.3
        tx, ty = bx + 38 * math.cos(a), by + 38 * math.sin(a)
        c.layer(f'spark {k}', [group('d', [ell(7, 0, 0), fill(cols[k % 4])])],
                pos=anim([(0, [bx, by, 0]), (164, [bx, by, 0], 'out'), (192, [tx, ty, 0]), (T, [tx, ty, 0])]),
                scale=anim([(0, [0, 0, 100]), (164, [0, 0, 100]), (170, [100, 100, 100], 'io'), (192, [0, 0, 100]), (T, [0, 0, 100])]),
                opacity=v(100))
    return c.json()


# ---------- Methodology: staged delivery ----------
def methodology():
    T = 360
    c = Comp('COMPACCT delivery methodology', T)
    cols = ['#0a58c2', '#1c6ad0', '#2f84de', '#46a0ea', '#55c3f5', '#7dd3f8']
    ink = '#0a58c2'
    a = [8 + 48 * i for i in range(6)]
    bx = [16 + 70 * i for i in range(6)]
    by = [16 + 62 * i for i in range(6)]

    def glyph(i):
        s = lambda items: group('glyph', items + [], p=(30, 26))
        if i == 0:
            return s([path([[-7, -5], [7, -5]]), path([[-7, 0], [7, 0]]), path([[-7, 5], [3, 5]]), stroke(ink, 2.4)])
        if i == 1:
            return s([rect(6, 6, -4.5, -4.5, 1.5), rect(6, 6, 4.5, -4.5, 1.5), rect(6, 6, -4.5, 4.5, 1.5), rect(6, 6, 4.5, 4.5, 1.5), fill(ink)])
        if i == 2:
            return s([path([[-2, -6], [-8, 0], [-2, 6]]), path([[2, -6], [8, 0], [2, 6]]), stroke(ink, 2.4)])
        if i == 3:
            return s([group('lens', [ell(11, -1.5, -1.5), stroke(ink, 2.4)]), group('grip', [path([[2.5, 2.5], [7, 7]]), stroke(ink, 2.8)])])
        if i == 4:
            return s([path([[0, 7], [0, -7]]), path([[-5, -2], [0, -7], [5, -2]]), stroke(ink, 2.6)])
        return s([group('ring', [ell(14, 0, 0), stroke(ink, 2.4)]), group('dot', [ell(5, 0, 0), fill(ink)])])

    for i in range(6):
        prog = anim([(0, [0, 100]), (a[i] + 16, [0, 100], 'lin'), (a[i] + 38, [100, 100]), (T, [100, 100])])
        shapes = [
            group('bar', [rect(250, 52, 125, 26, 12), fill(cols[i])]),
            group('disc', [ell(32, 30, 26), fill('#ffffff', 92)]),
            glyph(i),
            group('l1', [rect(120, 8, 122, 14, 4), fill('#ffffff', 90)]),
            group('l2', [rect(78, 7, 101, 28, 3.5), fill('#ffffff', 55)]),
            group('track', [rect(150, 5, 137, 41, 2.5), fill('#ffffff', 28)]),
            group('progress', [rect(150, 5, 75, 0, 2.5), fill('#ffffff', 95)], p=(62, 41), s=prog),
        ]
        c.layer(f'step {i + 1}', shapes,
                pos=anim([(0, [bx[i] - 52, by[i], 0]), (a[i], [bx[i] - 52, by[i], 0], 'out'), (a[i] + 16, [bx[i], by[i], 0]), (T, [bx[i], by[i], 0])]),
                opacity=fade(a[i], a[i] + 14, 330, 352, T))
        badge = [group('disc', [ell(24, 0, 0), fill('#ffffff')]),
                 group('tick', [path([[-5.5, 0], [-1.5, 4.5], [6, -4.5]]), trim(anim([(0, 0), (a[i] + 42, 0, 'out'), (a[i] + 52, 100), (T, 100)])), stroke(ink, 3)])]
        c.layer(f'done {i + 1}', badge, pos=(bx[i] + 226, by[i] + 26),
                scale=scale_pop(a[i] + 40, a[i] + 46, a[i] + 52, T, T), opacity=fade(0, 1, 330, 352, T))

    # a yellow marker that hands work from one stage to the next
    keys = [(0, [bx[0] + 62, by[0] + 41, 0])]
    for i in range(6):
        keys += [(a[i] + 16, [bx[i] + 62, by[i] + 41, 0], 'lin'), (a[i] + 38, [bx[i] + 212, by[i] + 41, 0]),
                 (a[i] + 44, [bx[i] + 226, by[i] + 26, 0]), (a[i] + 48, [bx[i] + 226, by[i] + 26, 0])]
    keys.append((T, keys[-1][1]))
    tok_op = anim([(0, 0), (a[0] + 12, 0), (a[0] + 16, 100), (a[5] + 46, 100), (a[5] + 56, 0), (T, 0)])
    c.layer('marker', [group('glow', [ell(26, 0, 0), fill('#fde428', 35)]), group('dot', [ell(14, 0, 0), fill('#fde428'), stroke('#ffffff', 2.4)])],
            pos=anim(keys), opacity=tok_op)
    return c.json()


if __name__ == '__main__':
    OUT.mkdir(parents=True, exist_ok=True)
    for name, data in (('crm-pipeline', crm()), ('methodology', methodology())):
        p = OUT / f'{name}.json'
        p.write_text(json.dumps(data, separators=(',', ':')), encoding='utf8')
        print(p, p.stat().st_size, 'bytes')
