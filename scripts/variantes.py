"""Versiones reducidas en WebP de las imágenes de public/images.

Para cada imagen JPG/PNG/WebP crea, al lado del original:
  nombre.w800.webp   (ancho 800 o el original si es más estrecha)
  nombre.w1400.webp  (solo si la original mide más de 1100 px)
  nombre.w2400.webp  (solo si la original mide más de 1900 px)
y escribe data/variantes.json con {ruta: [[ancho, alto, ruta_variante], ...]}.

La web usa ese índice (lib/imagenes.ts) para servir la versión adecuada
a cada pantalla con srcset. Ejecutar tras añadir o cambiar imágenes:
  python3 scripts/variantes.py
Solo regenera las variantes que faltan o son más antiguas que el original.
"""
import json
import os
import sys
from concurrent.futures import ProcessPoolExecutor

from PIL import Image, ImageOps

RAIZ = os.path.join(os.path.dirname(__file__), '..')
PUB = os.path.join(RAIZ, 'public')
SALIDA = os.path.join(RAIZ, 'data', 'variantes.json')
ANCHOS = [(800, 0), (1400, 1100), (2400, 1900)]  # (ancho destino, ancho mínimo del original)
EXT = ('.jpg', '.jpeg', '.png', '.webp')


def es_variante(nombre):
    return '.w800.' in nombre or '.w1400.' in nombre or '.w2400.' in nombre


def procesar(ruta_abs):
    rel = '/' + os.path.relpath(ruta_abs, PUB).replace(os.sep, '/')
    base = os.path.splitext(ruta_abs)[0]
    try:
        with Image.open(ruta_abs) as im:
            im = ImageOps.exif_transpose(im)
            w, h = im.size
            if w < 120:
                return rel, []
            tiene_alfa = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
            im = im.convert('RGBA' if tiene_alfa else 'RGB')
            out = []
            for ancho, minimo in ANCHOS:
                if w <= minimo:
                    continue
                destino_w = min(ancho, w)
                destino_h = round(h * destino_w / w)
                destino = f'{base}.w{ancho}.webp'
                if not (os.path.exists(destino) and os.path.getmtime(destino) >= os.path.getmtime(ruta_abs)):
                    r = im if destino_w == w else im.resize((destino_w, destino_h), Image.LANCZOS)
                    r.save(destino, 'WEBP', quality=78 if ancho >= 1400 else 80, method=5)
                out.append([destino_w, destino_h, '/' + os.path.relpath(destino, PUB).replace(os.sep, '/')])
                if destino_w == w:
                    break
            return rel, out
    except Exception as e:  # imagen dañada: se sirve el original
        print('ERROR', rel, e, file=sys.stderr)
        return rel, []


def main():
    rutas = []
    for d, _, fs in os.walk(os.path.join(PUB, 'images')):
        for f in fs:
            if f.lower().endswith(EXT) and not es_variante(f):
                rutas.append(os.path.join(d, f))
    indice = {}
    with ProcessPoolExecutor() as ex:
        for rel, out in ex.map(procesar, sorted(rutas), chunksize=8):
            if out:
                indice[rel] = out
    with open(SALIDA, 'w') as fh:
        json.dump(indice, fh, ensure_ascii=False, separators=(',', ':'), sort_keys=True)
    print(f'{len(indice)} imágenes con variantes → {os.path.relpath(SALIDA, RAIZ)}')


if __name__ == '__main__':
    main()
