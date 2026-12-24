import json,os,re,subprocess,sys,time,concurrent.futures as cf
import numpy as np
from PIL import Image,ImageOps
from scipy.ndimage import gaussian_filter
G=json.load(open('gsel.json'));K=json.load(open('keus.json'));os.makedirs('vol',exist_ok=True);UIT='../plugin/trek-vogels/app/fotos';os.makedirs(UIT,exist_ok=True)
FX=json.load(open('focus.json')) if os.path.exists('focus.json') else {}
def bron(id,c):
    if c[0]=='g':
        x=G[id][int(c[1:])];t=x['th'];w=x['w'];u=[re.sub(r'/330px-','/1280px-',t)] if w>1280 else [re.sub(r'/330px-','/960px-',t)] if w>960 else []
        return u+([re.sub(r'/330px-','/500px-',t)] if w<=960 and id=='grotetrap' else [x['u']]),x['a'],x['l'],x['p']
    x=K[id][c[0]][int(c[1:])];l=x['l'];l='CC0' if 'publicdomain' in l else 'CC '+'-'.join(re.search(r'licenses/([a-z-]+)/([\d.]+)',l).groups()).upper().replace('-4.0',' 4.0')
    return [x['u'].replace('/original.','/large.')],x['a'],l,x['p']
def extra():
    J=json.load(open('jaar.json'));A=J.pop('alle');L='nems';Y={};NU={}
    for i,v in J.items():
        for l in L:
            c=v.get(l) or [0]*12
            if sum(c)<100:continue
            r=[c[m]/max(1,A[l][m]) for m in range(12)];Y.setdefault(i,{})[l]=[round(100*x/max(r)) for x in r]
    for l in L:NU[l]=[[i for n,i in sorted(((v.get(l) or [0]*12)[m],i) for i,v in J.items())[::-1] if n>=5][:12] for m in range(12)]
    # spanwijdte (cm) en gewicht, uit de geraadpleegde artikelen; ontbreekt een waarde, dan tonen we hem niet
    M='''grutto|70-82|280-340 g
rosse|70-80|190-630 g
kemphaan|46-60|70-254 g
kievit|67-87|128-330 g
wulp|89-106|410-1.360 g
scholekster|80-85|400-800 g
watersnip|44-47|80-140 g
kluut|67-77|267-382 g
bontbek|35-41|50-70 g
strandloper|38-43|34-77 g
slobeend|70-84|500-800 g
wintertaling|53-59|340-360 g
kiekendief|115-130|400-800 g
paapje||13-26 g
tapuit||13-17 g
visdief|77-98|110-141 g
bijeneter||44-78 g
hop||75 g
scharrelaar|52-58|
grijzewouw|71-85|
valegier|230-280|6,2-10,5 kg
grotetrap|210-270|3,1-18 kg
kraanvogel|180-240|3-6,1 kg
blauweekster||65-76 g
klauwier||25-35 g
heremiet|125-135|1-1,3 kg
marmereend|63-70|
flamingo||2-4 kg
diadeem||14-15 g
casarca|110-135|
renvogel|51-57|102-156 g
jacana||115-290 g
pelikaan|226-360|5,4-15 kg
bonteijs||68-110 g
sahel||99-140 g
hamerkop||470 g
malachiet||12-19 g
zwartereiger||270-390 g
tok||148-182 g
zeearend|200-240|2-3,6 kg'''
    MT={a:[b,c] for a,b,c in (r.split('|') for r in M.split('\n'))}
    B={'leeuwerik':['Cresswell 1994, zang en smellekens','https://research-portal.st-andrews.ac.uk/en/publications/song-as-a-pursuit-deterrent-signal-and-its-occurrence-relative-to/'],'kiekendief':['Studie West-Frankrijk (Live Science)','https://www.livescience.com/16940-transvestite-birds-prey-sexual-mimicry.html'],'casarca':['Nature Today over het Eemmeer','https://www.naturetoday.com/intl/nl/nature-reports/message/?msg=17579'],'scharrelaar':['Phys.org over de braakreactie','https://phys.org/news/2012-03-vomit-bird-defence-predators.amp'],'bijeneter':['Lessells en Krebs 1989','https://sora.unm.edu/sites/default/files/journals/auk/v106n03/p0375-p0382.pdf'],'pelikaan':['BirdLife over Djoudj','https://datazone.birdlife.org/site/factsheet/djoudj-wetlands-iba-senegal/details'],'visdief':['Stanford over voeren in de balts','https://web.stanford.edu/group/stanfordbirds/text/essays/Courtship_Feeding.html'],'zwartereiger':['Heron Conservation','https://heronconservation.org/herons-of-the-world/list-of-herons/black-heron'],'blauweekster':['Ornithomedia','https://www.ornithomedia.com/?p=58270'],'slobeend':['All About Birds','https://www.allaboutbirds.org/guide/Northern_Shoveler/food'],'paapje':['Natura 2000-profiel','https://www.natura2000.nl/sites/default/files/profielen/Profielen_Vogels_Actueel/Profiel_vogel_A275.pdf']}
    d=lambda x:json.dumps(x,ensure_ascii=False,separators=(',',':'))
    return '// Aandeel van de soort in alle vogelmeldingen per maand (GBIF 2015-2025), hoogste maand = 100. NU: vaakst gemeld per land en maand.\nconst JAAR='+d(Y)+',\nNU='+d(NU)+',\nMAAT='+d(MT)+',\nWIKI='+open('wikilink.json').read()+',\nBRON='+d(B)+';\n'
