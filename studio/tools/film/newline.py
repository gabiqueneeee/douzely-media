"""newline.py SLUG VOICE.mp3 "SPOKEN LINE" "OLD=>NEW" : new line for scene 7, kept inside its present length"""
import json,re,sys,subprocess,wave,numpy as np
s,mp3,say,sw=sys.argv[1:5];F='/home/claude/biz/films/'+s+'/'
rd=lambda p:np.frombuffer(wave.open(p).readframes(10**9),np.int16).astype(float)/32768
subprocess.check_call(['ffmpeg','-y','-v','error','-i',mp3,'-ac','1','-ar','24000','/tmp/n.wav'])
z=rd('/tmp/n.wav');k=np.where(np.abs(z)>.015)[0];z=z[max(0,k[0]-1200):k[-1]+2900].copy();z[:200]*=np.linspace(0,1,200);z[-900:]*=np.linspace(1,0,900)
J=json.load(open(F+'cut2.json'));sc=J['scenes'][7];ln=sc['len0'];p=F+'cut2/v_07.wav';o=rd(p);rms=lambda q:np.sqrt((q[np.abs(q)>.02]**2).mean());z*=rms(o)/rms(z)
w=wave.open('/tmp/z.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(24000);w.writeframes((np.clip(z,-1,1)*32767).astype(np.int16).tobytes());w.close()
d=len(z)/24000;t=max(1,d/(ln/30-.32));subprocess.check_call(['ffmpeg','-y','-v','error','-i','/tmp/z.wav','-af',f'atempo={t:.4f}','-ar','24000',p]);v=len(rd(p))/24000
sc['say']=say;sc['lead']=.2;sc['min']=ln/30;sc['pad']=max(0,ln/30-.2-v-.02);a,b=sw.split('=>');assert a in sc['pic']['html'];sc['pic']['html']=sc['pic']['html'].replace(a,b)
json.dump(J,open(F+'cut2.json','w'),ensure_ascii=False,indent=1);open(F+'cut2/v_07.key','w').write(json.dumps([say,J['voice'],J.get('speed',1)]))
print(s,'scene',ln/30,'voice',round(d,2),'tempo',round(t,3))
