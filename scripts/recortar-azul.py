"""Quita el fondo azul cobalto de las fotos generadas para "Arma la tuya".

Uso:  python3 scripts/recortar-azul.py <entrada> <salida.webp> [--keep-largest]

- Calcula la transparencia según cuánto domina el azul sobre el rojo y el verde
  (ningún ingrediente es azul, así que el recorte queda limpio).
- Quita el tinte azul que queda en los bordes semitransparentes.
- Con --keep-largest conserva solo la pieza más grande (descarta motas sueltas).
- Recorta al contenido y guarda en WebP con transparencia.
"""
import sys
from PIL import Image, ImageDraw, ImageFilter


def main(src: str, dst: str, keep_largest: bool) -> None:
    im = Image.open(src).convert("RGB")
    w, h = im.size
    px = im.load()
    alpha = Image.new("L", (w, h))
    ap = alpha.load()
    out = Image.new("RGBA", (w, h))
    op = out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            dom = b - max(r, g)
            a = 0 if dom > 90 else (255 if dom < 30 else int(255 * (90 - dom) / 60))
            ap[x, y] = a
            # despill: en los bordes, bajar el azul al nivel del canal más alto restante
            if a < 255 and b > max(r, g):
                b = max(r, g)
            op[x, y] = (r, g, b, 255)

    if keep_largest:
        solid = alpha.point(lambda v: 255 if v > 128 else 0)
        bbox = solid.getbbox()
        if bbox:
            # semilla: el píxel opaco más cercano al centro (en piezas curvas o con
            # agujero, como un anillo de aceituna, el centro exacto es fondo)
            cx, cy = (bbox[0] + bbox[2]) // 2, (bbox[1] + bbox[3]) // 2
            sp = solid.load()
            seed, best = (cx, cy), None
            for yy in range(bbox[1], bbox[3], 3):
                for xx in range(bbox[0], bbox[2], 3):
                    if sp[xx, yy] == 255:
                        d = (xx - cx) ** 2 + (yy - cy) ** 2
                        if best is None or d < best:
                            best, seed = d, (xx, yy)
            ImageDraw.floodfill(solid, seed, 200)
            keep = solid.point(lambda v: 255 if v == 200 else 0).filter(ImageFilter.MaxFilter(5))
            alpha = Image.composite(alpha, Image.new("L", (w, h), 0), keep)

    alpha = alpha.filter(ImageFilter.GaussianBlur(0.6))
    out.putalpha(alpha)
    out = out.crop(alpha.point(lambda v: 255 if v > 8 else 0).getbbox())
    out.save(dst, "WEBP", quality=88, method=6)
    print(dst, out.size)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], "--keep-largest" in sys.argv)
