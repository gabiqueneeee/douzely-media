"""the red pen on the box label, in label pixels (1140 x 1290): used by the 3D strokes and by the printed copy"""
import math
def _r(seed):
    s = [(seed * 9301 + 49297) % 233280]
    def f(): s[0] = (s[0] * 9301 + 49297) % 233280; return s[0] / 233280 - .5
    return f
def _line(x1, x2, y, seed, amp=6):
    r = _r(seed); n = max(3, round((x2 - x1) / 90)); s = r() * 8; P = [(x1 + (x2 - x1) * i / n, y + s * i / n + r() * amp) for i in range(n + 1)]; Q = []
    for i in range(n):
        a, b, c, e = P[max(0, i - 1)], P[i], P[i + 1], P[min(n, i + 2)]
        for k in range(8): u = k / 8; Q.append(tuple(.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * u ** 3) for j in (0, 1)))
    return Q + [P[-1]]
def _ring(cx, cy, rx, ry, seed, turn=1.12):
    n = 56; return [(cx + rx * (1 + .03 * math.sin(seed + i * .11) + .05 * i / n) * math.cos(-2.1 + 2 * math.pi * turn * i / n), cy + ry * (1 + .04 * math.cos(seed + i * .09) + .07 * i / n) * math.sin(-2.1 + 2 * math.pi * turn * i / n)) for i in range(n + 1)]
def marks(B):
    """[('line', points, frames) or ('note', picture, x, y, height, frames)] in writing order"""
    M = []; L = lambda k, dy, s, f=4: M.append(('line', _line(B[k][0] - 4, B[k][0] + B[k][2] + 4, B[k][1] + dy, s), f)); N = lambda n, x, y, h, f: M.append(('note', n, x, y, h, f))
    L('t1', 28, 1); L('camp', 36, 2); N('r_lampe', 682, 76, 72, 9); L('p0', 20, 3); L('p0', 33, 4, 3); N('r_etanche', 660, 372, 88, 6); L('p1', 21, 5); N('r_tient', 925, 503, 86, 5); L('p2', 20, 6); L('p2', 33, 7, 3); N('r_batterie', 600, 580, 68, 8); L('p3', 21, 8, 3); N('r_prise', 560, 758, 88, 8)
    L('vc', 24, 9, 3); L('vc', 38, 10, 3); N('r_ventes', 548, 836, 66, 8); x, y, w, s = B['ex']; M.append(('line', _ring(x + w / 2, y - 30, w * .78, 50, 2), 4)); M.append(('line', _ring(800, 1148, 262, 118, 5), 9)); N('r_6', 640, 1045, 206, 5); N('r_20', 768, 1078, 158, 7); return M
