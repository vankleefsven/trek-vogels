"""Maakt van een map met bronmateriaal een gebied dat de app apart ophaalt: foto's, geluiden en gebied-<route>.js.
Gebruik: python3 bouw.py <route> <werkmap>. De werkmap bevat gbif.json, ook.json, kies.txt, vogelkaders.json, vol/, g/ (pcm) en <id>-<taal>.txt."""
import json, os, re, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
HIER = os.path.dirname(os.path.abspath(__file__)); APP = os.path.join(HIER, '../../trek-vogels/app')
route, werk = sys.argv[1:3]; os.chdir(werk)
sys.argv = ['uitsnijden', APP]; sys.path.insert(0, os.path.join(HIER, '..'))
import uitsnijden as snij

T = json.loads(subprocess.run(['node', '-e', 'console.log(JSON.stringify(require(process.argv[1])))', f'{HIER}/{route}/tekst.js'], capture_output=True, text=True, check=True).stdout)
G = json.load(open('gbif.json')); S = G['soorten']; ALLE = G['alle']; OOK = json.load(open('ook.json'))
IDS = [v['id'] for v in T['vogels']]; LANDEN = list(dict.fromkeys(v['r'] for v in T['vogels']))
snij.HAND.update({k: tuple(v) for k, v in T.get('hand', {}).items()})
snij.KRAP.update(T.get('krap', []))
lic = lambda l: 'CC0' if 'zero' in l else 'CC BY ' + re.search(r'/by/([\d.]+)/', l).group(1)   # alles behalve CC0 en CC BY geeft een fout
maker = lambda x: dict(a=x['a'] or 'Onbekend', l=lic(x['l']), p=x['p'])

def fotos():
    werk = [(i, k, c) for i in IDS for k, c in T['foto'][i].items()]; uit = {}
    with ProcessPoolExecutor(4) as ex: R = list(ex.map(snij.maak, werk))
    for (i, k, c), r in zip(werk, R): uit.setdefault(i, {})[k] = dict(maker(S[i]['foto'][c]), w=r[2], h=r[3], x=r[4], y=50)
    vv = os.path.join(HIER, '../vogelvak.json'); vak = json.load(open(vv)); vak.update({f'{r[0]}-{r[1]}': r[5] for r in R}); json.dump(vak, open(vv, 'w'))
    print(len(R), "foto's, achtergrond verlengd:", {f'{r[0]}-{r[1]}': r[6] for r in R if r[6] > .02})
    return uit

def geluiden():
    uit = {}
    for i, g in T['geluid'].items():
        n, t, laag = g; x = S[i]['g'][n]; hp = f'highpass=f={laag}'
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', '22050', '-ac', '1', '-ss', str(t), '-t', '10', '-i', f'g/{i}-{n}.pcm', '-af',
                        f'{hp},{hp},loudnorm=I=-18:TP=-2,afade=t=in:d=0.15,areverse,afade=t=in:d=0.6,areverse', '-ar', '32000', '-b:a', '56k', '-map_metadata', '-1', f'{APP}/geluid/{i}.mp3'], check=True)
        uit[i] = maker(x)
    return uit

def maanden():
    J = {i: S[i]['jaar'] for i in IDS}; J.update({i: {l: OOK[i][l] for l in ls} for i, ls in T['ook'].items()}); jaar = {}
    for i, v in J.items():
        for l in LANDEN:
            c = v.get(l) or [0] * 12
            if sum(c) < 100: continue
            r = [c[m] / max(1, ALLE[l][m]) for m in range(12)]; jaar.setdefault(i, {})[l] = [round(100 * x / max(r)) for x in r]
    waar = {v['id']: v['w'] for v in T['vogels']}; waar.update(T['ook'])
    nu = {l: [[i for n, i in sorted(((v.get(l) or [0] * 12)[m], i) for i, v in J.items() if l in waar[i])[::-1] if n >= 5][:12] for m in range(12)] for l in LANDEN}
    return jaar, nu

jaar, nu = maanden()
P = dict(route=route, vogels=T['vogels'], fotos=fotos(), maat=T['maat'], wiki={i: {t: open(f'{i}-{t}.txt').readline().strip() for t in ('en', 'nl')} for i in IDS},
         bron=T.get('bron', {}), nu=nu, groep=T['groep'], uitleg=T['uitleg'], kort=T['kort'], jaar=jaar, geluid=geluiden(), rodelijst={i: S[i]['iucn'] for i in IDS}, ook=T['ook'])
open(f'{APP}/gebied-{route}.js', 'w').write(f'// Gemaakt door gereedschap/gebieden/bouw.py uit gebieden/{route}/tekst.js. Niet met de hand aanpassen.\nTREKGEBIED(' + json.dumps(P, ensure_ascii=False, separators=(',', ':')) + ');\n')
alles = [f'{APP}/gebied-{route}.js'] + [f'{APP}/fotos/{i}-{k}{e}.webp' for i in IDS for k in T['foto'][i] for e in ('', '-s')] + [f'{APP}/geluid/{i}.mp3' for i in T['geluid']]
print(len(IDS), 'soorten,', len(alles), 'bestanden,', round(sum(map(os.path.getsize, alles)) / 1e6, 1), 'MB', {l: [len(x) for x in nu[l]] for l in LANDEN})
