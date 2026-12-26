# python3 seg.py v_name ... : where the phrases of a recording start and stop, in seconds
import librosa,sys,os
d=os.path.dirname(os.path.abspath(__file__))
for f in sys.argv[1:]:
    y,sr=librosa.load(f'{d}/snd/{f}.mp3',sr=22050); iv=librosa.effects.split(y,top_db=36,frame_length=1024,hop_length=256); o=[]
    for a,b in iv:
        if o and a/sr-o[-1][1]<.34: o[-1][1]=b/sr
        elif b-a>sr*.05: o.append([a/sr,b/sr])
    print(f,round(len(y)/sr,2),' '.join(f'{a:.2f}-{b:.2f}' for a,b in o))
