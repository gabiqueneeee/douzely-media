import { World, pathX } from './world.js';
import { WORLDS, PITCH } from './worlds.js';
import { Sound } from './audio.js';
import { parseSong, score } from './choir.js';
import { name, midi } from './pitch.js';
import { SONGS, WARM, WELCOME, byId } from './songs.js';
import { Flight, Concert, fit, colourOf, pitchHex, wait } from './flight.js';
import { sleeve, worldFor } from './sleeve.js';
import { S, save, day, today, run, putVoice, getVoice, putAny, drop, wipe } from './store.js';
import { keep } from './measure.js';
import { lab } from './lab.js';
import { Maker } from './make.js';
import { clip } from './clip.js';
import { MAP } from './map.js';
import { BIRDS, RIBBONS } from './flock.js';
import { SkyRun } from './run.js';
import { SKILLS, skill, learnt } from './skills.js';
import { Train, FIVE, five, lev, best, part, first as began, todays, trainedToday, checked, wheel, spark, moved } from './train.js';
import { at, levelOf, rank, suns, allSuns, isOpen, has, lead, company, ribbon, goals, note, look, near } from './progress.js';

const q = new URLSearchParams(location.search);
const $ = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const root = document.getElementById('ui'), say = document.getElementById('say');
const SEED = '<svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9.5" fill="#33163a"/><circle cx="10" cy="10" r="8" fill="#ffd05c"/><circle cx="10" cy="10" r="5.4" fill="#f98b3c"/><circle cx="10" cy="10" r="3" fill="#fff3d2"/></svg>';
const SUN = '<svg viewBox="0 0 40 24" aria-hidden="true"><path class="a" d="M1 23a19 19 0 0 1 38 0z"/><path class="b" d="M6 23a14 14 0 0 1 28 0z"/><path class="c" d="M12 23a8 8 0 0 1 16 0z"/></svg>';
const sunrow = (n, cls = '') => `<span class="suns ${cls}" role="img" aria-label="${n} of 3 suns">${[1, 2, 3].map((i) => `<i class="${i <= n ? 'on' : ''}">${SUN}</i>`).join('')}</span>`;
const face = (b, cls = '') => { const i = BIRDS.indexOf(b); return `<span class="face ${cls}" style="background-position:${(i % 5) * 25}% ${Math.floor(i / 5) * 25}%"></span>`; };
const nf = (n) => Math.round(n).toLocaleString('en-GB');
const X = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 3l14 14M17 3L3 17"/></svg>';
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
export const plain = (m) => name(m).replace('♯', ' sharp ').replace('♭', ' flat ');
const small = Math.min(innerWidth, innerHeight) < 700;

// no 3D graphics in this browser: say so, with a picture, and stop
let sky; try { sky = new World(document.getElementById('sky'), { pixel: small ? 1.6 : 1.75 }); } catch (e) {
  document.documentElement.classList.add('flat'); const t = $('<p class="no3d">This browser can’t draw 3D pictures, so the bird can’t fly here. Please open choirbird.douzely.com in Chrome, Safari or Edge, on a phone or a computer.</p>'), r = document.querySelector('.hero .row'); r ? r.replaceChildren(t) : document.body.append(t); document.getElementById('start2')?.remove(); document.getElementById('labgo')?.remove(); document.getElementById('nomic')?.remove(); throw new Error('no 3D graphics here');
}
const app = (window.choirbird = {
  S, size: 8, voiceKey: 'choir', drive: null, finger: null,
  world: sky, sound: new Sound('./'),
  voice() { if (this.finger) return this.finger; const n = this.sound.now; return { on: n.on, m: n.m, rms: n.rms || 0 }; },
});
const { world: w, sound: s } = app;

// ---------- the loop ----------
let last = performance.now();
// add ?speed to the address, or tap the name four times, to see how fast this device draws
let meter = null;
function speed() {
  if (meter) { meter = null; document.getElementById('meter')?.remove(); return; } const e = document.createElement('div'); e.id = 'meter'; document.body.append(e); let a = [], n = 0;
  meter = (ms) => { a.push(ms); if (a.length > 180) a.shift(); if (++n % 20) return; const s = a.slice().sort((x, y) => x - y), m = a.reduce((x, y) => x + y, 0) / a.length; e.textContent = `${Math.round(1000 / m)} pictures a second. Slowest ${Math.round(s[Math.floor(s.length * 0.98)])} ms. Detail ${w.r.getPixelRatio().toFixed(2)}`; };
}
{ let k = 0, at = 0; addEventListener('click', (e) => { if (!e.target.closest?.('.mark')) return; k = performance.now() - at < 700 ? k + 1 : 1; at = performance.now(); if (k === 4) { speed(); k = 0; } }); }
function frame(t) {
  const raw = t - last, dt = Math.min(0.05, raw / 1000); last = t;
  if (!document.hidden && !(scrollY > innerHeight * 1.05 && document.documentElement.classList.contains('out'))) {
    const o = (app.drive && app.drive(dt)) || {}; w.step(dt, o); w.render(); app.onframe && app.onframe();
    if (!app.filming) w.pace(raw);
    if (meter) meter(raw);
  }
  if (!app.manual) requestAnimationFrame(frame);
}
addEventListener('resize', () => w.resize(innerWidth, innerHeight, app.filming ? undefined : w.r.getPixelRatio()));
app.frame = frame;

// a bird flying by itself through a tune, for the first picture and the menus
function wander() {
  const p = parseSong(byId.ode), z0 = w.z - 14, Zb = 3.7; w.base = (p.low + p.high) / 2; const n = Math.min(90, p.mel.length);
  w.setBars(p.mel.slice(0, n).map((o) => ({ z: z0 - o.b * Zb, len: o.l * Zb - 0.6, y: w.yOf(o.m), c: colourOf(p, o.m) }))); const end = p.beats;
  let i = 0;
  app.drive = () => { w.speed += (6.4 - w.speed) * 0.05; const b = (z0 - w.z) / Zb; while (i < n && b > p.mel[i].b + p.mel[i].l) { w.bar(i, 1, 0); if (w.tail < 1 && i > 0) w.hideBar(i - 1); i++; } if (b > end + 3) { wander(); return; } const o = p.mel[Math.min(i, n - 1)], inn = b >= o.b && i < n; if (inn) w.bar(i, Math.min(1, (b - o.b) / o.l), 1); return { y: w.yOf(o.m), level: inn ? 0.45 : 0, eye: 0.3, stiff: 6 }; };
}
// young birds with no name yet fill the places until you have found enough
const YOUNG = [5, 0, 2, 6, 1, 4, 3, 2, 0, 5, 3, 1, 4, 6, 2, 5, 0, 3, 1, 4, 6, 2, 5, 0, 3].map((k, i) => ({ ...BIRDS[0], id: 'young' + i, body: PITCH[k], p1: '#fff1d3', p2: PITCH[(k + 1) % 7], p3: PITCH[(k + 3) % 7], crest: 0, tail: [1, 3][i % 2], size: 0.86 + ((i * 37) % 10) / 60 }));
function flock(n) { w.setRibbon(ribbon().c); w.setBird(0, lead()); const c = company(25, YOUNG); w.flock.forEach((f, i) => { if (i === 0) return; if (i < n) { if (!f.on) { f.on = 1; f.fresh = 1; } w.setBird(i, c[i - 1]); } else f.on = 0; f.want = 0; f.hy = f.dz = f.dx = undefined; }); }
app.flock = flock;

// ---------- small pieces of screen ----------
const HOMESHOT = { yaw: 0.66, back: 14.5, up: 3.7, ahead: 5.4, fov: 46, lift: 2.3, sunUp: 96, sun: -0.52, ease: 2.2 };
const port = () => innerHeight > innerWidth * 1.05;
const clear = () => { root.replaceChildren(); root.className = ''; app.ui && (app.ui.hot = false); w.side = 0; w.pad = port() ? 0.26 : 0.1; w.tail = 1; Object.assign(w.shot, HOMESHOT); w.stripes = 5; w.rays = 0; w.show = 0; w.noRun(); };
const cover0 = () => { w.pad = port() ? 0.62 : 0; w.side = port() ? 0 : 480; w.show = 1; Object.assign(w.shot, port() ? { back: 21, lift: 0.9, up: 4.4, yaw: 0.9 } : { back: 19, up: 4.4, lift: 2.4, ahead: 2 }); };
app.clear = clear;
// on a phone, lift the picture clear of the words and give the wings room
const aim = () => { if (port()) { w.pad = 0.38; w.side = innerWidth * 0.2; w.shot.back = 16.5; } };
function show(html, cls = '') { const e = $(html); if (cls) e.classList.add(cls); root.append(e); return e; }
app.show = show;
const mark = () => show('<a class="mark" href="#about">Choirbird</a>');
const tell = (t) => { say.textContent = t; };
function toast(t, ms = 4200) { root.querySelectorAll('.toast').forEach((e) => e.remove()); const e = show(`<div class="toast enter" role="status">${t}</div>`); setTimeout(() => e.remove(), ms); }
app.toast = toast;
const click = (e, sel, f) => { const b = sel ? e.querySelector(sel) : e; b && b.addEventListener('click', (v) => { v.preventDefault(); f(v); }); return b; };

