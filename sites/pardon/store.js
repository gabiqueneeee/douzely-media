/* store.js : everything that is kept, on this phone only (IndexedDB). Never touches the page.
   Sound lies in pieces of one second under [of, n], `of` being the id of a take, a try or a said. */
(function(root){
'use strict';
const NAME='pardon',RATE=16000,HZ=50,ROWS=['talk','take', 'tap','moment','try','said','person','heard'], ALL=[...ROWS,'sound','spare'];
const LINK={take:'talk',tap:'take',moment:'take',try:'moment', said:'take',heard:'take'},SPARE=2<<20,PIECES=3, SECOND=33000;
let base=null;
const fail=(m,detail)=>Object.assign(new Error(m),{detail});
const ask=r=>new Promise((ok,no)=>{r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)});

function open(){
  return base||(base=new Promise((ok,no)=>{
    let q;try{if(!root.indexedDB)throw 0;q=root.indexedDB.open(NAME,1)}catch(e){return no(fail('refused'))}
    q.onupgradeneeded=()=>{const d=q.result;
      for(const n of ROWS){const s=d.createObjectStore(n,{keyPath:n==='heard'?['person', 'take']:'id'});if(LINK[n])s.createIndex('up',LINK[n])}
      d.createObjectStore('sound',{keyPath:['of','n']});d.createObjectStore('spare')};
    q.onsuccess=()=>{const d=q.result;d.onclose=()=>{base=null};d.onversionchange=()=>{d.close();base=null};ok(d)};
    q.onerror=()=>no(fail('refused',q.error&&q.error.name));q.onblocked=()=>{};
  }).catch(e=>{base=null;throw e}))}

/* One transaction: all of it or nothing. iPhones sometimes drop the connection while the page sleeps: open again, once or twice. */
async function tx(names,mode,work,strict){
  for(let go=0;;go++){
    let t;
    try{
      const d=await open();t=strict?d.transaction(names,mode,{durability:'strict'}):d.transaction(names,mode);
      const end=new Promise((ok,no)=>{t.oncomplete=()=>ok();t.onabort=()=>no(t.error||fail('aborted')); t.onerror=()=>{}});end.catch(()=>{});
      let out;try{out=await work(n=>t.objectStore(n))}catch(e){try{t.abort()}catch(_){}
        if(t.error)throw t.error;throw e}
      await end;return out;
    }catch(e){
      const n=e&&e.name;
      if(n==='QuotaExceededError'||(n==='UnknownError'&&go>1))throw fail('full',n);
      if(go<2 && (n==='InvalidStateError' || n==='UnknownError' || n==='TransactionInactiveError' || e.message==='aborted')){if(n!=='UnknownError' || go)base=null; await new Promise(r=>setTimeout(r,60*(go+1)));continue}
      throw e}}}

let last=0;const tick=()=>last=Math.max(Date.now(),last+1);
const newId=is=>is+'-'+tick().toString(36)+'-'+Math.random().toString(36).slice(2, 8),kind=id=>String(id).split('-')[0];
const key=name=>String(name||'').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[\u2019']/g,"'").replace(/\s+/g,' ').trim();
const get=id=>tx([kind(id)],'readonly',s=>ask(s(kind(id)).get(id)));
const under=(s,n,id)=>ask(s(n).index('up').getAll(id));
const pieces=of=>IDBKeyRange.bound([of,0],[of,Infinity]);
const holds={take:1,try:1,said:1};

/* New row: {is:'talk'|'take'|'try'|'said'|'person', ...}. Known row: {id, ...what changes}. Gives the whole row. */
const BLANK={talk:()=>({title:'',lang:'fr'}),take:()=>({kind:'live'}), try:()=>({person:null,answer:null,first:false}), said:()=>({person:null}),person:()=>({name:''})};
async function save(o){
  const is=o.is||kind(o.id);if(!BLANK[is])throw fail('unknown',is);
  if(is==='person'&&o.name)o={...o,key:key(o.name)};
  if(is!=='person'&&o.person&&kind(o.person)!=='person')o={...o,person:(await person(o.person)||{id:null}).id};
  const up=LINK[is],names=[...new Set([is,...(up&&o[up]?[up]:[])])];
  return tx(names,'readwrite',async s=>{
    let row=o.id?await ask(s(is).get(o.id)):null;
    if(o.id&&!row)throw fail('gone',o.id);
    if(!row){if(up&&!(o[up]&&await ask(s(up).get(o[up]))))throw fail('gone',o[up]||up);
      row={id:newId(is),made:tick(),...BLANK[is]()}; if(holds[is])Object.assign(row,{seconds:0,env:null, pauses:[],breaths:[],done:false})}
    row={...row,...o};for(const k of ['is','takes','moments','tries',...(is==='take'?['said']:[])])delete row[k];
    if(row.env instanceof Float32Array)row.env=Uint8Array.from(row.env,v=>Math.round(v*250));   /* a row given out by Store may come back */
    await ask(s(is).put(row));return row})}

async function person(who){
  if(!who)return null;if(typeof who==='object')return who;
  if(kind(who)==='person'){const p=await get(who).catch(()=>null);if(p)return p}
  const k=key(who);if(!k)return null;
  const all=await tx(['person'],'readonly',s=>ask(s('person').getAll()));
  return all.find(p=>p.key===k)||save({is:'person',name:String(who).trim()})}

/* ---- sound ---- */
/* Refuses to write under a row that was deleted, so that nothing can be left behind. */
const put=(of,n,pos,pcm,db,strict)=>tx([kind(of),'sound'],'readwrite',async s=>{
  if(await ask(s(kind(of)).getKey(of))===undefined)throw fail('gone',of);
  await ask(s('sound').put({of,n,pos,pcm,db}))},strict);
const tail=of=>tx(['sound'],'readonly',async s=>{const c=await ask(s('sound').openCursor(pieces(of),'prev'));
  return c?{n:c.value.n+1,pos:c.value.pos+c.value.pcm.length}:{n:0,pos:0}});

/* The samples between two seconds. Never read more than you need: 32 kB a second. */
async function sound(of,from=0,to=Infinity){
  const a=Math.max(0,Math.round(from*RATE)),z=to===Infinity?Infinity:Math.round(to*RATE),got=[];let n=Math.floor(a/RATE),end=a;
  for(;;){
    const need=z===Infinity?60:Math.max(1,Math.min(60,Math.ceil((z-end)/RATE)+1));
    const l=await tx(['sound'],'readonly',s=>ask(s('sound').getAll(IDBKeyRange.bound([of,n],[of,n+need-1]))));
    for(const c of l){const e=c.pos+c.pcm.length;if(e>a&&c.pos<z)got.push(c);end=e}
    n+=need;if(l.length<need||end>=z)break}
  if(!got.length)return new Int16Array(0);
  const L=got[got.length-1],stop=Math.min(z,L.pos+L.pcm.length),o=new Int16Array(Math.max(0,stop-a));
  for(const c of got){const x=Math.max(a,c.pos),y=Math.min(stop,c.pos+c.pcm.length); if(y>x)o.set(c.pcm.subarray(x-c.pos,y-c.pos),x-a)}
  return o}

/* The recording is over: loudness, pauses and moments are worked out once and kept. Also mends a talk that was cut by a crash. */
async function finish(of,known){
  let dbs=known,samples=0;const loud=root.Find.loudness();
  if(!dbs){
    const parts=[];let n=0;
    for(;;){const l=await tx(['sound'],'readonly',s=>ask(s('sound').getAll(IDBKeyRange.bound([of,n],[of,n+29]))));
      for(const c of l){parts.push(c.db);samples=c.pos+c.pcm.length;loud.push(c.pcm)}n+=30;if(l.length<30)break}
    const all=new Uint8Array(parts.reduce((s,p)=>s+p.length,0));let o=0;for(const p of parts){all.set(p,o);o+=p.length}
    dbs={db:all,samples,loud:loud.value,peak:loud.peak}}
  const env=Float32Array.from(dbs.db,v=>v/2-100),L=env.length?root.Find.level01(env):[];
  const row=await save({id:of,seconds:dbs.samples/RATE,env:Uint8Array.from(L, v=>Math.round(v*250)),pauses:root.Find.pauses(env), breaths:root.Find.breaths(env),loud:dbs.loud,peak:dbs.peak, done:true});
  if(kind(of)==='take')await settle(of);
  return shown(row)}

/* Rows go out with env as the drawing wants it: 0..1, 50 a second. */
const shown=r=>r&&'env' in r?{...r,env:Float32Array.from(r.env||[],v=>v/250)}:r;

/* Recordings that were never finished: a crash, an empty battery, a closed tab. Mended here, and given back to be offered again. */
async function lost(){
  let busy=[];try{busy=(await root.navigator.locks.query()).held.map(l=>l.name)}catch(e){}
  if(root.Ear&&root.Ear.id)busy.push('pardon:'+root.Ear.id);
  const rows=await tx(['take','try','said'],'readonly',async s=>{const o=[];for(const n of ['take','try','said'])for(const r of await ask(s(n).getAll()))if(!r.done)o.push(r);return o}),out=[];
  for(const r of rows){if(busy.includes('pardon:'+r.id))continue;
    const t=await tail(r.id);if(t.pos<RATE/2){await wipe(r.id);if(r.talk&&!(await tx(['take'],'readonly',s=>under(s,'take',r.talk))).length)await wipe(r.talk)}else out.push(await finish(r.id))}
  return out.sort((a,b)=>b.made-a.made)}

/* ---- taps and moments ---- */
async function tap(take,at,who){
  const p=await person(who),row={id:newId('tap'),take,person:p&&p.id, at:Math.max(0,+at||0),made:tick(),moment:null};
  await tx(['take','tap','heard'],'readwrite',async s=>{
    if(!await ask(s('take').getKey(take)))throw fail('gone',take);
    await ask(s('tap').put(row));if(p)await ask(s('heard').put({person:p.id,take}))});
  return row}
const heard=async(who,take)=>{const p=await person(who);if(!p)return null;await tx(['heard'],'readwrite',s=>ask(s('heard').put({person:p.id,take})));return p};

const order=l=>l.sort((a,b)=>b.taps.length-a.taps.length||a.from-b.from);
/* Pure. Old moments, moments made of the new taps -> which moments there are now. Only a new tap can bring two old moments together. */
function weave(old,clips){
  const out=old.map(m=>({...m,ids:[m.id]})),near=(a,b)=>a.from-b.to<2&&b.from-a.to<2;
  for(const c of clips){
    const hit=out.filter(m=>near(m,c)).sort((a,b)=>Math.abs(a.from-c.from)-Math.abs(b.from-c.from));
    if(!hit.length){out.push({...c,ids:[]});continue}
    const m=hit[0];m.taps=[...m.taps,...c.taps];m.touched=true;
    for(const h of [c,...hit.slice(1)]){const f=Math.min(m.from,h.from),t=Math.max(m.to,h.to);
      if(t-f>30)continue;m.from=f;m.to=t;if(h!==c){m.ids.push(...h.ids); m.taps=[...m.taps,...h.taps];out.splice(out.indexOf(h), 1)}}}
  return out}
/* Turns the taps of a finished take into moments. Safe to call as often as you like. */
async function settle(take){
  return tx(['take','tap','moment','try'],'readwrite',async s=>{
    const T=await ask(s('take').get(take));if(!T)throw fail('gone',take);
    const old=await under(s,'moment',take),taps=await under(s,'tap',take),fresh=taps.filter(t=>!t.moment);
    if(!T.done||!fresh.length)return order(old);
    const list=T.breaths||T.pauses,now=weave(old,root.Find.moments(fresh,list,T.seconds)),res=[];
    for(const m of now){
      const {ids,touched,...r}=m;if(!r.id)Object.assign(r,{id:newId('moment'),take,back:0,made:tick()});
      if(touched||!ids.length){
        for(const d of ids.slice(1)){for(const y of await under(s,'try',d))await ask(s('try').put({...y,moment:r.id}));await ask(s('moment').delete(d))}
        for(const t of taps)if(r.taps.includes(t.id)&&t.moment!==r.id)await ask(s('tap').put({...t,moment:r.id}));
        r.level=1;await ask(s('moment').put(r))}
      res.push(r)}
    return order(res)})}

/* The rules of the mist. History in, level out: 1 lost, .5 thinned, 0 clear. Silence changes nothing. */
function rule(taps,tries){
  const ev=[...taps.map(t=>[t.made,()=>1]),...tries.filter(t=>t.answer).map(t=>[t.answered, l=>t.answer!=='clear'?1:t.first?0:Math.min(l,.5)])];
  return ev.sort((a,b)=>a[0]-b[0]).reduce((l,e)=>e[1](l),1)}
const history=async(s,id)=>{const m=await ask(s('moment').get(id));if(!m)throw fail('gone',id);return[m,(await under(s,'tap',m.take)).filter(t=>t.moment===id),await under(s,'try',id)]};
const level=id=>tx(['moment','tap','try'],'readonly',async s=>{const [,a,b]=await history(s,id);return rule(a,b)});

/* true: never heard this talk. false: has. null: no name, ask "première fois ?". */
async function isNew(name,talk){
  if(name&&typeof name==='object')name=name.name;
  const k=kind(name)==='person'?null:key(name);if(k==='')return null;
  return tx(['person','take','heard','moment','try'],'readonly',async s=>{
    const p=k===null?{id:name}:(await ask(s('person').getAll())).find(p=>p.key===k);if(!p)return true;
    for(const t of await under(s,'take',talk)){
      if(await ask(s('heard').get([p.id,t.id])))return false;
      for(const m of await under(s,'moment',t.id))if((await under(s,'try',m.id)).some(y=>y.person===p.id&&y.answer))return false}
    return true})}

/* The listener has spoken about the last try of this moment. `first` only when there is no name. */
async function answer(moment,who,yes,first){
  const m=await get(moment);if(!m)throw fail('gone',moment);
  const T=await get(m.take),p=await person(who);
  if(p)first=await isNew(p,T.talk);
  return tx(['moment','tap','try'],'readwrite',async s=>{
    const [r,taps,tries]=await history(s,moment),t=tries.filter(t=>t.done&&t.seconds>0).sort((a,b)=>a.made-b.made).pop();
    if(!t)throw fail('no try',moment);
    if(t.answer&&p&&t.person===p.id)first=t.first;       /* changed their mind about the same try */
    Object.assign(t,{person:p&&p.id,answer:yes?'clear':'notyet',first:!!first,answered:tick()});await ask(s('try').put(t));
    r.level=rule(taps,tries);await ask(s('moment').put(r));return{level:r.level,first:t.first,moment:r,try:shown(t)}})}

/* "Un peu plus tôt": one pause back, twice at most. */
const earlier=id=>tx(['moment','take'],'readwrite',async s=>{const m=await ask(s('moment').get(id));if(!m)throw fail('gone',id);
  if((m.back||0)>=2||m.from<=.05)return m;const T=await ask(s('take').get(m.take));
  const r={...m,from:root.Find.earlier(m,T.breaths||T.pauses).from,back:(m.back||0)+1};await ask(s('moment').put(r));return r});

/* ---- reading ---- */
const tries=async id=>(await tx(['try'],'readonly',s=>under(s,'try',id))).sort((a,b)=>a.made-b.made).map(shown);
async function talk(id){
  const t=await get(id);if(!t)return null;
  const takes=await tx(['take'],'readonly',s=>under(s,'take',id));for(const k of takes)if(k.done)await settle(k.id);
  return tx(['take','moment','try','said'],'readonly',async s=>{
    t.takes=[];for(const k of (await under(s,'take',id)).sort((a,b)=>a.made-b.made)){
      const r=shown(k);r.said=(await under(s,'said',k.id)).map(shown);r.moments=order(await under(s,'moment',k.id));
      for(const m of r.moments)m.tries=(await under(s,'try',m.id)).sort((a,b)=>a.made-b.made).map(shown);
      t.takes.push(r)}
    return t})}
async function talks(){
  const l=await tx(['talk'],'readonly',s=>ask(s('talk').getAll())),o=[];
  for(const t of l.sort((a,b)=>b.made-a.made))o.push(await talk(t.id));return o}

/* ---- deleting ---- */
/* Give any id: a talk, a take, a moment, a try, a said. It goes with everything that hangs from it, in one piece, and names nobody needs any more go too. */
async function wipe(id){
  if(root.Ear&&root.Ear.id&&root.Ear.id===id)throw fail('recording',id);
  if(root.Play)root.Play.stop();
  await tx([...ROWS,'sound'],'readwrite',async s=>{
    const drop=async(n,x)=>{
      const below={talk:['take'],take:['tap','moment','said'],moment:['try']}[n]||[];
      for(const b of below)for(const r of await under(s,b,x)){if(root.Ear&&root.Ear.id===r.id)throw fail('recording',r.id);await drop(b,r.id)}
      if(n==='take')for(const h of await under(s,'heard',x))await ask(s('heard').delete([h.person,h.take]));
      if(n==='moment')for(const t of await ask(s('tap').getAll()))if(t.moment===x)await ask(s('tap').delete(t.id));
      if(holds[n])await ask(s('sound').delete(pieces(x)));
      await ask(s(n).delete(x))};
    await drop(kind(id),id);
    const used=new Set();for(const n of ['tap','try','said','heard','take'])for(const r of await ask(s(n).getAll()))if(r.person)used.add(r.person);
    for(const p of await ask(s('person').getAll()))if(!used.has(p.id))await ask(s('person').delete(p.id));
  },true)}
/* How many rows are left in each drawer: for the tests, and to prove a deletion. */
const count=()=>tx(ALL,'readonly',async s=>{const o={};for(const n of ALL)o[n]=await ask(s(n).count());return o});

/* ---- room ---- */
const bytes=n=>{const b=new Uint8Array(n);for(let i=0;i<n;i+=65536)root.crypto.getRandomValues(b.subarray(i,Math.min(n,i+65536)));return b};
/* Ask BEFORE recording. need: how many seconds you would like to be sure of (20 minutes at most).
   Browsers no longer tell the truth about free space (Chrome answers 10 GB whatever happens), so this really writes that much, then takes it back.
   Three pieces of two megabytes stay as a reserve: three minutes of talk. When the phone is full they are given up one by one,
   so that nobody is stopped in the middle of a sentence and the last words can always be saved. */
async function room(need=180){
  const o={ok:false,why:null,seconds:0,stays:false};need=Math.max(1,Math.min(1200,need));let kept=0,n=0;
  const add=k=>tx(['spare'],'readwrite',s=>ask(s('spare').put(bytes(SPARE),k)));
  try{
    const have=await tx(['spare'],'readonly',s=>ask(s('spare').getAllKeys()));
    if(have.some(k=>k>PIECES))await clearTrial();
    for(let k=1;k<=PIECES;k++){if(!have.includes(k))await add(k);kept++}
    if((await tx(['spare'],'readonly',s=>ask(s('spare').count(1))))!==1)throw fail('refused');
    for(;(kept+n)*SPARE/SECOND<need;n++)await add(PIECES+1+n);
    o.ok=true;
  }catch(e){o.why=e.message==='full'?'full':'refused';o.detail=e.detail||e.name}
  if(n)await clearTrial().catch(()=>{});
  o.seconds=Math.floor((kept+n)*SPARE/SECOND);if(o.why==='full'&&o.seconds>=need)o.seconds=Math.floor(need*.9);
  try{o.stays=await root.navigator.storage.persisted()}catch(e){}
  if(!o.stays)try{o.stays=root.matchMedia('(display-mode: standalone)').matches}catch(e){}
  return o}
const clearTrial=()=>tx(['spare'],'readwrite',s=>ask(s('spare').delete(IDBKeyRange.lowerBound(PIECES, true))));
/* Gives up one piece of the reserve. Tells how many are left, or -1 if there was none. */
const release=()=>tx(['spare'],'readwrite',async s=>{const k=(await ask(s('spare').getAllKeys())).pop();if(k===undefined)return -1;await ask(s('spare').delete(k));return ask(s('spare').count())});
const persist=async()=>{try{return await root.navigator.storage.persisted()||await root.navigator.storage.persist()}catch(e){return false}};

/* One WAV of a whole recording. Give a talk (its last take), or a take, a try, a said. Put together minute by minute. */
async function exportFile(id){
  if(kind(id)==='talk'){const l=await tx(['take'],'readonly',s=>under(s,'take',id)), t=l.filter(t=>t.seconds>0).sort((a,b)=>a.made-b.made).pop(); if(!t)throw fail('empty',id);id=t.id}
  const row=await get(id);if(!row)throw fail('gone',id);const parts=[];let n=0;
  for(let a=0;a<row.seconds;a+=30){const h=Math.min(a,.1),p=await sound(id,a-h,a+30.1);root.Play.lift(p,root.Play.gain(row));
    const q=p.subarray(Math.round(h*RATE),Math.round((h+30)*RATE));if(!q.length)break;parts.push(new Blob([q]));n+=q.length}
  if(!n)throw fail('empty',id);
  return new Blob([root.Find.header(n),...parts],{type:'audio/wav'})}

root.Store={open,save,talks,talk,person,tap,heard, settle,answer,level,isNew,earlier,wipe,lost,room, persist,export:exportFile,
  tries,put,tail,sound,finish,release,count,get:async id=>shown(await get(id)),rule,weave,key,kind};
})(typeof window==='undefined'?globalThis:window);
