"""fonts and printed things for the LighterShop film: crate labels (the jobs in the app), dials, small signs"""
import base64, math, os
from fontTools.ttLib import TTFont
from PIL import Image, ImageDraw, ImageFont
H = '/home/claude/biz/films/lightershop/'; N = '/home/claude/biz/fonts/node_modules/@fontsource/sora/files/sora-latin-%d-normal.woff2'; css = ''
for w in (500, 600, 700, 800):
    f = TTFont(N % w); f.flavor = None; f.save(H + f'fonts/s{w // 100}.ttf')
    if w < 800: css += "@font-face{font-family:'SoraF';font-weight:%d;src:url(data:font/woff2;base64,%s) format('woff2')}\n" % (w, base64.b64encode(open(N % w, 'rb').read()).decode())
open(H + 'fonts.css', 'w').write(css)
F = lambda w, s: ImageFont.truetype(H + f'fonts/s{w}.ttf', s)
INK, SKY, ROPE, CORAL = '#14304a', '#dceef9', '#8fb9d3', '#ff5a44'
def ctext(d, x, y, t, f, c): d.text((x, y), t, font=f, fill=c, anchor='mm')
def label(name, lines):
    W, H_ = 720, 440; im = Image.new('RGB', (W, H_), '#fffdf8'); d = ImageDraw.Draw(im); d.rectangle((14, 14, W - 15, H_ - 15), outline=INK, width=9)
    d.rounded_rectangle((W / 2 - 88, 42, W / 2 + 88, 118), 10, fill=INK); ctext(d, W / 2, 78, 'app', F(7, 56), '#ffffff')
    s = 170
    while max(d.textlength(l, F(8, s)) for l in lines) > W - 90: s -= 4
    if len(lines) > 1: s = min(s, 142)
    y0 = 270 - (len(lines) - 1) * s * .48
    for i, l in enumerate(lines): ctext(d, W / 2, y0 + i * s * .98, l, F(8, s), INK)
    im.save(H + f'tex/l_{name}.png')
for n, l in dict(reviews=['Reviews'], popups=['Pop-ups'], email=['Email'], upsell=['Upsell'], builder=['Page', 'builder'], search=['Search'], translate=['Translate'], bundles=['Bundles'], chat=['Chat'], wishlist=['Wishlist'], loyalty=['Loyalty'], forms=['Forms'], currency=['Currency']).items(): label(n, l)
def dial(name, full, step, unit, sub, red):
    """round dial: 0 at the lower left, full at the lower right, like the app"""
    R = 560; im = Image.new('RGB', (2 * R, 2 * R), '#fffefa'); d = ImageDraw.Draw(im); P = lambda a, r: (R + r * math.sin(math.radians(a)), R - r * math.cos(math.radians(a))); ang = lambda v: -135 + 270 * v / full
    d.arc((52, 52, 2 * R - 52, 2 * R - 52), ang(red) - 90, 45, fill=CORAL, width=62); n = int(full / step)
    for i in range(n * 5 + 1): a = -135 + 270 * i / (n * 5); L = i % 5 == 0; d.line([P(a, 505), P(a, 400 if L else 455)], fill=INK if L else '#5f86a2', width=16 if L else 8)
    for i in range(n + 1): x, y = P(ang(i * step), 318); ctext(d, x, y, str(i * step), F(7, 104 if full < 100 else 92), INK)
    ctext(d, R, R + 300, unit, F(7, 100), INK)
    if sub: ctext(d, R, R + 390, sub, F(6, 58), '#47637b')
    im.save(H + f'tex/{name}.png')
dial('dial_apps', 12, 2, 'apps', '', 8.6); dial('dial_usd', 250, 50, 'US$', 'a month', 205)
im = Image.new('RGB', (600, 340), '#fffdf8'); d = ImageDraw.Draw(im); d.rectangle((16, 16, 583, 323), outline=INK, width=8); ctext(d, 300, 166, 'Open', F(8, 170), INK); im.save(H + 'tex/open.png')
print(os.listdir(H + 'tex'))
