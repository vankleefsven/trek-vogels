import json,subprocess,urllib.parse as u,time,re,os,concurrent.futures as cf
D='/tmp/claude-0/s/530244927096/scratchpad/nieuw/';os.chdir(D);UA='BirdLearningApp/1.0 (generic client)'
S=dict(ooievaar='Ciconia ciconia',monniksgier='Aegypius monachus',kuifkoekoek='Clamator glandarius',vorkstaart='Glareola pratincola',rotslijster='Monticola solitarius',visarend='Pandion haliaetus',kroonkraan='Balearica pavonina',slangenhals='Anhinga rufa',goliath='Ardea goliath',glansspreeuw='Lamprotornis caudatus')
def get(url,n=3):
    for i in range(n):
        r=subprocess.run(['curl','-sS','-m','25','-A',UA,url],capture_output=True,text=True).stdout
        try:return json.loads(r)
        except Exception:time.sleep(3)
    return {}
G='https://api.gbif.org/v1/';L='license=CC0_1_0&license=CC_BY_4_0'
for taal in('en','nl'):
    q=u.urlencode(dict(action='query',prop='revisions',rvprop='content',rvslots='main',redirects=1,format='json',formatversion=2,titles='|'.join(S.values())))
    for i in range(3):
        r=subprocess.run(['curl','-sS','-m','30','-A',UA,f'https://{taal}.wikipedia.org/w/api.php?'+q],capture_output=True,text=True).stdout
        try:d=json.loads(r)['query'];break
        except Exception:d=None;time.sleep(12)
    if not d:print(taal,'nog geweigerd');continue
    R2={x['from']:x['to'] for x in d.get('redirects',[])};P={p['title']:p for p in d['pages']}
    for i,s in S.items():
        p=P.get(R2.get(s,s),{});t=p['revisions'][0]['slots']['main']['content'] if p.get('revisions') else ''
        t=re.sub(r'<ref[^>]*/>','',t);t=re.sub(r'<ref.*?</ref>','',t,flags=re.S);t=re.sub(r'\{\{(?:convert|cvt)\|([^{}]*)\}\}',lambda m:' '.join(m.group(1).split('|')[:4]),t)
        for _ in range(5):t=re.sub(r'\{\{[^{}]*\}\}','',t)
        t=re.sub(r'\[\[(?:[^\]|]*\|)?([^\]]*)\]\]',r'\1',t);t=re.sub(r"'{2,}|<[^>]+>",'',t)
        open(f'{i}-{taal}.txt','w').write(p.get('title','?')+'\n'+t);print(taal,i,p.get('title'),len(t))