// flight messages
app.ui = {
  turn(kind) { const t = root.querySelector('.turn'); if (!t) return; const h = root.querySelector('.hint'); if (kind === 'hear') { t.textContent = 'Listen'; h.textContent = ''; } else { t.textContent = 'You sing'; h.textContent = app.finger ? 'Hold and slide your finger to steer' : 'Any sound works: hum, “la” or “aah”'; } this.h = null; },
  hint(k, e) { if (k === this.h) return; this.h = k; const h = root.querySelector('.hint'); if (!h) return; h.textContent = k === 9 ? '' : k === 0 ? 'That’s it' : k === 2 ? (app.finger ? 'Hold your finger down to sing' : 'Sing to move on') : k > 0 ? (e > 2.5 ? 'Higher ↑' : 'A little higher ↑') : e > 2.5 ? 'Lower ↓' : 'A little lower ↓'; },
  score(n) { const e = root.querySelector('.pts b'); if (!e || e.textContent === '' + n) return; e.textContent = n; const p = e.parentNode; p.classList.remove('hop'); void p.offsetWidth; p.classList.add('hop'); },
  // a word that rises from the bird
  pop(t, big) { root.querySelectorAll('.pop:not(.big)').forEach((e) => e.remove()); const [x, y] = w.at(w.bx, w.y + 1.2, w.z - 1); const e = show(`<div class="pop${big ? ' big' : ''}" aria-hidden="true">${t}</div>`); const m = big ? Math.min(210, innerWidth * 0.44) : 80; e.style.left = Math.max(m, Math.min(innerWidth - m, x)) + 'px'; e.style.top = Math.max(big ? 170 : 120, y - 30) + 'px'; setTimeout(() => e.remove(), big ? 1500 : 900); },
  // all five stripes: the whole screen glows until you slip
  fever(on) { if (!!on === !!this.hot) return; this.hot = on; root.classList.toggle('fever', !!on); },
  lives(n) { root.querySelectorAll('.lives i').forEach((e, i) => e.classList.toggle('off', i >= n)); },
  meters(d, p) { const e = root.querySelector('.far'); if (e) e.textContent = Math.round(d) + ' m'; const q = root.querySelector('.pts b'); if (q && q.textContent !== '' + p) q.textContent = p; },
  progress(u) { const b = root.querySelector('.bar i'); if (b) b.style.width = u * 100 + '%'; },
};

// ---------- first visit ----------
function landing() {
  clear(); mark(); flock(5, 1); wander(); w.pad = port() ? 0.62 : 0.06; w.side = port() ? 0 : Math.min(620, innerWidth * 0.42); w.tail = 0.22; Object.assign(w.shot, port() ? { back: 20, sunUp: 34, lift: 3.4, sun: -0.3 } : {}); Object.assign(w.cur, w.shot);
  document.documentElement.className = 'out'; scrollTo(0, 0);
}
const enter = () => { document.documentElement.className = 'in'; scrollTo(0, 0); };
async function micOn() {
  try { await s.listen(app.fake); return true; }
  catch (err) {
    const no = err && (err.name === 'NotAllowedError' || err.name === 'SecurityError');
    document.documentElement.className = 'in'; clear(); mark(); if (ART && no) try { sessionStorage.setItem('cb-mic', '1'); } catch {} toast(ART && no ? 'If you just tapped Allow, wait a second: the page opens again, then tap “Use my microphone” once more. If nothing happens, open this page in Chrome or Safari. The Claude app keeps the microphone closed.' : no ? 'The microphone is blocked for this page. Allow it in your browser’s address bar, then try again, or play with your finger.' : 'We could not find a microphone. You can still play with your finger.', 12000); wander(); const e = show('<div class="low enter"><h2>We need a microphone</h2><div class="row"><button class="go">Try again</button><button class="soft">Use my finger</button></div>' + (top !== self && !ART ? '<p class="tiny"><a href="https://choirbird.douzely.com" target="_blank" rel="noopener">Open Choirbird in its own page</a>, where the microphone works.</p>' : '') + '</div>'); click(e, '.go', () => first(false)); click(e, '.soft', () => first(true)); return false;
  }
}
async function demoVoice() { if (app.demo) return; await s.wake(); const b = await (await fetch('voice/sample-2.mp3')).arrayBuffer(); const a = await new Promise((r, j) => s.ctx.decodeAudioData(b, r, j)); const x = a.getChannelData(0).slice(); await s.learn('demo', x, a.sampleRate); app.demo = true; }

const until = (f, max = 1e9) => new Promise((r) => { const t0 = performance.now(); const k = () => { const v = f((performance.now() - t0) / 1000); if (v || performance.now() - t0 > max * 1000) return r(v); setTimeout(k, 40); }; k(); });

