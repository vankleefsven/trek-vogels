import json,subprocess,sys,concurrent.futures as cf
from PIL import Image,ImageDraw
K=json.load(open('keus.json'));M=json.load(open('meer.json'))
def bron(a):
    s,r=a.split('-');return (K[s][r[0]] if r[0] in 'mvj' else M[f'{s}-{r[1]}'])[int(r[1:] if r[0] in 'mvj' else r[2:])]
def f(a):
    c=bron(a);o=f'vol/{a}.jpg';subprocess.run(['curl','-sS','-f','-m','25','-o',o,c['u'].rsplit('/',1)[0]+'/large.'+c['u'].rsplit('.',1)[1].split('?')[0]]);return a
L=sys.argv[2:]
with cf.ThreadPoolExecutor(8) as ex:list(ex.map(f,L))
W=460;C=4;im=Image.new('RGB',(C*W,-(-len(L)//C)*360),'white');d=ImageDraw.Draw(im)
for i,a in enumerate(L):
    try:t=Image.open(f'vol/{a}.jpg').convert('RGB')
    except Exception as e:print(a,e);continue
    z=t.size;t.thumbnail((W-4,340));im.paste(t,(i%C*W,i//C*360+16));d.text((i%C*W+2,i//C*360+2),f"{a} {z} {bron(a)['c']} {bron(a)['a'][:30]}",fill='red')
im.save(sys.argv[1],quality=88)
