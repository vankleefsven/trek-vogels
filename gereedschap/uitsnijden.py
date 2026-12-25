"""Snijdt elke foto uit rond de hele vogel. Draai vanuit de map met vol/, kies.txt en vogelkaders.json.
De hoogte van elke uitsnede is gelijk aan die van de vierkante versie, dus een vierkant vak toont altijd de hele vogel."""
import json, os, re, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image, ImageOps, ImageFilter
APP = sys.argv[1]; UIT = APP + '/fotos'
K = json.load(open('vogelkaders.json'))
SAMEN = {'kroonkraan-xm11', 'flamingo-g13', 'hop-j1', 'slobeend-j5', 'lepelaar-j1', 'scholekster-j2', 'valegier-g12'}   # meer dieren of dubbel gevonden
HAND = {'visdief-j0': (.27, .27, .74, .68), 'bontbek-j11': (.02, .08, .98, .95)}
RUIM = {'steltkluut-j4': (0, 0, 0, .3), 'flamingo-j0': (0, 0, 0, .22), 'sahel-g0': (.5, 0, 0, .3), 'kluut-j1': (0, 0, 0, .15)}  # poten of staart die buiten het kader vielen

KRAP = set()   # foto's waarbij de vogel maar net past

def kader(n, W, H):
    if n in HAND: a = HAND[n]; return a[0]*W, a[1]*H, a[2]*W, a[3]*H
    r = K[n + '.jpg']; b = r['b']; b = b if n in SAMEN else b[:1]
    x0, y0, x1, y1 = min(q[0] for q in b), min(q[1] for q in b), max(q[2] for q in b), max(q[3] for q in b)
    e = RUIM.get(n, (0, 0, 0, .03)); w, h = x1-x0, y1-y0
    return max(0, x0-e[0]*w), max(0, y0-e[1]*h), min(W, x1+e[2]*w), min(H, y1+e[3]*h)

def verleng(im, l, t, r, b, ruimte):
    """Achtergrond doortrekken: gespiegeld en steeds waziger, zodat de vogel heel blijft."""
    a = np.asarray(im); H, W = a.shape[:2]
    # alleen de strook tussen vogel en rand wordt gespiegeld, anders verschijnt zijn kop dubbel
    d = [int(max(10, .85*q)) for q in ruimte]; vul = lambda deel, wat: np.pad(deel, wat + ((0, 0),), 'symmetric')
    p = a
    if t: p = np.concatenate([vul(p[:d[1]], ((t, 0), (0, 0)))[:t], p])
    if b: p = np.concatenate([p, vul(p[-d[3]:], ((0, b), (0, 0)))[-b:]])
    if l: p = np.concatenate([vul(p[:, :d[0]], ((0, 0), (l, 0)))[:, :l], p], 1)
    if r: p = np.concatenate([p, vul(p[:, -d[2]:], ((0, 0), (0, r)))[:, -r:]], 1)
    q = Image.fromarray(p); m = max(l, t, r, b); s = min(W, H)
    y, x = np.mgrid[0:p.shape[0], 0:p.shape[1]]
    d = np.maximum.reduce([l-x, x-(l+W-1), t-y, y-(t+H-1), np.zeros_like(x)])
    for straal, van in ((s*.012, 0), (s*.04, s*.03), (s*.08, s*.09)):
        k = np.clip((d-van)/(s*.05), 0, 1)
        q = Image.composite(q.filter(ImageFilter.GaussianBlur(straal)), q, Image.fromarray((k*255).astype('uint8')))
    return q

def onrust(im, a, b):
    """Hoeveel detail er in de strook tussen vogel en rand zit; een strook die te smal is om te spiegelen telt als druk."""
    if b-a < 12: return 1e9
    p = np.asarray(im.crop((0, int(a), im.width, int(b))).convert('L').filter(ImageFilter.GaussianBlur(1)), dtype=float)
    return np.abs(np.diff(p, axis=0)).mean() + np.abs(np.diff(p, axis=1)).mean()

