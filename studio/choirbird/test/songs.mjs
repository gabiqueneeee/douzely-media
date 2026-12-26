import {SONGS} from '../src/songs.js'; import {parseSong,voicing,score} from '../src/choir.js';
for(const s of SONGS){const p=parseSong(s);const pl=p.phrases.map(h=>h.length).join(',');const v=voicing(p);const clash=[];
 for(const n of p.mel){const c=p.ch.find(c=>n.b>=c.b-1e-6&&n.b<c.b+c.l-1e-6);if(n.l>=1.5&&c&&!c.pcs.includes(n.m%12))clash.push(n.b)}
 console.log(s.id.padEnd(13),'beats',p.beats,'chords',p.chordBeats,p.beats===p.chordBeats?'ok':'<<<<','range',p.high-p.low,'sec',(p.beats*60/s.bpm).toFixed(0),'phr',pl,'long notes off chord',clash.join(' '))}
