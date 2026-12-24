"""Everything drawn or printed in the film: children's drawings, sticky notes, signs, calendar, blackboard. School and names are the invented ones of the app's sample."""
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import random, math, os
os.chdir('/home/claude/biz/films/opendaykit'); R = random.Random(5)
TOM, SUN, SKY, SKYD, LEAF, LEAFD, INK, WH = '#D63F2A', '#FFC93C', '#7FC6EC', '#1F6C9A', '#58AE6E', '#2B7A45', '#26324F', '#FFFFFF'
CJ = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
def F(n, s, t='', sc=False): return ImageFont.truetype(CJ, int(s * .86), index=2 if sc else 4) if any(ord(c) > 0x2e80 for c in t) else ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def T(d, x, y, t, n, s, c, a='mm', maxw=None, sc=False):
    f = F(n, s, t, sc)
    while maxw and d.textlength(t, font=f) > maxw: s *= .95; f = F(n, s, t, sc)
    d.text((x, y), t, font=f, fill=c, anchor=a); return s
def new(w, h, c): i = Image.new('RGB', (w, h), c); return i, ImageDraw.Draw(i)
def save(i, n): i.save(f'tex/{n}.png')
def boat(d, x, y, s):   # the school's paper boat, as in the app
    d.polygon([(x - s, y), (x + s, y), (x + s * .62, y + s * .46), (x - s * .62, y + s * .46)], fill=TOM); d.polygon([(x - s * .06, y - s * .1), (x - s * .06, y - s * .95), (x - s * .62, y - s * .1)], fill=SUN); d.polygon([(x + s * .06, y - s * .1), (x + s * .06, y - s * .95), (x + s * .62, y - s * .1)], fill=SKY)
# ---------- wax crayon
W, H = 720, 540
def cr(i, pts, c, w=11, close=False):
    """a crayon line: a little wobbly, with grain"""
    m = Image.new('L', i.size, 0); d = ImageDraw.Draw(m); P = list(pts) + ([pts[0]] if close else []); Q = []
    for a, b in zip(P, P[1:]):
        n = max(2, int(math.dist(a, b) / 14))
        for k in range(n): t = k / n; Q.append((a[0] + (b[0] - a[0]) * t + R.uniform(-1.6, 1.6), a[1] + (b[1] - a[1]) * t + R.uniform(-1.6, 1.6)))
    Q.append(P[-1])
    for a, b in zip(Q, Q[1:]): q = w * R.uniform(.8, 1.15); d.line((*a, *b), fill=255, width=int(q)); d.ellipse((b[0] - q / 2, b[1] - q / 2, b[0] + q / 2, b[1] + q / 2), fill=255)
    m = Image.composite(m, Image.new('L', i.size, 0), GR); i.paste(Image.new('RGB', i.size, c), mask=m)
GR = Image.effect_noise((W, H), 120).filter(ImageFilter.GaussianBlur(1.1)).point(lambda v: 255 if v > 112 else 120)
def fill(i, poly, c, step=13, w=9, ang=.5):
    """scribbled colour inside a shape"""
    m = Image.new('L', i.size, 0); ImageDraw.Draw(m).polygon(poly, fill=255); m = m.filter(ImageFilter.GaussianBlur(3)).point(lambda v: 255 if v > 110 else 0); L = i.copy(); D = 900; s, k = math.sin(ang), math.cos(ang); q = []
    for n, t in enumerate(range(-D, D, step)):
        a = (W / 2 + t * k - D * s, H / 2 + t * s + D * k); b = (W / 2 + t * k + D * s, H / 2 + t * s - D * k); q += [a, b] if n % 2 else [b, a]
    x0, y0, x1, y1 = m.getbbox() or (0, 0, 1, 1); d2 = Image.new('L', i.size, 0); dd = ImageDraw.Draw(d2)
    for a, b in zip(q, q[1:]): dd.line((*a, *b), fill=255, width=w)
    d2 = Image.composite(d2, Image.new('L', i.size, 0), GR); d2 = Image.composite(d2, Image.new('L', i.size, 0), m); i.paste(Image.new('RGB', i.size, c), mask=d2)