def maak(j):
    id, k, c = j; n = f'{id}-{c}'
    im = ImageOps.exif_transpose(Image.open(f'vol/{n}.jpg')).convert('RGB'); W, H = im.size
    x0, y0, x1, y1 = kader(n, W, H); m = max(x1-x0, y1-y0); kl = min(W, H)
    s = m*1.3
    if s > kl: s = max(m*(1.01 if n in KRAP else 1.1), kl)           # weinig ruimte: liever krap dan de achtergrond verlengen
    s = max(s, min(kl, 420)); cx, cy = (x0+x1)/2, (y0+y1)/2
    def plek(c, s, L):                      # binnen de foto als het kan, anders eromheen
        return min(max(c-s/2, 0), L-s) if s <= L else (L-s)/2 if abs(c-L/2) < .02*L else min(max(c-s/2, L-s), 0)
    y = plek(cy, s, H); xs = plek(cx, s, W)
    if s > H:                               # vogel raakt de rand: daar niet verlengen
        if y1 > .97*H: y = H-s
        elif y0 < .03*H: y = 0
        else:                               # verleng alleen de rustigste kant, in een bloem of tak zie je het
            boven, onder = onrust(im, 0, y0), onrust(im, y1, H)
            if boven < .6*onder: y = H-s
            elif onder < .6*boven: y = 0
    w = max(s, min(s*1.5, W)); x = plek(cx, w, W)
    x = min(max(x, xs+s-w), xs)
    l, t, r, b = [int(np.ceil(max(0, q))) for q in (-x, -y, x+w-W, y+s-H)]
    if max(l, t, r, b) > 0: im = verleng(im, l, t, r, b, (x0, y0, W-x1, H-y1))
    x += l; xs += l; y += t; x0 += l; x1 += l; y0 += t; y1 += t
    g = im.crop([round(q) for q in (x, y, x+w, y+s)]); v = im.crop([round(q) for q in (xs, y, xs+s, y+s)])
    v.resize((480, 480), Image.LANCZOS).save(f'{UIT}/{id}-{k}-s.webp', quality=74, method=6)
    M = 1280 if k == 'm' else 960
    g.thumbnail((M, M), Image.LANCZOS); g.save(f'{UIT}/{id}-{k}.webp', quality=74, method=6)
    pos = 50 if w-s < 1 else 100*(xs-x)/(w-s)
    return id, k, g.width, g.height, round(pos), [round(100*q, 1) for q in ((x0-x)/w, (y0-y)/s, (x1-x)/w, (y1-y)/s)], round(max(l, t, r, b)/s, 2)

if __name__ == '__main__':
    F = open(APP + '/fotos.js').read(); i = F.index('const FOTOS=')+12; foto, e = json.JSONDecoder().raw_decode(F[i:])
    jobs = [(r.split()[0], *q.split(':')) for r in open('kies.txt') if r.strip() for q in r.split()[1:]]
    jobs = [j for j in jobs if j[1] in foto.get(j[0], {})]
    with ProcessPoolExecutor() as ex: R = list(ex.map(maak, jobs))
    vak = {}
    for id, k, w, h, p, b, v in R:
        foto[id][k].update(w=w, h=h, x=p, y=50); vak[f'{id}-{k}'] = b
    open(APP + '/fotos.js', 'w').write(F[:i] + json.dumps(foto, ensure_ascii=False, separators=(',', ':')) + F[i+e:])
    json.dump(vak, open(os.path.dirname(os.path.abspath(__file__)) + '/vogelvak.json', 'w'))
    print(len(R), "foto's; achtergrond verlengd:", {f'{r[0]}-{r[1]}': r[6] for r in R if r[6] > .02})
    over = [f'{i}-{k}' for i, d in foto.items() for k in d if f'{i}-{k}' not in vak]; print('niet behandeld:', over)
    n = len(R); T = 200; C = 12; S = Image.new('RGB', (C*T, -(-n//C)*T), 'white')
    for q, r in enumerate(R): S.paste(Image.open(f'{UIT}/{r[0]}-{r[1]}-s.webp').resize((T-4, T-4)), (q % C*T, q//C*T))
    S.save(sys.argv[2], quality=88)
