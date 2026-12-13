#!/usr/bin/env python3
"""Arma la propuesta en PDF (3 slides + slide de CTA "Hablemos") a partir de un JSON.

Uso:
  python3 build_deck.py config.json

El JSON (ver templates/deck.example.json):
{
  "lang": "es",
  "output": "out/ACME-Propuesta-Rediseno.pdf",
  "client": {"name": "ACME", "url": "acme.cl", "logo": "out/logo_white.png"},
  "theme": {"bg": "#0A1F3D", "accent": "#1C56A4", "accent_soft": "#9DBBE6"},
  "slides": [
    {"eyebrow": "Portada", "title": "…", "bullets": ["…", "…"], "image": "out/shots/hero.png"},
    {"eyebrow": "Servicios", ...},
    {"eyebrow": "Nosotros", ...}
  ],
  "cta": {"title": "Hablemos", "text": "…", "button": "Agendar una reunión"}
}

- Los slides usan el color de fondo de la marca del cliente (theme.bg), oscuro.
- El logo del cliente debe ser una versión clara (blanca) para fondo oscuro.
- La firma de zerøbull y el contacto se agregan solos en cada slide.
- Las rutas relativas se resuelven desde la carpeta del JSON.
- Las capturas de cada slide se reducen a 1800 px de ancho y se incrustan como
  JPEG (calidad 82): las capturas retina en PNG dejaban el PDF en ~11 MB; así
  queda en ~1 MB sin pérdida visible.
- Cada slide lleva el aviso "Concepto no solicitado… no afiliado ni aprobado por <cliente>".
  Si el cliente pidió la propuesta, se puede cambiar con "disclaimer": "texto" o quitar con "disclaimer": "".
"""
import base64, json, mimetypes, pathlib, sys, html as H

SKILL = pathlib.Path(__file__).resolve().parent.parent
REPO = SKILL.parent.parent.parent
ZB_LOGO = REPO / "public/assets/logos/zerobull-wordmark-orange-slash-cream.svg"
ZB = {
    "email": "contacto@zerobull.agency",
    "site": "zerobull.agency",
    "whatsapp": "+56 9 8263 6846",
    "whatsapp_link": "https://wa.me/56982636846",
    "instagram": "@zerobull.agency",
}
TXT = {
    "es": {"by": "Propuesta de diseño por", "proposal": "Propuesta de rediseño para",
           "cta_title": "Hablemos", "cta_eyebrow": "Siguiente paso",
           "cta_text": "Si deseas escuchar más de nuestras ideas y trabajar con nosotros, escríbenos.",
           "button": "Escríbenos", "email": "Correo", "wa": "WhatsApp", "web": "Sitio web",
           "disclaimer": "Concepto no solicitado preparado por zerøbull. No está afiliado ni aprobado por {name}."},
    "en": {"by": "Design proposal by", "proposal": "Redesign proposal for",
           "cta_title": "Let's talk", "cta_eyebrow": "Next step",
           "cta_text": "If you want to hear more of our ideas and work with us, get in touch.",
           "button": "Get in touch", "email": "Email", "wa": "WhatsApp", "web": "Website",
           "disclaimer": "Unsolicited concept prepared by zerøbull. Not affiliated with or endorsed by {name}."},
}


def data_uri(path):
    p = pathlib.Path(path)
    mime = mimetypes.guess_type(p.name)[0] or "image/png"
    return f"data:{mime};base64," + base64.b64encode(p.read_bytes()).decode()


SHOT_MAX_W, SHOT_QUALITY = 1800, 82


def shot_uri(path):
    """Captura del slide: reducida y en JPEG para que el PDF no pese de más."""
    from io import BytesIO
    from PIL import Image
    im = Image.open(path)
    if im.mode in ("RGBA", "LA", "P"):
        im = im.convert("RGBA")
        bg = Image.new("RGB", im.size, "white")
        bg.paste(im, mask=im.split()[-1])
        im = bg
    else:
        im = im.convert("RGB")
    if im.width > SHOT_MAX_W:
        im = im.resize((SHOT_MAX_W, round(im.height * SHOT_MAX_W / im.width)), Image.LANCZOS)
    buf = BytesIO()
    im.save(buf, "JPEG", quality=SHOT_QUALITY, optimize=True, progressive=True)
    return "data:image/jpeg;base64," + base64.b64encode(buf.getvalue()).decode()


