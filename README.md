# mathis-bricourt.vercel.app

CV en ligne de Mathis Bricourt, consultant SEO / GEO. Le site est une page de résultats de recherche à son nom, et il cache des easter eggs pour SEO (aucun spoiler ici).

Site statique : HTML, CSS et JavaScript faits main, GSAP + Lenis pour les animations, zéro framework, zéro cookie, zéro tracker.

## Déploiement Vercel

1. Importer le repo dans Vercel (framework : *Other*, rien à changer : `vercel.json` gère tout).
2. **Settings > Environment Variables** : ajouter `SITE_EMAIL` avec l'adresse de contact à afficher.
   L'adresse n'est jamais écrite dans le dépôt : `_build/inject.mjs` la place au moment du build.
   Sans cette variable, le site se déploie quand même, les blocs mail sont simplement masqués.
3. Nom du projet : `mathis-bricourt` pour obtenir `mathis-bricourt.vercel.app`.
   Si l'URL finale est différente, remplacer `https://mathis-bricourt.vercel.app` dans `_build/content.py`, `robots.txt`, `sitemap.xml` et `llms.txt`, puis relancer le build.

## Modifier le contenu

Tout le texte (FR et EN) est dans `_build/content.py`. Ensuite :

```bash
pip install jinja2
python3 _build/build.py        # régénère index.html, en/, page-2/, pbn/, wp-admin/, 404.html
```

- Lien LinkedIn : renseigner `LINKEDIN_URL` dans `_build/content.py`, puis relancer le build.
- Nouvelle photo : `python3 _build/images.py chemin/photo.jpg` (régénère aussi les images Open Graph et les favicons ; nécessite Pillow et Playwright).
- Aperçu local avec l'adresse : `SITE_EMAIL=... npm run build && npx serve public`.

## Structure

```
index.html, en/index.html     pages générées (ne pas éditer à la main)
page-2/ pbn/ wp-admin/ 404.html
assets/css/main.css           styles (+ print = CV propre)
assets/js/app.js              interactions, recherche dans la page, animations
assets/js/eggs.js             le jeu
assets/vendor/                GSAP, ScrollTrigger, SplitText, Lenis
assets/cv/                    CV PDF FR / EN
robots.txt, sitemap.xml, humans.txt, llms.txt, disavow.txt
_build/                       contenu, gabarits, scripts (non déployé)
```
