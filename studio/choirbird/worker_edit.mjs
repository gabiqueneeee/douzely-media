export const edits = [
 ["'tricard','pardon'];", "'tricard','pardon','choirbird'];"],
 ["mp4: 'video/mp4', vtt", "mp4: 'video/mp4', mp3: 'audio/mpeg', woff2: 'font/woff2', vtt"],
 ["try { g = await fetch(STORE + '/sites/' + slug + path, { method: request.method, cf:", "const part = path.endsWith('.mp3') && request.headers.get('range');\n      try { g = await fetch(STORE + '/sites/' + slug + path, { method: request.method, headers: part ? { range: part } : {}, cf:"],
 ["if (g && g.status === 200) return new Response(g.body, { status: 200, headers: { 'content-type': kind,", "if (g && (g.status === 200 || (part && g.status === 206))) return new Response(g.body, { status: g.status, headers: { ...(g.status === 206 ? { 'content-range': g.headers.get('content-range') } : {}), ...(path.endsWith('.mp3') ? { 'accept-ranges': 'bytes' } : {}), 'content-type': kind,"],
 ["...(slug === 'pardon' ? { 'permissions-policy'", "...(slug === 'pardon' || slug === 'choirbird' ? { 'permissions-policy'"],
];
export const apply = (t) => { for (const [a, b] of edits) { if (t.split(a).length !== 2) throw new Error('not once: ' + a); t = t.replace(a, () => b); } return t; };
