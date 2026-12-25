"""Maakt de beelden van de app kleiner zonder zichtbaar verschil: python3 gereedschap/kleiner.py
Draai dit na elke nieuwe groep vogels, voor uitgeven.py. Een bestand verandert alleen als het minstens 15% kleiner wordt
en vrijwel gelijk blijft (PSNR 39,5 of hoger). Nog een keer draaien verandert dus niets meer aan bestanden die al klein zijn."""
import io, os
from concurrent.futures import ProcessPoolExecutor
import numpy as np
from PIL import Image

MAP = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'trek-vogels', 'app', 'fotos')


def vlak(beeld):
    a = np.asarray(beeld, float)
    return a if a.shape[2] == 3 else a[..., :3] * a[..., 3:] / 255 + 230 * (1 - a[..., 3:] / 255)


def een(naam):
    pad = os.path.join(MAP, naam)
    oud = os.path.getsize(pad)
    beeld = Image.open(pad)
    laag = beeld.mode == 'RGBA'  # doorzichtige laag van een tekening
    beeld = beeld.convert('RGBA' if laag else 'RGB')
    uit = io.BytesIO()
    beeld.save(uit, 'WEBP', method=6, **(dict(quality=80, alpha_quality=85) if laag else dict(quality=76)))
    nieuw = uit.getvalue()
    fout = ((vlak(beeld) - vlak(Image.open(io.BytesIO(nieuw)).convert(beeld.mode))) ** 2).mean()
    if len(nieuw) > oud * 0.85 or 10 * np.log10(255**2 / max(fout, 1e-9)) < 39.5:
        return oud, oud, laag
    with open(pad, 'wb') as f:
        f.write(nieuw)
    return oud, len(nieuw), laag


if __name__ == '__main__':
    with ProcessPoolExecutor(4) as e:
        r = list(e.map(een, sorted(n for n in os.listdir(MAP) if n.endswith('.webp')), chunksize=8))
    for laag in (True, False):
        d = [x for x in r if x[2] == laag]
        print('tekeninglagen' if laag else 'andere beelden', len(d), f'{sum(x[0] for x in d) / 1e6:.1f} MB ->', f'{sum(x[1] for x in d) / 1e6:.1f} MB,', sum(x[1] < x[0] for x in d), 'veranderd')
