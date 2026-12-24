"""Everything printed or painted in the film: pitch, forms, bank slips, shirts, team sheet. All names invented (same people as the app's sample academy)."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import numpy as np, random, math, os, json, re
os.chdir('/home/claude/biz/films/squadbook'); random.seed(7); R = np.random.default_rng(5)
CO, DE, NI, CH, YE, RE, SO, RU, PA = '#0B41C4', '#09339B', '#071E63', '#F4F7FC', '#FFD60A', '#BE1230', '#3D5190', '#BCCBEE', '#E3EBFB'
CJ = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def F(n, s, t=''): return ImageFont.truetype(CJ, int(s * .9), index=0) if any(ord(c) > 0x2e80 for c in t) else ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def T(d, x, y, t, n, s, c, a='la', maxw=None):
    f = F(n, s, t)
    while maxw and d.textlength(t, font=f) > maxw: s *= .96; f = F(n, s, t)
    d.text((x, y), t, font=f, fill=c, anchor=a); return d.textlength(t, font=f)
def new(w, h, c): i = Image.new('RGB', (w, h), c); return i, ImageDraw.Draw(i)
def save(i, n): i.save(f'tex/{n}.png', compress_level=2)
def noise(h, w, cells, seed=0):
    r = np.random.default_rng(seed); g = (r.random((max(2, int(cells * h / w)) + 1, int(cells) + 1)) * 255).astype(np.uint8); return np.asarray(Image.fromarray(g).resize((w, h), Image.BICUBIC), np.float32) / 255
def chalky(mask, seed=1, hard=.5):
    """a clean drawing (L picture) -> rough chalk or line-marking paint"""
    m = np.asarray(mask.filter(ImageFilter.GaussianBlur(1.6)), np.float32) / 255; h, w = m.shape; n = noise(h, w, w / 5, seed) * .6 + noise(h, w, w / 2.2, seed + 1) * .4; return Image.fromarray((np.clip((m - .25 - .55 * hard * n) * 5, 0, 1) * 255).astype(np.uint8))
# ---- pitch: colours seen from above. world window x0..x1, y0..y1 (units), px per unit
def pitch(name, x0, x1, y0, y1, px, draw, stripe=4.2, ax='x', inside=None, a=(74, 156, 52), b=(104, 184, 66)):
    w, h = int((x1 - x0) * px), int((y1 - y0) * px); xs = x0 + (np.arange(w) + .5) / px; ys = y1 - (np.arange(h) + .5) / px; q = (np.floor((xs if ax == 'x' else ys) / stripe) % 2); s = np.tile(q, (h, 1)) if ax == 'x' else np.tile(q[:, None], (1, w))
    k = s[..., None]; im = np.array(a, np.float32) * (1 - k) + np.array(b, np.float32) * k; im *= (.86 + .28 * noise(h, w, 26, 3))[..., None] * (.93 + .14 * noise(h, w, 160, 4))[..., None]
    if inside: m = inside(*np.meshgrid(xs, ys)); m = m[..., None]; im = im * m + (np.array((86, 150, 62), np.float32) * (.84 + .3 * noise(h, w, 40, 8))[..., None]) * (1 - m)
    L = Image.new('L', (w, h), 0); d = ImageDraw.Draw(L); P = lambda x, y: ((x - x0) * px, (y1 - y) * px)
    draw(d, P, px); L = np.asarray(chalky(L, 11, .55), np.float32)[..., None] / 255 * .96; im = im * (1 - L) + np.array((248, 250, 246), np.float32) * L; save(Image.fromarray(np.clip(im, 0, 255).astype(np.uint8)), name)
def ln(d, P, px, a, b, w=.62): d.line([P(*a), P(*b)], fill=255, width=int(w * px))
def arc(d, P, px, c, r, a0, a1, w=.62): x, y = P(*c); q = r * px + w * px / 2; d.arc((x - q, y - q, x + q, y + q), a0, a1, fill=255, width=int(w * px))
def hook_lines(d, P, px): ln(d, P, px, (-45, -2.6), (13.3, -2.6)); ln(d, P, px, (13.0, -2.39), (13.0, -30)); arc(d, P, px, (13, -2.6), 3.6, 90, 180)
pitch('p_hook', -45, 45, -25, 40, 26, hook_lines, 4.6, 'x', lambda x, y: ((x < 13) & (y < -2.6)).astype(np.float32))
def tool_lines(d, P, px): ln(d, P, px, (-60, 30), (60, 30)); ln(d, P, px, (-27, 30), (-27, 17)); ln(d, P, px, (-27, 17), (9, 17)); ln(d, P, px, (9, 17), (9, 30)); arc(d, P, px, (-9, 23), 9.5, 40, 140)
pitch('p_tool', -60, 60, 0, 60, 20, tool_lines, 5, 'y')
def name_lines(d, P, px): ln(d, P, px, (0, -14), (0, 24)); arc(d, P, px, (0, 0), 16.5, 0, 360); ln(d, P, px, (-60, 24), (60, 24)); ln(d, P, px, (-60, -14), (60, -14))
pitch('p_name', -60, 60, -12.4, 40, 20, name_lines, 5, 'x')
# ---- forms and bank slips
KIDS = [('Ada Otter', 'Rosa Otter', 7), ('Felix Gecko', 'Tom Gecko', 6), ('Hana Camphor', 'Ren Camphor', 6), ('Inès Pomelo', 'Claire Pomelo', 6), ('Jonah Plover', 'Marc Plover', 7), ('Kai Heron', 'Dana Heron', 7), ('Lok Yan Egret', 'Kit Egret', 7), ('Mei Kapok', 'Wai Kapok', 7), ('Oscar Longan', 'Bea Longan', 7), ('Priya Fernleaf', 'Anita Fernleaf', 7), ('Theo Banyan', 'Samir Banyan', 6)]
def form(n, k, q):
    i, d = new(720, 980, '#fdfdfb'); d.rectangle((0, 0, 720, 170), fill=CO); T(d, 40, 86, 'Sign-up form', 'bc7', 116, '#fff', 'lm', 640); y = 220
    for a, b in (('Child', k[0]), ('Class', 'Football U8'), ('Parent', k[1])): T(d, 42, y, a, 'b4', 38, SO); T(d, 42, y + 42, b, 'b6i', 64, '#173a9c', 'la', 640); d.line((42, y + 128, 678, y + 128), fill=RU, width=5); y += 156
    T(d, 42, 712, 'Paid?', 'bc7', 92, NI); d.rectangle((250, 716, 336, 802), outline=NI, width=8)
    if q == '?': T(d, 372, 764, '? ? ?', 'bc8', 140, RE, 'lm')
    if q == 'cash': T(d, 372, 760, 'cash??', 'b6i', 86, RE, 'lm')
    if q == 'late': T(d, 372, 760, 'maybe', 'b6i', 86, RE, 'lm')
    for r in range(3): d.rectangle((42, 850 + r * 34, 42 + (560, 610, 380)[r], 862 + r * 34), fill='#cdd3df')
    save(i, n)
def slip(n, who, amt, ref):
    i, d = new(720, 760, '#fffdf4'); d.rectangle((0, 0, 720, 130), fill=YE); T(d, 40, 66, 'Bank transfer', 'bc7', 92, NI, 'lm'); T(d, 360, 262, amt, 'bc8', 176, NI, 'mm'); d.line((40, 372, 680, 372), fill='#c9b96a', width=5)
    T(d, 42, 400, 'From', 'b4', 40, SO); T(d, 200, 394, who, 'b6', 54, NI); T(d, 42, 486, 'Reference', 'b4', 40, SO); T(d, 282, 474, ref or 'none', 'bc7', 80, NI if ref else RE); 
    if not ref: d.ellipse((250, 458, 452, 578), outline=RE, width=9)
    for r in range(3): d.rectangle((42, 630 + r * 32, 42 + (420, 560, 300)[r], 641 + r * 32), fill='#d9d2b4')
    save(i, n)
for j, (k, q) in enumerate(((KIDS[5], '?'), (KIDS[1], 'cash'), (KIDS[7], '?'), (KIDS[3], 'late'), (KIDS[8], '?'), (KIDS[10], '?'))): form(f'f{j}', k, q)
for j, a in enumerate((('D HERON', 'HK$2,880', ''), ('T GECKO', 'HK$1,440', ''), ('MISS LONGAN', 'HK$1,620', 'football'), ('K EGRET', 'HK$1,440', ''))): slip(f's{j}', *a)
# ---- shirts: front picture, number, crest, side panels
def shirt(n, num, bg, fg, side):
    i, d = new(900, 1000, bg); d.polygon([(0, 0), (70, 0), (120, 1000), (0, 1000)], fill=side); d.polygon([(900, 0), (830, 0), (780, 1000), (900, 1000)], fill=side); d.rectangle((0, 930, 900, 1000), fill=side)
    T(d, 450, 590, str(num), 'bc8', 640, fg, 'mm'); d.ellipse((610, 130, 740, 260), fill=side); d.ellipse((622, 142, 728, 248), outline=bg, width=7); T(d, 675, 197, 'TT', 'bc8', 66, bg, 'mm'); save(i, n)
for k in range(1, 12): shirt(f'j{k}', k, '#ffe000' if k > 1 else '#2fae66', NI if k > 1 else '#ffffff', CO if k > 1 else '#0d6b46')
# ---- chalk marks from the site, as white pictures with see-through ground
def path(p, S):
    """the site's traced marks: only M m l and z with whole numbers"""
    pts, sub, out = [0, 0], [], []
    for c, a in re.findall(r'([MmLlHhVvZz])([^MmLlHhVvZz]*)', p):
        v = [float(x) for x in re.findall(r'-?\d*\.?\d+', a)]
        if c in 'zZ': out.append(sub); sub = []; pts = list(out[-1][0]); continue
        if c in 'Mm' and sub: out.append(sub); sub = []
        for x, y in zip(v[::2], v[1::2]): pts = [x, y] if c in 'ML' else [pts[0] + x, pts[1] + y]; sub.append(tuple(pts))
    if sub: out.append(sub)
    m = np.zeros((S, S), bool)
    for s in out:
        if len(s) > 2: q = Image.new('1', (S, S)); ImageDraw.Draw(q).polygon([(x * S / 500, y * S / 500) for x, y in s], fill=1); m ^= np.asarray(q)
    return m
