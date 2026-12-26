// Everything about you stays in this browser. Nothing here is sent anywhere.
const K = 'choirbird-1'; let mem = null;
export const S = { range: null, days: {}, songs: {}, records: [], sung: 0, best: null, made: 0, name: '' };
try { Object.assign(S, JSON.parse(localStorage.getItem(K) || '{}')); } catch {}
export const save = () => { try { localStorage.setItem(K, JSON.stringify(S)); } catch {} };
export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export function day(peek) { const k = today(); return peek ? S.days[k] || {} : (S.days[k] ||= { s: 0, n: 0, acc: [] }); }
// Two rest days a week never break a run: voices need them.
export function run() { let n = 0, rest = 0; const d = new Date(); if (!S.days[today(d)]) d.setDate(d.getDate() - 1); for (let i = 0; i < 400; i++) { if (S.days[today(d)]?.n) { n++; } else { rest++; if (rest > 2) break; } if (i % 7 === 6) rest = 0; d.setDate(d.getDate() - 1); } return n; }
const db = () => new Promise((a, b) => { if (mem) return a(null); try { const q = indexedDB.open('choirbird', 1); q.onupgradeneeded = () => q.result.createObjectStore('voice'); q.onsuccess = () => a(q.result); q.onerror = () => { mem = {}; a(null); }; } catch { mem = {}; a(null); } });
export async function putVoice(k, pcm, sr) { const v = { sr, d: Int16Array.from(pcm, (x) => Math.max(-1, Math.min(1, x)) * 32767) }; const d = await db(); if (!d) { mem[k] = v; return; } await new Promise((a) => { const t = d.transaction('voice', 'readwrite'); t.objectStore('voice').put(v, k); t.oncomplete = t.onerror = t.onabort = a; }); d.close(); }
export async function getVoice(k) { const d = await db(); let v; if (!d) v = mem[k]; else { v = await new Promise((a) => { const q = d.transaction('voice').objectStore('voice').get(k); q.onsuccess = () => a(q.result); q.onerror = () => a(null); }); d.close(); } return v ? { sr: v.sr, pcm: Float32Array.from(v.d, (x) => x / 32767) } : null; }
// anything else worth keeping next to a recording, and a way to let old recordings go
export async function putAny(k, v) { const d = await db(); if (!d) { mem[k] = v; return; } await new Promise((a) => { const t = d.transaction('voice', 'readwrite'); t.objectStore('voice').put(v, k); t.oncomplete = t.onerror = t.onabort = a; }); d.close(); }
export async function getAny(k) { const d = await db(); if (!d) return mem[k]; const v = await new Promise((a) => { const q = d.transaction('voice').objectStore('voice').get(k); q.onsuccess = () => a(q.result); q.onerror = () => a(null); }); d.close(); return v; }
export async function drop(ks) { const d = await db(); if (!d) { ks.forEach((k) => delete mem[k]); return; } await new Promise((a) => { const t = d.transaction('voice', 'readwrite'); ks.forEach((k) => t.objectStore('voice').delete(k)); t.oncomplete = t.onerror = t.onabort = a; }); d.close(); }
export async function wipe() { try { localStorage.removeItem(K); indexedDB.deleteDatabase('choirbird'); } catch {} mem = mem ? {} : null; }
