"""Maakt de beelden van de app kleiner zonder zichtbaar verschil: python3 gereedschap/kleiner.py
Draai dit na koppen.py en voor uitgeven.py. Een bestand verandert alleen als het duidelijk kleiner wordt en vrijwel gelijk
blijft, ook op een donkere achtergrond. Nog een keer draaien verandert dus niets meer aan bestanden die al klein zijn.
Bij tekeningen ging de helft op aan de doorzichtigheid. Op scherpe veerranden zijn 8 stappen genoeg; zachte overgangen
(schaduw, weerspiegeling) houden er 39, want met minder zie je daar trapjes."""
import hashlib, io, json, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image
from scipy.ndimage import uniform_filter

BOEK = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'kleiner.json')  # wat al klein is, met controlegetal
MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'trek-vogels', 'app', 'fotos')


def vlak(beeld, grond):
    a = np.asarray(beeld, float)
    return a if a.shape[2] == 3 else a[..., :3] * a[..., 3:] / 255 + np.array(grond) * (1 - a[..., 3:] / 255)


def gelijk(a, b):
    """PSNR die meetelt wat je ziet: tussen drukke veertjes valt ruis weg, op egale vlakken telt hij helemaal mee."""
    fout, g = ((a - b) ** 2).mean(2), a.mean(2)
    druk = np.maximum(0, uniform_filter(g * g, 7) - uniform_filter(g, 7) ** 2)
    return 10 * np.log10(255**2 / max((fout / (1 + druk / 144)).mean(), 1e-9))


def alfa(a):
    a = a.astype(int)
    p = np.pad(a, 1, mode='edge')
    buur = [p[i : i + a.shape[0], j : j + a.shape[1]] for i in range(3) for j in range(3)]
    steil = np.max(buur, 0) - np.min(buur, 0) > 24
    uit = np.where(steil, np.round(a / 255 * 8) / 8, np.round(a / 255 * 39) / 39) * 255
    return np.round(np.where(a < 7, 0, np.where(a > 248, 255, uit))).astype('uint8')


def een(naam):
    pad = os.path.join(MAP, naam)
    oud = os.path.getsize(pad)
    beeld = Image.open(pad)
    laag = beeld.mode == 'RGBA'  # doorzichtige laag van een tekening
    beeld = beeld.convert('RGBA' if laag else 'RGB')
    nu, gronden = beeld.copy(), ((235, 235, 215), (30, 50, 35))[: 1 + laag]
    if laag:
        nu.putalpha(Image.fromarray(alfa(np.asarray(beeld.getchannel('A')))))
    for kwaliteit in (58, 68) if laag else (70, 78):  # drukke verentekening krijgt de hogere kwaliteit
        uit = io.BytesIO()
        nu.save(uit, 'WEBP', method=6, quality=kwaliteit, alpha_quality=100)
        nieuw = uit.getvalue()
        terug = Image.open(io.BytesIO(nieuw)).convert(beeld.mode)
        paren = [(vlak(beeld, g), vlak(terug, g)) for g in gronden]
        if min(10 * np.log10(255**2 / max(((a - b) ** 2).mean(), 1e-9)) for a, b in paren) >= 39.5:
            break
    if len(nieuw) > oud * 0.92:
        return oud, oud, laag, naam
    if min(gelijk(a, b) for a, b in paren) < 41.5:
        return oud, oud, laag, naam
    with open(pad, 'wb') as f:
        f.write(nieuw)
    return oud, len(nieuw), laag, naam


if __name__ == '__main__':
    # zonder namen: alle beelden; met namen (kluut visdief): alleen die vogels
    wie = tuple(x + '-' for x in sys.argv[1:])
    boek = json.load(open(BOEK)) if os.path.exists(BOEK) else {}
    merk = lambda n: hashlib.sha256(open(os.path.join(MAP, n), 'rb').read()).hexdigest()[:12]
    lijst = sorted(n for n in os.listdir(MAP) if n.endswith('.webp') and (not wie or n.startswith(wie)) and boek.get(n) != merk(n))
    with ProcessPoolExecutor(4) as e:
        r = list(e.map(een, lijst, chunksize=4))
    boek = {**{n: m for n, m in boek.items() if os.path.exists(os.path.join(MAP, n))}, **{n: merk(n) for n in lijst}}
    json.dump(boek, open(BOEK, 'w'), indent=0, sort_keys=True)
    for laag in (True, False):
        d = [x for x in r if x[2] == laag]
        print('tekeninglagen' if laag else 'andere beelden', len(d), f'{sum(x[0] for x in d) / 1e6:.1f} MB ->', f'{sum(x[1] for x in d) / 1e6:.1f} MB,', sum(x[1] < x[0] for x in d), 'veranderd')
