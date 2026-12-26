// What a singer trains, measured while you fly. Only things we can really hear: pitch, speed, steadiness, breath, range.
import { S, save, day } from './store.js';
const mid = (a) => a.slice().sort((x, y) => x - y)[a.length >> 1];
export const SKILLS = [
  { k: 'acc', name: 'Pitch', kind: 'Pitch', up: 1, show: (v) => `${Math.round(v * 100)}%`, what: 'of your singing is in tune', fill: (v) => (v - 0.2) / 0.75 },
  { k: 'agi', name: 'Agility', kind: 'Agility', up: 0, show: (v) => `${v.toFixed(2)} s`, what: 'to land on a new note', fill: (v) => (0.75 - v) / 0.65 },
  { k: 'ran', name: 'Range', kind: 'Range', up: 1, show: (v) => `${(v / 12).toFixed(1)} octaves`, what: 'from your lowest note to your highest', fill: (v) => (v - 6) / 26 },
  { k: 'bre', name: 'Breath', kind: 'Breath', up: 1, show: (v) => `${v.toFixed(1)} s`, what: 'is your longest sound on one breath', fill: (v) => v / 16 },
  { k: 'ste', name: 'Steadiness', kind: 'Breath', up: 0, show: (v) => `${Math.round(v * 100)} cents`, what: 'of drift on a long note (100 is one half step)', fill: (v) => (0.7 - v) / 0.62 },
];
// one flight adds to the day; the day keeps the middle value, and the best breath
export function learnt(skill = {}) { const d = day(), k = (d.k ||= {}); if (skill.agi !== undefined) (k.agi ||= []).push(+skill.agi.toFixed(3)); if (skill.ste !== undefined) (k.ste ||= []).push(+skill.ste.toFixed(3)); if (skill.bre) k.bre = Math.max(k.bre || 0, +skill.bre.toFixed(1)); save(); }
const of = (d, k) => { const x = S.days[d]; if (k === 'acc') return x.acc?.length ? x.acc.reduce((a, b) => a + b, 0) / x.acc.length : undefined; const v = x.k?.[k]; return Array.isArray(v) ? (v.length ? mid(v) : undefined) : v; };
// where you are now (the last five days you sang) and where you began
export function skill(k) {
  if (k === 'ran') return S.range ? { now: S.range.hi - S.range.lo, first: S.range.first ? S.range.first.hi - S.range.first.lo : undefined, n: 1 } : {};
  const v = Object.keys(S.days).sort().map((d) => of(d, k)).filter((x) => x !== undefined); if (!v.length) return {}; const l = v.slice(-5); return { now: k === 'bre' ? Math.max(...v) : mid(l), first: v.length > 1 ? v[0] : undefined, n: v.length };
}
