"""Maakt de beelden van de app kleiner zonder zichtbaar verschil: python3 gereedschap/kleiner.py
Draai dit na koppen.py en voor uitgeven.py. Een bestand verandert alleen als het duidelijk kleiner wordt en vrijwel gelijk
blijft, ook op een donkere achtergrond. Nog een keer draaien verandert dus niets meer aan bestanden die al klein zijn.
Bij tekeningen ging de helft op aan de doorzichtigheid. Op scherpe veerranden zijn 8 stappen genoeg; zachte overgangen
(schaduw, weerspiegeling) houden er 39, want met minder zie je daar trapjes."""
import io, os, sys
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'trek-vogels', 'app', 'fotos')


def vlak(beeld, grond):
    a = np.asarray(beeld, float)
    return a if a.shape[2] == 3 else a[..., :3] * a[..., 3:] / 255 + np.array(grond) * (1 - a[..., 3:] / 255)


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
    uit, nu = io.BytesIO(), beeld.copy()
    if laag:
        nu.putalpha(Image.fromarray(alfa(np.asarray(beeld.getchannel('A')))))
        nu.save(uit, 'WEBP', method=6, quality=58, alpha_quality=100)
    else:
        nu.save(uit, 'WEBP', method=6, quality=70)
    nieuw = uit.getvalue()
    if len(nieuw) > oud * 0.92:
        return oud, oud, laag, naam
    terug = Image.open(io.BytesIO(nieuw)).convert(beeld.mode)
    fout = max(((vlak(beeld, g) - vlak(terug, g)) ** 2).mean() for g in ((235, 235, 215), (30, 50, 35))[: 1 + laag])
    if 10 * np.log10(255**2 / max(fout, 1e-9)) < 39.5:
        return oud, oud, laag, naam
    with open(pad, 'wb') as f:
        f.write(nieuw)
    return oud, len(nieuw), laag, naam


if __name__ == '__main__':
    # zonder namen: alle beelden; met namen (kluut visdief): alleen die vogels
    wie = tuple(x + '-' for x in sys.argv[1:])
    with ProcessPoolExecutor(4) as e:
        r = list(e.map(een, sorted(n for n in os.listdir(MAP) if n.endswith('.webp') and (not wie or n.startswith(wie))), chunksize=6))
    for laag in (True, False):
        d = [x for x in r if x[2] == laag]
        print('tekeninglagen' if laag else 'andere beelden', len(d), f'{sum(x[0] for x in d) / 1e6:.1f} MB ->', f'{sum(x[1] for x in d) / 1e6:.1f} MB,', sum(x[1] < x[0] for x in d), 'veranderd')
