/* sample.js : the 15-second example, and who reads it aloud.
   HOW TO PUT A REAL VOICE HERE: see README.md. Until RECORDED is filled in, the phone's own voice reads it and the page says so;
   if the phone has no voice of its own, the words appear in silence and the page says that too. */
(function(root) {
  'use strict';
  /* [ words, from, to ] : seconds in the drawing, not in a sound file. */
  const SAY = {    
fr: [['La photosynthèse, c’est simple.', 0, 2.1], ['Une plante attrape la lumière.', 2.6, 4.6], ['L’antenne collectrice excite le centre réactionnel,', 5.1, 8.3], ['qui réduit un accepteur d’électrons.', 8.65, 11], ['Et voilà, du sucre.', 11.9, 13.4]],
    en: [['Photosynthesis is simple.', 0, 2.1], ['A plant catches light.', 2.6, 4.6], ['The antenna complex excites the reaction centre,', 5.1, 8.3], ['which reduces an electron acceptor.', 8.65, 11], ['And there you go: sugar.', 11.9, 13.4]]  
};
  const AGAIN = {    
fr: ['Je vais raconter comment une plante fabrique ce qu’elle mange, avec de la lumière.', 'Dans les feuilles, il y a un pigment vert, la chlorophylle. C’est elle qui capte la lumière.', 'Des centaines de pigments se passent l’énergie de la lumière, comme un seau d’eau de main en main, jusqu’au bon endroit.', 'La lumière arrache un électron, un grain d’électricité, et une molécule voisine l’attrape.', 'Avec cette énergie, la plante assemble de l’eau et du gaz carbonique. Ça donne du sucre.'],
    en: ['I’ll tell you how a plant makes its own food out of light.', 'Leaves hold a green pigment called chlorophyll. That’s what catches the light.', 'Hundreds of pigments hand the light’s energy along, like a bucket of water from person to person, to the right spot.', 'Light knocks an electron loose, a speck of electricity, and a molecule next door grabs it.', 'With that energy, the plant puts water and carbon dioxide together. That makes sugar.']  
};

  /* A real recording, one file per language. say: the five sentences, again: the five second versions, as [from, to] in seconds of that file.
     Example: fr: { file: 'voix-essai-fr.m4a', say: [[0.2, 2.3], [2.7, 4.5], [5, 8.1], [8.4, 10.8], [11.5, 13]], again: [[15, 20], [21, 27], [28, 35], [36, 42], [43, 49]] } */
  const RECORDED = { fr: null, en: null };

  /* the shape of that voice, for the drawing: always the same */
  const made = {};
  function shape(lang) {
    if (made[lang]) return made[lang];
    let z = 19; const R = () => (z = (z * 16807) % 2147483647) / 2147483647, seconds = 13.6, env = new Float32Array(Math.ceil(seconds * 50)), sil = []; let end = 0;
    for (const [, a, b] of SAY[lang]) {      
if (a > end) sil.push([end, a]); end = b; let u = a;
      while (u < b - .08) { const l = .15 + R() * .1, g = (.95 - .4 * (u - a) / (b - a)) * (.2 + .8 * R()); for (let k = 0; k < l * 50; k++) { const i = Math.floor(u * 50) + k; if (i < env.length) env[i] = Math.max(env[i], g * Math.sin(Math.PI * (k + .5) / (l * 50))) } u += l + (R() < .1 ? .13 : 0) }    
}
    if (end < seconds) sil.push([end, seconds]); return made[lang] = { env, sil, seconds }  
}

  /* ---- reading aloud ---- */
  const synth = () => root.speechSynthesis;
  function voices() { try { return synth().getVoices() } catch (e) { return [] } }
  /* Only a voice that lives in the phone: some browsers offer voices that send the words to a server. */
  /* iPhones and Macs list their joke voices first (Eddy, Grandma, Bubbles) and call every voice the default one: leave those for last. */
  const ODD = /^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Deranged|Eddy|Flo|Fred|Good News|Grandma|Grandpa|Hysterical|Jester|Junior|Kathy|Organ|Pipe Organ|Ralph|Reed|Rocko|Sandy|Shelley|Superstar|Trinoids|Whisper|Wobble|Zarvox)\b/i;
  const mark = v => (ODD.test(v.name || '') ? -10 : 0) + (/premium|enhanced|améliorée|natural/i.test(v.name || '') ? 3 : 0) + (/^(Thomas|Aur[eé]lie|Audrey|Marie|Daniel|Kate|Serena|Samantha)\b/i.test(v.name || '') ? 2 : 0) + (v.default ? 1 : 0);
  function pick(lang) {    
const want = lang === 'fr' ? ['fr-fr', 'fr'] : ['en-gb', 'en-us', 'en'], l = voices().filter(v => v.localService !== false && root.SpeechSynthesisUtterance);
    for (const w of want) { const v = l.filter(v => v.lang.toLowerCase().replace('_', '-').startsWith(w)).map((v, i) => [mark(v), i, v]).sort((a, b) => b[0] - a[0] || a[1] - b[1])[0]; if (v) return v[2] } return null  
}
  try { synth().getVoices(); synth().addEventListener && synth().addEventListener('voiceschanged', () => voices()) } catch (e) { }

  let job = null, audio = null, kept = [];
  /* parts: [{text, from, to, file:[a,b]}]. Calls on.second(second, part index), on.how('voice'|'silent'|'ours'), on.end(). Call it inside a tap. */
  function read(lang, parts, on) {
    stop();
    const me = job = { over: false, raf: 0, timer: 0 }, clock = () => root.performance.now(), pace = t => Math.max(1.1, t.length / 14.5 + .25);
    const finish = () => { if (me.over) return; halt(me); on.end && on.end() };
    const rec = RECORDED[lang], voice = rec ? null : pick(lang);
    /* the words alone, at a reading pace */
    const silent = (first = 0) => {
      on.how && on.how('silent'); let i = first, t0 = clock();
      const step = () => {        
if (me.over) return; const p = parts[i], d = Math.max(p.to - p.from, pace(p.text)) * 1000, k = Math.min(1, (clock() - t0) / d);
        on.second(p.from + (p.to - p.from) * k, i);
        if (clock() - t0 > d + 420) { i++; t0 = clock(); if (i >= parts.length) return finish() }
        me.raf = root.requestAnimationFrame(step)      
}; step()    
};
    if (rec) {
      on.how && on.how('ours'); audio = audio || new root.Audio(); audio.src = rec.file; let i = 0, lead = false;
      const a = parts[0].file[0];
      const step = () => {        
if (me.over) return; const t = audio.currentTime;
        if (!lead && t < a - .3) { try { audio.currentTime = a } catch (e) { } } else lead = true;
        if (lead) {          
while (i < parts.length - 1 && t >= parts[i + 1].file[0]) i++; const p = parts[i], k = Math.max(0, Math.min(1, (t - p.file[0]) / (p.file[1] - p.file[0]))); on.second(p.from + (p.to - p.from) * k, i);
          if (t >= parts[parts.length - 1].file[1] || audio.ended) return finish()        
}
        me.raf = root.requestAnimationFrame(step)      
};
      audio.onerror = () => { if (!me.over) { root.cancelAnimationFrame(me.raf); silent() } };
      try { audio.currentTime = a } catch (e) { }
      const p = audio.play(); if (p && p.catch) p.catch(() => { if (!me.over) { root.cancelAnimationFrame(me.raf); silent() } }); step(); return    
}
    if (!voice) return silent();
    on.how && on.how('voice');
    let i = -1, t0 = 0, frac = 0, rate = 1, live = false; kept = [];
    parts.forEach((p, n) => {      
const u = new root.SpeechSynthesisUtterance(p.text); u.voice = voice; u.lang = voice.lang; u.rate = .98; kept.push(u);   /* kept: some browsers forget a voice nobody holds */
      u.onstart = () => { if (me.over) return; live = true; i = n; t0 = clock(); frac = 0 };
      u.onboundary = e => { if (i === n && e.charIndex) frac = Math.max(frac, e.charIndex / p.text.length) };
      u.onend = () => { if (me.over) return; if (i === n) { rate = Math.max(.5, Math.min(2, (clock() - t0) / 1000 / pace(p.text))); on.second(p.to, n) } if (n === parts.length - 1) finish() };
      u.onerror = e => { if (me.over || e.error === 'canceled' || e.error === 'interrupted') return; clearTimeout(me.timer); root.cancelAnimationFrame(me.raf); try { synth().cancel() } catch (x) { } silent(Math.max(0, n)) }    
});
    try { if (root.navigator.audioSession) root.navigator.audioSession.type = 'playback' } catch (e) { }   /* heard even with the silent switch on */
    const step = () => { if (me.over) return; if (i >= 0) { const p = parts[i], k = Math.min(.96, Math.max(frac, (clock() - t0) / 1000 / pace(p.text) / rate)); on.second(p.from + (p.to - p.from) * k, i) } me.raf = root.requestAnimationFrame(step) };
    const go = () => {      
if (me.over) return; kept.forEach(u => synth().speak(u)); step();
      me.timer = setTimeout(() => { if (!live && !me.over) { root.cancelAnimationFrame(me.raf); kept.forEach(u => { u.onstart = u.onend = u.onerror = null }); try { synth().cancel() } catch (e) { } silent() } }, 2600)    
};
    if (synth().speaking || synth().pending || me.after) { synth().cancel(); me.timer = setTimeout(go, 90) } else go()  
}
  function halt(j) { j.over = true; root.cancelAnimationFrame(j.raf); clearTimeout(j.timer); if (job === j) job = null }
  function stop() { if (job) halt(job); if (audio) audio.pause(); try { if (synth() && (synth().speaking || synth().pending)) synth().cancel() } catch (e) { } }

  const part = (lang, i) => ({ text: SAY[lang][i][0], from: SAY[lang][i][1], to: SAY[lang][i][2], file: RECORDED[lang] && RECORDED[lang].say[i] });
  root.Sample = {    
SAY, AGAIN, RECORDED, shape, stop, pick,
    all: (lang, on) => read(lang, SAY[lang].map((_, i) => part(lang, i)), on),
    one: (lang, i, on) => read(lang, [part(lang, i)], on),
    again: (lang, i, on) => read(lang, [{ ...part(lang, i), text: AGAIN[lang][i], file: RECORDED[lang] && RECORDED[lang].again[i] }], on),
    /* The sentence that lost somebody who touched the glass at second `at` of the drawing: people are late by almost a second. */
    behind(lang, at) { const l = SAY[lang], t = Math.max(.1, at - .9); let k = 0; l.forEach((s, i) => { if (s[1] <= t) k = i }); return k }  
};
})(window);