jobs=[]
for r in open('kies.txt'):
    id,*p=r.split()
    for q in p:k,c=q.split(':');jobs.append((id,k,c))
def haal(j):
    id,k,c=j;o=f'vol/{id}-{c}.jpg'
    if os.path.exists(o):return
    for u in bron(id,c)[0]:
        r=subprocess.run(['curl','-sS','-m','25','-A','BirdLearningApp/1.0 (generic client)','-o',o,'-w','%{http_code}',u],capture_output=True,text=True).stdout
        if r=='200':return
        if os.path.exists(o):os.remove(o)
        if r=='429':time.sleep(6);return j,r
    return j,r
def focus(im):
    g=np.asarray(im.convert('L').resize((240,int(240*im.height/im.width))),float);e=np.abs(g-gaussian_filter(g,1.2));e=gaussian_filter(e,5)
    h,w=e.shape;yy,xx=np.mgrid[0:h,0:w];e*=np.exp(-((xx/w-.5)**2/.18+(yy/h-.48)**2/.18));e=np.clip(e-np.percentile(e,75),0,None)**1.5;s=e.sum() or 1
    return float((e*xx).sum()/s/w),float((e*yy).sum()/s/h)
def maak(j):
    id,k,c=j;p=f'vol/{id}-{c}.jpg'
    if not os.path.exists(p):return
    im=ImageOps.exif_transpose(Image.open(p)).convert('RGB');f=FX.get(f'{id}-{k}');z=1
    fx,fy=focus(im)
    if f and len(f)==1:z=f[0]
    elif f:fx,fy,z=(f+[1])[:3]
    W,H=im.size;s=min(W,H)/z;x=min(max(fx*W-s/2,0),W-s);y=min(max(fy*H-s/2,0),H-s)
    im.crop((int(x),int(y),int(x+s),int(y+s))).resize((440,440),Image.LANCZOS).save(f'{UIT}/{id}-{k}-s.webp',quality=70,method=6)
    b=im
    if z>1.25: # kleine vogel: ook groot iets dichterbij, liggend 4:3
        h=min(H,s*1.05);w=min(W,h*4/3);x=min(max(fx*W-w/2,0),W-w);y=min(max(fy*H-h/2,0),H-h);b=im.crop((int(x),int(y),int(x+w),int(y+h)));fx=(fx*W-x)/w;fy=(fy*H-y)/h
    if b.width/b.height>1.6:
        w=b.height*1.6;x=min(max(fx*b.width-w/2,0),b.width-w);b2=b.crop((int(x),0,int(x+w),b.height));fx=(fx*b.width-x)/w;b=b2
    b.thumbnail((1280,1280) if k=='m' else (900,900),Image.LANCZOS);b.save(f'{UIT}/{id}-{k}.webp',quality=68,method=6)
    _,a,l,pg=bron(id,c);return id,k,dict(a=a or 'Onbekend',l=l,p=pg,w=b.width,h=b.height,x=round(fx*100),y=round(fy*100))
if __name__=='__main__':
    with cf.ThreadPoolExecutor(1) as ex:mis=[m for m in ex.map(haal,jobs) if m]
    print('mis',mis)
    with cf.ProcessPoolExecutor() as ex:R=[r for r in ex.map(maak,jobs) if r]
    F={}
    for id,k,d in R:F.setdefault(id,{})[k]=d
    S=json.load(open('geluidcred.json'));lic=lambda l:'CC0' if 'publicdomain' in l else 'CC '+'-'.join(re.search(r'licenses/([a-z-]+)/([\d.]+)',l).group(1).upper().split('-'))+' '+re.search(r'/([\d.]+)/',l).group(1)
    S={k:dict(a=v['a'],l=lic(v['l']),p=v['p']) for k,v in S.items()}
    RL={k:(v.get('iucn') or 'LC') for k,v in K.items()}
    open('../plugin/trek-vogels/app/fotos.js','w').write('// Makers en licenties van foto\'s en geluiden, plus de Rode Lijst-status (IUCN via GBIF).\nconst FOTOS='+json.dumps(F,ensure_ascii=False,separators=(',',':'))+',\nGELUID='+json.dumps(S,ensure_ascii=False,separators=(',',':'))+',\nRODELIJST='+json.dumps(RL)+';\nfor(const v of VOGELS){v.rl=RODELIJST[v.id]||"LC";v.snd=GELUID[v.id]}\n'+extra())
    print(len(R),'fotos',set(d['l'] for _,_,d in R),{k for k,v in RL.items() if v!='LC'})
    n=len(R);T=170;C=9;M=Image.new('RGB',(C*T,((n+C-1)//C)*(T+12)),'white')
    from PIL import ImageDraw
    d=ImageDraw.Draw(M)
    for i,(id,k,_) in enumerate(R):
        X,Y=i%C*T,i//C*(T+12);M.paste(Image.open(f'{UIT}/{id}-{k}-s.webp').resize((T-4,T-4)),(X,Y+12));d.text((X,Y),f'{id}-{k}',fill='red')
    M.save('eind.jpg',quality=85)