async function first(noMic) {
  enter();
  await s.wake(); const dv = s.choir().catch(() => {});
  if (noMic) { finger(); await dv; S.range = S.range || { lo: 61, hi: 80 }; return fly(byId.twinkle, { first: true }); }
  if (!(await micOn())) return;
  clear(); mark(); flock(1); w.setBars([]); w.base = 57; let lo = 200, hi = 0, best = null;
  const e = show('<div class="low"><div class="note"></div><h2 class="enter">Hum any note</h2><p class="hint"></p></div>'); const N = e.querySelector('.note'), H = e.querySelector('h2'), P = e.querySelector('.hint');
  const put = (h, p = '') => { H.textContent = h; H.classList.remove('enter'); void H.offsetWidth; H.classList.add('enter'); P.textContent = p; tell(h + '. ' + p); };
  let centre = null, lastM = 57, step = 0;
  app.drive = () => { const v = app.voice(); w.speed += ((v.on ? 9 : 4) - w.speed) * 0.05; if (v.on) { if (centre === null) { centre = v.m; w.base = v.m - 1; w.y -= 0.5; } lastM = v.m; N.textContent = name(v.m); } else N.textContent = ''; const y = w.yOf(centre === null ? w.base - 2 : v.on ? v.m : lastM - 2); return { y: Math.max(-4.5, y * (step > 0 ? 0.62 : 1)), level: v.on ? 0.4 + Math.min(0.6, v.rms * 7) : 0, eye: w.y * 0.7 + 0.6, stiff: 10, ribbon: v.on ? 1 : 0 }; };
  let sung = 0, hold = []; s.onframe = (f) => { if (f.m) { sung += 0.0107; hold.push(f.m); if (hold.length > 7) hold.shift(); if (hold.length === 7 && f.clear > 0.8) { const a = Math.max(...hold), b = Math.min(...hold); if (step === 1 && a - b < 2.2) lo = Math.min(lo, a); if (step === 2 && a - b < 2.2) hi = Math.max(hi, b); if (step === 0) { lo = Math.min(lo, a); hi = Math.max(hi, b); } } } else hold = []; };
  P.textContent = 'Lips closed, “mmm”. Louder than you think.';
  s.record(); const okay = await until(() => sung > 0.9, 14);
  if (!okay) { put('We can’t hear you yet', 'Move closer to the microphone and hum a little louder.'); await until(() => sung > 0.9, 25); if (sung <= 0.9) { s.onframe = null; s.take(); s.deaf(); clear(); mark(); wander(); const z = show('<div class="low enter"><h2>It’s very quiet here</h2><div class="row"><button class="go">Try again</button><button class="soft">Use my finger</button></div></div>'); click(z, '.go', () => first(false)); click(z, '.soft', () => first(true)); toast('No sound is reaching us. Check that the right microphone is chosen, or play with your finger.', 12000); return; } }
  put('You’re flying', 'The bird goes where your voice goes.'); await wait(1900);
  step = 1; sung = 0; put('Slide down', 'As low as is comfortable. No pushing.'); await until(() => sung > 1.1, 9); await until(() => !app.voice().on, 5); await wait(250);
  step = 2; sung = 0; put('Now slide up', 'Gently. Stop if it hurts.'); await until(() => sung > 1.1, 9); await until(() => !app.voice().on, 6); await wait(250);
  s.take(); step = 3; sung = 0; put('Now one long “aaah”', 'Breathe in, then hold it until the line is full.');
  const ring = $('<div class="ring"><i></i></div>'); e.append(ring); s.record(); await until(() => { ring.firstChild.style.width = Math.min(100, (sung / 3) * 100) + '%'; return sung > 3; }, 16);
  const pcm = s.take(); s.onframe = null; ring.remove();
  if (hi - lo < 5) { const c = centre || 57; lo = Math.min(lo, c - 5); hi = Math.max(hi, c + 7); } if (hi - lo > 40) lo = hi - 40;
  S.range = { lo: Math.round(lo), hi: Math.round(hi), first: S.range?.first || { lo: Math.round(lo), hi: Math.round(hi), at: today() } }; save();
  const r = await s.learn('me', pcm); const good = r.segs.reduce((a, b) => a + b.len, 0) > 0.7;
  if (good) putVoice('me', pcm, s.ctx.sampleRate); await dv;
  put('Shh. Listen.', ''); N.remove(); step = 4;
  await s.pause(); await hello(put, good); e.remove(); card();
}
// eight birds arrive one after another, each singing with the voice we just learned
async function hello(put, mine) {
  const p = parseSong(WELCOME), shift = fit(p, S.range), sc = score(p, { shift, size: 8 }); w.base = (p.low + p.high) / 2 + shift; w.setWorld(worldFor('hello')); const parts = []; flock(1);
  const jobs = sc.parts.map((x) => s.sing(app.voiceKey, x, sc.total)); for (const j of jobs) { parts.push(await j); }
  put('This is your choir', 'It sings behind you.'); flock(8, 1); const c = new Concert(app, { parts, sc, p, shift }); app.drive = (dt) => c.tick(dt); await c.begin();
  if (mine) { put('They need a lead singer', 'That’s you.'); await wait(1800); }
}
const kind = (r) => { const c = r.lo + (r.hi - r.lo) * 0.42; return c < 52 ? ['a low voice', 'Choirs would sit you with the basses or baritones.'] : c < 57.5 ? ['a middle voice', 'Choirs would sit you with the tenors or low altos.'] : c < 63 ? ['a warm, higher voice', 'Choirs would sit you with the altos.'] : ['a high voice', 'Choirs would sit you with the sopranos.']; };
function keys(r) { const a = 36, b = 88; let h = ''; for (let m = a; m <= b; m++) { const k = [1, 3, 6, 8, 10].includes(m % 12), inn = m >= r.lo && m <= r.hi; h += `<i class="${k ? 'b ' : ''}${inn ? 'in' : ''}" style="--k:${pitchHex((m - r.lo) / Math.max(1, r.hi - r.lo))}"></i>`; } return `<div class="keys" role="img" aria-label="Your range on a piano, from ${plain(r.lo)} to ${plain(r.hi)}">${h}</div>`; }
function card() {
  clear(); mark(); cover0(); flock(8); wander(); const r = S.range, k = kind(r), oct = ((r.hi - r.lo) / 12).toFixed(1);
  const e = show(`<section class="panel enter"><div class="scroll"><h2>You have ${k[0]}</h2>${keys(r)}<div class="ends"><span>${name(r.lo)}</span><span>${oct} octaves today</span><span>${name(r.hi)}</span></div><p style="margin-top:16px">${k[1]} It’s a first guess, and it will get better as you sing. Now five short games, about two minutes, to see what your voice can do today.</p><div class="row"><button class="go" style="background:var(--ink);color:var(--paper)">Start the five games</button></div><div class="row" style="margin-top:4px"><button class="soft sk">Skip to a song</button></div></div></section>`);
  click(e, '.go', () => train(FIVE.map((q) => q.k), { first: true })); click(e, '.sk', () => fly(byId.twinkle, { first: true }));
}

// ---------- steer with a finger, for people without a microphone ----------
function finger() { app.finger = { on: false, m: 60, rms: 0.09 }; const set = (y) => { app.finger.m = w.base + (innerHeight * 0.52 - y) / (innerHeight * 0.034); }; const c = document.getElementById('sky'); c.onpointerdown = (e) => { set(e.clientY); app.finger.on = true; c.setPointerCapture(e.pointerId); }; c.onpointermove = (e) => app.finger.on && set(e.clientY); c.onpointerup = c.onpointercancel = () => (app.finger.on = false); }

// ---------- training: five short games, then what changed ----------
let cur = null;
async function train(ks = todays(), o = {}) {
  if (cur) return; await s.wake(); if (!app.finger && !s.live && !(await micOn())) return; s.choir().catch(() => {});
  clear(); aim(); if (!port()) w.side = 420; const f = (cur = new Train(app, ks)); app.trainer = f; s.sung = 0;
  show(`<div class="top"><div class="lab"><div class="dots" aria-hidden="true">${ks.map(() => '<i></i>').join('')}</div><div class="bar" aria-hidden="true"><i></i></div></div><button class="x" aria-label="Leave the training">${X}</button></div>`); show('<div class="count" aria-hidden="true"></div>'); show('<div class="low"><div class="turn"></div><div class="hint"></div></div>'); click(root, '.x', () => f.stop());
  const was = S.pts, out = await f.go(); w.noRun(); w.setBars([]); cur = null; if (!out) { s.stop(); return home(); }
  const secs = s.sung, d = day(); d.s += secs; S.sung += secs; const ups = out.reduce((a, q) => a + (q.up || 0), 0), win = earn([['secs', secs]], () => { S.pts += app.finger ? 5 : out.filter((q) => q.v !== undefined).length * 12 + ups * 25; }); win.got = S.pts - was; win.was = was;
  for (const b of win.found) await meet(b); gains(out, win, o);
}
app.trainGo = train;
function gains(out, win, o = {}) {
  clear(); mark(); cover0(); flock(6); wander(); const got = out.filter((q) => q.v !== undefined), now = Object.fromEntries(got.map((q) => [q.q.k, q.v])), firstEver = got.length && got.every((q) => q.was === undefined), better = got.filter((q) => moved(q.q, q.v, q.was)).length;
  const e = show(`<section class="panel enter gains"><div class="scroll"><h2>${app.finger ? 'Nice flying' : firstEver ? 'This is your voice today' : better ? `${better} of ${got.length} better than last time` : 'About the same as last time'}</h2><p style="margin-top:8px">${app.finger ? 'With a microphone, this page shows what your voice did.' : firstEver ? 'Come back tomorrow, and you will see it grow. The bigger the wing, the stronger the skill.' : better ? 'The dashed line is where you began.' : 'That is normal. Voices grow over weeks, not in one day.'}</p>
  ${app.finger ? '' : wheel(now)}<div class="five">${out.map(({ q, v, was, up }) => { const l = lev(q.k), d = v === undefined || was === undefined ? 0 : q.up ? v - was : was - v; return `<div class="gn" style="--c:${q.c}"><div><b>${q.name}</b><strong>${v === undefined ? 'Not heard' : q.show(v)}</strong></div><p>${v === undefined ? 'Try it again in a quiet moment.' : `${q.what}.${moved(q, v, was) ? ` <em>${q.gain(d)}.</em>` : ''}`}</p><div class="lvl"><span>Level ${Math.max(1, l)}</span><div class="lb"><i style="--a:0;--u:${part(q, best(q)).toFixed(2)}"></i></div>${up && was !== undefined ? '<em>Level up!</em>' : ''}${spark(q)}</div></div>`; }).join('')}</div>
  ${winnings({ win: { ...win, suns: 0 } })}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">${o.first ? 'Fly my first song' : 'Fly a song'}</button><button class="go alt b">Train again</button></div><div class="row" style="margin-top:4px"><button class="soft c">Done</button></div></div></section>`);
  if (better || firstEver) confetti(e); cheer(better + 1); click(e, '.a', () => (o.first ? fly(byId.twinkle, { first: true }) : fly(pick().song))); click(e, '.b', () => train(out.map((q) => q.q.k), o)); click(e, '.c', () => home('train'));
}
// feathers fall over the page, and a few bells
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
function confetti(e, n = 26) { if (still) return; const c = $('<div class="conf" aria-hidden="true"></div>'), col = ['#e6403f', '#f58a2c', '#fbc740', '#1f9c90', '#2b5f9e']; for (let i = 0; i < n; i++) c.append($(`<i style="left:${Math.random() * 100}%;--c:${col[i % 5]};--d:${(Math.random() * 0.9).toFixed(2)}s;--t:${(2 + Math.random() * 1.6).toFixed(2)}s;--x:${Math.round(Math.random() * 120 - 60)}px;--r:${Math.round(Math.random() * 720 - 360)}deg"></i>`)); e.append(c); setTimeout(() => c.remove(), 5000); }
function cheer(n = 3) { if (!s.ctx) return; const t = s.ctx.currentTime + 0.25; [72, 76, 79, 84, 88].slice(0, Math.min(5, 2 + n)).forEach((m, i) => s.tap(m, 0.07, t + i * 0.09)); }
// numbers that count up
function count(e) { if (still) return; e.querySelectorAll('[data-n]').forEach((b) => { const to = +b.dataset.n, t0 = performance.now(), pre = b.dataset.p || '', k = (t) => { const u = Math.min(1, (t - t0) / 900), v = Math.round(to * (1 - (1 - u) ** 3)); b.textContent = pre + nf(v) + (b.dataset.a || ''); if (u < 1 && b.isConnected) requestAnimationFrame(k); }; requestAnimationFrame(k); }); }

