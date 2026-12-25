"""Haalt de Engelse en Nederlandse Wikipedia-tekst per soort op, om feiten na te kijken. Rustig aan: vier artikelen per keer.
Gebruik: python3 2-wikipedia.py <map met soorten.json> <werkmap>. Schrijft <werkmap>/<soort>-en.txt en -nl.txt."""
import json,subprocess,urllib.parse as u,time,re,os,sys
S={k:v[0] for k,v in json.load(open(sys.argv[1]+'/soorten.json'))['soorten'].items()};os.chdir(sys.argv[2]);UA='BirdLearningApp/1.0 (generic client)'
def schoon(t):
    t=re.sub(r'<ref[^>]*/>','',t);t=re.sub(r'<ref.*?</ref>','',t,flags=re.S);t=re.sub(r'\{\{(?:convert|cvt)\|([^{}]*)\}\}',lambda m:' '.join(m.group(1).split('|')[:4]),t)
    for _ in range(5):t=re.sub(r'\{\{[^{}]*\}\}','',t)
    t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t);return re.sub(r"'{2,}|<[^>]+>",'',t)
while 1:
    todo=[(t,i) for t in('en','nl') for i in S if not os.path.exists(f'{i}-{t}.txt')]
    if not todo:break
    taal=todo[0][0];h=[i for t,i in todo if t==taal][:4]
    q=u.urlencode(dict(action='query',prop='revisions',rvprop='content',rvslots='main',redirects=1,format='json',formatversion=2,maxlag=5,titles='|'.join(S[i] for i in h)))
    r=subprocess.run(['curl','-s','-m','40','--compressed','-D','kop.txt','-A',UA,f'https://{taal}.wikipedia.org/w/api.php?'+q],capture_output=True,text=True).stdout
    k=open('kop.txt').read();m=re.search(r'retry-after: (\d+)',k)
    try:
        d=json.loads(r)['query'];R2={x['from']:x['to'] for x in d.get('redirects',[])};P={p['title']:p for p in d['pages']}
        for i in h:
            p=P.get(R2.get(S[i],S[i]),{});t=p['revisions'][0]['slots']['main']['content'] if p.get('revisions') else ''
            open(f'{i}-{taal}.txt','w').write(p.get('title','?')+'\n'+schoon(t));print(taal,i,'|',p.get('title'),len(t),flush=True)
        time.sleep(20)
    except Exception as e:print('wacht',m and m[1],flush=True);time.sleep(int(m[1])+5 if m else 60)
print('KLAAR',flush=True)
