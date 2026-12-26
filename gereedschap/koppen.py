"""Maakt van elke getekende vogel per kleed een klein kopje (fotos/{id}-{kleed}k.webp): python3 gereedschap/koppen.py [id ...]
De app toont die in overzichten, zodat een telefoon niet voor elk vakje de volle tekening van 2080 pixels hoeft te laden.
Draai dit na het tekenen en na een wijziging van `uit` of `uitk` in platen.js, en voor kleiner.py."""
import json, os, subprocess, sys
from concurrent.futures import ProcessPoolExecutor
from PIL import Image

APP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'trek-vogels', 'app')
MEDIA = os.path.join(APP, '..', '..', 'media')
MAAT = 420
LEES = """const s=require('fs').readFileSync(process.argv[1],'utf8');const P=new Function(s+';return PLATEN')();
console.log(JSON.stringify(Object.entries(P).flatMap(([id,p])=>Object.keys(p.kl).map(k=>[id,k,p.uitk?.[k]||p.uit]))))"""


def kop(x):
    id, k, (mx, my, breed) = x
    a = Image.open(f'{MEDIA}/fotos/{id}-{k}l.webp').convert('RGBA')
    s = a.width / 800
    vak = tuple(round(v * s) for v in (mx - breed / 2, my - breed / 2, mx + breed / 2, my + breed / 2))
    # eerst met voorvermenigvuldigde doorzichtigheid verkleinen, anders krijgen veren een donker randje
    b = a.crop(vak).convert('RGBa').resize((MAAT, MAAT), Image.LANCZOS).convert('RGBA')
    naam = f'{MEDIA}/fotos/{id}-{k}k.webp'
    b.save(naam, 'WEBP', quality=78, alpha_quality=85, method=6)
    return os.path.getsize(naam)


if __name__ == '__main__':
    werk = json.loads(subprocess.check_output(['node', '-e', LEES, f'{APP}/platen.js']))
    werk = [x for x in werk if len(sys.argv) < 2 or x[0] in sys.argv[1:]]
    with ProcessPoolExecutor(4) as e:
        r = list(e.map(kop, werk))
    print(len(r), 'koppen', f'{sum(r) / 1e6:.2f} MB')
