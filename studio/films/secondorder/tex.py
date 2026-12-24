"""Everything printed in the SecondOrder film. Shop, product, price and names are the app's own sample data (Fog Lane Pottery, Morning cup, Mei): all invented."""
from PIL import Image, ImageDraw, ImageFont
import math, os, random
os.chdir('/home/claude/biz/films/secondorder'); random.seed(4)
N, N2, T, T2, L, P, W, G, Y, V, S = '#16184d', '#453d78', '#dc321e', '#a81f10', '#d3c5f3', '#f4f0fd', '#ffffff', '#1e6b52', '#ffd25e', '#6a54bf', '#c9baee'
F = lambda n, s: ImageFont.truetype(f'fonts/{n}.ttf', int(s))
def new(w, h, c, a=False): i = Image.new('RGBA' if a else 'RGB', (w, h), c); return i, ImageDraw.Draw(i)
def txt(d, x, y, t, n, s, c, a='mm', mx=None):
    while mx and d.textlength(t, font=F(n, s)) > mx: s *= .96
    d.text((x, y), t, font=F(n, s), fill=c, anchor=a)
def save(i, n): i.save(f'tex/{n}.png')
# ---- the eight stamps of the app
st = Image.open('tex/_st.png').convert('RGB'); K = ['w1', 'w2', 'w3', 'b1', 'b2', 'c1', 'c2', 'c3']; ST = {}
for i, k in enumerate(K): ST[k] = st.crop((i % 4 * 512, i // 4 * 704, i % 4 * 512 + 512, i // 4 * 704 + 704)); save(ST[k], 'st_' + k)
# ---- postmark (see-through)
def postmark(col, a='FOG LANE POTTERY', b='Day 4', c='11:26', w=1500, h=900):
    i, d = new(w, h, (*bytes.fromhex(col[1:]), 0), True); x, y, r = 450, 450, 400
    for q, t in ((r, 26), (r - 128, 12)): d.ellipse((x - q, y - q, x + q, y + q), outline=col, width=t)
    f = F('small', 92); arc = r - 72
    for s, up in ((a, True), ('BY EMAIL', False)):
        tw = [d.textlength(ch, font=f) + 9 for ch in s]; tot = sum(tw); p = -tot / 2
        for ch, q in zip(s, tw):
            an = (p + q / 2) / arc * 1.0; p += q; g, gd = new(200, 200, (*bytes.fromhex(col[1:]), 0), True); gd.text((100, 100), ch, font=f, fill=col, anchor='mm')
            th = an if up else -an; g = g.rotate(-math.degrees(th), resample=Image.BICUBIC); px = x + arc * math.sin(an); py = y - arc * math.cos(an) if up else y + arc * math.cos(an); i.alpha_composite(g, (int(px - 100), int(py - 100)))
    txt(d, x, y - 92, b, 'small', 118, col); txt(d, x, y + 48, c, 'big', 210, col)
    for k in range(6):
        pts = [(x + r + 14 + u * 6 - (abs(k - 2.5) * 16), 250 + k * 80 + 24 * math.sin(u * 6 / 62)) for u in range(0, 104)]; d.line(pts, fill=col, width=20, joint='curve')
    return i
PM = postmark(N); save(PM, 'pm'); save(postmark(T), 'pmr')
# ---- door sign, price tag, pillar box plate
for n, t, bg, fg in (('open', 'Open', T, W), ('closed', 'Closed', N, P)): i, d = new(800, 480, bg); d.rounded_rectangle((26, 26, 774, 454), 26, outline=fg, width=9); txt(d, 400, 236, t, 'big', 270, fg, mx=640); save(i, n)
i, d = new(600, 760, W); d.rectangle((0, 610, 600, 760), fill=G); txt(d, 300, 300, 'Morning', 'big', 158, N, mx=500); txt(d, 300, 430, 'cup', 'big', 158, N); txt(d, 300, 684, 'HK$280', 'small', 104, W); save(i, 'tag')
i, d = new(700, 560, W); d.rectangle((18, 18, 682, 542), outline=N, width=10); txt(d, 350, 130, 'Letters leave', 'small', 90, N, mx=590); txt(d, 350, 300, '8:00–21:00', 'big', 190, T, mx=600); txt(d, 350, 452, 'Quiet at night', 'small', 76, N, mx=590); save(i, 'plate')
# ---- envelopes from the shop, each with one of the app's stamps
def env(n, who, k, bg=W, back=0):
    i, d = new(1200, 800, bg); s = ST[k].resize((216, 297)); d.rectangle((938, 50, 1166, 359), fill='#e9e2f8'); i.paste(s, (944, 56)); txt(d, 70, 92, 'Fog Lane Pottery', 'small', 62, G, 'lm'); txt(d, 66, 470, who, 'big', 250, N, 'lm')
    for q, w in ((590, 520), (660, 400)): d.rounded_rectangle((72, q + 40, 72 + w, q + 64), 12, fill=S)
    m = PM.resize((600, 360)); i.paste(m, (500, 100), m); save(i, n)
for n, w, k in (('e1', 'Mei', 'b1'), ('e2', 'Jules', 'b2'), ('e3', 'Ana', 'c1'), ('e4', 'Lok', 'b1'), ('e5', 'Inès', 'c2'), ('e6', 'Tom', 'w1')): env(n, w, k)
i, d = new(1500, 1000, W); s_ = ST['b1'].resize((330, 454)); d.rectangle((1110, 60, 1452, 526), fill='#ded3f4'); i.paste(s_, (1116, 66)); txt(d, 80, 110, 'Fog Lane Pottery', 'small', 84, G, 'lm'); txt(d, 76, 640, 'Mei', 'big', 370, N, 'lm')
for q, w in ((830, 620), (905, 460)): d.rounded_rectangle((84, q, 84 + w, q + 30), 15, fill=S)
save(i, 'ebig')
i, d = new(1200, 800, P); d.polygon([(0, 0), (1200, 0), (600, 470)], fill=W); d.line([(0, 0), (600, 470), (1200, 0)], fill=S, width=9, joint='curve'); d.line([(0, 800), (470, 372)], fill=S, width=6); d.line([(1200, 800), (730, 372)], fill=S, width=6); save(i, 'eback')
# ---- parcel label, window poster, gingham
i, d = new(900, 600, W); d.rectangle((0, 0, 900, 120), fill=T); txt(d, 40, 62, 'Fog Lane Pottery', 'small', 72, W, 'lm'); txt(d, 40, 260, 'To Mei', 'big', 170, N, 'lm')
for q, w in ((390, 560), (460, 430)): d.rounded_rectangle((44, q, 44 + w, q + 24), 12, fill=S)
txt(d, 860, 540, 'Cups inside', 'small', 60, T, 'rm'); save(i, 'label')
i, d = new(900, 1200, W); d.rectangle((0, 700, 900, 1200), fill=L); d.rectangle((0, 690, 900, 716), fill=N); d.rounded_rectangle((250, 330, 590, 700), 60, fill=T); d.rectangle((250, 330, 590, 430), fill=T); d.arc((530, 420, 730, 620), -90, 90, fill=T, width=48); d.ellipse((250, 296, 590, 366), fill=T2)
for k in range(3): d.line([(330 + k * 90 + 16 * math.sin(u / 5), 250 - u * 4) for u in range(36)], fill=S, width=14)
txt(d, 450, 850, 'Handmade', 'big', 180, N, mx=800); txt(d, 450, 1030, 'cups and bowls', 'small', 104, N, mx=800); save(i, 'poster')
i, d = new(512, 512, W); a, ad = new(512, 512, (0, 0, 0, 0), True)
for k in range(8): ad.rectangle((k * 64, 0, k * 64 + 31, 512), fill=(106, 84, 191, 110))
b, bd = new(512, 512, (0, 0, 0, 0), True)
for k in range(8): bd.rectangle((0, k * 64, 512, k * 64 + 31), fill=(106, 84, 191, 110))
i = i.convert('RGBA'); i.alpha_composite(a); i.alpha_composite(b); save(i.convert('RGB'), 'ging')
# ---- contact sheet
fs = ['pm', 'open', 'closed', 'tag', 'plate', 'e1', 'e2', 'eback', 'label', 'poster', 'ging', 'st_b1']; o = Image.new('RGB', (1600, 1000), '#8a8aa8')
for k, n in enumerate(fs): p = Image.open(f'tex/{n}.png').convert('RGBA'); p.thumbnail((380, 310)); o.paste(p, (k % 4 * 400 + 10, k // 4 * 330 + 10), p)
o.save('test/_tex.jpg')