circ = lambda x, y, r, r2=None, n=26, a0=0, a1=2 * math.pi: [(x + r * math.cos(a0 + (a1 - a0) * k / n), y + (r2 or r) * math.sin(a0 + (a1 - a0) * k / n)) for k in range(n + 1)]
def sun_(i, x, y, r=46):
    fill(i, circ(x, y, r), SUN, 10); cr(i, circ(x, y, r), '#F2A51E', 9)
    for k in range(10): a = k * .628; cr(i, [(x + (r + 14) * math.cos(a), y + (r + 14) * math.sin(a)), (x + (r + 44) * math.cos(a), y + (r + 44) * math.sin(a))], '#F2A51E', 9)
def paper(): return Image.new('RGB', (W, H), '#FFFEFA')
i = paper(); fill(i, [(0, 440), (W, 430), (W, H), (0, H)], LEAF); h = [(210, 440), (210, 260), (500, 260), (500, 440)]; fill(i, h, SUN); cr(i, h, INK, 9, True); q = [(170, 262), (355, 110), (540, 262)]; fill(i, q, TOM); cr(i, q, INK, 9, True); q = [(320, 440), (320, 340), (390, 340), (390, 440)]; fill(i, q, LEAFD); cr(i, q, INK, 8); [cr(i, [(x, 290), (x + 56, 290), (x + 56, 340), (x, 340)], SKYD, 9, True) for x in (238, 418)]; sun_(i, 620, 90); cr(i, [(600, 440), (600, 340)], '#8A5A2E', 16); fill(i, circ(600, 310, 52), LEAFD, 10); save(i, 'd0')
i = paper()
for k, c in enumerate((TOM, '#F28B2A', SUN, LEAF, SKYD, '#8E63B0')): cr(i, circ(360, 430, 300 - k * 32, 300 - k * 32, 40, math.pi, 2 * math.pi), c, 27)
for x in (90, 630): fill(i, circ(x, 440, 78, 44), SKY, 9); cr(i, circ(x, 440, 78, 44), SKYD, 8)
sun_(i, 360, 420, 40); save(i, 'd1')
i = paper(); fill(i, [(0, 380), (W, 380), (W, H), (0, H)], SKY); [cr(i, [(x + 18 * k, 392 + y + 13 * math.sin(k * 1.1)) for k in range(12)], SKYD, 9) for x, y in ((20, 0), (270, 26), (500, 4), (110, 84), (400, 90))]; q = [(170, 300), (560, 300), (490, 400), (240, 400)]; fill(i, q, TOM); cr(i, q, INK, 9, True); cr(i, [(362, 300), (362, 70)], '#8A5A2E', 13); q = [(376, 84), (376, 270), (520, 270)]; fill(i, q, SUN); cr(i, q, INK, 8, True); q = [(346, 110), (346, 270), (230, 270)]; fill(i, q, SKY); cr(i, q, INK, 8, True); sun_(i, 90, 90, 40); save(i, 'd2')
i = paper(); fill(i, [(0, 460), (W, 450), (W, H), (0, H)], LEAF)
for x, y, c, r in ((130, 210, TOM, 34), (290, 150, SUN, 42), (450, 220, '#8E63B0', 34), (600, 160, TOM, 38)):
    cr(i, [(x, y + 30), (x + 6, 330), (x - 2, 470)], LEAFD, 13); fill(i, circ(x + 44, 360, 42, 16), LEAF, 8)
    for k in range(6): a = k * 1.047; fill(i, circ(x + r * 1.15 * math.cos(a), y + r * 1.15 * math.sin(a), r * .72), c, 9); cr(i, circ(x + r * 1.15 * math.cos(a), y + r * 1.15 * math.sin(a), r * .72), c, 6)
    fill(i, circ(x, y, r * .7), '#F2A51E' if c != SUN else TOM, 8)
