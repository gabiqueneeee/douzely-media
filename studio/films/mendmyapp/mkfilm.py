"""writes film.json: shots, captions, sound"""
import json
H, T, W, N = 126, 264, 120, 140; tT, tW, tN = H, H + T, H + T + W; END = tN + N
fr = lambda t, c: f"<br><span class='fr' style='color:{c}'>{t}</span>"
INK = '#0f1e33'
cap = [dict(**{'from': 6, 'to': 56}, html="Your login<br>is locked." + fr("Votre connexion est verrouillée.", '#fff'), pos='tl', style='color:#fff'),
 dict(**{'from': 62, 'to': 121}, html="Is the<br>side door?" + fr("Et la porte d’à côté ?", '#fff'), pos='tl', style='color:#fff'),
 dict(**{'from': tT + 12, 'to': tT + 124}, html="See who<br>can read<br>your data." + fr("Voyez qui peut lire vos données.", INK), pos='tl', style=f'color:{INK};font-size:74px'),
 dict(**{'from': tT + 137, 'to': tT + 258}, html="After the fix,<br>strangers<br>get “No”." + fr("Après la correction, c’est non.", INK), pos='tl', style=f'color:{INK};font-size:66px'),
 dict(**{'from': tW + 12, 'to': tW + 114}, html="Everyone opens<br>only their own." + fr("Chacun n’ouvre que le sien.", INK), pos='tl', style=f'color:{INK};font-size:62px'),
 dict(**{'from': tN + 46, 'to': END - 1}, out=0, html="Check who can read your app’s data.", pos='bc', style='color:#fff;font-size:56px;bottom:124px'),
 dict(**{'from': tN + 60, 'to': END - 1}, out=0, html="<span style='display:inline-block;background:#ff6a13;color:#0f1e33;padding:11px 28px;border-radius:4px'>gabiquene-mendmyapp.static.hf.space</span>", pos='bc', style="font-family:'Archivo';font-weight:700;font-size:33px;letter-spacing:0;bottom:36px")]
E = [[5, 'swish', .3, -.3], [8, 'click', 1.0, .05], [15, 'click', 1.0, .05], [22, 'click', 1.0, .05], [31, 'stamp', .9, 0], [41, 'knock', 1.0, 0], [44, 'ding', .45, -.15], [46, 'creak', 1.1, .6], [58, 'knock', .8, .7], [49, 'zip', .35, .3], [56, 'zip', .3, .3], [60, 'swish', .5, .6]]
E += [[62 + 7 * i, 'paper', .75, .3 + .08 * (i % 4)] for i in range(8)]
E += [[tT, 'whoosh', .8]] + [[tT + 2 + 5 * i, 'type', .8, .1] for i in range(5)] + [[tT + 36, 'click', 1.2, .1]]
bad = (0, 4, 5); E += [[tT + 46 + 3 * i, 'pop' if i in bad else 'tick', 1.0 if i in bad else .6, .3 + .05 * i] for i in range(12)]
E += [[tT + 134, 'click', 1.2, .4], [tT + 137, 'knock', 1.0, .6], [tT + 140, 'knock', .9, .6], [tT + 144, 'ding', .7, .4]]
E += [[tW, 'whoosh', .8]]
S = sorted((7 + (6 - c) * 5.2 + (3 - z) * 2.6 + 9, c) for c in range(7) for z in range(4)); last = -9
for t, c in S:
    if t - last >= 2.4: E.append([round(tW + t), 'knock', .55 + .012 * t, -.3 + .13 * c]); last = t
E += [[tW + 58, 'swish', .5, -.2], [tW + 74, 'click', 1.2, -.1], [tW + 78, 'click', .8, -.1], [tW + 82, 'creak', .5, -.1], [tW + 84, 'chime', .7, 0], [tW + 100, 'ball', .9, -.2], [tW + 107, 'ball', .7, -.3], [tW + 112, 'ball', .5, -.4]]
E += [[tN, 'whoosh', .7]] + [[round(tN + 13 + 3.6 * i), 'knock', .8, -.6 + .15 * i] for i in range(9)] + [[tN + 47, 'creak', .8, .5], [tN + 74, 'zip', .7, .5], [tN + 80, 'zip', .7, .5], [tN + 87, 'stamp', 1.2, .3], [tN + 88, 'chime', .9]]
D = '/home/claude/biz/sites/mendmyapp/'
json.dump(dict(name='MendMyApp', font="'Archivo Black'", font_css=[D + 'fonts.css', D + 'fonts2.css'],
 css="body .cap{font-weight:400;font-size:80px;letter-spacing:-.014em;line-height:1.02}body .tl{top:62px;left:96px}.ln:has(.fr){font-size:31px;line-height:1.25;padding-top:10px}.fr{font-family:'Archivo';font-weight:650;letter-spacing:0}#note{font-family:'Archivo';background:#fff;color:#0f1e33;font-weight:650;border-radius:3px}",
 shots=[dict(src='hook', len=H), {'src': 'tool', 'len': T, 'in': 'wipe', 'wipe': [1240, 520], 'ui': dict(frames='ui_tool', screen='laptop'), 'zoom': [1, 1.02]}, {'src': 'win', 'len': W, 'in': 'up'}, {'src': 'name', 'len': N, 'in': 'wipe', 'wipe': [960, 480], 'hold': [[2, 46]]}],
 captions=cap, note='Sample data', note_at=[0, tN], poster=END - 6, back='#0f1e33',
 audio=dict(bpm=116, key='D', mood='pulse', seed=6, parts=[[0, 'still'], [tT, 'groove'], [tW, 'full'], [tN, 'end']], events=sorted(E))), open('film.json', 'w'), indent=1, ensure_ascii=False)
print(END, END / 30)
