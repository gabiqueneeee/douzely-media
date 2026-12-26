R=lambda n:open('patch/'+n+'.txt').read()
p='src/app.js';s=open(p).read()
def rep(a,b,n=1):
    global s
    assert a in s,a[:90]
    s=s.replace(a,b,n) if n else s.replace(a,b)
rep("import { clip } from './clip.js';","import { clip } from './clip.js';\nimport { MAP } from './map.js';\nimport { BIRDS, RIBBONS } from './flock.js';\nimport { SkyRun } from './run.js';\nimport { at, levelOf, rank, suns, allSuns, isOpen, has, lead, company, ribbon, goals, note, look, near } from './progress.js';")
a=s.index("function flock(n, fresh) {");b=s.index("app.flock = flock;");s=s[:a]+R('a_flock')+s[b:]
rep("Object.assign(w.shot, HOMESHOT); };","Object.assign(w.shot, HOMESHOT); w.stripes = 5; w.rays = 0; w.noRun(); };")
rep("  progress(u) {",R('b_ui')+"  progress(u) {")
rep("h.textContent = k === 0 ?","h.textContent = k === 9 ? '' : k === 0 ?")
rep("const X = '<svg",R('c_consts')+"const X = '<svg")
PT='<div class="pts" aria-hidden="true">${SEED}<b>0</b></div>'
B='<div class="bar" aria-hidden="true"><i></i></div></div>'
rep(B+'<button class="x" aria-label="Leave this flight">',B+PT+'<button class="x" aria-label="Leave this flight">')
rep(B+'<button class="x" aria-label="Leave this warm-up">',B+PT+'<button class="x" aria-label="Leave this warm-up">')
rep("const secs = s.sung; log(song, res.acc, secs, mine); cur = null; app.last = { parts, sc: f.sc, p: f.p, shift: f.shift, song, acc: res.acc };\n  await concert(app.last); finish(app.last, o);","const secs = s.sung, win = log(song, res, secs, mine); cur = null; app.last = { parts, sc: f.sc, p: f.p, shift: f.shift, song, acc: res.acc, win };\n  await concert(app.last); for (const b of win.found) await meet(b); finish(app.last, o);")
a=s.index("function log(song, acc, secs, pcm) {");b=s.index("const word = (a) =>");s=s[:a]+R('d_log')+s[b:]
rep("const cv = sleeve(900, k.song, { birds: 6,","const cv = sleeve(900, k.song, { birds: 6, gold: S.songs[k.song.id]?.gold,")
rep("${word(k.acc)}`}</p><div class=\"row\">","${word(k.acc)}`}</p>${winnings(k)}<div class=\"row\">")
rep("const src = (thumbs[x.id] ||= sleeve(320, x));","const gd = S.songs[x.id]?.gold, src = (thumbs[x.id + (gd ? '*' : '')] ||= sleeve(320, x, { gold: gd }));")
rep("SONGS.filter((x) => x.level <= 1 + Math.min(3, Math.floor(S.records.length / 3)))","SONGS.filter((x) => isOpen(x.id))")
rep('<button data-t="fly">Fly</button>','<button data-t="fly">Fly</button><button data-t="flock">Flock</button>')
rep("({ fly: flyTab, make: makeTab, you: youTab })","({ fly: flyTab, flock: flockTab, make: makeTab, you: youTab })")
rep("flock(Math.min(9, 3 + S.records.length)); wander();","flock(Math.min(9, Math.max(3, Object.keys(S.birds).length))); wander();")
a=s.index(" b.append(t);\n  for (const [h, f] of [['First songs'");b=s.index("  b.append($('<h3>Warm-ups</h3>'));");s=s[:a]+"\n"+R('e_fly')+s[b:]
rep("function songSheet(x) {",R('f_tabs')+"function songSheet(x) {")
rep("Your best so far is ${Math.round(r.best * 100)}% in tune.</p>","Your best so far is ${Math.round(r.best * 100)}% in tune.</p>${sunrow(suns(x.id), 'big')}<p>${r.gold ? 'You have the gold record for this one.' : 'For a gold record, fly it straight through and stay 85% in tune.'}</p>")
rep("Fly it straight through</button>","${r.gold ? 'Fly it straight through' : 'Go for gold'}</button>");rep("sleeve(700, x, { birds: 4 })","sleeve(700, x, { birds: 4, gold: r.gold })")
rep("log(x, r.acc, s.sung); if (then) return then(); home(); toast(app.finger ? 'Warm-up done.' : `Warm-up done. ${Math.round(r.acc * 100)}% in tune.`);","const v = log(x, r, s.sung); if (then) return then(); for (const b of v.found) await meet(b); home(); toast(`Warm-up done. ${app.finger ? '' : Math.round(r.acc * 100) + '% in tune. '}+${v.got} seeds.`);")
rep("<div><b>${S.records.length}</b>songs flown</div>","<div><b>${S.records.length}</b>songs flown</div><div><b>${allSuns()}</b>suns</div><div><b>${Object.keys(S.birds).length}</b>birds found</div><div><b>${nf(S.far)}</b>m, best run</div>")
open(p,'w').write(s)