for k, p in json.load(open('tex/marks.json')).items(): m = path(p, 500); o = np.full((500, 500, 4), 255, np.uint8); o[..., 3] = m * 255; Image.fromarray(o).save(f'tex/m_{k}.png')
# ---- the team sheet on the wall: 11 columns, chalk on night blue
W, H = 3300, 470; i, d = new(W, H, NI); L = Image.new('L', (W, H), 0); e = ImageDraw.Draw(L); cw = W / 11
for c in range(12): e.line((c * cw, 20, c * cw, H - 20), fill=190, width=7)
e.line((20, 150, W - 20, 150), fill=255, width=9)
for c, k in enumerate(KIDS): T(e, (c + .5) * cw, 82, 'Lok Yan' if k[0].startswith('Lok') else k[0].split()[0], 'bc7', 104, 255, 'mm', cw - 40)
L = chalky(L, 21, .3); g = noise(H, W, 30, 9); b = np.asarray(i, np.float32) + (g[..., None] * 26); a = np.asarray(L, np.float32)[..., None] / 255 * .95; save(Image.fromarray(np.clip(b * (1 - a) + 250 * a, 0, 255).astype(np.uint8)), 'sheet')
# ---- boards beside the pitch
def board(n, w, h, bg, fg, txt, s, line=True):
    i, d = new(w, h, bg); L = Image.new('L', (w, h), 0); e = ImageDraw.Draw(L)
    if line: e.line((0, 26, w, 26), fill=255, width=9); e.line((0, h - 26, w, h - 26), fill=255, width=9)
    T(e, w / 2, h / 2 + 4, txt, 'bc7', s, 255, 'mm', w - 90); L = chalky(L, 31, .25); i.paste(Image.new('RGB', (w, h), fg), (0, 0), L); save(i, n)
