"""writes film.json: shots, captions, sounds"""
import json
T0, W0, N0, END = 126, 390, 528, 666; INK = '#0d2b23'
fr = lambda t: f"<span class='fr'>{t}</span>"
cap = lambda a, b, h, f: {'html': h + '<br>' + fr(f), 'pos': 'tl', 'style': 'color:' + INK, 'from': a, 'to': b}
C = [cap(5, 58, 'Visitors walk past.', 'Les visiteurs passent.'), cap(64, 118, 'They don’t know<br>you exist.', 'Ils ne savent pas que vous existez.'),
     cap(T0 + 12, T0 + 118, 'Answer in English.', 'Répondez en anglais.'), cap(T0 + 128, W0 - 6, 'Notes in Chinese,<br>English under every line.', 'Des notes en chinois, l’anglais sous chaque ligne.'),
     cap(W0 + 14, W0 + 66, 'Notes that<br>show the way.', 'Des notes qui montrent le chemin.'), cap(W0 + 72, N0 - 5, 'From the train<br>to your door.', 'Du train à votre porte.'),
     {'html': 'Show mainland visitors the way to your door.', 'pos': 'bc', 'style': 'color:#fff;font-size:52px;bottom:118px;letter-spacing:-.018em', 'out': 0, 'from': N0 + 60, 'to': END - 1},
     {'html': "<span style='display:inline-block;background:#ffc02e;color:#0d2b23;padding:9px 26px 12px;border-radius:9px'>gabiquene-visitornotes.static.hf.space</span>", 'pos': 'bc', 'style': 'font-weight:600;font-size:32px;letter-spacing:-.005em;bottom:34px;line-height:1.1', 'out': 0, 'from': N0 + 72, 'to': END - 1}]
E = [[t, 'swish', .35, p] for t, p in ((4, .5), (34, .2), (62, -.1), (92, .3))] + [[t, 'tick', .5, p] for t, p in ((12, .1), (22, .2), (44, .4), (54, 0), (74, .1), (84, .3), (104, .2))]
E += [[T0 - 3, 'whoosh', .7]] + [[T0 + 4 + i * 2, 'type', .6, .3] for i in range(14)] + [[T0 + 34 + i * 14, 'pop', .75, .3] for i in range(5)] + [[T0 + 14, 'knock', .6, -.4]] + [[T0 + 126 + i * 4, 'paper', .8, .3] for i in range(3)] + [[T0 + 158, 'swish', .5, .3], [T0 + 202, 'swish', .4, .3]]
E += [[W0 - 3, 'whoosh', .7], [W0 + 7, 'pop', .7, -.5], [W0 + 17, 'paper', .9, -.4], [W0 + 29, 'pop', .7, -.1], [W0 + 46, 'pop', .7, 0], [W0 + 41, 'paper', .9, 0], [W0 + 55, 'pop', .7, .2], [W0 + 52, 'paper', .9, .1], [W0 + 78, 'chime', .8, .3]] + [[W0 + 90 + i * 5, 'knock', .5, .4 - .15 * i] for i in range(5)]
E += [[N0 - 3, 'whoosh', .7]] + [[N0 + 9 + i * 3.4, 'pop', .5, -.6 + .1 * i] for i in range(12)] + [[N0 + 58, 'tram', 1.0, .1]]
J = {'name': 'VisitorNotes', 'font': "'OutfitF'", 'font_css': ['/home/claude/biz/films/visitornotes/fonts.css'],
     'css': "body .cap{font-weight:700;font-size:82px;line-height:1.04;letter-spacing:-.03em;top:70px}body .cap.bc{top:auto}.ln:has(.fr){font-size:35px;line-height:1.3;margin-top:12px}.fr{font-weight:600;letter-spacing:-.01em}body #note{font-family:'OutfitF';font-weight:600;background:#fff;color:#0d2b23;border:2.5px solid #00573f;border-radius:8px;font-size:20px}",
     'shots': [{'src': 'hook', 'len': 126}, {'src': 'tool', 'len': 264, 'in': 'wipe', 'wipe': [1390, 520], 'ui': {'frames': 'ui_tool', 'screen': 'phone'}, 'zoom': [1, 1.015]}, {'src': 'win', 'len': 138, 'in': 'up'}, {'src': 'name', 'len': 138, 'in': 'wipe', 'wipe': [960, 560], 'hold': [[6, 58]]}],
     'captions': C, 'note': 'Sample data', 'note_at': [0, N0], 'poster': N0 + 130,
     'audio': {'bpm': 104, 'key': 'Eb', 'mood': 'street', 'seed': 6, 'parts': [[0, 'still'], [T0, 'groove'], [W0, 'full'], [N0 + 58, 'end']], 'events': sorted([[round(e[0]), *e[1:]] for e in E])}}
json.dump(J, open('/home/claude/biz/films/visitornotes/film.json', 'w'), ensure_ascii=False, indent=1)
