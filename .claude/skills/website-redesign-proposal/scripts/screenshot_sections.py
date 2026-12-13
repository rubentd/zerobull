#!/usr/bin/env python3
"""Toma las capturas del rediseño para los slides.

Uso:
  python3 screenshot_sections.py page.html out/shots hero=viewport services=#services about=#about

- "viewport" captura la primera pantalla (1440x900) con header incluido.
- Un selector CSS captura solo esa sección; el header sticky se vuelve estático
  para que no tape el inicio de la sección.
- --offline bloquea las peticiones de red (útil cuando el sandbox no llega a
  CDNs; las imágenes externas se ven vacías, así que conviene embeber las fotos).
- --css "..." inyecta CSS extra solo para la captura (por ejemplo, reemplazar
  una foto que falta por un panel de color).
- También genera m1.png (portada en móvil, 390x844) para revisar el responsive.
"""
import argparse, pathlib
from playwright.sync_api import sync_playwright

ap = argparse.ArgumentParser()
ap.add_argument("html"); ap.add_argument("outdir"); ap.add_argument("shots", nargs="+")
ap.add_argument("--offline", action="store_true"); ap.add_argument("--css", default="")
a = ap.parse_args()
out = pathlib.Path(a.outdir); out.mkdir(parents=True, exist_ok=True)
url = pathlib.Path(a.html).resolve().as_uri()
STATIC = "header,header.main,.header,[class*=sticky]{position:relative!important;top:auto!important}"

with sync_playwright() as p:
    try:
        b = p.chromium.launch()
    except Exception:  # sin el Chromium de Playwright: usa el preinstalado
        b = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    def page(w, h, dpr, extra=""):
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=dpr)
        if a.offline:
            pg.route("**/*", lambda r: r.abort() if r.request.url.startswith("http") else r.continue_())
        pg.goto(url); pg.wait_for_load_state("networkidle")
        if a.css or extra: pg.add_style_tag(content=a.css + extra)
        pg.wait_for_timeout(400)
        return pg
    top = page(1440, 900, 2)
    sec = page(1440, 900, 2, STATIC)
    for spec in a.shots:
        name, target = spec.split("=", 1)
        if target == "viewport":
            top.screenshot(path=str(out / f"{name}.png"))
        else:
            sec.locator(target).first.screenshot(path=str(out / f"{name}.png"))
        print(out / f"{name}.png")
    page(390, 844, 3).screenshot(path=str(out / "m1.png"))
    b.close()