board('b_tiger', 1500, 330, CO, '#ffffff', 'Tin Tiger Sports Academy', 170); board('b_sat', 1500, 330, YE, NI, 'Saturday practice 09:00', 170); board('b_zh', 1500, 330, CO, '#ffffff', '鐵皮虎體育學院', 170); board('b_u8', 1500, 330, CH, CO, 'Football U8   U10   U12', 170)
# ---- stopwatch face
i, d = new(700, 700, '#fbfcff'); c = 350
for k in range(60):
    a = k * math.pi / 30; r0 = 262 if k % 5 == 0 else 292; d.line((c + r0 * math.sin(a), c - r0 * math.cos(a), c + 320 * math.sin(a), c - 320 * math.cos(a)), fill=NI, width=12 if k % 5 == 0 else 5)
for k in range(12): a = k * math.pi / 6; T(d, c + 212 * math.sin(a), c - 212 * math.cos(a), str(k * 5 or 60), 'bc7', 74, NI, 'mm')
save(i, 'watch')
# ---- scoreboard
i, d = new(1500, 620, NI)
for x, a, b in ((390, '11', 'Here'), (1110, '11', 'Paid')):
    T(d, x, 118, b, 'bc7', 130, '#fff', 'mm')
    for q, t in ((-140, a[0]), (140, a[1])): d.rounded_rectangle((x + q - 126, 214, x + q + 126, 560), 26, fill='#030d33'); T(d, x + q, 392, t, 'bc8', 330, YE, 'mm'); d.rectangle((x + q - 126, 384, x + q + 126, 391), fill=NI)
save(i, 'score')