def launch_chromium(p):
    """Usa el Chromium de Playwright; si falta, el preinstalado en /opt/pw-browsers."""
    try:
        return p.chromium.launch()
    except Exception:
        return p.chromium.launch(executable_path="/opt/pw-browsers/chromium")


def main(cfg_path):
    cfg_path = pathlib.Path(cfg_path).resolve()
    base = cfg_path.parent
    cfg = json.loads(cfg_path.read_text())
    rel = lambda p: str((base / p).resolve())
    lang = cfg.get("lang", "es")
    t = TXT[lang]
    client = cfg["client"]
    th = {"bg": "#0A1F3D", "accent": "#1C56A4", "accent_soft": "#9DBBE6", **cfg.get("theme", {})}
    slides = cfg["slides"]
    total = len(slides)
    cta = {"title": t["cta_title"], "text": t["cta_text"], "button": t["button"], **cfg.get("cta", {})}
    zb = data_uri(ZB_LOGO)
    clogo = data_uri(rel(client["logo"])) if client.get("logo") else None
    name = H.escape(client["name"])
    disc = H.escape(cfg.get("disclaimer", t["disclaimer"]).replace("{name}", client["name"]))
    disc_html = f'<div class="disc">{disc}</div>' if disc else ""
    mail = f"mailto:{ZB['email']}?subject=" + H.escape(f"{t['proposal']} {client['name']}").replace(" ", "%20")

    css = f"""
@page{{size:1920px 1080px;margin:0}}
*{{margin:0;padding:0;box-sizing:border-box}}
body{{font-family:Inter,"Helvetica Neue",Arial,sans-serif;-webkit-print-color-adjust:exact;print-color-adjust:exact}}
a{{color:inherit;text-decoration:none}}
.s{{width:1920px;height:1080px;background:{th['bg']};color:#fff;position:relative;overflow:hidden;page-break-after:always}}
.s:before{{content:"";position:absolute;right:-300px;top:-300px;width:900px;height:900px;border-radius:50%;background:radial-gradient(circle,{th['accent']}59,{th['accent']}00 70%)}}
.grid{{display:grid;grid-template-columns:440px 1fr;gap:56px;padding:90px 90px 110px 100px;height:100%}}
.l{{display:flex;flex-direction:column;position:relative;z-index:1}}
.clogo{{height:40px;width:auto;max-width:260px;object-fit:contain;align-self:flex-start}}
.clientname{{font-weight:700;font-size:26px;letter-spacing:.02em}}
.num{{font-family:Georgia,serif;font-size:120px;line-height:1;color:{th['accent']};margin-top:auto;font-weight:600}}
.eye{{font-size:16px;font-weight:600;letter-spacing:.18em;text-transform:uppercase;color:{th['accent_soft']};margin-top:18px}}
h1{{font-family:Georgia,"Times New Roman",serif;font-weight:600;font-size:46px;line-height:1.12;margin:16px 0 34px;letter-spacing:-.01em}}
ul{{list-style:none;display:grid;gap:16px;margin-bottom:auto}}
li{{font-size:19px;line-height:1.45;color:#D5DCE7;padding-left:22px;position:relative}}
li:before{{content:"";position:absolute;left:0;top:11px;width:8px;height:8px;border-radius:50%;background:{th['accent_soft']}}}
li b{{color:#fff}}
.r{{display:flex;align-items:center;justify-content:center;position:relative;z-index:1}}
.frame{{background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 40px 90px -30px rgba(0,0,0,.65);max-width:100%;display:flex;flex-direction:column}}
.bar{{height:36px;background:#EDF0F5;display:flex;align-items:center;gap:8px;padding:0 16px;flex:0 0 36px}}
.bar i{{width:11px;height:11px;border-radius:50%;background:#C9D0DC}}
.bar span{{margin-left:16px;flex:1;max-width:420px;height:22px;border-radius:6px;background:#fff;font-size:12px;color:#7A859A;display:flex;align-items:center;padding-left:12px}}
.frame img{{display:block;max-height:828px;max-width:100%;object-fit:contain}}
.foot{{position:absolute;left:100px;right:90px;bottom:34px;z-index:2;display:flex;align-items:center;justify-content:space-between;font-size:14px;color:rgba(255,255,255,.55)}}
.foot .lft{{display:flex;flex-direction:column;gap:4px}}
.disc{{font-size:12px;color:rgba(255,255,255,.42)}}
.cta .disc{{position:absolute;left:160px;bottom:40px;font-size:14px}}
.zb{{display:flex;align-items:center;gap:14px}}
.zb img{{height:22px;width:auto}}
.zb .sep{{width:1px;height:16px;background:rgba(255,255,255,.25)}}
.pill{{display:inline-flex;align-items:center;gap:8px;background:#EE6644;color:#111;font-weight:700;font-size:14px;padding:8px 16px;border-radius:999px}}
/* CTA */
.cta{{display:flex;flex-direction:column;justify-content:center;padding:0 160px;height:100%;position:relative;z-index:1}}
.cta .zblogo{{height:54px;width:auto;align-self:flex-start;margin-bottom:70px}}
.cta h1{{font-size:140px;margin:18px 0 30px;line-height:1}}
.cta p{{font-size:26px;line-height:1.5;color:#D5DCE7;max-width:980px}}
.cta .btn{{display:inline-flex;align-self:flex-start;margin-top:54px;background:#EE6644;color:#111;font-weight:700;font-size:24px;padding:22px 40px;border-radius:999px}}
.contacts{{display:flex;gap:70px;margin-top:70px;padding-top:36px;border-top:1px solid rgba(255,255,255,.18)}}
.contacts .k{{font-size:14px;letter-spacing:.14em;text-transform:uppercase;color:{th['accent_soft']};font-weight:600}}
.contacts .v{{font-size:24px;margin-top:8px;font-weight:500}}
"""
    out = [f'<!DOCTYPE html><html lang="{lang}"><head><meta charset="utf-8"><style>{css}</style></head><body>']
    for i, s in enumerate(slides, 1):
        n = f"{i:02d}"
        logo = f'<img class="clogo" src="{clogo}" alt="{name}">' if clogo else f'<div class="clientname">{name}</div>'
        bul = "".join(f"<li>{b}</li>" for b in s.get("bullets", []))
        out.append(f'''<section class="s"><div class="grid"><div class="l">{logo}
<div class="num">{n}</div><div class="eye">{H.escape(s.get("eyebrow",""))}</div><h1>{H.escape(s["title"])}</h1><ul>{bul}</ul></div>
<div class="r"><div class="frame"><div class="bar"><i></i><i></i><i></i><span>{H.escape(client.get("url",""))}</span></div>
<img src="{shot_uri(rel(s["image"]))}"></div></div></div>
<div class="foot"><div class="lft"><span>{t["proposal"]} {name} · {n}/{total:02d}</span>{disc_html}</div>
<div class="zb"><span>{t["by"]}</span><img src="{zb}" alt="zerøbull"><span class="sep"></span><a href="{mail}">{ZB["email"]}</a><a class="pill" href="{mail}">{H.escape(cta["title"])} →</a></div></div></section>''')
    out.append(f'''<section class="s"><div class="cta"><img class="zblogo" src="{zb}" alt="zerøbull">
<div class="eye">{t["cta_eyebrow"]} · {name}</div><h1>{H.escape(cta["title"])}.</h1><p>{H.escape(cta["text"])}</p>
<a class="btn" href="{mail}">{H.escape(cta["button"])} →</a>
<div class="contacts"><div><div class="k">{t["email"]}</div><div class="v"><a href="{mail}">{ZB["email"]}</a></div></div>
<div><div class="k">{t["wa"]}</div><div class="v"><a href="{ZB["whatsapp_link"]}">{ZB["whatsapp"]}</a></div></div>
<div><div class="k">{t["web"]}</div><div class="v"><a href="https://{ZB["site"]}">{ZB["site"]}</a></div></div></div>{disc_html}</div></section>''')
    out.append("</body></html>")

    pdf = pathlib.Path(rel(cfg["output"]))
    pdf.parent.mkdir(parents=True, exist_ok=True)
    html_path = pdf.with_suffix(".deck.html")
    html_path.write_text("".join(out))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = launch_chromium(p)
        pg = b.new_page(viewport={"width": 1920, "height": 1080})
        pg.goto(html_path.as_uri())
        pg.wait_for_timeout(500)
        pg.pdf(path=str(pdf), width="1920px", height="1080px", print_background=True)
        b.close()
    print(pdf)


if __name__ == "__main__":
    main(sys.argv[1])
