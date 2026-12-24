import json,subprocess,urllib.parse as u,os,time,concurrent.futures as cf
G='https://api.gbif.org/v1/occurrence/search?';B=dict(datasetKey='50c9509d-22c7-4a22-a47d-8c48425ef4a7',mediaType='StillImage',limit=100)
EU=['ES','PT','FR','IT','GR'];J=[]
for c in ['ES','PT','FR','GR','MN','IN','KR']:J.append(('monniksgier','m',5229165,dict(country=c)))
for c in ['SN','GM','CM','UG','ET','ML','NG','GH']:J.append(('kroonkraan','m',5228232,dict(country=c)))
for c in EU+['MA','HR','MT']:J.append(('rotslijster','m',2490955,dict(country=c)));
for c in EU+['MA','HR']:J.append(('rotslijster','v',2490955,dict(country=c,sex='Female')))
for c in ['ES','PT','FR','IT','IL']:J.append(('kuifkoekoek','m',2496464,dict(country=c)))
for c in ['ES','PT','FR','DE','SN','GM','SE','GB','NL']:J.append(('visarend','m',2480726,dict(country=c)))
def q(a):
    s,k,key,x=a;p=u.urlencode({**B,'taxonKey':key,**x})+'&license=CC0_1_0&license=CC_BY_4_0'
    for _ in range(3):
        r=subprocess.run(['curl','-sS','-f','-m','25',G+p],capture_output=True,text=True).stdout
        try:
            l=[]
            for o in json.loads(r)['results']:
                for m in o['media'][:1]:
                    li=m.get('license') or ''
                    if 'inaturalist-open-data' in m.get('identifier','') and ('zero' in li or '/by/' in li):l.append(dict(u=m['identifier'],a=m.get('rightsHolder') or m.get('creator') or '',l=li,p=o.get('references'),m=o.get('month'),c=o.get('countryCode'),s=o.get('sex'),ls=o.get('lifeStage')))
            return s,k,l
        except Exception:time.sleep(2)
    return s,k,[]
R={}
with cf.ThreadPoolExecutor(5) as ex:
    for s,k,l in ex.map(q,J):
        d=R.setdefault(s+'-'+k,[]);w={}
        for c in l:
            if c['u'] not in [y['u'] for y in d] and w.get(c['a'],0)<4:w[c['a']]=w.get(c['a'],0)+1;d.append(c)
for n in R:R[n]=R[n][:130]
json.dump(R,open('meer.json','w'));print({n:len(l) for n,l in R.items()})
def f(a):
    c,o=a
    if not os.path.exists(o):subprocess.run(['curl','-sS','-f','-m','15','-o',o,c['u'].rsplit('/',1)[0]+'/small.'+c['u'].rsplit('.',1)[1].split('?')[0]],capture_output=True)
with cf.ThreadPoolExecutor(14) as ex:list(ex.map(f,[(c,f'k2/{n}{i}.jpg') for n,l in R.items() for i,c in enumerate(l)]))