// ---------- a flight ----------
async function fly(song, o = {}) {
  if (cur) return; await s.wake(); if (!app.finger && !s.live && !(await micOn())) return; s.choir().catch(() => {});
  clear(); w.setWorld(worldFor(song.id)); w.sparksOff = 0; const known = S.songs[song.id]?.n > 0; const straight = o.straight ?? false; flock(Math.max(2, Math.min(5, 2 + S.records.length)));
  const f = (cur = new Flight(app, song, { straight })); app.flight = f; aim(); show(`<div class="top"><div class="lab"><div class="t">${esc(song.title)}</div><div class="bar" aria-hidden="true"><i></i></div></div><div class="pts" aria-hidden="true">${SEED}<b>0</b></div><button class="x" aria-label="Leave this flight">${X}</button></div>`); const low = show('<div class="low"><div class="turn">Ready</div><div class="hint">' + (o.first ? 'First hear the line. Then sing it back.' : esc(song.level ? song.skill : song.skill)) + '</div></div>');
  click(root, '.x', () => { f.stop(); }); app.drive = (dt) => f.tick(dt); w.speed = 6; s.sung = 0;
  const res = await f.start(); app.drive = () => { w.speed += (6 - w.speed) * 0.04; return { y: 0.5, level: 0 }; };
  if (!res) { cur = null; s.stop(); return home(); }
  low.querySelector('.turn').textContent = 'Beautiful'; low.querySelector('.hint').textContent = 'Your flock is learning it…';
  // your own recording sings the tune, and the recorded choir sings the other parts
  let mine = null; const T = f.sc.total; if (!app.finger) { const r = await s.learn('take', res.pcm); if (r.segs.reduce((a, b) => a + b.len, 0) > 1.2) mine = res.pcm; }
  await f.ready; const tune = f.sc.parts.filter((x) => x.part === 'melody'), mel = []; if (mine) mel.push(await s.lead('take', tune[0], tune[0].notes.map((_, i) => res.sheet.src[i] || null), T));
  for (const pt of mine ? tune.slice(1, 2) : tune.slice(0, 2)) { const q = await s.sing('choir', pt, T); if (mine) q.gain *= 0.62; mel.push(q); }
  const parts = [...mel, ...f.parts];
  const secs = s.sung, win = log(song, res, secs, mine); cur = null; app.last = { parts, sc: f.sc, p: f.p, shift: f.shift, song, acc: res.acc, win };
  await concert(app.last); for (const b of win.found) await meet(b); finish(app.last, o);
}
async function concert(k, opt = {}) {
  clear(); if (port()) w.pad = 0.34; else w.side = innerWidth * 0.2; await s.pause(); w.setWorld(worldFor(k.song.id)); w.base = (k.p.low + k.p.high) / 2 + k.shift; flock(k.parts.length); const c = new Concert(app, k); app.concert = c; const own = k.parts.some((x) => x.own);
  const e = show(`<div class="low enter"><h2>${esc(k.song.title)}</h2><p>${own ? 'You sing the lead. A choir of ' + (k.parts.length - 1) + ' parts is behind you.' : 'Sung by your choir, in ' + k.parts.length + ' parts'}</p></div>`); show(`<div class="top"><button class="x" aria-label="Skip the concert">${X}</button></div>`); click(root, '.x', () => c.skip());
  tell('The choir is singing ' + k.song.title); app.drive = (dt) => c.tick(dt); await c.begin();
}
app.playConcert = concert;
// the phone is holding the sound back: only a tap can free it
app.ui.asleep = (on) => { const old = root.querySelector('.hearme'); if (!on) return old && old.remove(); if (old) return; const b = show('<button class="go hearme enter">Tap to hear it</button>'); b.onclick = () => { s.ctx.resume().catch(() => {}); s.run(1500).then((ok) => ok && b.remove()); }; tell('Tap to hear the choir'); };
// add up what a flight earned
function earn(p, f) { const was = S.pts, sunsWas = allSuns(); f(); const done = []; for (const [k, v, big] of p) if (v) done.push(...note(k, v, big)); const found = look(); save(); return { got: S.pts - was, was, done, found, up: levelOf(S.pts) > levelOf(was) ? levelOf(S.pts) : 0, opened: MAP.find((m) => m.need > sunsWas && m.need <= allSuns()) }; }
function log(song, res, secs, pcm) {
  const acc = res.acc, d = day(); if (!app.finger) learnt(res.skill); d.n++; d.s += secs; if (!app.finger) d.acc.push(+acc.toFixed(3)); S.sung += secs; const r = (S.songs[song.id] ||= { n: 0, best: 0 }), sunsWas = suns(song.id), goldWas = r.gold;
  const win = earn([['song', song.level ? 1 : 0], ['warm', song.level ? 0 : 1], ['perfect', res.tally[2]], ['ribbon', res.full], ['acc', song.level ? Math.round(acc * 100) : 0, true], ['secs', secs]], () => { r.n++; r.last = today(); r.best = Math.max(r.best, acc); if (song.level && res.straight && acc >= 0.85) r.gold = 1; S.full += res.full; S.pts += res.pts + (song.level ? 15 * (suns(song.id) - sunsWas) : 0); });
  const id = Date.now().toString(36); if (song.level) { S.records.unshift({ id, song: song.id, at: today(), acc: +acc.toFixed(3) }); S.records = S.records.slice(0, 200); }
  // the recording and the pitch line of the last flights stay on this device; older ones make room
  if (!app.finger) { const k = keep(id, song, res); app.labPick = null; if (k) { const sr = s.ctx.sampleRate; putAny('x' + id, { trace: res.sheet.trace.filter((q) => q[0] < 45), notes: res.sheet.notes.filter((q) => q[0] < 45) }); if (pcm || res.pcm) putVoice('r' + id, (pcm || res.pcm).slice(0, sr * 45), sr); if (song.level && !S.firstVoice) S.firstVoice = 'r' + id; drop(S.flights.slice(12).concat(k.gone).flatMap((f) => ['r' + f.id, 'x' + f.id]).filter((q) => q !== S.firstVoice)); } }
  save(); return { ...win, suns: suns(song.id), gold: r.gold && !goldWas };
}
// a new bird flies in and says hello
function meet(b) {
  return new Promise((r) => {
    clear(); mark(); w.setBars([]); w.show = 0; flock(1); w.setBird(0, b); w.pad = port() ? 0.36 : 0.05; w.side = port() ? 0 : innerWidth * 0.3; Object.assign(w.shot, { yaw: 1.15, back: 7.6, up: 1.5, ahead: 0.2, lift: 0.4, fov: 42, sunUp: 60, sun: -0.8, ease: 3 }); const t0 = w.time; app.drive = () => { w.speed += (8 - w.speed) * 0.05; const t = w.time - t0; return { y: Math.max(0, 5 - t * 5) + Math.sin(t * 1.4) * 0.5, level: 0.25, eye: 0, rays: 1, stiff: 5, ribbon: 1 }; };
    const e = show(`<div class="low enter"><p class="kick">A new bird for your flock</p><h2>${esc(b.name)}</h2><p>${esc(b.note)}</p><div class="row"><button class="go">Welcome in</button><button class="soft">Let it lead the flock</button></div></div>`); tell(b.name + ' has joined your flock'); const out = () => { flock(3); r(); }; click(e, '.go', out); click(e, '.soft', () => { S.lead = b.id; save(); out(); });
  });
}
app.meet = meet;
// the bar that shows how far you are from the next level
const levbar = (p) => { const l = levelOf(p), a = at(l), b = at(l + 1); return { l, u: (p - a) / (b - a), left: b - p }; };
function winnings(k) {
  const v = k.win; if (!v) return ''; const n = levbar(S.pts), a = levbar(v.was), rb = v.up && RIBBONS.filter((r) => r.level > levelOf(v.was) && r.level <= v.up).pop();
  return `<div class="win">${v.suns ? sunrow(v.suns, 'big') : ''}<div class="gain">${SEED}<b data-n="${v.got}" data-p="+">+${nf(v.got)}</b><span>${v.up ? `Level ${v.up}: ${rank(v.up)}` : `${nf(n.left)} to level ${n.l + 1}`}</span></div><div class="lb"><i style="--a:${a.l === n.l ? a.u : 0};--u:${n.u}"></i></div>${[v.gold && 'A gold record. The sleeve is now printed in gold.', rb && `New ribbon: ${rb.name}. Find it under Flock.`, v.opened && `${WORLDS[v.opened.w].name} is open: ${v.opened.songs.length} new songs.`, ...v.done.map((g) => `Goal done: ${g.t}. 60 seeds.`)].filter(Boolean).map((t) => `<p class="ok">${t}</p>`).join('')}</div>`;
}
const word = (a) => (a > 0.9 ? 'Nearly every note, right in the middle.' : a > 0.75 ? 'Most notes landed right on the line.' : a > 0.55 ? 'More than half the notes landed. The next flight will be steadier.' : 'You got all the way through. Try it once more, slower inside your head.');
function finish(k, o) {
  clear(); w.show = 0; flock(5); wander(); const d = new Date(), date = d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  const cv = sleeve(900, k.song, { birds: 6, gold: S.songs[k.song.id]?.gold, foot: app.finger ? 'Choirbird' : S.name ? `Sung by ${S.name}` : 'One voice and a choir', foot2: date });
  const e = show(`<section class="end"><div class="disc"></div><div class="txt"><h2>${esc(k.song.title)}</h2><p>${app.finger ? 'You flew the whole song. With a microphone, you would sing the lead.' : `<b data-n="${Math.round(k.acc * 100)}" data-a="% in tune.">${Math.round(k.acc * 100)}% in tune.</b> ${word(k.acc)}`}</p>${winnings(k)}<div class="row"><button class="go">${app.finger ? 'Choose another song' : 'Save my video'}</button></div><div class="row" style="margin-top:6px"><button class="soft again">Hear it again</button>${app.finger ? '' : '<button class="soft lb1">See every note</button>'}${app.finger ? '' : '<button class="soft save">Save the sleeve</button>'}<button class="soft next">${o.first ? 'See all the songs' : 'Done'}</button></div></div></section>`);
  e.querySelector('.disc').append(cv); if (!k.seen) { k.seen = 1; confetti(e); cheer(k.win?.suns || 1); count(e); } click(e, '.next', () => home('fly')); click(e, '.lb1', () => lab(app)); click(e, '.again', async () => { s.wake(); try { await concert(k); } catch (x) { console.error(x); } finish(k, o); });
  click(e, '.save', () => cv.toBlob((b) => give(b, `choirbird-${k.song.id}.png`), 'image/png'));
  click(e, '.go', () => (app.finger ? home() : film(k, o)));
}
async function give(blob, file) { if (ART) { const d = window.claude?.use && (await claude.use('downloads')); if (!d) return toast('Saving isn’t possible in this view. Open the page in a browser on claude.ai.'); try { await d.save({ filename: file, data: blob }); } catch (e) { if (e.code !== 'declined') toast(e.code === 'rate_limited' ? 'One moment, then try again.' : 'This view can’t save files. Open the page in a browser on claude.ai.'); } return; } const f = new File([blob], file, { type: blob.type }); try { if (navigator.canShare && navigator.canShare({ files: [f] }) && matchMedia('(pointer:coarse)').matches) { await navigator.share({ files: [f] }); return; } } catch (e) { if (e.name === 'AbortError') return; } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = file; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000); }
app.give = give; if (q.has('test')) { window.__clip = (k) => clip(app, k); window.__parts = async (song, size = 8) => { const p = parseSong(song), shift = fit(p, S.range), sc = score(p, { shift, size, bpm: song.bpm }); const parts = []; for (const x of sc.parts) parts.push(await s.sing(app.voiceKey, x, sc.total)); return { parts, sc, p, shift, song, acc: 0.8, win: null }; }; }
async function film(k, o) { let b; try { b = await clip(app, k); } catch (e) { console.error(e); } if (b) { finish(k, o); const e = show('<div class="toast enter">Your video is ready. <button class="soft" style="padding:4px 0 4px 10px;min-height:0">Save or share it</button></div>'); click(e, 'button', () => { give(b, `choirbird-${k.song.id}.${b.type.includes('mp4') ? 'mp4' : 'webm'}`); e.remove(); }); } else { finish(k, o); toast('This browser can’t make videos. You can save the sleeve instead.'); } }

