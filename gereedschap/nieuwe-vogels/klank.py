import json,subprocess,os,concurrent.futures as cf,numpy as np
from scipy.signal import spectrogram
from PIL import Image,ImageDraw
G=json.load(open('gbif.json'));SR=22050
LAAG=dict(ooievaar=(400,5000),monniksgier=(150,4000),kroonkraan=(200,2500),goliath=(100,1500),nimmerzat=(200,4000),slangenhals=(200,4000),kuifkoekoek=(900,5000))
def een(a):
    s,i,c=a;p=f'g/{s}-{i}.pcm'
    if not os.path.exists(p):
        r=f'g/{s}-{i}.raw';subprocess.run(['curl','-sS','-f','-L','-m','25','--max-filesize','30000000','-o',r,c['u']],capture_output=True)
        if not os.path.exists(r):return
        subprocess.run(['ffmpeg','-v','error','-y','-i',r,'-t','90','-ac','1','-ar',str(SR),'-f','f32le',p],capture_output=True)
    if not os.path.exists(p):return
    x=np.fromfile(p,np.float32)
    if len(x)<SR*2:return
    f,t,S=spectrogram(x,SR,nperseg=512,noverlap=256);lo,hi=LAAG.get(s,(1400,9000));b=(f>=lo)&(f<=hi)
    L=10*np.log10(S+1e-12);P=L[b].max(0)-np.median(L[b],0);dt=t[1]-t[0];n=int(min(10,len(x)/SR)/dt);best=(-1,0)
    for k in range(0,max(1,len(P)-n+1),max(1,int(.5/dt))):
        w=P[k:k+n];sc=np.percentile(w,85)+min(12,100*np.mean(w>18))/2
        if sc>best[0]:best=(sc,k*dt)
    clip=np.mean(np.abs(x)>.985);return dict(s=s,i=i,sc=float(best[0]-clip*400-(5 if len(x)<SR*4 else 0)),t=float(best[1]),d=len(x)/SR,**c)
jobs=[(s,i,c) for s,x in G.items() for i,c in enumerate(x['g'][:12])]
with cf.ThreadPoolExecutor(10) as ex:R=[r for r in ex.map(een,jobs) if r]
json.dump(R,open('gr.json','w'));T={}
for r in sorted(R,key=lambda r:-r['sc']):T.setdefault(r['s'],[]).append(r)
im=Image.new('RGB',(4*380,10*130),'white');d=ImageDraw.Draw(im)
for a,s in enumerate(G):
    for q,r in enumerate(T.get(s,[])[:4]):
        x=np.fromfile(f"g/{s}-{r['i']}.pcm",np.float32);o=int(r['t']*SR);x=x[o:o+10*SR];f,t,S=spectrogram(x,SR,nperseg=512,noverlap=128)
        D=10*np.log10(S[:190]+1e-12);D=np.clip((D-np.percentile(D,30))/45,0,1);im.paste(Image.fromarray((255-D[::-1]*255).astype('uint8')).resize((374,110)),(q*380,a*130+16));d.text((q*380+3,a*130+2),f"{s} #{r['i']} {r['sc']:.0f}dB {r['d']:.0f}s {r['l'].split('/')[-3]} {r['b']}",fill='red')
im.save('spec.png');print({s:len(v) for s,v in T.items()})
