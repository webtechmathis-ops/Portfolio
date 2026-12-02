#!/usr/bin/env python3
"""
Génère les images du site (à relancer seulement si la photo change) :
- variantes de la photo (jpg / webp / avif, 600 / 360 / 128 px), nom de fichier volontairement bourré de mots-clés
- images Open Graph FR / EN (1200x630), rendues avec Playwright depuis un gabarit HTML
- apple-touch-icon.png et favicon.ico

    python3 _build/images.py chemin/vers/photo.jpg
"""
import base64
import pathlib
import sys

from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "_build"))
from content import PHOTO  # noqa: E402

IMG = ROOT / "assets" / "img"
IMG.mkdir(parents=True, exist_ok=True)


def photos(src):
    im = Image.open(src).convert("RGB")
    side = min(im.size)
    im = im.crop(((im.width - side) // 2, (im.height - side) // 2, (im.width + side) // 2, (im.height + side) // 2))
    for size, suffix in [(600, ""), (360, "-360"), (128, "-128")]:
        r = im.resize((size, size), Image.LANCZOS) if size != side else im
        r.save(IMG / f"{PHOTO}{suffix}.jpg", "JPEG", quality=84, optimize=True, progressive=True)
        r.save(IMG / f"{PHOTO}{suffix}.webp", "WEBP", quality=80, method=6)
        if size >= 360:
            r.save(IMG / f"{PHOTO}{suffix}.avif", "AVIF", quality=60)


OG = """<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:IT;src:url("data:font/woff2;base64,%(font)s") format("woff2");font-weight:100 900}
*{margin:0;box-sizing:border-box}body{width:1200px;height:630px;background:#F6F8FC;font-family:IT,sans-serif;color:#1F2330;position:relative;overflow:hidden}
.pad{position:absolute;left:72px;top:64px;right:440px}
.bar{display:flex;align-items:center;gap:14px;height:56px;padding:0 22px;border:1px solid #DCE2EF;border-radius:999px;background:#fff;font-size:21px;font-weight:500;width:640px}
.bar i{width:20px;height:20px;border:3px solid #2747D6;border-radius:50%%;display:block;flex:none}
.stats{margin-top:34px;color:#5B6173;font-size:19px}
.site{margin-top:18px;display:flex;align-items:center;gap:12px}.fav{width:36px;height:36px;border-radius:50%%;background:#E4EBFD;color:#2747D6;font-weight:800;font-size:15px;display:grid;place-items:center}
.n{font-size:18px;font-weight:500}.c{font-size:16px;color:#5B6173}.c b{font-weight:400;color:#1A7F3C}
h1{margin-top:14px;font-size:118px;line-height:.86;letter-spacing:-.058em;font-weight:800;color:#2747D6}
.role{margin-top:20px;font-size:34px;font-weight:650;letter-spacing:-.03em}
.ph{position:absolute;right:72px;top:150px;width:330px;height:330px;border-radius:32px;overflow:hidden}
.ph img{width:100%%;height:100%%;object-fit:cover}
.pr{position:absolute;right:72px;top:72px;display:flex;align-items:center;gap:10px;border:1px solid #DCE2EF;background:#fff;height:40px;padding:0 12px;border-radius:8px;font-size:13px;font-weight:600;color:#5B6173}
.pr span{display:flex;gap:2px;padding:2px;border:1px solid #b9c2d6}.pr span i{width:6px;height:12px;background:#3AA757}
</style></head><body>
<div class="pr">PageRank <span><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span> 10/10</div>
<div class="pad">
<div class="bar"><i></i>%(query)s</div>
<p class="stats">%(stats)s</p>
<div class="site"><span class="fav">MB</span><span><span class="n">Mathis Bricourt</span><br><span class="c"><b>mathis-bricourt.vercel.app</b> %(crumb)s</span></span></div>
<h1>Mathis<br>Bricourt</h1>
<p class="role">%(role)s</p>
</div>
<div class="ph"><img src="data:image/jpeg;base64,%(photo)s"></div>
</body></html>"""


def og_and_icons():
    from playwright.sync_api import sync_playwright

    font = base64.b64encode((ROOT / "assets/fonts/inter-tight-latin-wght-normal.woff2").read_bytes()).decode()
    photo = base64.b64encode((IMG / f"{PHOTO}.jpg").read_bytes()).decode()
    variants = {
        "fr": dict(query="mathis bricourt consultant seo geo", stats="Environ 1 résultat (0,26 secondes)", crumb="› cv", role="Consultant SEO / GEO à Paris"),
        "en": dict(query="mathis bricourt seo geo consultant", stats="About 1 result (0.26 seconds)", crumb="› resume", role="SEO / GEO consultant in Paris"),
    }
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={"width": 1200, "height": 630}, device_scale_factor=1)
        for lang, v in variants.items():
            pg.set_content(OG % dict(font=font, photo=photo, **v))
            pg.wait_for_timeout(300)
            png = IMG / f"og-{lang}.png"
            pg.screenshot(path=str(png))
            Image.open(png).convert("RGB").save(IMG / f"og-{lang}.jpg", "JPEG", quality=86, optimize=True, progressive=True)
            png.unlink()
        svg = (ROOT / "favicon.svg").read_text()
        pg2 = b.new_page(viewport={"width": 180, "height": 180})
        pg2.set_content('<html><body style="margin:0;background:#2747D6">' + svg.replace("<svg ", '<svg width="180" height="180" ') + "</body></html>")
        pg2.screenshot(path=str(ROOT / "apple-touch-icon.png"))
        b.close()
    Image.open(ROOT / "apple-touch-icon.png").convert("RGBA").save(ROOT / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])


if __name__ == "__main__":
    if len(sys.argv) > 1:
        photos(sys.argv[1])
    og_and_icons()
    print("images OK")