// ---------- home ----------
const pick = () => { const d = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5); const ready = SONGS.filter((x) => isOpen(x.id)); const m = new Date(); const season = m.getMonth() === 11 && m.getDate() > 10 && m.getDate() < 27 ? ['silent', 'jingle', 'deck', 'wenceslas'][d % 4] : (m.getMonth() === 11 && m.getDate() > 26) || (m.getMonth() === 0 && m.getDate() < 3) ? 'auld' : null; return { warm: WARM[d % WARM.length], song: season ? byId[season] : ready[d % ready.length] }; };
app.pick = pick;
const thumbs = {}; const cover = (x) => { const c = document.createElement('canvas'); const gd = S.songs[x.id]?.gold, src = (thumbs[x.id + (gd ? '*' : '')] ||= sleeve(320, x, { gold: gd })); c.width = c.height = 320; c.getContext('2d').drawImage(src, 0, 0); return c; };
let tab = 'train';
function home(t) {
  enter();
  if (typeof t === 'string') tab = t; clear(); root.classList.add('home'); mark(); if (tab !== "make" && app.maker) app.maker.halt(); if (tab !== "make") { flock(Math.min(9, Math.max(3, Object.keys(S.birds).length))); wander(); w.setWorld(worldFor(pick().song.id)); }
  const e = show(`<section class="panel"><div class="scroll"></div><nav class="tabs" aria-label="Main"><button data-t="train">Train</button><button data-t="fly">Songs</button><button data-t="flock">Flock</button><button data-t="make">Make</button><button data-t="you">Me</button></nav></section>`); const b = e.querySelector('.scroll');
  e.querySelectorAll('nav button').forEach((x) => { x.setAttribute('aria-current', x.dataset.t === tab); x.onclick = () => home(x.dataset.t); }); cover0();
  ({ train: trainTab, fly: flyTab, flock: flockTab, make: makeTab, you: youTab })[tab](b);
}
app.home = home; app.lab = (o) => lab(app, o);
function trainTab(b) {
  const l = levbar(S.pts), n = run(), did = trainedToday(), ks = todays(), week = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); return [S.days[today(d)]?.n > 0, 'SMTWTFS'[d.getDay()], i === 6]; });
  b.append($(`<div class="lev"><div class="no">${l.l}</div><div><b>${rank(l.l)}</b><span>${SEED} ${nf(S.pts)} seeds, ${nf(l.left)} to level ${l.l + 1}</span><div class="lb"><i style="--a:${l.u};--u:${l.u}"></i></div></div></div>`));
  const hero = $(`<div class="voice"><h2>${checked() ? (did ? 'Your voice today' : 'Your voice is waiting') : 'What can your voice do?'}</h2>${wheel()}<button class="go">${checked() ? (did ? 'Train three more' : `Today’s training: ${ks.map((k) => five[k].name).join(', ')}`) : 'Start the five games'}</button><p>${checked() ? 'Five wings, five skills. Train one and watch it grow.' : 'Five short games, two minutes. No song. Then you see your five skills.'}</p><div class="week" role="img" aria-label="${n} days in a row">${week.map(([on, c, t]) => `<i class="${on ? 'on' : ''}${t ? ' t' : ''}"><b>${c}</b></i>`).join('')}<span>${n > 1 ? `${n} days in a row` : n ? 'Day one. See you tomorrow.' : 'Sing today to start a run'}</span></div></div>`); click(hero, '.go', () => train(ks)); b.append(hero);
  const g = $('<div class="games"></div>'); FIVE.forEach((q) => { const v = best(q), c = $(`<button style="--c:${q.c}"><b>${q.name}</b><span>${q.does}</span><em>${v === undefined ? 'New' : `Level ${Math.max(1, lev(q.k))}`}</em>${v === undefined ? '' : `<strong>${q.show(v)}</strong>${spark(q, 110, 30)}`}<div class="lb"><i style="--a:0;--u:${part(q, v).toFixed(2)}"></i></div></button>`); c.onclick = () => train([q.k]); g.append(c); }); b.append(g);
  const sr = $(`<div class="skyrun"><div><h2>Sky Run</h2><p>${S.far ? `Your best is ${nf(S.far)} m. Today’s sky is ready.` : 'Steer through the rings with your voice. How far can you get?'}</p><button class="go">Fly the run</button></div></div>`); click(sr, '.go', () => skyrun()); b.append(sr);
  b.append($('<h3>Today’s goals</h3>')); b.append(goalList());
}
const goalList = () => $(`<ul class="goals">${goals().map((g) => `<li class="${g.done ? 'done' : ''}"><i style="--p:${Math.min(1, g.v / g.n)}"></i><span>${g.t}</span><em>${g.done ? '+60' : g.n > 1 ? (g.d ? `${Math.floor(g.v / g.d)}/${g.n / g.d}` : `${g.v}${g.u || ''}/${g.n}${g.u || ''}`) : ''}</em></li>`).join('')}</ul>`);
function flyTab(b) {
  const p = pick(), n = run(), did = S.days[today()]?.n || 0;
  b.append($(`<div><h2>${did ? 'Fly again?' : 'Today’s song'}</h2><p style="margin-top:6px">${n > 1 ? `${n} days of singing. Two rest days a week are free: voices need them.` : 'You hear a line, then you sing it. The bird waits for you.'}</p></div>`));
  const t = $(`<div class="today"><div class="cv"></div><div><h2>${esc(p.song.title)}</h2><p>${esc(p.song.skill)}</p><button class="go">Start</button></div></div>`); t.querySelector('.cv').append(cover(p.song)); click(t, '.go', () => fly(p.song));
  b.append(t);
  b.append(journey());
  b.append($('<div><h3>Longer exercises</h3><p>Runs, leaps and long notes, flown like a song.</p></div>'));
  for (const k of ['Agility', 'Range', 'Breath', 'Pitch']) { b.append($(`<h4>${k}</h4>`)); const wm = $('<div class="warm"></div>'); WARM.filter((x) => x.kind === k).forEach((x) => { const r = S.songs[x.id]; const c = $(`<button><b>${x.title}</b><span>${x.skill}</span>${r ? `<i>${Math.round(r.best * 100)}%</i>` : ''}</button>`); c.onclick = () => warm(x); wm.append(c); }); b.append(wm); }
}
// the journey: every song is a stop on one long ribbon through four places
function journey() {
  const have = allSuns(), today1 = pick().song.id, j = $(`<div class="jour"><h3>Your journey</h3><p>Every song has three suns: one for landing it, one at 65% in tune and one at 85%. You have ${have} of 51.</p></div>`);
  MAP.forEach((m, z) => {
    const W0 = WORLDS[m.w], open = have >= m.need, H = 148, n = m.songs.length, hh = n * H + 30, X = (i) => 50 + Math.sin(i * 1.6 + z * 1.9 + 0.6) * 20;
    let d = `M${X(-1) * 4} ${-H + 78}`; for (let i = 0; i <= n; i++) d += `C${X(i - 1) * 4} ${(i - 1) * H + 78 + H * 0.5} ${X(i) * 4} ${i * H + 78 - H * 0.5} ${X(i) * 4} ${i * H + 78}`;
    const sec = $(`<section class="place" style="--bg:${W0.strata[0]};--bg2:${W0.shade};--pp:${W0.paper}"><header><h3>${W0.name}</h3><span>${open ? `${m.songs.reduce((a, q) => a + suns(q), 0)} of ${n * 3} suns` : `Opens at ${m.need} suns, ${m.need - have} to go`}</span></header><div class="path" style="height:${hh}px"><svg viewBox="0 0 400 ${hh}" preserveAspectRatio="none" aria-hidden="true">${ribbon().c.map((c, i) => `<path d="${d}" transform="translate(${(i - 2) * 6} 0)" fill="none" stroke="${c}" stroke-width="6.4"/>`).join('')}</svg></div></section>`);
    const p = sec.querySelector('.path'); m.songs.forEach((id, i) => { const x = byId[id], ok = isOpen(id) || today1 === id, r = suns(id); const c = $(`<button class="stop${ok ? '' : ' shut'}${X(i) < 50 ? ' r' : ' l'}" style="left:${X(i)}%;top:${i * H + 22}px"><span class="tx"><b>${esc(x.title)}</b>${ok ? sunrow(r) : '<em>Closed</em>'}</span></button>`); c.prepend(cover(x)); c.setAttribute('aria-label', `${x.title}, ${ok ? r + ' of 3 suns' : 'closed'}`); c.onclick = () => (ok ? songSheet(x) : toast(`${W0.name} opens at ${m.need} suns. You have ${have}.`)); p.append(c); });
    j.append(sec);
  });
  return j;
}
// ---------- the flock ----------
function flockTab(b) {
  const got = BIRDS.filter((x) => has(x.id)).length; let sel = lead();
  b.append($(`<div><h2>${got} of ${BIRDS.length} birds</h2><p style="margin-top:6px">Each bird has its own way of being found. Tap one to see how.</p></div>`)); const st = $('<div class="stage" aria-live="polite"></div>'), gr = $('<div class="birds"></div>'); b.append(st, gr);
  const draw = () => {
    const x = sel, h = has(x.id), inn = S.flock.includes(x.id), ld = lead() === x; st.innerHTML = `${face(x, h ? '' : 'no')}<div><h3>${h ? esc(x.name) : 'Not found yet'}</h3><p>${h ? esc(x.note) : `${esc(x.how)}. ${near(x.id)}`}</p>${h ? `<div class="row">${ld ? '<b class="is">Leads your flock</b>' : `<button class="soft ld">Let it lead</button><button class="soft jn">${inn ? 'Leave it at home' : 'Fly with me'}</button>`}</div>` : ''}</div>`;
    click(st, '.ld', () => { S.lead = x.id; save(); flock(9); draw(); }); click(st, '.jn', () => { if (inn) S.flock = S.flock.filter((q) => q !== x.id); else S.flock = [x.id, ...S.flock].slice(0, 7); save(); flock(9); draw(); });
    gr.innerHTML = ''; BIRDS.forEach((q) => { const y = has(q.id), c = $(`<button class="${q === sel ? 'sel' : ''}${S.flock.includes(q.id) || lead() === q ? ' in' : ''}" aria-label="${y ? esc(q.name) : 'Not found yet. ' + esc(q.how)}">${face(q, y ? '' : 'no')}</button>`); c.onclick = () => { sel = q; draw(); st.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }; gr.append(c); });
  }; draw();
  b.append($('<h3>Your ribbon</h3>')); const rb = $('<div class="ribs" role="radiogroup" aria-label="Ribbon"></div>'), lv = levelOf(S.pts); RIBBONS.forEach((r, i) => { const ok = r.level <= lv; const c = $(`<button role="radio" aria-checked="${ribbon() === r}" ${ok ? '' : 'disabled'}><i style="background:linear-gradient(${r.c.map((q, k) => `${q} 0 ${(k + 1) * 20}%`).join(',')})"></i><b>${r.name}</b><span>${ok ? '' : 'Level ' + r.level}</span></button>`); c.onclick = () => { S.rib = i; save(); flock(9); rb.querySelectorAll('button').forEach((q, k) => q.setAttribute('aria-checked', k === i)); }; rb.append(c); }); b.append(rb);
}
// ---------- Sky Run ----------
const FEATHER = '<i><svg viewBox="0 0 14 26"><path d="M7 25V6M7 1c5 5 6 12 0 19C1 13 2 6 7 1z"/></svg></i>';
async function skyrun() {
  if (cur) return; await s.wake(); if (!app.finger && !s.live && !(await micOn())) return;
  clear(); flock(Math.min(4, Math.max(2, Object.keys(S.birds).length))); w.pad = port() ? 0.12 : 0.02; w.side = innerWidth * (port() ? 0.24 : 0.2); Object.assign(w.shot, { yaw: 0.42, back: 15.5, up: 2.4, ahead: 7.5, fov: 50, lift: 1.1, ease: 2.2, sunUp: 90, sun: -0.36 }); const f = (cur = new SkyRun(app)); app.run = f;
  show(`<div class="top"><div class="lab"><div class="t far">0 m</div><div class="lives" role="img" aria-label="Feathers left">${FEATHER.repeat(3)}</div></div><div class="pts" aria-hidden="true">${SEED}<b>0</b></div><button class="x" aria-label="Stop the run">${X}</button></div>`); show(`<div class="low"><div class="turn">Sky Run</div><div class="hint">${app.finger ? 'Hold and slide your finger to fly through the rings' : 'Sing higher to rise, lower to sink. Fly through the rings.'}</div></div>`); click(root, '.x', () => f.stop()); app.ui.h = null;
  s.sung = 0; const go = f.start(); app.drive = (dt) => f.tick(dt); setTimeout(() => root.querySelector('.turn')?.classList.add('gone'), 3600);
  const r = await go; cur = null; app.drive = () => { w.speed += (5 - w.speed) * 0.04; return { y: -1, level: 0 }; }; if (!r) return home();
  const best = r.far > S.far, old = S.far, d = day(); d.n++; d.s += r.secs; S.sung += r.secs; const win = earn([['run', 1], ['rings', r.rings], ['seeds', r.caught], ['ribbon', r.full], ['perfect', r.perfect], ['secs', r.secs]], () => { S.far = Math.max(S.far, r.far); S.full += r.full; S.pts += r.pts + Math.round(r.far / 20); });
  for (const b of win.found) await meet(b); ended(r, win, best, old);
}
app.skyrun = skyrun;
function ended(r, win, best, old) {
  clear(); mark(); cover0(); flock(5); wander(); const long = (S.days[today()]?.s || 0) > 1200;
  const e = show(`<section class="panel enter"><div class="scroll"><h2>${nf(r.far)} metres</h2><p style="margin-top:8px">${best ? (old ? `Your best yet. The old one was ${nf(old)} m.` : 'Your first mark in the sky.') : `Your best is ${nf(S.far)} m.`} ${r.rings} ${r.rings === 1 ? 'ring' : 'rings'}, ${r.perfect} right through the middle.</p>${winnings({ win: { ...win, suns: 0 } })}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">Fly again</button><button class="go alt sh">Challenge a friend</button></div><div class="row" style="margin-top:4px"><button class="soft c">Done</button></div><p style="margin-top:14px">${long ? 'You have sung for more than 20 minutes today. Give your voice a rest now.' : 'Everyone gets the same sky each day, moved to fit their own voice.'}</p></div></section>`);
  click(e, '.a', () => skyrun()); click(e, '.c', () => home()); click(e, '.sh', async () => { const t = `I flew ${nf(r.far)} metres in today’s Choirbird sky, steering with my voice. Your turn:`, u = 'https://choirbird.douzely.com/'; try { if (!ART && navigator.share && matchMedia('(pointer:coarse)').matches) await navigator.share({ text: t, url: u }); else { await navigator.clipboard.writeText(t + ' ' + u); toast('Copied. Paste it to a friend.'); } } catch {} });
}
function songSheet(x) {
  const r = S.songs[x.id]; if (!r) return fly(x); clear(); mark();
  const e = show(`<section class="end"><div class="disc"></div><div class="txt"><h2>${esc(x.title)}</h2><p>${esc(x.from)}. ${esc(x.skill)}. Your best so far is ${Math.round(r.best * 100)}% in tune.</p>${sunrow(suns(x.id), 'big')}<p>${r.gold ? 'You have the gold record for this one.' : 'For a gold record, fly it straight through and stay 85% in tune.'}</p><div class="row"><button class="go a">Fly it line by line</button></div><div class="row" style="margin-top:12px"><button class="go alt b">${r.gold ? 'Fly it straight through' : 'Go for gold'}</button></div><div class="row" style="margin-top:4px"><button class="soft c">Back</button></div></div></section>`);
  e.querySelector('.disc').append(sleeve(700, x, { birds: 4, gold: r.gold })); click(e, '.a', () => fly(x)); click(e, '.b', () => fly(x, { straight: true })); click(e, '.c', () => home());
}
async function warm(x, then) {
  if (cur) return; await s.wake(); if (!app.finger && !s.live && !(await micOn())) return; s.choir().catch(() => {});
  clear(); w.setWorld(1); flock(2); aim(); const f = (cur = app.flight = new Flight(app, x)); f.prepare = () => { f.ready = Promise.resolve(); f.parts = []; };
  show(`<div class="top"><div class="lab"><div class="t">${x.title}</div><div class="bar" aria-hidden="true"><i></i></div></div><div class="pts" aria-hidden="true">${SEED}<b>0</b></div><button class="x" aria-label="Leave this training flight">${X}</button></div>`); show(`<div class="low"><div class="turn">Warm up</div><div class="hint">${x.skill}</div></div>`); click(root, '.x', () => f.stop()); app.drive = (dt) => f.tick(dt); w.speed = 6; s.sung = 0;
  const r = await f.start(); cur = null; if (!r) return home(); const v = log(x, r, s.sung); if (then) return then(); for (const b of v.found) await meet(b); trained(x, r, v);
}
const better = (q, a, b) => (q.up ? a - b : b - a) > (q.k === 'acc' ? 0.01 : q.k === 'ran' ? 0.9 : q.k === 'bre' ? 0.3 : 0.01);
function skillRows(only) {
  const u = $('<div class="skills"></div>'); SKILLS.filter((q) => !only || only[q.k] !== undefined).forEach((q) => { const v = skill(q.k), now = only ? only[q.k] : v.now, was = only ? v.now : v.first, f = now === undefined ? 0 : Math.max(0.05, Math.min(1, q.fill(now)));
    const r = $(`<div class="sk"><div><b>${q.name}</b><strong>${now === undefined ? 'Not yet' : q.show(now)}</strong></div><div class="lb"><i style="--a:${f};--u:${f}"></i></div><p>${now === undefined ? 'Fly one training flight and it shows here.' : q.what + '.'}${now !== undefined && was !== undefined && better(q, now, was) ? ` <em>Up from ${q.show(was)}.</em>`.replace('Up from', q.up ? 'Up from' : 'It was') : ''}</p></div>`);
    if (!only) { const b = $(`<button class="soft">Train ${q.name.toLowerCase()}</button>`); const w1 = WARM.filter((x) => x.kind === q.kind); b.onclick = () => warm(w1[(S.songs[w1[0].id]?.n || 0) % w1.length]); r.append(b); } u.append(r); }); return u;
}
// after a training flight: what this one measured, next to where you usually are
function trained(x, r, v) {
  clear(); mark(); cover0(); flock(5); wander(); const m = app.finger ? {} : { acc: r.acc, ...r.skill }; const nx = WARM[(WARM.indexOf(x) + 1) % WARM.length];
  const e = show(`<section class="panel enter"><div class="scroll"><h2>${esc(x.title)}</h2><p style="margin-top:8px">${x.kind} training, done.${app.finger ? ' With a microphone we would measure your voice here.' : ''}</p><div class="here"></div>${winnings({ win: { ...v, suns: 0 } })}<div class="row"><button class="go a" style="background:var(--ink);color:var(--paper)">Next: ${esc(nx.title)}</button><button class="go alt b">Again</button></div><div class="row" style="margin-top:4px">${app.finger ? '' : '<button class="soft l">See every note</button>'}<button class="soft c">Done</button></div></div></section>`);
  if (!app.finger) e.querySelector('.here').append(skillRows(m)); click(e, '.a', () => warm(nx)); click(e, '.b', () => warm(x)); click(e, '.c', () => home()); click(e, '.l', () => lab(app));
}
function youTab(b) {
  const r = S.range || { lo: 55, hi: 72 }, k = kind(r); const ds = Object.keys(S.days).filter((d) => S.days[d].acc.length).sort().slice(-30); const mins = Math.round(S.sung / 60);
  b.append($(`<div><h2>${S.range ? 'You have ' + k[0] : 'Your voice'}</h2>${keys(r)}<div class="ends"><span>${name(r.lo)}</span><span>${((r.hi - r.lo) / 12).toFixed(1)} octaves</span><span>${name(r.hi)}</span></div><div class="nums"><div><b>${run()}</b>days in a row</div><div><b>${mins}</b>minutes sung</div><div><b>${S.records.length}</b>songs flown</div><div><b>${allSuns()}</b>suns</div><div><b>${Object.keys(S.birds).length}</b>birds found</div><div><b>${nf(S.far)}</b>m, best run</div></div><div class="row" style="margin-top:0"><button class="go re" style="background:var(--ink);color:var(--paper)">Measure my range again</button></div></div>`)); click(b, '.re', () => { app.finger = null; s.deaf(); first(false); }); if (checked()) b.prepend($(`<div class="voice">${wheel()}</div>`));
  { const e = $(`<div class="skyrun labc"><div><h2>Voice lab</h2><p>Your pitch line, your harmonics, every note and every jump, in cents.</p><button class="go">Open the lab</button></div></div>`); click(e, '.go', () => lab(app)); b.append(e); }
  b.append($('<h3>In your songs</h3>')); b.append(skillRows());
  b.append($('<h3>How often you were in tune</h3>'));
  if (ds.length < 2) b.append($('<p>Sing on two different days and your line starts here.</p>'));
  else { const v = ds.map((d) => S.days[d].acc.reduce((a, c) => a + c, 0) / S.days[d].acc.length), W = 400, H = 110, X = (i) => 8 + (i / (v.length - 1)) * (W - 16), Y = (a) => H - 14 - a * (H - 26); b.append($(`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="In tune: from ${Math.round(v[0] * 100)} percent to ${Math.round(v[v.length - 1] * 100)} percent"><path d="M8 ${Y(0)}H${W - 8}M8 ${Y(1)}H${W - 8}" stroke="#33163a" stroke-opacity=".3" fill="none"/>${[4, 2, 0, -2, -4].map((o, i) => `<path d="M${v.map((a, j) => X(j).toFixed(1) + ' ' + (Y(a) + o).toFixed(1)).join('L')}" fill="none" stroke="${['#2b5f9e', '#1f9c90', '#fbc740', '#f58a2c', '#e6403f'][i]}" stroke-width="2.6" stroke-linejoin="round"/>`).join('')}</svg>`)); b.append($(`<div class="ends"><span>${Math.round(v[0] * 100)}% at the start</span><span>${Math.round(v[v.length - 1] * 100)}% now</span></div>`)); }
  if (S.firstVoice && S.records.length > 1) { b.append($('<h3>Then and now</h3>')); const t = $('<div><p>Your first song and your latest one, one after the other, as you sang them.</p><div class="row" style="margin-top:12px"><button class="go alt">Play both</button></div></div>'); click(t, '.go', async () => { await s.wake(); await s.pause(); let at = s.ctx.currentTime + 0.1; for (const id of [S.firstVoice, 'r' + S.records.find((x) => x.id)?.id]) { const v = await getVoice(id); if (v) { const sec = Math.min(8, v.pcm.length / v.sr); s.play({ pcm: v.pcm, gain: 1.4 }, at, { sr: v.sr, dur: sec }); at += sec + 0.6; } } }); b.append(t); }
  b.append($('<h3>Name on your sleeves</h3>')); const nm = $(`<label><span class="vh">Name on your record sleeves</span><input maxlength="24" value="${esc(S.name)}" placeholder="A stage name, if you like" style="font:inherit;width:100%;padding:13px;border:2px solid var(--ink);background:#fff;color:var(--ink);border-radius:8px"></label>`); nm.querySelector('input').onchange = (v) => { S.name = v.target.value.trim(); save(); }; b.append(nm);
  b.append($('<h3>Your data</h3>')); const dl = $('<div><p>Your recordings and scores are kept in this browser only. Nobody else can hear them, including us.</p><div class="row" style="margin-top:6px"><button class="soft">Delete everything</button></div></div>'); let sure = 0; click(dl, '.soft', async (v) => { if (!sure) { sure = 1; v.target.textContent = 'Tap again to delete everything for good'; return; } await wipe(); location.reload(); }); b.append(dl);
}
function makeTab(b) { app.maker ||= new Maker(app); app.maker.panel(b); }

