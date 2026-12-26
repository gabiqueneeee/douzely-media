"""new price words and pictures in cut2.json, new voice for scene 7 (kept inside the old length)"""
import json,re,sys,subprocess,wave,numpy as np
sys.path.insert(0,'/home/claude/biz/tools');import halve
F='/home/claude/biz/films/'
SAY={'bestbits':"The first three clips are free. After that, twelve clips a month cost two hundred and forty U.S. dollars.",'fivedaysite':"The price is four thousand, nine hundred Hong Kong dollars. You pay half at the start, and half only when the site is live.",'hamperdesk':"We set it up with your own gifts and prices. For our first two shops, the set-up and one full season cost four thousand, nine hundred Hong Kong dollars.",'mendmyapp':"The check is free. A diagnosis costs sixty U.S. dollars. One repair costs four hundred and twenty-five.",'squadbook':"We set it up with your classes and your prices. The first two academies pay three thousand Hong Kong dollars, then four hundred and fifty a month.",
'biendit':"The test is free. We check and rewrite your ten most important product pages for three hundred U.S. dollars.",'flatquote':"We set it up for your studio, with your prices and your logo. From four thousand Hong Kong dollars, for the first two studios.",'lightershop':"The clean-up has one fixed price: four hundred and fifty U.S. dollars for the first three shops.",'opendaykit':"We build your school's own copy in three weeks. The first two schools pay four thousand Hong Kong dollars, once.",'secondorder':"We set it all up in your own email tool. You pay once, three hundred U.S. dollars, and everything belongs to you.",'visitornotes':"Four notes cost seven hundred and fifty Hong Kong dollars. That includes the check by a native reader."}
ORD=[list(SAY)[:5],list(SAY)[5:]]
r=json.load(open(sys.argv[1]));r=r.get('structuredContent',r);link={g['generation_id']:g['download_url'] for g in r['generation_links']};W={m['generation_id']:[w for w in m['words'] if w.get('type','word')=='word' and any(c.isalnum() for c in w['text'])] for m in r['media']}
wavs=lambda p:(lambda w:w.getnframes()/w.getframerate())(wave.open(p))
for g in r['generations']:
    names=ORD[0] if g['prompt'].startswith('The first three') else ORD[1]; subprocess.check_call(['curl','-sSL','-o','/tmp/n.mp3',link[g['id']]]);subprocess.check_call(['ffmpeg','-y','-v','error','-i','/tmp/n.mp3','-ac','1','-ar','24000','/tmp/n.wav'])
    a=np.frombuffer(wave.open('/tmp/n.wav').readframes(10**9),np.int16).astype(float)/32768;w=W[g['id']];k=0;print(len(w),'words')
    for s in names:
        c=len([x for x in SAY[s].split() if any(q.isalnum() for q in x)]);t0=w[k]['start'];t1=w[k+c-1]['end'];prev=w[k-1]['end'] if k else 0;nx=w[k+c]['start'] if k+c<len(w) else len(a)/24000;k+=c
        x0,x1=max(prev,t0-.06),min(nx-.02,t1+.14);z=a[int(x0*24000):int(x1*24000)].copy();z[:200]*=np.linspace(0,1,200);z[-900:]*=np.linspace(1,0,900)
        J=json.load(open(F+s+'/cut2.json'));S=J['scenes'];p=F+s+'/cut2/v_07.wav';import os
        if not os.path.exists(F+s+'/old_v07.wav'): os.rename(p,F+s+'/old_v07.wav');
        old=F+s+'/old_v07.wav';sc=S[7];ln=max(round((sc.get('lead',.2)+wavs(old)+sc.get('pad',.3))*30),round(sc.get('min',0)*30)) if 'len0' not in sc else sc['len0'];sc['len0']=ln
        oa=np.frombuffer(wave.open(old).readframes(10**9),np.int16).astype(float)/32768;rms=lambda q:np.sqrt((q[np.abs(q)>.02]**2).mean());z*=rms(oa)/rms(z)
        room=ln/30-.2-.12;d=len(z)/24000;tempo=max(1,d/room);w0=wave.open('/tmp/z.wav','wb');w0.setnchannels(1);w0.setsampwidth(2);w0.setframerate(24000);w0.writeframes((np.clip(z,-1,1)*32767).astype(np.int16).tobytes());w0.close()
        subprocess.check_call(['ffmpeg','-y','-v','error','-i','/tmp/z.wav','-af',f'atempo={tempo:.4f}','-ar','24000',p])
        v=wavs(p);sc['say']=SAY[s];sc['lead']=.2;sc['min']=ln/30;sc['pad']=max(0,ln/30-.2-v-.02)
        D=dict(halve.M[s]);D.update({'HK$8,000':'HK$4,000'} if s=='flatquote' else {});rx=re.compile('|'.join(re.escape(q) for q in sorted(D,key=len,reverse=True)));n=0
        if not sc.get('halved'):
            for holder,key in ((sc,'cap'),(sc,'note'),(sc['pic'],'html')):
                if holder.get(key): holder[key],m=rx.subn(lambda m:D[m.group(0)],holder[key]);n+=m
            sc['halved']=1
        json.dump(J,open(F+s+'/cut2.json','w'),ensure_ascii=False,indent=1);open(F+s+'/cut2/v_07.key','w').write(json.dumps([sc['say'],J['voice'],J.get('speed',1)]))
        print(s,'scene',ln,'old voice',round(wavs(old),2),'new',round(d,2),'tempo',round(tempo,3),'prices changed',n,[m for m in re.findall(r'(?:HK|US)\$[\d,]+',sc['pic'].get('html','')+(sc.get('note') or ''))],flush=True)
