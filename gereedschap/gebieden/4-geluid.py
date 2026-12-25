"""Zoekt in elke opname de helderste tien seconden en tekent er een spectrogram van.
Gebruik: python3 4-geluid.py <werkmap>. Schrijft gr.json (soort, nummer, starttijd, sterkte) en spec.png."""
import json,subprocess,os,sys,concurrent.futures as cf,numpy as np
from scipy.signal import spectrogram
from PIL import Image,ImageDraw
os.chdir(sys.argv[1]);G=json.load(open('gbif.json'))['soorten'];SR=22050;os.makedirs('g',exist_ok=True)
# toonhoogte waarin gezocht wordt, voor soorten die lager roepen dan de meeste zangvogels
LAAG={'kopersmid':(500,1500),'neushoornvogel':(300,3000),'zwartvoetpinguin':(200,3000),'stanleykraan':(400,4000),'hoornraaf':(80,900),'amerikaanse-oehoe':(150,1000),'wilde-kalkoen':(300,3000),'klokvogel':(500,6000),'montezuma':(300,5000),'zwavelborsttoekan':(500,3000),'geelvleugelara':(500,5000),'quetzal':(600,3000),'wenkbrauwmotmot':(300,2500),'helmspecht':(300,5000),'carolina-eend':(800,6000),'canadese-kraan':(400,4000),'ijsduiker':(400,3000),'sneeuwuil':(150,2500),'takahe':(300,3000),'weka':(500,4000),'kereru':(150,2000),'paradijscasarca':(300,4000),'zeearend-am':(1200,6000)}
def een(a):
    s,i,c=a;p=f'g/{s}-{i}.pcm'
    if not os.path.exists(p):
        r=f'g/{s}-{i}.raw';subprocess.run(['curl','-sS','-f','-L','-m','20','--max-filesize','20000000','-o',r,c['u']],capture_output=True)
        if not os.path.exists(r):return
        subprocess.run(['ffmpeg','-v','error','-y','-i',r,'-t','90','-ac','1','-ar',str(SR),'-f','f32le',p],capture_output=True)
    if not os.path.exists(p):return
    x=np.fromfile(p,np.float32)
    if len(x)<SR*2:return
    f,t,S=spectrogram(x,SR,nperseg=512,noverlap=256);lo,hi=LAAG.get(s,(1400,8000));b=(f>=lo)&(f<=hi)
    L=10*np.log10(S+1e-12);P=L[b].max(0)-np.median(L[b],0);dt=t[1]-t[0];n=int(min(10,len(x)/SR)/dt);best=(-1,0)
    for k in range(0,max(1,len(P)-n+1),max(1,int(.5/dt))):
        w=P[k:k+n];sc=np.percentile(w,85)+min(12,100*np.mean(w>18))/2
        if sc>best[0]:best=(sc,k*dt)
    clip=np.mean(np.abs(x)>.985);return dict(s=s,i=i,sc=float(best[0]-clip*400-(5 if len(x)<SR*4 else 0)),t=float(best[1]),d=len(x)/SR,**c)
N=[s for s in G if G[s]['g']]
with cf.ThreadPoolExecutor(8) as ex:R=[r for r in ex.map(een,[(s,i,c) for s in N for i,c in enumerate(G[s]['g'][:8])]) if r]
json.dump(R,open('gr.json','w'));T={}
for r in sorted(R,key=lambda r:-r['sc']):T.setdefault(r['s'],[]).append(r)
im=Image.new('RGB',(4*380,len(N)*130),'white');d=ImageDraw.Draw(im)
for a,s in enumerate(N):
    for q,r in enumerate(T.get(s,[])[:4]):
        x=np.fromfile(f"g/{s}-{r['i']}.pcm",np.float32);o=int(r['t']*SR);x=x[o:o+10*SR];f,t,S=spectrogram(x,SR,nperseg=512,noverlap=128)
        D=10*np.log10(S[:190]+1e-12);D=np.clip((D-np.percentile(D,30))/45,0,1);im.paste(Image.fromarray((255-D[::-1]*255).astype('uint8')).resize((374,110)),(q*380,a*130+16));d.text((q*380+3,a*130+2),f"{s} #{r['i']} {r['sc']:.0f}dB {r['d']:.0f}s {(r.get('l') or '')[-12:]} {str(r.get('b'))[:14]}",fill='red')
im.save('spec.png');print({s:len(v) for s,v in T.items()})