// ---------- the front page ----------
function site() {
  const by = (i) => document.getElementById(i); by('start').onclick = by('start2').onclick = () => (S.range && S.records.length ? home() : first(false)); by('nomic').onclick = () => first(true); by('labgo').onclick = () => { enter(); lab(app, { sample: 1 }); };
  addEventListener('hashchange', () => { if (location.hash === '#about' && !cur) { s.stop(0.2); landing(); history.replaceState(0, '', location.pathname); } });
  const sh = by('shelf'); const io = new IntersectionObserver((v) => { if (!v[0].isIntersecting) return; io.disconnect(); SONGS.map((x, i) => [MAP.findIndex((m) => m.songs.includes(x.id)), MAP.find((m) => m.songs.includes(x.id)).songs.indexOf(x.id), x]).sort((a, b) => a[1] - b[1] || a[0] - b[0]).map((x) => x[2]).forEach((x) => { const d = $(`<div class="sl"><b>${esc(x.title)}</b><span>${esc(x.from)}</span></div>`); d.prepend(cover(x)); sh.append(d); }); }, { rootMargin: '600px' }); io.observe(sh);
  const lp = document.querySelector('.lp'); let au = null; document.querySelectorAll('[data-play]').forEach((b) => { const t = b.textContent; b.onclick = () => { const same = au && au.b === b && !au.paused; if (au) { au.pause(); au.b.textContent = au.t; lp.classList.remove('on'); } if (same) return; au = new Audio(b.dataset.play); au.b = b; au.t = t; b.textContent = 'Stop'; lp.classList.add('on'); au.onended = () => { b.textContent = t; lp.classList.remove('on'); }; au.play(); }; });
  const box = by('box'), v = box.querySelector('video'); if (by('film')) by('film').onclick = () => { v.src = v.src || 'https://douzely.com/m/films/choirbird-5.mp4'; box.showModal(); v.play().catch(() => {}); }; box.addEventListener('close', () => v.pause());
  by('mail').onclick = () => { if (ART) return toast(['hello', 'douzely.com'].join('@'), 12000); location.href = 'mailto:' + ['hello', 'douzely.com'].join('@') + '?subject=Choirbird'; };
}

// ---------- start ----------
(async () => {
  await document.fonts.load('40px Caprasimo').catch(() => {}); await document.fonts.load('600 20px "Hanken Grotesk Variable"').catch(() => {});
  Object.assign(app, { train, gains, log, landing, first, fly, warm, home, card, finish, micOn, demoVoice, fingerOn: finger, byId, SONGS, WARM });
  site(); w.warm(); if (q.has('speed')) speed();
  if (ART) try { if (sessionStorage.getItem('cb-mic')) { sessionStorage.removeItem('cb-mic'); toast('Welcome back. Tap “Use my microphone” again.', 9000); } } catch {}
  const back = S.range && S.records.length ? await getVoice('me').catch(() => null) : null;
  if (q.has('test')) { app.manual = q.has('manual'); }
  if (S.range && S.records.length && location.hash !== '#about') {
    home(); if (app.manual) return; requestAnimationFrame(frame);
    const wakeUp = async () => { removeEventListener('pointerdown', wakeUp); await s.wake(); if (back) await s.learn('me', back.pcm, back.sr); s.choir().catch(() => {}); }; addEventListener('pointerdown', wakeUp);
  } else { landing(); if (!app.manual) requestAnimationFrame(frame); }
  if (!ART && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
})();
