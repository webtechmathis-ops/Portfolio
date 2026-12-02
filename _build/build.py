#!/usr/bin/env python3
"""
Génère les pages HTML statiques du site à partir de _build/content.py.

    python3 _build/build.py

Dépendance : jinja2 (pip install jinja2). Les fichiers générés sont commités :
Vercel n'a pas besoin de Python, il ne fait qu'injecter SITE_EMAIL (_build/inject.mjs).
"""
import hashlib
import json
import pathlib
import re
import sys

from jinja2 import Environment, FileSystemLoader, select_autoescape

ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "_build"))
from content import BASE_URL, CONTENT, EGG_PAGES, EMAIL, LASTMOD, LINKEDIN_URL, PHOTO  # noqa: E402

env = Environment(
    loader=FileSystemLoader(str(ROOT / "_build" / "templates")),
    autoescape=select_autoescape(["html", "j2"]),
    trim_blocks=True,
    lstrip_blocks=True,
)


def short_hash(path):
    return hashlib.sha1((ROOT / path).read_bytes()).hexdigest()[:10]


def egg_total():
    src = (ROOT / "assets/js/eggs.js").read_text(encoding="utf-8")
    return len(re.findall(r'\{ id: "[a-z]-[a-z0-9]+"', src))


HASHES = {
    "css": short_hash("assets/css/main.css"),
    "app": short_hash("assets/js/app.js"),
    "eggs": short_hash("assets/js/eggs.js"),
}
EGGS = egg_total()


def jsonld(c, url):
    person = {
        "@type": "Person",
        "@id": BASE_URL + "/#mathis",
        "name": "Mathis Bricourt",
        "givenName": "Mathis",
        "familyName": "Bricourt",
        "jobTitle": "Consultant SEO / GEO" if c["lang"] == "fr" else "SEO / GEO Consultant",
        "description": c["meta"]["description"],
        "url": BASE_URL + "/",
        "image": BASE_URL + "/assets/img/" + PHOTO + ".jpg",
        "email": "mailto:" + EMAIL,
        "address": {"@type": "PostalAddress", "addressLocality": "Saint-Ouen-sur-Seine", "addressRegion": "Île-de-France", "addressCountry": "FR"},
        "knowsLanguage": ["fr", "en", "es"],
        "knowsAbout": ["SEO", "Generative Engine Optimization", "SEO technique" if c["lang"] == "fr" else "Technical SEO",
                       "Netlinking" if c["lang"] == "fr" else "Link building", "Core Web Vitals", "Schema.org", "Log analysis", "Google Ads"],
        "worksFor": {"@type": "Organization", "name": "Gardenz"},
        "alumniOf": [
            {"@type": "EducationalOrganization", "name": "ESD Bordeaux"},
            {"@type": "EducationalOrganization", "name": "WIS Bordeaux"},
        ],
        "hasOccupation": {"@type": "Occupation", "name": "Consultant SEO / GEO" if c["lang"] == "fr" else "SEO / GEO Consultant",
                          "occupationLocation": {"@type": "City", "name": "Paris"}},
    }
    if LINKEDIN_URL:
        person["sameAs"] = [LINKEDIN_URL]
    data = {
        "@context": "https://schema.org",
        "@graph": [
            {"@type": "WebSite", "@id": BASE_URL + "/#website", "url": BASE_URL + "/", "name": "Mathis Bricourt",
             "inLanguage": ["fr-FR", "en"]},
            {"@type": "ProfilePage", "@id": url + "#profilepage", "url": url, "name": c["meta"]["title"],
             "inLanguage": "fr-FR" if c["lang"] == "fr" else "en", "isPartOf": {"@id": BASE_URL + "/#website"},
             "dateModified": LASTMOD, "mainEntity": {"@id": BASE_URL + "/#mathis"}},
            person,
        ],
    }
    s = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    return s.replace("</", "<\\/")


def write(rel, html):
    out = ROOT / rel
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(html, encoding="utf-8")
    print("  wrote", rel, f"({len(html.encode()) // 1024} Ko)")


def main():
    tpl = env.get_template("index.html.j2")
    for lang, c in CONTENT.items():
        url = BASE_URL + ("/" if lang == "fr" else "/en")
        html = tpl.render(c=c, base=BASE_URL, url=url, hashes=HASHES, photo=PHOTO, linkedin=LINKEDIN_URL,
                          og="/assets/img/og-" + lang + ".jpg", jsonld=jsonld(c, url), egg_total=EGGS)
        write("index.html" if lang == "fr" else "en/index.html", html)

    egg_tpl = env.get_template("egg.html.j2")
    comments = {
        "page-2": "Page 2. Le meilleur endroit pour cacher un cadavre. Noindex, évidemment.",
        "pbn": "Ce dossier est en Disallow dans robots.txt. Disallow bloque le crawl, pas l'indexation : d'où le noindex ici.",
        "wp-admin": "Ceci n'est pas un WordPress. Aucune page de connexion, aucune donnée demandée.",
        "404": "Vrai 404. Le serveur renvoie bien le code 404 : pas de soft 404 ici.",
    }
    for slug, p in EGG_PAGES.items():
        c = CONTENT["fr"]
        html = egg_tpl.render(c=c, p=p, base=BASE_URL, hashes=HASHES, og="/assets/img/og-fr.jpg", egg_total=EGGS,
                              title=p["big"] + " | Mathis Bricourt", desc=p["fr"][0], comment=comments[slug])
        write("404.html" if slug == "404" else slug + "/index.html", html)
    print(f"OK : {EGGS} easter eggs, hashes {HASHES}")


if __name__ == "__main__":
    main()
