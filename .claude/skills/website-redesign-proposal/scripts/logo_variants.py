#!/usr/bin/env python3
"""Genera variantes del logo del cliente: blanca (para slides y footers oscuros)
y un base64 listo para incrustar en el HTML.

Uso:
  python3 logo_variants.py logo.png out/
Salida: out/logo.png, out/logo_white.png, out/logo.b64, out/logo_white.b64
y muestra el color dominante (útil para sacar el color de marca).

Si el logo tiene fondo blanco sólido (sin transparencia), se quita el blanco antes.
"""
import base64, pathlib, sys
from collections import Counter
from PIL import Image


def pixels(img):
    return list(img.get_flattened_data() if hasattr(img, "get_flattened_data") else img.getdata())


src, out = pathlib.Path(sys.argv[1]), pathlib.Path(sys.argv[2])
out.mkdir(parents=True, exist_ok=True)
im = Image.open(src).convert("RGBA")
px = pixels(im)
if all(a == 255 for *_, a in px[:: max(1, len(px) // 2000)]):
    # sin transparencia: el blanco (y casi blanco) pasa a transparente
    px = [(r, g, b, 0 if min(r, g, b) > 235 else a) for r, g, b, a in px]
    im.putdata(px)
im.save(out / "logo.png")
w = Image.new("RGBA", im.size)
w.putdata([(255, 255, 255, a) for *_, a in pixels(im)])
w.save(out / "logo_white.png")
for n in ("logo", "logo_white"):
    (out / f"{n}.b64").write_text(base64.b64encode((out / f"{n}.png").read_bytes()).decode())
top = Counter(p[:3] for p in pixels(im) if p[3] > 250).most_common(3)
print("Colores dominantes:", ["#%02X%02X%02X" % c for c, _ in top])
