// Seeds, levels, suns, birds and small goals. No chance anywhere: you can always see how to get something.
import { S, save, day, today } from './store.js';
import { BIRDS, RIBBONS, birdById } from './flock.js';
import { MAP, placeOf } from './map.js';
export const at = (l) => Math.round((220 * Math.pow(l - 1, 1.6)) / 10) * 10; // seeds needed for a level
export const levelOf = (p) => { let l = 1; while (at(l + 1) <= p) l++; return l; };
const RANKS = [[1, 'Egg'], [2, 'Hatchling'], [3, 'Fledgling'], [4, 'Chirper'], [5, 'Songbird'], [7, 'Soloist'], [9, 'Section leader'], [12, 'Choir leader'], [15, 'Conductor'], [20, 'Maestro']];
export const rank = (l) => RANKS.filter((r) => l >= r[0]).pop()[1];
export const suns = (id) => { const r = S.songs[id]; return r?.n ? 1 + (r.best >= 0.65) + (r.best >= 0.85) : 0; };
export const allSuns = () => MAP.flatMap((p) => p.songs).reduce((a, id) => a + suns(id), 0);
export const isOpen = (id) => { const p = placeOf[id]; return !p || S.songs[id]?.n > 0 || allSuns() >= p.need; };
export const has = (id) => !!S.birds[id];
export const lead = () => birdById[has(S.lead) ? S.lead : 'hum'];
// who flies with you: the ones you chose, then the others you have found, then plain young birds
export function company(n, plain) { const l = lead().id, own = Object.keys(S.birds).filter((b) => birdById[b] && b !== l), mine = S.flock.filter((b) => own.includes(b)); return [...mine, ...own.filter((b) => !mine.includes(b))].map((b) => birdById[b]).concat(plain).slice(0, n); }
export const ribbon = () => { const r = RIBBONS[S.rib] || RIBBONS[0]; return r.level <= levelOf(S.pts) ? r : RIBBONS[0]; };

// ---------- small goals, three a day ----------
const GOALS = [
  { k: 'song', n: 1, t: 'Fly a whole song' }, { k: 'perfect', n: 20, t: 'Hit 20 perfect notes' }, { k: 'ribbon', n: 1, t: 'Fill all five stripes of your ribbon' },
  { k: 'run', n: 1, t: 'Fly today’s Sky Run' }, { k: 'rings', n: 25, t: 'Fly through 25 rings' }, { k: 'seeds', n: 40, t: 'Catch 40 seeds in Sky Run' },
  { k: 'warm', n: 1, t: 'Finish a warm-up' }, { k: 'acc', n: 75, t: 'Fly a song 75% in tune', u: '%' }, { k: 'secs', n: 240, t: 'Sing for four minutes', d: 60 },
];
export function goals() { let h = 0; for (const c of today()) h = (h * 31 + c.charCodeAt(0)) >>> 0; const g = GOALS, a = h % 3, b = (h >>> 5) % 3, c = (h >>> 9) % 3; const d = day(true); return [g[a], g[3 + b], g[6 + c]].map((x) => ({ ...x, v: Math.min(x.n, Math.floor((d.g || {})[x.k] || 0)), done: ((d.g || {})[x.k] || 0) >= x.n })); }
// tell the day what happened; big means: keep the highest instead of adding up
export function note(k, v = 1, big = false) { const d = day(), g = (d.g ||= {}); const before = goals(); g[k] = big ? Math.max(g[k] || 0, v) : (g[k] || 0) + v; const now = goals().filter((x, i) => x.done && !before[i].done); now.forEach(() => (S.pts += 60)); save(); return now; }

// ---------- birds ----------
const flown = () => Object.keys(S.days).filter((d) => S.days[d].n > 0).length;
const FOUND = {
  ribbon: () => S.full > 0, gold: () => Object.values(S.songs).some((r) => r.gold), run: () => S.far >= 1000, week: () => flown() >= 7,
  range: () => S.range?.first && (S.range.first.lo - S.range.lo) + (S.range.hi - S.range.first.hi) >= 2, hour: () => S.sung >= 3600, loop: () => S.nest >= 3,
};
export function look() { const out = []; for (const b of BIRDS) if (!S.birds[b.id] && (b.id === 'hum' || S.songs[b.id]?.n > 0 || (FOUND[b.id] && FOUND[b.id]()))) { S.birds[b.id] = today(); if (b.id !== 'hum') { out.push(b); if (S.flock.length < 7) S.flock.push(b.id); } } if (out.length) save(); return out; }
// how close you are to a bird you have not found yet
export const near = (id) => ({ run: () => `${Math.round(S.far)} of 1,000 m`, week: () => `${Math.min(7, flown())} of 7 days`, hour: () => `${Math.floor(S.sung / 60)} of 60 minutes`, loop: () => `${S.nest} of 3 birds` })[id]?.() || '';

// people who flew before there was any of this keep everything they earned
export function begin() {
  if (S.pts === undefined) S.pts = S.records.reduce((a, r) => a + 120 + Math.round(200 * r.acc), 0);
  S.birds ||= {}; S.flock ||= []; S.lead ||= 'hum'; S.rib ||= 0; S.far ||= 0; S.full ||= 0; S.nest ||= 0; look(); save();
}
begin();
