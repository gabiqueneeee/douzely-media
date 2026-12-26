"""repart.py SLUG OLD.mp4 NEW.mp4 : redraws only the price scene (7) of a finished film and puts it in, the rest is copied"""
import sys,os,subprocess,json,wave,re,time
slug,old,new=sys.argv[1:4]; old,new=os.path.abspath(old),os.path.abspath(new)
src=open('/home/claude/biz/tools/film/cut2.py').read(); sys.argv=['cut2.py',slug,'film']
exec(src[:src.index('\nvoice(); END = lay()')])
END=lay(); a,L=S[7]['at'],S[7]['len']; R=lambda *c:subprocess.run(c,capture_output=True,text=True,check=True).stdout
kf=[round(float(l.split(',')[0])*30) for l in R('ffprobe','-v','error','-select_streams','v','-skip_frame','nokey','-show_entries','frame=pts_time','-of','csv=p=0',old).split() if l]
n=int(R('ffprobe','-v','error','-count_packets','-select_streams','v','-show_entries','stream=nb_read_packets','-of','csv=p=0',old).strip().strip(','))
k1=max(k for k in kf if k<=a); k2=min([k for k in kf if k>=a+L+13] or [n]); print(slug,'END',END,'frames',n,'scene',a,L,'redraw',k1,k2,flush=True)
import cv2,numpy as np
P='/tmp/part_'+slug; os.makedirs(P,exist_ok=True); t0=time.time(); tr=S[8].get('in','fade')
if not os.path.exists(P+'/raw.ok'):
    # everything outside the price scene is taken from the finished film itself, so its movement and colour stay exactly as they were
    W_,H_=1920,1080; c=subprocess.Popen(['ffmpeg','-loglevel','error','-i',old,'-vf',f'select=gte(n\\,{k1})','-vsync','0','-f','rawvideo','-pix_fmt','yuv420p','-'],stdout=subprocess.PIPE)
    p,b,g,_=browser(); f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','yuv420p','-s','1920x1080','-r','30','-i','-','-c:v','libx264','-crf','10','-preset','veryfast',P+'/raw.mp4'],stdin=subprocess.PIPE)
    sp=lambda z:[z[:H_].astype(np.float32),z[H_:H_+H_//4].reshape(H_//2,W_//2).astype(np.float32),z[H_+H_//4:].reshape(H_//2,W_//2).astype(np.float32)]
    jn=lambda q:b''.join(x.round().clip(0,255).astype(np.uint8).tobytes() for x in q)
    low=lambda x:cv2.resize(cv2.GaussianBlur(cv2.resize(x,(480,270),interpolation=cv2.INTER_AREA),(0,0),10),(x.shape[1],x.shape[0]))
    dist=[np.sqrt((np.arange(w)[None]*k+(k-1)/2-960)**2+(np.arange(h)[:,None]*k+(k-1)/2-540)**2).astype(np.float32) for w,h,k in ((1920,1080,1),(960,540,2),(960,540,2))]
    DC=None; lo=ln=None; J17=17
    for i in range(k1,k2):
        raw=c.stdout.read(W_*H_*3//2); assert len(raw)==W_*H_*3//2,i; o=sp(np.frombuffer(raw,np.uint8).reshape(-1,W_))
        if a+J17<=i<a+L:
            st=one(7,i-a,1)
            if not st['p']:      # the 3D picture behind was drawn on another machine: the film's own frame serves as the background
                if DC is None:
                    cv2.imwrite(P+'/plate.png',cv2.cvtColor(np.frombuffer(raw,np.uint8).reshape(-1,W_),cv2.COLOR_YUV2BGR_I420)); g.add_style_tag(content='.bg.soft{filter:none!important}.veil{display:none}')
                st['p']='file://'+P+'/plate.png'; st['s']=1
            g.evaluate('L=>F(L)',[st]); n_=sp(cv2.cvtColor(cv2.imdecode(np.frombuffer(g.screenshot(type='jpeg',quality=95),np.uint8),1),cv2.COLOR_BGR2YUV_I420))
            if DC is None: DC=[low(x-y) for x,y in zip(o,n_)]; d0=float(np.abs(o[0]-n_[0]).mean())
            n_=[x+y for x,y in zip(n_,DC)]
            if i==a+J17: gap=(round(d0,2),round(float(np.abs(o[0]-n_[0]).mean()),2))
            lo,ln=o,n_; o=n_
        elif a+L<=i<a+L+12 and tr!='cut':
            t=(i-a-L+1)/12
            if tr=='wipe': m=[np.clip((2300*ease(t)**1.5+1-q)/k,0,1) for q,k in zip(dist,(1,2,2))]; o=[x*w+y*(1-w) for x,y,w in zip(o,ln,m)]
            else: o=[x+(1-ease(t))*(y-z) for x,y,z in zip(o,ln,lo)]
        f.stdin.write(jn(o))
    c.kill(); f.stdin.close(); assert f.wait()==0; b.close(); p.stop(); open(P+'/raw.ok','w').close(); print(slug,'drawn in',round(time.time()-t0),'s, step at the join',gap,'next scene:',tr,flush=True)
T=['-video_track_timescale','15360']
R('ffmpeg','-y','-loglevel','error','-i',P+'/raw.mp4','-c:v','libx264','-crf','23','-preset','slow','-pix_fmt','yuv420p','-bsf:v','h264_metadata=matrix_coefficients=1',*T,P+'/mid.mp4')
parts=[]
if k1: R('ffmpeg','-y','-loglevel','error','-i',old,'-map','0:v','-c','copy','-frames:v',str(k1),*T,P+'/a.mp4'); parts.append('a.mp4')
parts.append('mid.mp4')
if k2<n: R('ffmpeg','-y','-loglevel','error','-ss',f'{k2/30+.001:.4f}','-i',old,'-map','0:v','-c','copy',*T,P+'/c.mp4'); parts.append('c.mp4')
open(P+'/l.txt','w').write(''.join(f"file '{q}'\n" for q in parts))
R('ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',P+'/l.txt','-c','copy',*T,P+'/all.mp4')
sound(END)
R('ffmpeg','-y','-loglevel','error','-i',P+'/all.mp4','-i',W+'mix.wav','-map','0:v','-map','1:a','-c:v','copy','-c:a','aac','-b:a','128k','-shortest','-movflags','+faststart',new)
m=R('ffprobe','-v','error','-count_frames','-select_streams','v','-show_entries','stream=nb_read_frames:format=duration','-of','csv=p=0',new); print(slug,'NEW',m.split(),'of',n,flush=True)
