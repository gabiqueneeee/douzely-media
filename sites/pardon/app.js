/* app.js : what happens next. One state (A), one table of actions (Do), language, focus, the back button. */
(function(root) {
  'use strict';
  const $ = s => document.querySelector(s), L = root.Line, W = root.W, t = (k, o) => W.t(k, o), ui = $('#ui'), told = $('#told'), pane = L.pane, S = root.Screens;
  const dusk = root.matchMedia('(prefers-color-scheme: dark)'), coarse = root.matchMedia('(pointer: coarse)');
  const mem = { get(k) { try { return localStorage.getItem('pardon.' + k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem('pardon.' + k, v) } catch (e) { } } };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const now = () => root.performance.now();
  const A = root.App = { cur: '', part: 2, who: '', here: false, list: [], talk: null, take: null, moment: null, try: null, format: null, esc, night: false, until: 0, framed: root.self !== root.top };

  /* ---------- putting a screen on the glass ---------- */
  const btn = (c, [d, k, href]) => href ? `<a class="${c}" href="${esc(href)}" target="_blank" rel="noopener">${t(k)}</a>` : `<button class="${c}" data-do="${d}">${t(k)}</button>`;
  const nb = s => s.replace(/est-ce/g, '<span class="nb">est-ce</span>');
  const word = (s, raw) => !s ? '' : raw || !W.T[s] ? s : t(s);
  let shown = null;
  function render(s) {
    const h = nb(word(s.h, false)).split('|').join('<br>'), p = s.p && word(s.p, s.raw && !W.T[s.p]);
    const left = s.left !== undefined ? s.left : `<button class="name" data-do="home">${t('app')}</button>`;
    const right = s.right === '' ? '<span></span>' : s.right === 'end' ? `<button class="right" data-do="end">${t('end')}</button>` : `<button class="right" data-do="lang" lang="${t('otherCode')}">${t('other')}</button>`;
    ui.className = (s.ear ? 'ear ' : '') + (A.night || s.night ? 'night' : ''); document.body.classList.toggle('dark', !!s.ear);
    ui.innerHTML = `<div class="bar">${left}${right}</div><div class="head">${s.h ? `<h1 tabindex="-1">${h}</h1>` : ''}${p ? `<p class="say">${nb(p)}</p>` : ''}${s.note ? `<p class="note" id="note">${s.note}</p>` : ''}${s.hint && !s.ear ? `<p class="say" id="hint">${s.hint}</p>` : ''}${s.link ? `<button class="link" data-do="${s.link[0]}">${t(s.link[1])}</button>` : ''}${s.headMore || ''}</div>
    <div id="gap">${s.mid || ''}</div><div class="foot">${s.words ? `<p class="words" id="words">${esc(s.words)}</p>` : ''}${s.ear ? `<p class="said" id="hint">${s.hint}</p>` : ''}${s.acts ? `<div class="acts${s.acts.length > 1 ? ' two' : ''}">${s.acts.map(b => btn('main', b)).join('')}</div>` : ''}${s.all && !s.ear ? '<div class="acts"></div>' : ''}${s.ear ? '' : `<div class="under">${(s.under || []).map(b => btn('quiet', b)).join('')}</div>`}</div>
    ${s.all ? `<button class="all" data-do="tap">${t(s.all)} ${s.ear ? t('ear') : ''}</button>` : ''}`;
    const w = $('#who'); if (w) w.value = A.who || '';
    document.documentElement.lang = W.lang; document.title = t('app') + (s.h ? ' ' + h.replace(/<[^>]*>/g, ' ') : '');
    const bar = $('meta[name=theme-color]'); bar.content = s.ear ? '#0b3b49' : A.night || s.night ? '#829a9b' : '#a6c5c7'  
}
  /* go somewhere. Everything a screen started (voices, pens, timers) ends with it. */
  function show(name, more) {
    if (more) Object.assign(A, more);
    if (A.opening && name !== 'ask') { A.opening = null; root.Ear.close() }                   /* they went elsewhere while the browser was asking */
    if ((name === 'try' || name === 'who') && root.Ear.state === 'cut') root.Ear.stop().catch(() => { });   /* never leave a cut talk unfinished behind us */
    if (name !== 'play' && name !== 'found' && name !== 'again') root.Sample.stop();
    clearTimeout(A.timer); A.pen = A.write = A.tick = null; if (name !== 'cut' && !['alone', 'redo', 'saidRec'].includes(name)) A.last = null;
    const was = A.cur; A.cur = name; L.turn();
    shown = S[name](A); render(shown); L.fresh(shown.ear, A.night || shown.night); shown.draw(true);
    const f = shown.focus ? $(shown.focus) : $('h1'); if (f && was) f.focus({ preventScroll: true });
    remember(name)  
}
  /* same screen, new size or new language: nothing starts again */
  function again(words) {    
if (!shown) return; const w = $('#who'); if (w) A.who = w.value;
    const act = document.activeElement, key = act && act.dataset && act.dataset.do;
    if (words) { shown = S[A.cur](A); render(shown) } L.forget(); L.turn(); L.fresh(shown.ear, A.night || shown.night); shown.draw(false); if (A.refresh) A.refresh(); if (words && key) { const b = $(`[data-do="${key}"]`); b && b.focus({ preventScroll: true }) }  
}
  /* only the buttons change: the thumb stays where it is */
  function swap() {
    const s = shown = S[A.cur](A), acts = ui.querySelector('.acts'), had = document.activeElement && ui.contains(document.activeElement);
    acts.className = 'acts' + (s.acts.length > 1 ? ' two' : ''); acts.innerHTML = s.acts.map(b => btn('main', b)).join(''); ui.querySelector('.under').innerHTML = (s.under || []).map(b => btn('quiet', b)).join('');
    pane.clearInk(); pane.free(); s.draw(false); L.idle(); if (had) acts.querySelector('button').focus({ preventScroll: true })  
}

  /* Said to a screen reader. While somebody talks into the microphone, it waits for a silence: never over the speaker. */
  let wait = null; const hush = { n: 0 };
  function tell(text, now1) { if (!now1 && root.Ear.state === 'on' && hush.n < 35) { wait = text; return } wait = null; told.textContent = ''; setTimeout(() => { if (!now1 && root.Ear.state === 'on' && hush.n < 30) wait = text; else told.textContent = text }, 40) }
  const hint = text => { const h = $('#hint'); if (h && h.textContent !== text) h.textContent = text };
  /* a sentence in passing, on the glass itself */
  function passing(text) { tell(text); const h = $('.head'); if (!h || shown.ear) return; let n = $('#note'); if (!n) { n = document.createElement('p'); n.className = 'note'; n.id = 'note'; h.append(n); L.forget(); again() } n.textContent = text }

  /* ---------- drawing helpers that live with time ---------- */
  /* writes a page up to a second, and paints only what is new */
  A.follow = pg => {    
let k = 0, i = 0; return sec => {      
const T = sec - pg.off; let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
      while (k < pg.strokes.length) {        
const p = pg.strokes[k].pts; let j = i; while (j < p.length && p[j][2] <= T) j++;
        if (j > i + 1 || (j === p.length && j > i)) { const a = Math.max(0, i - 2); pane.line(p, pg.width, a, j); for (let n = a; n < j; n++) { x0 = Math.min(x0, p[n][0]); y0 = Math.min(y0, p[n][1]); x1 = Math.max(x1, p[n][0]); y1 = Math.max(y1, p[n][1]) } i = j }
        if (i >= p.length) { k++; i = 0 } else break      
}
      if (x1 >= x0) { const e = pg.width + 8; pane.paint({ x: x0 - e, y: y0 - e, w: x1 - x0 + 2 * e, h: y1 - y0 + 2 * e }, now()) } return k >= pg.strokes.length    
}  
};
  A.scribe = (pg, ms, then) => { const end = pg.strokes.length ? pg.strokes[pg.strokes.length - 1].b + pg.off + .01 : 0, w = A.follow(pg); L.loop(e => { const k = Math.min(1, Math.max(0, e - 250) / ms); w(end * (k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2)); if (k === 1) { then && then(); return false } }) };
  /* the pen that follows somebody talking */
  A.startPen = (first, hand, rub, box) => {    
const b = box || L.gap(), inner = { ...b, x: b.x + (rub ? 8 : 0), w: b.w - (rub ? 16 : 0) }, s = hand(inner), old = A.last; A.last = null;
    if (old) { old.opt = { rub, ground: L.buttons }; old.again(inner, s); A.pen = old }
    else if (first || !A.pen) A.pen = new L.Pen(inner, s, { rub, ground: L.buttons }); else { A.pen.opt.rub = rub; A.pen.again(inner, s) }
    L.buttons(); pane.paint(); L.loop((e, n) => { A.pen && A.pen.frame(n) })  
};

  /* ---------- the example ---------- */
  const TRY = ['try', 'play', 'found', 'missed', 'again', 'idea', 'not'];
  const HOW = { voice: 'howVoice', silent: 'howSilent', ours: 'howOurs' };
  function play() {
    A.sec = 0; A.how = null; let caption = -1; show('play'); const lang = W.lang;
    root.Sample.all(lang, {      
how(h) { A.how = h === 'voice' && !coarse.matches ? 'howComputer' : HOW[h]; const n = $('#note'); if (n) n.textContent = t(A.how) },
      second(s, i) { A.sec = s; if (A.write) A.write(s); if (i !== caption) { caption = i; const w = $('#words'); if (w) w.textContent = W.tie(root.Sample.SAY[lang][i][0]) } },
      end() { if (A.cur === 'play') A.timer = setTimeout(() => A.cur === 'play' && show('missed'), 1300) }    
})  
}
  function lost() {
    A.part = root.Sample.behind(W.lang, A.sec || 0); root.Sample.stop(); show('found');
    A.timer = setTimeout(() => A.cur === 'found' && sayIt(false), 700)  
}
  function sayIt(second) {    
const lang = W.lang, s = root.Sample.SAY[lang][A.part], on = { second(x) { if (A.pg && A.patch) L.open(A.pg, A.patch, x, now()) }, end() { if (A.patch && (A.cur === 'found' || A.cur === 'again')) L.open(A.pg, A.patch, null, now()) } };
    L.idle(); if (A.patch) A.patch.level = second ? .95 : 1; root.Sample[second ? 'again' : 'one'](lang, A.part, on); void s  
}

  /* ---------- microphone ---------- */
  let room = null, roomAt = 0;
  const space = (need = 180) => { if (!room || now() - roomAt > 45000 || room.need !== need) { roomAt = now(); room = root.Store.room(need); room.need = need } return room };
  A.ios = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  A.help = () => {    
const u = navigator.userAgent, ios = A.ios();
    if (/Instagram|FBAN|FBAV|FB_IAB|Line\/|Snapchat|TikTok|musical_ly|Bytedance|; wv\)/.test(u)) return 'noInside';
    if (ios) return /CriOS|FxiOS|EdgiOS|GSA/.test(u) || navigator.standalone ? 'noIphoneApp' : 'noIphone'; return /Android/.test(u) ? 'noAndroid' : 'noDesk'  
};
  /* Always straight from a tap: the microphone is asked for before anything is waited for. */
  async function record(make, ready) {
    if (A.opening) return; const me = A.opening = {}, gone = () => A.opening !== me; root.Sample.stop(); root.Play.stop();
    const mic = root.Ear.open(); mic.catch(() => { }); A.retry = () => record(make, ready);
    const slow = setTimeout(() => !gone() && show('ask'), 500); let made = null;
    try {
      await mic; if (gone()) return;
      const r = await space(A.format === 'oral' ? 600 : 180); if (gone()) return;
      if (!r.ok) { room = null; A.opening = null; root.Ear.close(); show(r.why === 'full' ? 'full' : 'shut', { full: false }); return }
      made = await make(); if (gone()) throw new Error('left'); await root.Ear.start(made.row.id);
      if (gone()) throw new Error('left'); clearTimeout(slow); A.opening = null; A.noes = 0; hush.n = 0; A.kept = 0; ready(made.row); root.Store.persist(); mem.set('seen', 1);
    } catch (e) {
      const left = gone(); if (left) { if (made && root.Ear.id === made.row.id) await root.Ear.stop().catch(() => { }) } else root.Ear.close();
      if (made) root.Store.wipe(made.wipe || made.row.id).catch(() => { });
      if (left) return; A.opening = null; if (e.message === 'refused' && e.detail !== 'busy') A.noes = (A.noes || 0) + 1;
      if (e.message === 'none') show(e.detail === 'silent' ? 'refused' : 'none', { why: 'busy' });
      else if (e.message === 'refused') show('refused', { why: e.detail }); else if (e.message === 'full') show('full', { full: false }); else show('refused', { why: 'busy' });
    } finally { clearTimeout(slow); if (A.opening === me) A.opening = null }  
}
  const newTake = kind => async () => {
    const old = A.same && A.talk ? A.talk : null, talk = old || await root.Store.save({ is: 'talk', lang: W.lang, ...(A.format ? { format: A.format } : {}) }), row = await root.Store.save({ is: 'take', talk: talk.id, kind });
    A.talk = talk; return { row, wipe: old ? row.id : talk.id }  
};
  const voiced = r => r && r.seconds >= 1 && r.env.some(v => v > 0);

  /* a talk is over: what now? */
  async function talkOver() {
    if (A.ending) return; A.ending = true;
    try {      
const r = await root.Ear.stop(); if (!r) return home();
      const m = await root.Store.settle(r.id); A.take = r;
      if (!voiced(r) && !m.length) { await root.Store.wipe(A.same ? r.id : r.talk); A.talk = A.same ? A.talk : null; return show('mum') }
      A.same = true; A.ti = null;
      if (r.kind === 'alone') return show('later', { who: '', fresh: true });
      A.here = true; heardBy(r); listened(m)
    } catch (e) { stuck() } finally { A.ending = false }  
}
  const heardBy = r => { if (A.who) root.Store.heard(A.who, r.id).catch(() => { }); if (r.kind === 'alone') root.Store.save({ id: r.id, listened: true }).catch(() => { }) };
  function listened(m) { if (m.length) show('moment', { moment: m[0], heard: false }); else show('zero') }
  async function tryOver() {
    if (A.ending) return; A.ending = true;
    try {      
const r = await root.Ear.stop();
      if (A.recording === 'said') { if (!voiced(r)) { if (r) await root.Store.wipe(r.id); return show('mum') } return show('said', { said: r, heardSaid: false }) }
      if (!voiced(r)) { if (r) await root.Store.wipe(r.id); return show('mum') }
      show('judge', { try: r })
    } catch (e) { stuck() } finally { A.ending = false }  
}
  const over = () => A.recording === 'take' ? talkOver() : tryOver();
  async function stuck() { try { await root.Ear.stop() } catch (e) { } await home(); passing(t('oops')) }

  const carryOn = () => { hush.n = 0; if (A.recording === 'take') show(A.take.kind === 'alone' ? 'alone' : 'listen'); else show(A.recording === 'said' ? 'saidRec' : 'redo') };
  root.Ear.on('level', (v, s) => {
    const id = root.Ear.id; if (id && id.startsWith('take')) { if (!A.voice || A.voice.id !== id) A.voice = { id, env: [] }; const E = A.voice.env, i = Math.round(s * 50) - 1; while (E.length < i) E.push(0); E[i] = v }
    if (A.pen) A.pen.level(v, s); A.sec = s; hush.n = v > 0 ? 0 : hush.n + 1; if (wait && hush.n >= 35) { told.textContent = wait; wait = null }
    if (A.format === 'oral' && A.cur === 'listen') { if (s >= 1200) hint(t('oral20')); else if (s >= 600) hint(t('oral10')) }  
});
  root.Ear.on('quiet', () => { if (['listen', 'alone', 'redo', 'saidRec'].includes(A.cur)) { const k = coarse.matches ? 'quiet' : 'quiet2'; hint(t(k)); tell(t(k)) } });
  root.Ear.on('heard', () => hint(A.cur === 'listen' ? t('ear') : ' '));
  root.Ear.on('low', () => { hint(t('lowRoom')) });
  root.Ear.on('cut', (kept, why) => {    
if (why === 'max') return over();
    const pen = A.pen; A.kept = kept; A.playCut = false; A.mended = null; A.last = pen; show('cut')  
});
  root.Ear.on('full', kept => show('full', { full: true, kept }));

  /* ---------- listening ---------- */
  async function touchGlass(e) {
    const x = e && e.clientX, y = e && e.clientY;
    if (A.cur === 'play') return lost();
    if (A.cur !== 'listen' && A.cur !== 'hearing') return;
    const at = A.cur === 'listen' ? root.Ear.now(e) : root.Play.now(e); L.breath(x || undefined, y || undefined);
    tell(t('told')); try { await root.Store.tap(A.take.id, at, A.who) } catch (e) { }  
}
  async function hearFrom(from) {
    const r = root.Play.take(A.take.id, from, undefined, s => { A.sec = s }); show('hearing');
    try {      
const e = await r; A.at = e.at; if (A.cur !== 'hearing') return;
      if (e.why === 'end') return heardLater(); if (e.why === 'cut') show('cut', { kept: e.at, playCut: true })
    } catch (e) { if (A.cur === 'hearing') show('later') }  
}
  async function heardLater() { A.here = true; heardBy(A.take); try { listened(await root.Store.settle(A.take.id)) } catch (e) { stuck() } }

  /* plays a piece; the picture follows; afterwards `then` */
  async function hear(start, draw, then) {    
const from = A.cur; A.hearing = (A.hearing || 0) + 1; const me = A.hearing; L.idle();
    try { const r = await start((s, part) => { if (me === A.hearing && A.cur === from) draw(s, part) }); if (me !== A.hearing || A.cur !== from) return; draw(null); then && then(r) }
    catch (e) { if (A.cur === from) { draw(null); then && then({ why: 'cut' }) } }  
}

  /* ---------- the line ---------- */
  A.lineState = () => {
    const m = A.take.moments || [], fog = m.filter(x => x.level > 0), lost = fog.filter(x => x.level === 1), at = A.moment && fog.find(x => x.id === A.moment.id);
    if (!m.length) return { h: 'bareH', p: t('bareP'), acts: [['tellOther', 'tellOther']] };
    if (!fog.length) return { h: 'allH', p: t('allP'), acts: [['fresh', 'else']] };
    const last = at && at.tries && at.tries.filter(y => y.done && y.seconds > 0).pop();
    if (last && !last.answer && !A.here) return { h: 'waitH', p: t('waitP'), acts: [['waiting', 'waitGo']] };
    if (!lost.length) return { h: 'thinH', p: t('thinP'), acts: [['part', 'sayPart']] };
    if (fog.length === 1) return { h: 'oneH', p: t('oneP'), acts: [['part', 'sayPart']] };
    return { h: 'manyH', p: t('manyP', { t: W.time(A.moment.from) }), acts: [['part', 'sayPart']] }  
};
  async function line(ti) {
    const talk = await root.Store.talk(A.talk.id); if (!talk || !talk.takes.length) return topics();
    A.talk = talk; A.ti = ti ?? (A.take ? talk.takes.findIndex(k => k.id === A.take.id) : -1); if (A.ti < 0) A.ti = talk.takes.length - 1; A.take = talk.takes[A.ti]; A.same = true;
    const fog = (A.take.moments || []).filter(x => x.level > 0), waits = x => { const y = x.tries.filter(y => y.done && y.seconds > 0).pop(); return y && !y.answer }; A.moment = fog.find(waits) || fog.find(x => x.level === 1) || fog[0] || null;
    const f = A.fade; if (f && !A.take.moments.some(x => x.id === f.id)) A.fade = null;
    A.here = false; A.who = ''; show('line')  
}
  async function open(id) {
    const talk = await root.Store.talk(id); if (!talk) return topics(); const T = talk.takes.filter(k => k.done && k.seconds > 0); if (!T.length) { await root.Store.wipe(id); return topics() }
    talk.takes = T; A.talk = talk; A.take = T[T.length - 1]; A.same = true; A.who = ''; A.here = false; A.format = talk.format || null;
    if (A.take.kind === 'alone' && !A.take.listened && !A.take.moments.length) return show('later', { fresh: false }); return line()  
}
  const settled = async () => { if (root.Ear.state === 'cut') try { await root.Ear.stop() } catch (e) { } };
  async function topics() { await settled(); try { A.frail = A.ios() && !navigator.standalone && !(await navigator.storage.persisted()) } catch (e) { A.frail = A.ios() } try { A.list = (await root.Store.talks()).filter(k => k.takes.some(x => x.seconds > 0)) } catch (e) { return show('shut') } show('topics') }
  async function home() { if (A.cur === 'topics') return; if (A.framed) return show('try'); await settled(); try { A.list = (await root.Store.talks()).filter(k => k.takes.some(x => x.seconds > 0)) } catch (e) { A.list = [] } show(A.list.length ? 'topics' : 'try') }

  /* ---------- files ---------- */
  async function prepare(file, make) {    
A.file = { ...file, blob: null }; A.from = A.cur; show('keep'); $('.main').disabled = true; const f = A.file;
    try { f.blob = await make() } catch (e) { f.blob = null } f.ready = true; if (A.cur !== 'keep' || A.file !== f) return; if (!f.blob) { Do.unkeep(); return setTimeout(passing, 400, t('oops')) } const b = $('.main'); if (b) b.disabled = false  
}
  async function saveFile() {
    const f = A.file; if (!f || !f.blob) return; const file = new File([f.blob], f.name + '.wav', { type: 'audio/wav' });
    try { if (coarse.matches && navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return Do.unkeep() } } catch (e) { if (e.name === 'AbortError') return }
    const a = document.createElement('a'); a.href = URL.createObjectURL(f.blob); a.download = file.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); Do.unkeep()  
}
  const slug = s => root.Store.key(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pardon';

  /* ---------- the actions ---------- */
  const typed = () => { const w = $('#who'); if (w) A.who = w.value.trim() };
  async function answer(yes, first) {
    if (A.answering) return; A.answering = true; const from = A.moment.level;
    try {      
const r = await root.Store.answer(A.moment.id, A.who, yes, first); A.moment = r.moment; A.try = r.try;
      if (yes) { A.fade = { id: r.moment.id, from: Math.max(from, .5), to: r.level }; show('two', { heardTwo: false }) } else show('ny')    
}
    catch (e) { stuck() } finally { A.answering = false }  
}
  const Do = {
    play, try() { show('try') }, reload() { mem.set('seen', 1); location.reload() }, tap: touchGlass, again() { show('again'); sayIt(true) }, reheard() { sayIt(false) }, yes() { show('idea') }, no() { show('not') },
    lang() { W.lang = W.lang === 'fr' ? 'en' : 'fr'; mem.set('lang', W.lang); if (A.cur === 'play') return play(); if (A.cur === 'found' || A.cur === 'again') root.Sample.stop(); again(true); tell(t('app')) },
    who() { if (A.framed) return show('framed'); A.same = false; A.talk = null; A.take = null; A.who = ''; A.format = null; show('who'); space() },
    fresh() { Do.who() }, tellOther() { A.who = ''; A.format = A.talk && A.talk.format || null; show('hand'); space() }, sayOther() { show('hand'); space() },
    oral() { A.format = 'oral'; show('oral') },
    prepare() { A.until = Date.now() + 20 * 60000; try { sessionStorage.setItem('pardon.until', A.until) } catch (e) { } mem.set('seen', 1); prep() },
    hand() { A.until = 0; try { sessionStorage.removeItem('pardon.until') } catch (e) { } show('hand'); space(A.format === 'oral' ? 600 : 180) },
    live() { typed(); record(newTake('live'), row => { A.recording = 'take'; A.take = row; show('listen') }) },
    alone() { A.who = ''; record(newTake('alone'), row => { A.recording = 'take'; A.take = row; show('alone') }) },
    retry() { (A.retry || (() => show('who')))() },
    done() { const b = $('.main'); b.disabled = true; over() },
    end() { if (A.cur === 'hearing') { A.later = true; const s = root.Play.now(); root.Play.stop(); A.at = s; show('end') } else { A.later = false; show('end') } },
    endYes() { if (A.later) { A.later = false; heardLater() } else talkOver() },
    endNo() { if (A.later) { A.later = false; hearFrom(A.at) } else show('listen') },
    hearLater() { typed(); hearFrom(0) },
    resume() {      
if (A.playCut) return hearFrom(A.kept); if (A.opening) return;
      if (A.mended) { const m = A.mended; return record(async () => ({ row: m, wipe: 'none' }), () => { A.mended = null; A.recording = 'take'; carryOn() }) }
      const me = A.opening = {}; root.Ear.resume().then(() => { if (A.opening !== me) return; A.opening = null; carryOn() }, e => { if (A.opening !== me) return; A.opening = null; if (e.message === 'full') show('full', { full: true }); else if (e.message === 'nothing') home(); else { A.retry = Do.resume; show('refused', { why: e.detail }) } })    
},
    stopHere() { if (A.playCut) { A.playCut = false; return heardLater() } if (A.mended) { const id = A.mended.talk; A.mended = null; return open(id) } over() },
    choose: () => topics(), toOther() { show('later', { fresh: false }) },
    answer() { record(async () => ({ row: await root.Store.save({ is: 'said', take: A.take.id }) }), () => { A.recording = 'said'; show('saidRec') }) },
    skip() { line() }, line() { line() },
    hearSaid() { hear(f => root.Play.take(A.said.id, 0, undefined, f), s => L.lamp(A.pg, s, now()), () => { A.heardSaid = true; swap() }) },
    hear() { if (!A.heard) { A.heard = true; swap() } hear(f => root.Play.take(A.moment.take, A.moment.from, A.moment.to, f), s => L.open(A.pg, A.patch, s, now()), () => { if (A.patch) L.breathe([A.patch]) }) },
    async earlier() { root.Play.wake(); try { A.moment = await root.Store.earlier(A.moment.id) } catch (e) { return stuck() } show('moment'); Do.hear() },
    redo() { const m = A.moment.id; record(async () => ({ row: await root.Store.save({ is: 'try', moment: m }) }), () => { A.recording = 'try'; show('redo') }) },
    hearTry() { hear(f => root.Play.take(A.try.id, 0, undefined, f), s => L.lamp(A.pg, s, now())) },
    clear() { root.Play.stop(); if (A.who) answer(true); else if (A.here) answer(true, false); else show('first') },
    notYet() { root.Play.stop(); answer(false, false) }, firstYes() { answer(true, true) }, firstNo() { answer(true, false) },
    both() {      
let was = ''; hear(f => root.Play.both(A.moment.id, f, A.try.id), (s, part) => {        
if (part !== was && was === 'before' && A.patch) L.open(A.pg, A.patch, null, now()); was = part || was;
        if (s === null) { if (A.patch) L.open(A.pg, A.patch, null, now()); L.lamp(A.pg2, null, now()) } else if (part === 'before') { if (A.patch) L.open(A.pg, A.patch, s, now()) } else if (part === 'after') L.lamp(A.pg2, s, now())      
}, () => { if (!A.heardTwo) { A.heardTwo = true; swap() } })    
},
    keepTwo() { root.Play.stop(); const m = A.moment.id, y = A.try.id; prepare({ two: true, name: 'pardon-' + t('fileTwo') }, () => root.Play.file(m, y)) },
    keepTalk(e, b) { const k = A.list.find(x => x.id === b.dataset.id), x = k.takes[k.takes.length - 1]; prepare({ take: x, name: slug(W.title(k)) }, () => root.Store.export(x.id)) },
    save: saveFile, unkeep() { A.file = null; if (A.from === 'two') show('two'); else topics() },
    part() { show('moment', { heard: false }) },
    waiting() { A.try = A.moment.tries.filter(y => y.done && y.seconds > 0).pop(); const id = A.moment.id, y = A.try.id; root.Play.wake(); show('judge'); hear(f => root.Play.both(id, f, y), (s, part) => { if (s === null) L.lamp(A.pg, null, now()); else if (part === 'after') L.lamp(A.pg, s, now()) }) },
    pick(e, b) { const m = A.take.moments.find(x => x.id === b.dataset.id); if (!m || !m.level) return; A.moment = m; document.querySelectorAll('.fog').forEach(x => x.setAttribute('aria-pressed', x === b)); const s = A.lineState(); if (s.h !== shown.h) return show('line'); $('.say').textContent = s.p; tell(s.p); A.show(m) },
    hearAll() {      
if (root.Play.playing) { root.Play.stop(); return } const b = $('[data-do=hearAll]'), end = () => { L.lamp(A.pg, null, now()); A.patches.forEach(p => { p.trail = []; if (p.level > 0) pane.paint(p.box, now()) }); if (b) b.textContent = t('hearAll') }; if (b) b.textContent = t('stop');
      let inside = null; hear(f => root.Play.take(A.take.id, 0, undefined, f), s => {        
if (s === null) return end();
        if (A.pg.over) { const q = L.spot(A.pg, s); if (q && (q.y > A.pg.box.y + A.pg.box.h * .86 || q.y < A.pg.box.y)) A.slideTo(A.pg.slide + q.y - A.pg.box.y - A.pg.box.h * .3) }
        const p = A.patches.find(p => s >= p.m.from - .1 && s <= p.m.to + 1.3 && p.level > 0); if (inside && inside !== p) L.open(A.pg, inside, null, now()); inside = p; if (p) L.open(A.pg, p, s, now()); L.lamp(A.pg, s, now())      
})    
},
    swap() { root.Play.stop(); const n = A.talk.takes.length; A.moment = null; line(A.ti === n - 1 ? Math.max(0, n - 2) : n - 1) },
    topics, home, open(e, b) { open(b.dataset.id) }
  };
  /* twenty minutes to prepare: the clock on the wall counts, not the page */
  A.left = () => Math.max(0, Math.ceil((A.until - Date.now()) / 1000));
  function prep() {    
show('prep'); A.tick = force => {      
if (A.cur !== 'prep') return; clearTimeout(A.timer); const s = A.left(), x = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
      if (force || x !== A.shownTime) { A.shownTime = x; pane.clearInk(); L.figures(x); L.buttons(); const g = L.gap(); if (force) pane.paint(); else pane.paint({ x: 0, y: g.y - 20, w: innerWidth, h: g.h + 40 }) }
      if (s === 600 || s === 60 || s === 0) if (A.toldAt !== s) { A.toldAt = s; tell(s ? t('left', { n: s / 60 }) : t('prepEnd')); if (!s) $('h1').textContent = t('prepEnd') }
      if (s) A.timer = setTimeout(() => A.tick(), 250)    
}; A.tick(true)  
}

  /* ---------- hands and keys ---------- */
  let down = false;                                        /* a finger went down on the glass: the click that follows, however late, is the same touch */
  ui.addEventListener('pointercancel', () => { down = false }); ui.addEventListener('keydown', () => { down = false });
  ui.addEventListener('pointerdown', e => {    
const b = e.target.closest('.all'); if (b) { down = true; e.preventDefault(); touchGlass(e); return }
    const x = e.target.closest('[data-erase]'); if (x && e.button === 0) hold(x, e);
    const s = e.target.closest('.slide'); if (s) { s.setPointerCapture(e.pointerId); const y = e.clientY, a = A.pg.slide, mv = q => A.slideTo(a + y - q.clientY), up = () => { s.removeEventListener('pointermove', mv); s.removeEventListener('pointerup', up); s.removeEventListener('pointercancel', up) }; s.addEventListener('pointermove', mv); s.addEventListener('pointerup', up); s.addEventListener('pointercancel', up) }  
});
  ui.addEventListener('wheel', e => { if (A.cur === 'line' && A.pg && A.pg.over) A.slideTo(A.pg.slide + e.deltaY) }, { passive: true });
  ui.addEventListener('focusin', e => { const b = e.target.closest && e.target.closest('.fog'); if (b && A.pg && A.pg.over) { const m = A.take.moments.find(x => x.id === b.dataset.id); m && A.show(m) } });
  ui.addEventListener('click', e => {
    const x = e.target.closest('[data-erase]'); if (x) return eraseClick(x);
    const b = e.target.closest('[data-do]'); if (!b || b.disabled) { down = false; return } const d = b.dataset.do;
    if (d === 'tap') { if (!down) touchGlass(null); down = false; return }          /* a keyboard or a screen reader */
    if (Do[d]) Do[d](e, b)  
});
  ui.addEventListener('contextmenu', e => { if (e.target.closest('.all,[data-erase],.main')) e.preventDefault() });
  ui.addEventListener('keydown', e => {    
if (e.target.id === 'who' && e.key === 'Enter') { e.preventDefault(); e.target.blur() } if (e.target.dataset && e.target.dataset.name && e.key === 'Enter') e.target.blur();
    if (e.target.matches('.all') && (e.key === ' ' || e.key === 'Enter') && e.repeat) e.preventDefault()  
});
  ui.addEventListener('input', e => { if (e.target.id === 'who') L.named() });
  ui.addEventListener('change', e => { const id = e.target.dataset && e.target.dataset.name; if (!id) return; const k = A.list.find(x => x.id === id), v = e.target.value.trim(); k.title = v; root.Store.save({ id, title: v }).catch(() => { }); e.target.closest('.item').querySelector('.see').setAttribute('aria-label', t('openIt', { n: W.title(k) })) });

  /* Deleting: keep the finger there for one second and the line mists over. By keyboard: twice. */
  let armed = null, held = 0;
  function hold(b, e) {    
const li = b.closest('.item'); li.classList.add('hold'); const done = setTimeout(() => { held = now(); stop(); gone(b) }, 1000);
    const stop = () => { clearTimeout(done); li.classList.remove('hold');['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.removeEventListener(n, stop)) };['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, stop)); void e  
}
  function eraseClick(b) {    
if (now() - held < 600) return;
    if (armed === b && now() - b.at > 450) { armed = null; b.closest('.item').classList.add('hold'); return gone(b) }
    if (armed && armed !== b) armed.textContent = t('erase'); armed = b; b.at = now(); b.textContent = t('twice'); tell(coarse.matches ? t('holdIt') + ' ' + t('twice') : t('twice'));
    setTimeout(() => { if (armed === b) { armed = null; b.textContent = t('erase') } }, 6000)  
}
  async function gone(b) {    
const id = b.dataset.erase, li = b.closest('.item'); li.classList.add('hold');
    try { await root.Store.wipe(id) } catch (e) { li.classList.remove('hold'); return passing(t('oops')) }
    room = null; if (A.talk && A.talk.id === id) { A.talk = A.take = A.moment = null } A.list = A.list.filter(k => k.id !== id); tell(t('erased'));
    setTimeout(() => { li.style.opacity = 0; setTimeout(() => { if (A.cur !== 'topics') return; if (!A.list.length) show('topics'); else { li.remove(); $('h1').focus({ preventScroll: true }) } }, L.calm.matches ? 0 : 420) }, L.calm.matches ? 0 : 350)  
}

  /* ---------- back ---------- */
  const UP = { play: 'try', found: 'try', missed: 'try', again: 'try', idea: 'try', not: 'try', who: 'home', oral: 'who', prep: 'oral', hand: 'who', refused: 'who', none: 'try', shut: 'try', mum: 'home', full: 'choose', framed: 'try', later: 'topics', zero: 'line', said: 'line', moment: 'line', judge: 'line', first: 'judge', ny: 'line', two: 'line', keep: 'unkeep', line: 'topics', topics: null, try: null };
  let deep = false;
  function remember(name) { const d = UP[name] !== null; if (d && !deep) try { history.pushState({ pardon: 1 }, '') } catch (e) { } else if (!d && deep && history.state) return; deep = d || deep }
  root.addEventListener('popstate', () => {
    const c = A.cur; deep = false; root.Play.stop();
    if (['listen', 'alone', 'hearing'].includes(c)) { if (c === 'alone') over(); else Do.end(); return }
    if (c === 'end') return Do.endNo(); if (c === 'redo' || c === 'saidRec') return over(); if (c === 'cut') return Do.stopHere();
    const u = UP[c]; if (!u) return; if (u === 'home') return home(); if (Do[u] && u !== 'who') return Do[u](); show(u)  
});

  /* ---------- the world around ---------- */
  let rz, size = '';
  const resized = () => { clearTimeout(rz); rz = setTimeout(() => { const s = innerWidth + 'x' + innerHeight; if (s === size) return; const a = document.activeElement; if (a && a.tagName === 'INPUT' && coarse.matches && size.split('x')[0] === String(innerWidth)) return; size = s; again() }, 160) };
  root.addEventListener('resize', resized); root.addEventListener('focusout', () => setTimeout(() => { if (root.scrollY || root.scrollX) root.scrollTo(0, 0); resized() }, 300));   /* iPhones leave the page pushed up after the keyboard */
  const light = () => { const n = dusk.matches; if (n !== A.night) { A.night = n; if (shown) again(true) } }; dusk.addEventListener && dusk.addEventListener('change', light);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && shown) { if (A.cur === 'play') show('try'); else if (coarse.matches) again(); else if (shown.ear) L.dark(); else pane.paint() }   /* a phone may have thrown the drawings away */
    else if (document.hidden && TRY.includes(A.cur)) root.Sample.stop() });
  const alone = () => { if (!mem.get('offline') && navigator.serviceWorker && navigator.serviceWorker.controller && shown && !shown.ear && root.Ear.state !== 'on') { mem.set('offline', 1); passing(t('offline')) } };
  root.addEventListener('offline', alone);

  /* the picture for the home screen of an iPhone, which does not read SVG */
  function badge() { if (document.querySelector('link[rel=apple-touch-icon]')) return; const i = new Image(); i.onload = () => { try { const c = document.createElement('canvas'); c.width = c.height = 180; c.getContext('2d').drawImage(i, 0, 0, 180, 180); const l = document.createElement('link'); l.rel = 'apple-touch-icon'; l.href = c.toDataURL('image/png'); document.head.append(l) } catch (e) { } }; i.src = 'icon.svg' }

  async function start() {
    const q = new URLSearchParams(location.search).get('lang'), kept = mem.get('lang'), own = (navigator.languages || [navigator.language || '']).find(l => /^(fr|en)/i.test(l)) || 'en';
    W.lang = q === 'fr' || q === 'en' ? q : kept || (/^fr/i.test(navigator.language || own) ? 'fr' : 'en'); if (q) { mem.set('lang', W.lang); try { history.replaceState(null, '', location.pathname) } catch (e) { } } A.night = dusk.matches; size = innerWidth + 'x' + innerHeight;
    document.documentElement.lang = W.lang;
    try { await Promise.race([Promise.all([document.fonts.load("700 20px 'National Park'", 'Pardon ?é'), document.fonts.load("400 20px 'National Park'", 'Pardon ?é')]), new Promise(r => setTimeout(r, 1500))]) } catch (e) { }
    if (mem.get('seen') && !A.framed) await launch(); else show('try');
    A.ready = true; if (navigator.onLine === false) alone();
    setTimeout(badge, 600);
    if ('serviceWorker' in navigator && /^http/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => { })  
}
  /* Back again: what was cut by an empty battery first, then the line that still has mist on it. */
  async function launch() {
    try {
      const l = await root.Store.lost(), k = l.find(r => /^take/.test(r.id) && r.seconds > 1);
      try { A.until = +sessionStorage.getItem('pardon.until') || 0 } catch (e) { }
      if (k) { A.mended = k; A.take = k; A.talk = await root.Store.get(k.talk); A.same = true; A.recording = 'take'; return show('cut', { kept: k.seconds, playCut: false }) }
      if (A.until > Date.now()) { A.format = 'oral'; return prep() }
      A.list = (await root.Store.talks()).filter(k => k.takes.some(x => x.seconds > 0));
      if (A.list.length) return await open(A.list[0].id)
    } catch (e) { }
    show('try')  
}
  start();
  A.go = show; A.Do = Do;
})(window);
