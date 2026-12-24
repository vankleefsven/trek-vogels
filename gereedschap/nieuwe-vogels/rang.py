import json,sys,glob,os
from PIL import Image,ImageDraw
K=json.load(open('kad.json'));T={}
for f,r in K.items():
    if not r['b']:continue
    b=r['b'][0];w,h=b[2]-b[0],b[3]-b[1];a=max(w/r['w'],h/r['h']);rand=(b[0]<2)+(b[1]<2)+(b[2]>r['w']-2)+(b[3]>r['h']-2)
    n=f[:-4];s=n.rstrip('0123456789');T.setdefault(s,[]).append((a*b[4]*(1 if len(r['b'])==1 else .8)*(.6**rand),n))
W=150;im=Image.new('RGB',(14*W,len(T)*2*W),'white');d=ImageDraw.Draw(im)
for y,(s,l) in enumerate(T.items()):
    for q,(sc,n) in enumerate(sorted(l,reverse=True)[:28]):
        t=Image.open(f'k2/{n}.jpg').convert('RGB');t.thumbnail((W-2,W-2));p=(q%14*W,(y*2+q//14)*W);im.paste(t,p);d.text((p[0]+2,p[1]),n[len(s):],fill='yellow',stroke_width=2,stroke_fill='black')
im.save('meer.jpg',quality=87);print(list(T))