save(i, 'd3')
i = paper(); fill(i, circ(360, 330, 150, 130), '#F2A24A'); cr(i, circ(360, 330, 150, 130), INK, 10); [(fill(i, q, '#F2A24A'), cr(i, q, INK, 10, True)) for q in ([(236, 262), (226, 130), (324, 208)], [(396, 208), (494, 130), (484, 262)])]; [fill(i, circ(x, 310, 17), INK, 6) for x in (300, 420)]; fill(i, [(342, 352), (378, 352), (360, 374)], TOM, 6); cr(i, [(360, 374), (340, 398), (316, 388)], INK, 8); cr(i, [(360, 374), (380, 398), (404, 388)], INK, 8); [cr(i, [(360 + s * 70, 358 + k * 14), (360 + s * 210, 340 + k * 32)], INK, 7) for s in (-1, 1) for k in (0, 1, 2)]; save(i, 'd4')
i = paper(); fill(i, [(0, 430), (W, 430), (W, H), (0, H)], '#C9CDD6'); q = [(90, 400), (90, 190), (130, 160), (590, 160), (640, 280), (640, 400)]; fill(i, q, TOM); cr(i, q, INK, 10, True); [(fill(i, [(x, 200), (x + 90, 200), (x + 90, 280), (x, 280)], SKY, 9), cr(i, [(x, 200), (x + 90, 200), (x + 90, 280), (x, 280)], INK, 8, True)) for x in (125, 245, 365, 485)]; [(fill(i, circ(x, 410, 46), INK, 8), fill(i, circ(x, 410, 18), SUN, 6)) for x in (200, 520)]; save(i, 'd5')
i = paper()   # wooden-doll family, as in the app
for x, h, c, hc in ((190, 250, TOM, INK), (350, 280, SKYD, '#7A4A2A'), (500, 180, SUN, INK), (610, 150, LEAF, '#7A4A2A')):
    b = [(x - h * .2, 470), (x - h * .2, 470 - h * .42), (x - h * .1, 470 - h * .55), (x + h * .1, 470 - h * .55), (x + h * .2, 470 - h * .42), (x + h * .2, 470)]; fill(i, b, c); cr(i, b, c, 7, True); y = 470 - h * .72; cr(i, circ(x, y, h * .17), INK, 8); fill(i, circ(x, y - h * .04, h * .18, h * .15, 26, math.pi, 2 * math.pi), hc, 7); [fill(i, circ(x + s * h * .06, y + h * .03, 6), INK, 4, 6) for s in (-1, 1)]; cr(i, circ(x, y + h * .06, h * .06, h * .04, 10, .3, 2.8), TOM, 6)
cr(i, [(20, 482), (700, 476)], LEAF, 20); save(i, 'd6')
# ---------- sticky notes: what an office writes down when the phone rings
def note(n, L, bg, sc=False, s=104):
    i, d = new(520, 520, bg); d.rectangle((0, 0, 520, 74), fill=tuple(int(c * .95) for c in i.getpixel((9, 300)))); y = 300 - (len(L) - 1) * s * .56
    for k, t in enumerate(L): T(d, 260 + R.uniform(-6, 6), y + k * s * 1.12, t, 'kal7', s, INK if k < len(L) - 1 or len(L) == 1 else '#B02F1D', maxw=440, sc=sc)
    save(i, n)
