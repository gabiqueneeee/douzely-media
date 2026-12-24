/* screens.js : one function per state. Each gives the words, the buttons, and how its glass is drawn.
   A is the state kept by app.js. draw(first) may be called again at any time: the phone was turned, the language changed. */
(function(root) {
  'use strict';
  const L = root.Line, t = (k, o) => root.W.t(k, o), time = s => root.W.time(s), pane = L.pane;
  const live = () => `<span class="live"><i></i>${t('rec')}</span>`;
  const touch = () => root.matchMedia('(pointer: coarse)').matches;
  const base = (paint = true) => { L.buttons(); L.underline(); if (paint) pane.paint() };
  const field = (hint, small) => `<div class="field${small ? ' small' : ''}"><label for="who">${t('name')}</label><input id="who" type="text" maxlength="40" autocomplete="off" autocapitalize="words" enterkeyhint="done" placeholder="${t(hint)}"></div>`;
  const question = () => { base(); L.question() };
  /* The question mark is for questions. Where no voice gets through: one level stroke, and mist if something is in the way. */
  const mute = fog => () => { L.mute(fog); base() };
  /* what has been said so far, while the talk still goes on */
  const sofar = A => { const v = A.later ? L.cut(A.take, 0, Math.max(1, A.at || 0)) : A.voice && A.voice.env.length > 25 ? { env: A.voice.env, sil: L.hushes(A.voice.env), off: 0 } : null; if (v) L.write(L.lay(v, L.gap(), L.hands.talk())); base() };

  /* the example with its misty sentence */
  function sample(A, { level = 1, write = true } = {}) {
    const v = root.Sample.shape(root.W.lang), pg = L.lay(v, L.gap(), L.hands.sample()), s = root.Sample.SAY[root.W.lang][A.part ?? 2]; if (write) L.write(pg); L.buttons();
    const p = L.mist(L.rects(pg, s[1], s[2]), level, 15 * pg.s / 1.6); A.pg = pg; A.patch = p; return { pg, p }  
}
  /* the moment under its mist */
  function moment(A) { const c = L.close(L.cut(A.take, A.moment.from, A.moment.to)); A.pg = c.pg; A.patch = c.p; base(); if (c.p) L.breathe([c.p]) }
  /* the second try, on glass where hardly any mist is left */
  function second(A, level) {
    const b = L.gap(), c = L.close(L.all(A.try), { empty: true }), pg = L.lay(L.all(A.try), { ...b, x: b.x + 8, w: b.w - 16 }, L.wide() ? 5 : 2.5, .5);
    L.write(pg); c.p.level = level; A.pg = pg; A.patch = c.p; base()  
}

  const full = ['', 'framedGo', location.origin + location.pathname];

  const S = {
    /* ---------- the try ---------- */
    try: A => ({      
h: 'tryH', acts: [['play', 'tryGo']], under: [A.framed ? full : ['who', 'trySkip']], draw(first) {
        const c = sample(A, { level: first && !L.calm.matches ? 0 : 1, write: !first || L.calm.matches }); pane.paint();
        if (first && !L.calm.matches) A.scribe(c.pg, 1500, () => L.mistOver(c.p, 1, 900, () => L.breathe([c.p]))); else L.breathe([c.p])      
}    
}),
    play: A => ({      
h: 'playH', note: A.how ? t(A.how) : ' ', words: ' ', all: 'playH', focus: '.all', right: 'lang', draw() {
        pane.paint(); const pg = A.pg = L.lay(root.Sample.shape(root.W.lang), L.gap(), L.hands.sample()); A.pen = null; A.write = A.follow(pg); A.write(A.sec || 0)      
}    
}),
    found: A => ({      
h: 'foundH', p: 'foundP', words: root.Sample.SAY[root.W.lang][A.part][0].replace(/,$/, ''), acts: [['again', 'foundGo']], under: [['reheard', 'replay']], draw(first) {
        const c = sample(A, { level: first && !L.calm.matches ? 0 : 1 }); pane.paint(); if (first && !L.calm.matches) L.mistOver(c.p, 1, 650)      
}    
}),
    missed: A => ({ h: 'missH', p: 'missP', acts: [['play', 'tryGo']], under: [['who', 'trySkip']], draw() { A.part = 2; const c = sample(A, { level: 0 }); pane.paint() } }),
    again: A => ({ h: 'againH', words: root.Sample.AGAIN[root.W.lang][A.part], acts: [['yes', 'clear'], ['no', 'notYet']], under: [['again', 'replay']], draw() { sample(A, { level: .95 }); pane.paint() } }),
    idea: A => ({ h: 'ideaH', p: 'ideaP', acts: [['who', 'yourTurn']], draw(first) { const c = sample(A, { level: first ? .8 : 0 }); pane.paint(); if (first) L.clearing(c.p, 0) } }),
    not: A => ({ h: 'notH', p: 'notP', acts: [['who', 'yourTurn']], draw() { const c = sample(A); pane.paint(); L.breathe([c.p]) } }),

    /* ---------- speak ---------- */
    who: () => ({ h: 'whoH', p: 'whoP', link: ['oral', 'oral'], acts: [['hand', 'whoGo']], under: [['alone', 'whoAlone']], draw: question }),
    oral: () => ({ h: 'oralH', acts: [['prepare', 'oralGo']], under: [['hand', 'oralNow']], draw() { L.figures('20 10 10'); base() } }),
    prep: A => ({ h: A.left() > 0 ? 'prepH' : 'prepEnd', acts: [['hand', 'prepGo']], draw() { A.tick && A.tick(true) } }),
    hand: () => ({ h: touch() ? 'handH' : 'handH2', p: touch() ? 'handP' : 'handP2', mid: field('nameHint'), acts: [['live', 'handGo']], draw: () => base() }),
    framed: () => ({ h: 'framedH', p: 'framedP', acts: [full], under: [['try', 'seeTry']], draw: mute(true) }),
    ask: () => ({ h: 'askH', p: 'askP', draw: question }),
    refused: A => ({ h: A.why === 'busy' ? 'busyH' : 'noH', p: A.why === 'busy' ? 'busyP' : A.help(), acts: [['retry', 'retry']], under: [A.noes > 1 && A.why !== 'busy' ? ['reload', 'reload'] : ['try', 'seeTry']], draw: mute(true) }),
    none: () => ({ h: 'noneH', p: touch() ? 'noneP2' : 'noneP', acts: [['try', 'seeTry']], draw: mute(true) }),
    shut: () => ({ h: 'shutH', p: 'shutP', acts: [['retry', 'retry']], under: [['try', 'seeTry']], draw: mute(true) }),
    mum: () => ({ h: 'mumH', p: touch() ? 'mumP' : 'mumP2', acts: [['retry', 'restart']], under: [['home', 'later']], draw: mute(false) }),

    alone: A => ({ h: 'aloneH', hint: ' ', left: live(), right: '', acts: [['done', 'done']], draw(first) { A.startPen(first, b => Math.min(L.wide() ? 2.4 : L.mid() ? 2 : 1.55, b.h / (44 * 2.8))) } }),
    cut: A => ({ h: 'cutH', p: A.playCut ? t('cutP2', { t: time(A.kept) }) : t('cutP', { t: time(A.kept) }), raw: true, right: '', acts: [['resume', 'goOn']], under: [['stopHere', 'stopHere']], draw() { const p = A.last; if (p) { p.opt = { ground: L.buttons }; p.again(L.gap(), p.s) } else base() } }),
    full: A => ({ h: 'fullH', p: A.full ? 'fullP' : 'fullP2', right: '', acts: [['choose', 'choose']], under: [['choose', 'keepOne']], draw() { L.crowded(); base() } }),

    /* ---------- listen: no "tu", no "vous" ---------- */
    listen: () => ({ ear: true, left: live(), right: 'end', all: 'app', hint: t('ear'), focus: '.all', draw: () => L.dark() }),
    hearing: () => ({ ear: true, left: `<span class="live still">${t('listening')}</span>`, right: 'end', all: 'app', hint: t('ear'), focus: '.all', draw: () => L.dark() }),
    end: A => ({ h: 'endH', left: A.later ? '' : live(), right: '', night: true, acts: [['endYes', 'endYes']], under: [['endNo', 'endNo']], draw: () => sofar(A) }),
    later: A => ({      
...(A.fresh ? { h: 'leftH', p: 'leftP', acts: [['toOther', 'waitGo']] } : { h: 'laterH', p: 'laterP', headMore: field('nameHint2', true), acts: [['hearLater', 'hear']] }), under: [['topics', 'later']], draw() {
        const pg = L.lay(L.all(A.take), L.gap(), L.hands.talk()); L.write(pg); base()      
}    
}),
    zero: A => ({ h: 'zeroH', p: 'zeroP', acts: [['answer', 'zeroGo']], under: [['skip', 'skip']], draw() { const pg = L.lay(L.all(A.take), L.gap(), L.hands.talk()); L.write(pg); base() } }),
    saidRec: A => ({ h: 'saidRecH', p: 'saidRecP', hint: ' ', left: live(), right: '', acts: [['done', 'done']], draw(first) { A.startPen(first, b => L.handFor(12, b, L.wide() ? 4 : 2.5)) } }),
    said: A => ({ h: 'saidH', p: 'saidP', acts: A.heardSaid ? [['tellOther', 'tellOther']] : [['hearSaid', 'hear']], under: A.heardSaid ? [['hearSaid', 'replay'], ['sayOther', 'sayOther']] : [['line', 'seeLine']], draw() { const c = L.close(L.all(A.said), { level: 0 }); A.pg = c.pg; base() } }),

    /* ---------- the moment ---------- */
    moment: A => ({      
h: 'lostH', p: t('lostP', { t: time(A.moment.from) }), raw: true, acts: A.heard ? [['redo', 'sayAgain20']] : [['hear', 'hearIt']],
      under: A.heard ? [['hear', 'replay'], ...(A.moment.back >= 2 || A.moment.from <= .05 ? [] : [['earlier', 'earlier']])] : [['redo', 'sayAgain']], draw: () => moment(A)    
}),
    redo: A => ({      
h: 'redoH', p: 'redoP', hint: ' ', left: live(), right: '', acts: [['done', 'done']], draw(first) {
        const b = L.gap(), c = L.close(null, { empty: true }); c.p.level = .93; A.patch = c.p; A.startPen(first, x => L.handFor(20, x, L.wide() ? 4.4 : 2.5), c.p, b)      
}    
}),
    judge: A => ({ h: 'nowH', p: 'nowP', acts: [['clear', 'clear'], ['notYet', 'notYet']], under: [['hearTry', 'replay'], ['line', 'later']], draw: () => second(A, .12) }),
    first: A => ({ h: 'firstH', acts: [['firstYes', 'firstYes']], under: [['firstNo', 'firstNo']], draw: () => second(A, .12) }),
    ny: A => ({ h: 'nyH', p: 'nyP', acts: [['redo', 'sayAgain']], under: [['line', 'later']], draw(first) { second(A, first && !L.calm.matches ? .12 : .9); if (first && !L.calm.matches) L.mistOver(A.patch, .9, 900) } }),
    two: A => ({ h: 'twoH', p: 'twoP', acts: A.heardTwo ? [['line', 'seeLine']] : [['both', 'hear']], under: A.heardTwo ? [['both', 'replay'], ['keepTwo', 'keepIt']] : [['line', 'seeLine'], ['keepTwo', 'keepIt']], draw: first => pair(A, first) }),
    keep: A => ({ h: 'keepH', p: 'keepP', acts: [['save', 'keep']], under: [['unkeep', 'cancel']], draw() { if (A.file && A.file.two) pair(A, false); else { if (A.file && A.file.take) { const pg = L.lay(L.all(A.file.take), L.gap(), L.hands.talk()); L.write(pg) } base() } } }),

    /* ---------- the line ---------- */
    line(A) {
      const s = A.lineState(), two = A.talk.takes.length > 1, last = A.ti === A.talk.takes.length - 1;
      return { ...s, raw: true, link: two ? ['swap', last ? 'prev' : 'next'] : null, under: [['hearAll', 'hearAll'], ['topics', 'home']], draw: first => line(A, first) }    
},

    /* ---------- the topics ---------- */
    topics: A => ({      
h: 'topicsH', p: A.list.length ? 'free' : 'topicsNone', note: A.frail && A.list.length ? t('frail') : '', mid: `<ul class="list">${A.list.map(k => {        
const n = A.esc(root.W.title(k));
        return `<li class="item" data-id="${k.id}"><button class="see" data-do="open" data-id="${k.id}" aria-label="${A.esc(t('openIt', { n: root.W.title(k) }))}"><span class="mist"><canvas aria-hidden="true"></canvas></span></button>
      <div class="row"><input type="text" maxlength="60" data-name="${k.id}" value="${A.esc(k.title || '')}" placeholder="${n}" aria-label="${t('rename')}" enterkeyhint="done" autocomplete="off"></div><div class="row"><button class="link" data-do="keepTalk" data-id="${k.id}">${t('copy')}</button><button class="link" data-erase="${k.id}">${t('erase')}</button></div></li>`      
}).join('')}</ul>`,
      acts: [['fresh', 'topicNew']], draw() { base(); document.querySelectorAll('.item').forEach(li => { const k = A.list.find(x => x.id === li.dataset.id), c = li.querySelector('canvas'); L.row(c, k.takes[k.takes.length - 1], li.clientWidth, 64, A.night) }) }    
})
  };

  /* Before above, under its mist. After below, clear. */
  function pair(A, first) {
    const b = L.gap(), h = b.h / 2, f = 22, m = A.moment, one = { ...b, x: b.x + 2, w: b.w - 4, y: b.y + f, h: h - f - 6 }, two = { ...one, y: b.y + h + f };
    document.getElementById('gap').innerHTML = `<div class="tags"><span style="top:${one.y - document.getElementById('gap').getBoundingClientRect().top - f}px">${t('before')}</span><span style="top:${two.y - document.getElementById('gap').getBoundingClientRect().top - f}px">${t('after')}</span></div>`;
    const max = L.wide() ? 3.6 : 2.3, p1 = L.lay(L.cut(A.take, m.from, m.to), one, max, .42), p2 = L.lay(L.all(A.try), two, max, .42);
    L.write(p1, false); L.write(p2, false); const r1 = root.Trace.where(p1, 0, 1e4), r2 = root.Trace.where(p2, 0, 1e4);
    A.pg = p1; A.pg2 = p2; A.patch = r1.length ? L.mist(r1, .93, 16 * Math.max(1, p1.s / 1.5)) : null;
    const veil = first && r2.length ? L.mist(r2, .9, 16 * Math.max(1, p2.s / 1.5), 9) : null; base(); if (veil) L.clearing(veil, 0, 1700)  
}

  /* The talk, and the places where somebody got lost. */
  function line(A, first) {
    const k = A.take, pg = A.pg = L.lay(L.all(k), L.gap(), L.hands.talk()), box = document.getElementById('gap'), org = box.getBoundingClientRect();
    const fade = first && A.fade; A.fade = null;
    const P = A.patches = k.moments.map((m, i) => { const r = L.rects(pg, m.from, m.to); if (!r.length) return null; const base = fade && fade.id === m.id ? fade.from : m.level, p = L.mist(r, base, 13 * Math.max(1, pg.s), 5 + i); p.m = m; p.base = base; p.y0 = p.box.y; p.r0 = p.rects.map(q => q.y); return p }).filter(Boolean);
    const place = () => {      
for (const p of P) {        
p.box.y = Math.round(p.y0 - pg.slide); p.rects.forEach((q, i) => { q.y = p.r0[i] - pg.slide }); const y = p.rects[0].y + p.rects[0].h / 2, inside = !pg.over || (y > pg.box.y - 4 && y < pg.box.y + pg.box.h + 4); p.level = inside ? p.base : 0;
        if (p.el) { const q = p.rects.reduce((a, b) => b.w > a.w ? b : a), w = Math.max(48, q.w), h = Math.max(48, q.h + 10); p.el.style.cssText = `left:${Math.max(-8, q.x + q.w / 2 - w / 2 - org.left)}px;top:${q.y + q.h / 2 - h / 2 - org.top}px;width:${w}px;height:${h}px;${inside ? '' : 'visibility:hidden'}` }      
}    
};
    A.slideTo = (y, quiet) => { const s = Math.max(0, Math.min(pg.over, y)); if (quiet || Math.abs(s - pg.slide) < .5) return void (pg.slide = s); pg.slide = s; pane.clearInk(); L.write(pg); L.buttons(); place(); pane.paint() };
    A.show = m => { rest(); const p = P.find(p => p.m.id === m.id); if (p && pg.over) A.slideTo(p.r0[0] + p.rects[0].h / 2 - pg.box.y - pg.box.h * .4) };
    const sel = A.moment && P.find(p => p.m.id === A.moment.id); if (pg.over && sel) A.slideTo(sel.r0[0] - pg.box.y - pg.box.h * .4, true);
    box.innerHTML = (pg.over ? '<div class="slide" aria-hidden="true"></div>' : '') + P.filter(p => p.m.level > 0 || p.base > 0).map(p => `<button class="fog" data-do="pick" data-id="${p.m.id}" aria-pressed="${!!sel && p === sel && p.m.level > 0}" aria-label="${t(p.m.level >= 1 ? 'fogAt' : p.m.level > 0 ? 'thinAt' : 'clearAt', { t: time(p.m.from) })}"></button>`).join('');
    P.filter(p => p.m.level > 0 || p.base > 0).forEach(p => { p.el = box.querySelector(`[data-id="${p.m.id}"]`) });
    L.write(pg); L.buttons(); place(); pane.paint();
    function rest() { L.idle(); L.breathe(P.filter(p => p.m.level === 1 && p.level > 0 && A.moment && p.m.id === A.moment.id)) }
    if (fade) { const p = P.find(p => p.m.id === fade.id); if (p) { p.base = fade.to; setTimeout(() => { if (A.pg === pg && A.cur === 'line') L.clearing(p, fade.to, 2600, () => { if (!fade.to && p.el) p.el.remove(); rest() }) }, 420); return } }
    rest()  
}

  root.Screens = S; root.Screens.live = live;
})(window);
