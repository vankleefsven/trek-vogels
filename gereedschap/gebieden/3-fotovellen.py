"""Legt per soort de kansrijkste foto's bij elkaar (vogel groot, helemaal in beeld), om uit te kiezen.
Eerst vogel-vinden.py over <werkmap>/k laten gaan, uitvoer naar <werkmap>/kad0.json. Gebruik: python3 3-fotovellen.py <werkmap>. Schrijft rang<n>.jpg."""
import json,glob,os,sys
from PIL import Image,ImageDraw
os.chdir(sys.argv[1]);K={}
for f in glob.glob('kad[0-3].json')+glob.glob('kade[0-3].json'):K.update(json.load(open(f)))
json.dump(K,open('kad.json','w'));G=json.load(open('gbif.json'))['soorten'];W=140;R={}
for i,g in G.items():
    for x,f in enumerate(g['foto']):
        r=K.get(f'{i}-{x}.jpg')
        if not r or not r['b']:continue
        b=r['b'][0];w,h=b[2]-b[0],b[3]-b[1];a=max(w/r['w'],h/r['h']);rand=(b[0]<2)+(b[1]<2)+(b[2]>r['w']-2)+(b[3]>r['h']-2)
        a=min(a,.8);R.setdefault(i,{}).setdefault(f['k'],[]).append((a*b[4]*(1 if len(r['b'])==1 else .7)*(.5**rand),x))
print({i:{k:len(v) for k,v in r.items()} for i,r in R.items()})
L=[i for i in G if i in R]
for d in range(0,len(L),4):
    im=Image.new('RGB',(14*W,4*4*W),'white');t=ImageDraw.Draw(im)
    for y,i in enumerate(L[d:d+4]):
        m=sorted(R[i].get('m',[]),reverse=True);w=sorted(R[i].get('w',[]),reverse=True);v=sorted(R[i].get('v',[]),reverse=True);j=sorted(R[i].get('j',[]),reverse=True)
        rij=[(m+w)[:14] if len(m)>=14 else (m+w)[:14],w[:14] if len(m)>=14 else (m+w)[14:28],v[:14],j[:14]]
        for q,l in enumerate(rij):
            for z,(s,x) in enumerate(l):
                p=Image.open(glob.glob(f'k/{i}-{x}.jpg')[0]).convert('RGB');p.thumbnail((W-2,W-2));o=(z*W,(y*4+q)*W);im.paste(p,o);t.text((o[0]+2,o[1]),str(x)+G[i]['foto'][x]['k'],fill='yellow',stroke_width=2,stroke_fill='black')
        t.text((4,(y*4)*W+W-14),i,fill='red',stroke_width=2,stroke_fill='white')
    im.save(f'rang{d//4}.jpg',quality=85)