note('n0', ['Visit?', 'Call back'], '#FFDF7A'); note('n1', ['陳太太', '想參觀'], '#BFE4F7'); note('n2', ['Visite ?', 'Rappeler'], '#F9BFB0'); note('n3', ['王女士', '想参观'], '#C6E8C4', True); note('n4', ['K1 ?', 'Hugo'], '#BFE4F7'); note('n5', ['Open day?', 'Maya'], '#C6E8C4'); note('n6', ['回電', '樂兒'], '#FFDF7A'); note('n7', ['???', 'Thursday'], '#F9BFB0')
# ---------- signs
i, d = new(1500, 300, WH); boat(d, 170, 160, 92); T(d, 850, 168, 'Paper Boat Kindergarten', 'bal7', 112, INK, maxw=1120); save(i, 'sign')
for k, (t, c, tc) in enumerate((('Welcome', TOM, WH), ('歡迎', SUN, INK), ('欢迎', SKYD, WH), ('Bienvenue', LEAFD, WH))): i, d = new(900, 420, c); d.rounded_rectangle((26, 26, 874, 394), 26, outline=tc, width=9); T(d, 450, 222 if k in (0, 3) else 206, t, 'bal7', 176 if k in (0, 3) else 230, tc, maxw=720, sc=k == 2); save(i, f'wel{k}')
i, d = new(1000, 680, '#2C5B4C')
for k in range(40): x, y = R.uniform(0, 1000), R.uniform(0, 680); d.ellipse((x - 90, y - 22, x + 90, y + 22), fill=(48, 98, 82))
i = i.filter(ImageFilter.GaussianBlur(18)); d = ImageDraw.Draw(i); T(d, 500, 285, 'K1', 'bal7', 330, WH); T(d, 500, 535, 'Sept 2027', 'bal7', 138, SUN); save(i, 'board')
i, d = new(840, 900, WH); d.rectangle((0, 0, 840, 210), fill=TOM); T(d, 420, 118, 'January', 'bal7', 150, WH)
for r in range(4):
    for c in range(5): x, y = 40 + c * 155, 245 + r * 160; d.rounded_rectangle((x, y, x + 138, y + 142), 16, fill='#EDF3F9'); T(d, x + 36, y + 34, str(4 + c + r * 7), 'bal7', 48, '#7383A3')
save(i, 'cal')
for k, (t, sc) in enumerate((('Hugo', 0), ('樂兒', 0), ('果果', 0), ('Maya', 0), ('心怡', 0), ('Nina', 0), ('Jules', 0), ('梓晴', 0), ('Elsa', 0))): i, d = new(520, 300, WH); d.rectangle((0, 0, 26, 300), fill=(TOM, SUN, SKYD, LEAF)[k % 4]); T(d, 276, 162 if t.isascii() else 146, t, 'bal7', 196, INK, maxw=440); save(i, f'name{k}')
i, d = new(300, 360, WH); d.rectangle((0, 0, 300, 74), fill=TOM); T(d, 150, 232, '?', 'bal7', 300, TOM); save(i, 'ask')
i, d = new(700, 700, '#C99A63')   # cork
px = i.load()
for _ in range(26000): x, y, r = R.uniform(0, 700), R.uniform(0, 700), R.uniform(1, 4); c = R.choice(('#B98A52', '#D9AE78', '#A87843', '#CFA16A', '#E2BB88')); d.ellipse((x - r, y - r * .7, x + r, y + r * .7), fill=c)
save(i, 'cork')
# ---------- the rug: woven, tomato with a cream border
i, d = new(2400, 1000, '#BC2E19')
for y, c, w in ((532, '#FFF3DC', 8), (546, '#FFC93C', 15), (567, '#FFF3DC', 8)): d.rectangle((0, y, 2400, y + w), fill=c)
n = Image.effect_noise((600, 1000), 34).resize((2400, 1000)); i = Image.composite(i, i.point(lambda v: int(v * .86)), n.point(lambda v: 255 if v > 122 else 90)); save(i, 'rug')
# ---------- contact sheet
fs = sorted(os.listdir('tex')); s = Image.new('RGB', (1800, 1500), '#888')
for k, f in enumerate(fs):
    if f == '_all.png': continue
    q = Image.open('tex/' + f); q.thumbnail((215, 200)); s.paste(q, (k % 8 * 225, k // 8 * 210))
s.save('test/_tex.jpg'); print(len(fs))
