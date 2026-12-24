"""writes film.json: shots, captions, sounds"""
import json
T0, W0, N0, END = 126, 390, 528, 666
fr = lambda t: f"<span class='fr'>{t}</span>"
cap = lambda a, b, h, f, st='color:#12304c': {'html': h + '<br>' + fr(f), 'pos': 'tl', 'style': st, 'from': a, 'to': b}
C = [cap(5, 58, 'Twelve apps.', 'Douze applications.'), cap(64, 118, 'One tired shop.', 'Une boutique fatiguée.'),
     cap(T0 + 14, T0 + 150, 'Weigh your<br>app bill.', 'Pesez vos applications.'), cap(T0 + 158, W0 - 6, 'Then the list<br>of what can go.', 'Puis la liste de ce qui peut partir.'),
     cap(W0 + 14, W0 + 68, 'We take out<br>what you don’t need.', 'Nous retirons ce qui ne sert plus.'), cap(W0 + 74, N0 - 6, 'One fixed price.<br>You check it first.', 'Un prix fixe. Vous vérifiez d’abord.'),
     {'html': 'We take out what your Shopify store no longer needs.', 'pos': 'bc', 'style': 'color:#12304c;font-size:47px;bottom:116px;letter-spacing:-.025em', 'out': 0, 'from': N0 + 58, 'to': END - 1},
     {'html': "<span style='display:inline-block;background:#12304c;color:#fff;padding:10px 26px 13px;border-radius:5px'>gabiquene-lightershop.static.hf.space</span>", 'pos': 'bc', 'style': 'font-weight:600;font-size:31px;letter-spacing:-.005em;bottom:34px;line-height:1.1', 'out': 0, 'from': N0 + 70, 'to': END - 1}]
E = [[2, 'whoosh', .35, .2]]
for i, (t, p) in enumerate(((10, .1), (17, .6), (24, .45), (31, -.05), (38, .3), (45, .6), (51, 0), (57, .45), (63, .1), (69, .45), (75, .15), (84, .3))): E += [[t, 'knock', .85, p], [t, 'thud', .35 + .05 * i, p]] + ([[t + 3, 'creak', .35 + .05 * i, .3]] if i % 2 else [])
E += [[100, 'creak', .9, .3], [T0 - 3, 'whoosh', .7]]
E += [[T0 + t, 'pop', .7, -.3 + .06 * i] for i, t in enumerate((4, 10, 16, 22, 28, 34, 40, 46))]
for t, p in ((78, -.5), (95, -.25), (112, -.7), (129, -.1)): E += [[T0 + t, 'click', 1.1, .3], [T0 + t + 1, 'swish', .45, p], [T0 + t + 15, 'knock', 1, p]]
E += [[T0 + 146, 'ding', .6, -.3], [T0 + 158, 'paper', 1, .3], [W0 - 3, 'whoosh', .7]]
for i, t in enumerate((10, 17, 24, 31, 38, 45, 52, 59, 66)): E += [[W0 + t, 'swish', .45, .1], [W0 + t + 14, 'pop' if i % 2 else 'swish', .7, -.5 + .12 * i]]
E += [[W0 + 66, 'chime', .55, .2], [W0 + 76, 'pop', .8, .1], [W0 + 84, 'pop', .8, .25], [N0 - 3, 'whoosh', .7]]
E += [[N0 + 9 + i * 4, 'pop', .55, -.6 + .12 * i] for i in range(11)] + [[N0 + 60, 'chime', .8]]
J = {'name': 'LighterShop', 'font': "'SoraF'", 'font_css': ['/home/claude/biz/films/lightershop/fonts.css'],
     'css': "body .cap{font-weight:700;font-size:80px;line-height:1.05;letter-spacing:-.04em;top:70px}body .cap.bc{top:auto}.ln:has(.fr){font-size:34px;line-height:1.3;margin-top:12px}.fr{font-weight:600;letter-spacing:-.02em}body #note{font-family:'SoraF';font-weight:600;background:#12304c;color:#fff;border-radius:4px;font-size:20px}",
     'shots': [{'src': 'hook', 'len': 126, 'hold': [[1, 83]]}, {'src': 'tool', 'len': 264, 'in': 'wipe', 'wipe': [1250, 520], 'ui': {'frames': 'ui_tool', 'screen': 'phone'}, 'zoom': [1, 1.015]}, {'src': 'win', 'len': 138, 'in': 'up', 'hold': [[11, 79]]}, {'src': 'name', 'len': 138, 'in': 'wipe', 'wipe': [960, 560], 'hold': [[3, 57]]}],
     'captions': C, 'note': 'Sample data', 'note_at': [0, N0], 'poster': N0 + 128,
     'audio': {'bpm': 104, 'key': 'D', 'mood': 'air', 'seed': 4, 'parts': [[0, 'still'], [T0, 'groove'], [W0, 'full'], [N0 + 58, 'end']], 'events': sorted(E)}}
json.dump(J, open('/home/claude/biz/films/lightershop/film.json', 'w'), ensure_ascii=False, indent=1)
