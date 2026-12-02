/*!
 * SEO Quest : la chasse aux œufs de mathis-bricourt.vercel.app
 * Tu lis le code du jeu ? Les codes secrets sont hachés en SHA-256.
 * Bien tenté. Ici, pas de cloaking : il faut les trouver pour de vrai.
 */
(() => {
  "use strict";
  const LS_KEY = "mb.seoquest.v1";
  const d = document;
  const html = d.documentElement;
  const body = d.body;
  const EMAIL = (body.dataset.email || "").indexOf("@") > 0 ? body.dataset.email : "";

  // ---------- Langue ----------
  let lang = html.lang && html.lang.startsWith("en") ? "en" : "fr";
  if (body.hasAttribute("data-bilingual")) {
    let stored = null;
    try { stored = localStorage.getItem("mb.lang"); } catch (e) {}
    lang = stored === "en" || stored === "fr" ? stored : (navigator.language || "fr").toLowerCase().startsWith("fr") ? "fr" : "en";
  }
  const L = (o) => (o && (o[lang] || o.fr)) || "";

  // ---------- Les œufs ----------
  const CATS = [
    { id: "page", t: { fr: "Dans la page", en: "On the page" } },
    { id: "search", t: { fr: "Dans la barre de recherche", en: "In the search bar" } },
    { id: "code", t: { fr: "Dans le code source", en: "In the source code" } },
    { id: "files", t: { fr: "Fichiers et serveur", en: "Files and server" } },
    { id: "url", t: { fr: "URL et navigation", en: "URLs and browsing" } }
  ];

  const EGGS = [
    // --- Page ---
    { id: "p-konami", cat: "page",
      t: { fr: "Google Dance", en: "Google Dance" },
      hint: { fr: "Un code de 1986 fait danser Google.", en: "A 1986 cheat code makes Google dance." },
      msg: { fr: "Panda (2011), Penguin (2012), Hummingbird (2013), Pigeon (2014). Tout le zoo est passé, le site tient debout.", en: "Panda (2011), Penguin (2012), Hummingbird (2013), Pigeon (2014). The whole zoo went by and the site is still standing." } },
    { id: "p-bounce", cat: "page",
      t: { fr: "Taux de rebond", en: "Bounce rate" },
      hint: { fr: "Quitte l'onglet, puis reviens.", en: "Leave the tab, then come back." },
      msg: { fr: "La métrique star des comités de pilotage, devenue l'inverse du taux d'engagement dans GA4.", en: "The steering committee's favourite metric, now simply the inverse of engagement rate in GA4." } },
    { id: "p-hidden", cat: "page",
      t: { fr: "Texte caché", en: "Hidden text" },
      hint: { fr: "Sélectionne tout. Vraiment tout.", en: "Select all. Really, all of it." },
      msg: { fr: "Texte blanc sur fond blanc : la technique de 2003, la pénalité qui va avec. Ici, c'est pour la science.", en: "White text on a white background: a 2003 technique, with the penalty to match. Here it's for science." } },
    { id: "p-print", cat: "page",
      t: { fr: "Version papier", en: "Paper version" },
      hint: { fr: "Ce CV existe aussi sur papier.", en: "This resume also exists on paper." },
      msg: { fr: "Imprimer un site en 2026 : respect. La feuille de style print sort un CV propre.", en: "Printing a website in 2026: respect. The print stylesheet outputs a clean resume." } },
    { id: "p-lucky", cat: "page",
      t: { fr: "J'ai de la chance", en: "I'm Feeling Lucky" },
      hint: { fr: "Un bouton que personne n'utilise jamais.", en: "A button nobody ever uses." },
      msg: { fr: "Le bouton qui saute la SERP. Ici, il t'envoie direct au contact.", en: "The button that skips the SERP. Here it takes you straight to contact." } },
    { id: "p-depend", cat: "page",
      t: { fr: "Ça dépend", en: "It depends" },
      hint: { fr: "Pose la question que tous les clients posent.", en: "Ask the question every client asks." },
      msg: { fr: "La seule réponse SEO toujours vraie.", en: "The only SEO answer that is always true." } },
    { id: "p-density", cat: "page",
      t: { fr: "Densité de mot-clé", en: "Keyword density" },
      hint: { fr: "Le pied de page mesure une métrique de 2005.", en: "The footer measures a 2005 metric." },
      msg: { fr: "Les anciens visaient 3 %. Les vrais parlent TF-IDF, les très vrais d'embeddings.", en: "Old-timers aimed for 3%. The real ones talk TF-IDF, the really real ones talk embeddings." } },
    { id: "p-footer", cat: "page",
      t: { fr: "Footer SEO", en: "SEO footer" },
      hint: { fr: "Le pied de page cache un footer de 2010.", en: "The footer hides a 2010 footer." },
      msg: { fr: "Le footer 'métier + ville' x 30. Penguin a adoré. Ou pas.", en: "The 'service + city' footer x 30. Penguin loved it. Or not." } },
    { id: "p-blackhat", cat: "page",
      t: { fr: "Black hat", en: "Black hat" },
      hint: { fr: "Change de chapeau.", en: "Switch hats." },
      msg: { fr: "Comic Sans, marquee et compteur de visites : retour en 2008. Re-clique sur le chapeau pour revenir.", en: "Comic Sans, marquee and a hit counter: back to 2008. Click the hat again to come back." } },
    { id: "p-photo", cat: "page",
      t: { fr: "Nom de fichier", en: "File name" },
      hint: { fr: "Inspecte la photo comme un SEO.", en: "Inspect the photo like an SEO would." },
      msg: { fr: "Tu vas lire le nom du fichier, hein ? Keyword stuffing assumé.", en: "You're going to read the file name, right? Keyword stuffing, fully owned." } },
    { id: "p-mobile", cat: "page",
      t: { fr: "Mobilegeddon", en: "Mobilegeddon" },
      hint: { fr: "Rétrécis la fenêtre comme en avril 2015.", en: "Shrink the window like it's April 2015." },
      msg: { fr: "21 avril 2015. Ce site est responsive, promis.", en: "April 21, 2015. This site is responsive, promise." } },
    { id: "p-glue", cat: "page",
      t: { fr: "Colle sur la pizza", en: "Glue on pizza" },
      hint: { fr: "L'étoile de l'Aperçu IA cache une recette. Insiste.", en: "The AI Overview star hides a recipe. Insist." },
      msg: { fr: "Mai 2024 : un Aperçu IA conseille de mettre de la colle dans la sauce pour que le fromage tienne. Ici, les sources sont vérifiées.", en: "May 2024: an AI Overview suggests adding glue to the sauce so the cheese sticks. Here, sources are checked." } },

    { id: "p-botid", cat: "page",
      t: { fr: "Captcha invisible", en: "Invisible CAPTCHA" },
      hint: { fr: "Télécharge le CV : un contrôle t'attend, sans que tu le voies.", en: "Download the resume: a check awaits you, unseen." },
      msg: { fr: "Tu viens de passer un captcha sans le voir : Vercel BotID a vérifié que tu es humain avant d'envoyer le PDF. Les robots, eux, prennent un 403.", en: "You just passed a CAPTCHA without seeing it: Vercel BotID checked you're human before sending the PDF. Bots get a 403." } },

    // --- Barre de recherche ---
    { id: "s-site", cat: "search",
      t: { fr: "site:", en: "site:" },
      hint: { fr: "L'opérateur pour compter (mal) les pages indexées.", en: "The operator for (badly) counting indexed pages." },
      msg: { fr: "site: donne un ordre de grandeur, pas un nombre de pages indexées. La Search Console, elle, compte.", en: "site: gives a ballpark, not an indexed page count. Search Console does the counting." } },
    { id: "s-cache", cat: "search",
      t: { fr: "cache:", en: "cache:" },
      hint: { fr: "L'opérateur que Google a supprimé en 2024.", en: "The operator Google removed in 2024." },
      msg: { fr: "cache: a disparu de Google en 2024. Il reste la Wayback Machine.", en: "cache: left Google in 2024. The Wayback Machine is still around." } },
    { id: "s-ops", cat: "search",
      t: { fr: "Opérateur avancé", en: "Advanced operator" },
      hint: { fr: "Un autre opérateur avancé (intitle, inurl...).", en: "Another advanced operator (intitle, inurl...)." },
      msg: { fr: "allintitle: reste le KPI préféré des chasseurs de niches.", en: "allintitle: is still the niche hunter's favourite KPI." } },
    { id: "s-itdepends", cat: "search",
      t: { fr: "It depends", en: "It depends" },
      hint: { fr: "La réponse préférée de John Mueller.", en: "John Mueller's favourite answer." },
      msg: { fr: "Merci John Mueller pour des années de réponses honnêtes.", en: "Thanks John Mueller for years of honest answers." } },
    { id: "s-matt", cat: "search",
      t: { fr: "Matt Cutts", en: "Matt Cutts" },
      hint: { fr: "Le visage du webspam Google pendant des années.", en: "The face of Google webspam for years." },
      msg: { fr: "Ex-patron de l'équipe webspam de Google. Ses vidéos Webmaster Help ont formé toute une génération.", en: "Former head of Google's webspam team. His Webmaster Help videos trained a whole generation." } },
    { id: "s-andrieu", cat: "search",
      t: { fr: "Olivier Andrieu", en: "Olivier Andrieu" },
      hint: { fr: "L'auteur de 'la bible du référencement'.", en: "The author of France's 'SEO bible'." },
      msg: { fr: "Abondance depuis 1996 et 'Réussir son référencement web', le pavé posé sur tous les bureaux SEO.", en: "Abondance since 1996 and 'Réussir son référencement web', the brick on every French SEO's desk." } },
    { id: "s-peyronnet", cat: "search",
      t: { fr: "Les frères Peyronnet", en: "The Peyronnet brothers" },
      hint: { fr: "Deux frères, un outil de guides sémantiques.", en: "Two brothers, one semantic guide tool." },
      msg: { fr: "Sylvain et Guillaume Peyronnet : YourText.Guru, Babbar et la sémantique version scientifique.", en: "Sylvain and Guillaume Peyronnet: YourText.Guru, Babbar and semantics done scientifically." } },
    { id: "s-ninja", cat: "search",
      t: { fr: "NinjaLinker", en: "NinjaLinker" },
      hint: { fr: "Un ninja 😈 du PBN.", en: "A PBN ninja 😈." },
      msg: { fr: "PBN, domaines expirés, grey et black hat assumés. Le côté obscur, avec pédagogie.", en: "PBNs, expired domains, grey and black hat, fully owned. The dark side, with teaching." } },
    { id: "s-bourrelly", cat: "search",
      t: { fr: "Cocon sémantique", en: "Semantic cocoon" },
      hint: { fr: "L'homme du cocon.", en: "The cocoon guy." },
      msg: { fr: "Laurent Bourrelly a popularisé le cocon sémantique. Le maillage de ce site est petit, mais propre.", en: "Laurent Bourrelly popularised the semantic cocoon. This site's internal linking is small, but clean." } },
    { id: "s-cigogne", cat: "search",
      t: { fr: "Mangeurs de cigognes", en: "Stork eaters" },
      hint: { fr: "Un concours SEO qui a dévoré un oiseau.", en: "An SEO contest that ate a bird." },
      msg: { fr: "Concours SEO et google bombing de la grande époque. Chercher 'cigogne' était risqué.", en: "A legendary French SEO contest and google bomb. Searching for 'stork' in French was risky." } },
    { id: "s-wri", cat: "search",
      t: { fr: "WebRankInfo", en: "WebRankInfo" },
      hint: { fr: "Le forum historique du SEO francophone.", en: "The historic French-speaking SEO forum." },
      msg: { fr: "Le forum où beaucoup ont posé leur première question SEO.", en: "The forum where many asked their very first SEO question." } },
    { id: "s-dmoz", cat: "search",
      t: { fr: "DMOZ", en: "DMOZ" },
      hint: { fr: "L'annuaire où ta soumission attend toujours.", en: "The directory where your submission is still pending." },
      msg: { fr: "Fermé en mars 2017. Ta demande d'inscription est toujours en cours de validation.", en: "Closed in March 2017. Your listing request is still under review." } },
    { id: "s-notprovided", cat: "search",
      t: { fr: "(not provided)", en: "(not provided)" },
      hint: { fr: "Le mot-clé n°1 de tes rapports Analytics depuis 2011.", en: "The #1 keyword in your Analytics reports since 2011." },
      msg: { fr: "Depuis octobre 2011, le mot-clé le plus 'tapé' de Google Analytics.", en: "Since October 2011, the most 'searched' keyword in Google Analytics." } },

    // --- Code source (codes à taper) ---
    { id: "c-source", cat: "code", h: "37e7dc260b6385dbff6bb7086e1dcb656e8c677d274ab4afb3e7352f79be2916",
      t: { fr: "Ctrl+U", en: "Ctrl+U" },
      hint: { fr: "Le code source commence par un message.", en: "The source code starts with a message." },
      msg: { fr: "Toolbar PageRank : dernière mise à jour publique fin 2013, retiré en 2016. Le compteur en haut lui rend hommage.", en: "Toolbar PageRank: last public update in late 2013, retired in 2016. The counter up top pays tribute." } },
    { id: "c-keywords", cat: "code", h: "7ab998eb1e966188d0c77c0e00e4b38df21c54eb171589c9244f34ea4a6ec72e",
      t: { fr: "Meta keywords", en: "Meta keywords" },
      hint: { fr: "Une balise que Google ignore officiellement depuis 2009.", en: "A tag Google has officially ignored since 2009." },
      msg: { fr: "Ignorée par Google depuis septembre 2009. Toujours remplie par certains en 2026.", en: "Ignored by Google since September 2009. Still filled in by some in 2026." } },
    { id: "c-spintax", cat: "code", h: "e3a35656dcf0e9196ceeb1b4553fadf97fb5919c266b8aef2fe7b789400ea942",
      t: { fr: "Spintax", en: "Spintax" },
      hint: { fr: "Du contenu {unique|original|inédit} dort dans les commentaires HTML.", en: "Some {unique|original|fresh} content sleeps in the HTML comments." },
      msg: { fr: "{Bravo|Chapeau|GG} : le content spinning, l'usine à texte 'unique' des années 2010.", en: "{Well done|Hats off|GG}: content spinning, the 2010s 'unique' text factory." } },
    { id: "c-authorship", cat: "code", h: "e4100a09c4106a45ed5fa42c4f49837e537120fcfca0b2dbf153d19b77859b2b",
      t: { fr: "Authorship", en: "Authorship" },
      hint: { fr: "rel=author a une histoire.", en: "rel=author has a story." },
      msg: { fr: "Ta photo dans la SERP de 2011 à 2014. Google+ a fermé le 2 avril 2019.", en: "Your face in the SERP from 2011 to 2014. Google+ closed on April 2, 2019." } },
    { id: "c-ua", cat: "code", h: "f55f00c6edc41d53d7730d49c64149cf65c5d3c2365e38af8344dcceba50ee7b",
      t: { fr: "UA-XXXXXXX-1", en: "UA-XXXXXXX-1" },
      hint: { fr: "Un vieux tag analytics traîne dans le head.", en: "An old analytics tag lingers in the head." },
      msg: { fr: "Universal Analytics a arrêté de traiter les données le 1er juillet 2023. Ici, zéro tracker.", en: "Universal Analytics stopped processing data on July 1, 2023. Zero trackers here." } },
    { id: "c-css", cat: "code", h: "e9c156de0b3f0bf43a7eb36282b24570bb5f38fbb448b307531a7b05a0b6a370",
      t: { fr: "Feuille de style", en: "Stylesheet" },
      hint: { fr: "Le CSS aussi a des commentaires.", en: "CSS has comments too." },
      msg: { fr: "L'algo 'Page Layout' (janvier 2012) n'aimait pas les pubs en haut de page. Ici, il n'y en a aucune.", en: "The 'Page Layout' algorithm (January 2012) hated ads above the fold. There are none here." } },
    { id: "c-noscript", cat: "code", h: "00b577417961e69633ad951e52cdca6a013a2d01e77b024318eea45cdd4f081f",
      t: { fr: "Sans JavaScript", en: "No JavaScript" },
      hint: { fr: "Coupe le JavaScript et recharge.", en: "Turn JavaScript off and reload." },
      msg: { fr: "Tout le contenu est dans le HTML. Lisible sans JS, comme pour un bot de 2009.", en: "All the content is in the HTML. Readable without JS, like for a 2009 bot." } },
    { id: "c-console", cat: "code", h: "20367b3e2335e8d59a8428505f721292e277de3e80f4c58bade0c857902a9f77",
      t: { fr: "Console", en: "Console" },
      hint: { fr: "Ouvre la console du navigateur (F12).", en: "Open the browser console (F12)." },
      msg: { fr: "Les devtools : le vrai bureau d'un SEO technique.", en: "Devtools: a technical SEO's real office." } },

    // --- Fichiers et serveur ---
    { id: "f-robots", cat: "files", h: "28dd84b229612a0a469b27d57880799e414fde01ca9c2122831a323c8408d444",
      t: { fr: "robots.txt", en: "robots.txt" },
      hint: { fr: "Le premier fichier que lit un robot.", en: "The first file a robot reads." },
      msg: { fr: "Noindex dans le robots.txt n'est plus supporté par Google depuis le 1er septembre 2019. Disallow ne désindexe pas.", en: "Noindex in robots.txt hasn't been supported by Google since September 1, 2019. Disallow doesn't deindex." } },
    { id: "f-sitemap", cat: "files", h: "001addb9be935724dd3952529bae548ddf096e4d0a499f00813b95e68c04ab95",
      t: { fr: "sitemap.xml", en: "sitemap.xml" },
      hint: { fr: "La carte du site a une note de bas de page.", en: "The site map has a footnote." },
      msg: { fr: "Google ignore priority et changefreq. Seul lastmod compte, s'il est fiable.", en: "Google ignores priority and changefreq. Only lastmod counts, if it's reliable." } },
    { id: "f-humans", cat: "files", h: "b412dadc437fcb3f9878348fec73f658310c3f864edfba069cf30bc4fa929ddb",
      t: { fr: "humans.txt", en: "humans.txt" },
      hint: { fr: "robots.txt a un cousin pour les humains.", en: "robots.txt has a cousin for humans." },
      msg: { fr: "Le fichier des remerciements. Les légendes citées dedans ont formé une génération de SEO.", en: "The thank-you file. The legends it names trained a generation of SEOs." } },
    { id: "f-llms", cat: "files", h: "7428667692bf3eece913a66140c886507e448bd6c5ab06a7a506ad4d94db0161",
      t: { fr: "llms.txt", en: "llms.txt" },
      hint: { fr: "Un fichier écrit pour les LLM, pas pour Google.", en: "A file written for LLMs, not for Google." },
      msg: { fr: "Proposé en septembre 2024 : un résumé Markdown pour les LLM. Spécialité maison, le GEO.", en: "Proposed in September 2024: a Markdown summary for LLMs. House speciality: GEO." } },
    { id: "f-disavow", cat: "files", h: "de762c9a30512d7237b2e745576e20e6cd22d6577138d02c10e1e8da353aebda",
      t: { fr: "disavow.txt", en: "disavow.txt" },
      hint: { fr: "Le fichier né avec l'outil de désaveu, en octobre 2012.", en: "The file born with the disavow tool, in October 2012." },
      msg: { fr: "Lancé en octobre 2012, après Penguin. Ceux qui l'ont rempli à la main s'en souviennent.", en: "Launched in October 2012, after Penguin. Those who filled it in by hand remember." } },
    { id: "f-headers", cat: "files", h: "b08c868a79b14b61dace472d7c17ce5536f3ce9182ea8465000e7d7ea0db4cca",
      t: { fr: "En-têtes HTTP", en: "HTTP headers" },
      hint: { fr: "Le serveur parle avant la page. Écoute ses en-têtes.", en: "The server speaks before the page. Listen to its headers." },
      msg: { fr: "X-Robots-Tag, Link, Vary : un SEO technique lit les en-têtes avant le HTML.", en: "X-Robots-Tag, Link, Vary: a technical SEO reads headers before the HTML." } },

    // --- URL et navigation ---
    { id: "v-pbn", cat: "url",
      t: { fr: "Le dossier interdit", en: "The forbidden folder" },
      hint: { fr: "robots.txt interdit un dossier aux robots. Pas aux humains.", en: "robots.txt bans a folder for robots. Not for humans." },
      msg: { fr: "Disallow bloque le crawl, pas l'indexation. Et un PBN, ça ne se montre pas.", en: "Disallow blocks crawling, not indexing. And you never show off a PBN." } },
    { id: "v-wpadmin", cat: "url",
      t: { fr: "/wp-admin", en: "/wp-admin" },
      hint: { fr: "L'URL que tout le monde tente sur un site.", en: "The URL everyone tries on a website." },
      msg: { fr: "Ceci n'est pas un WordPress. Zéro plugin, zéro Yoast, 100 % fait main.", en: "This is not WordPress. Zero plugins, zero Yoast, 100% handmade." } },
    { id: "v-404", cat: "url",
      t: { fr: "404", en: "404" },
      hint: { fr: "Va là où rien n'existe.", en: "Go where nothing exists." },
      msg: { fr: "Un vrai 404 avec un vrai code 404. Pas un soft 404.", en: "A real 404 with a real 404 status code. Not a soft 404." } },
    { id: "v-page2", cat: "url",
      t: { fr: "Page 2", en: "Page 2" },
      hint: { fr: "Le meilleur endroit pour cacher un cadavre.", en: "The best place to hide a dead body." },
      msg: { fr: "La page 2 de Google : personne n'y va. Sauf toi.", en: "Page 2 of Google: nobody goes there. Except you." } },
    { id: "v-escaped", cat: "url",
      t: { fr: "_escaped_fragment_", en: "_escaped_fragment_" },
      hint: { fr: "Ajoute à l'URL le paramètre du schéma de crawl AJAX.", en: "Add the AJAX crawling scheme parameter to the URL." },
      msg: { fr: "Schéma de crawl AJAX : abandonné par Google en octobre 2015. Tu as connu ça, respect.", en: "AJAX crawling scheme: deprecated by Google in October 2015. You remember it, respect." } },
    { id: "v-hashbang", cat: "url",
      t: { fr: "Hashbang", en: "Hashbang" },
      hint: { fr: "Une ancre façon URL de 2010.", en: "An anchor, 2010 URL style." },
      msg: { fr: "Les URL en #! de 2010. Pour Google, tout ce qui suit le # reste un fragment.", en: "2010-era #! URLs. For Google, everything after the # is still a fragment." } },
    { id: "v-googlebot", cat: "url",
      t: { fr: "User-agent", en: "User-agent" },
      hint: { fr: "Navigue en te faisant passer pour Googlebot.", en: "Browse while pretending to be Googlebot." },
      msg: { fr: "Salut Googlebot. Ici pas de cloaking : tu vois la même page que les humains.", en: "Hi Googlebot. No cloaking here: you see the same page as humans." } }
  ];

  const byId = Object.fromEntries(EGGS.map((e) => [e.id, e]));
  const TOTAL = EGGS.length;

  const UI = {
    found: { fr: "Easter egg trouvé", en: "Easter egg found" },
    already: { fr: "Déjà trouvé", en: "Already found" },
    title: { fr: "Chasse aux œufs SEO", en: "SEO egg hunt" },
    intro: {
      fr: TOTAL + " easter eggs pour SEO qui ont connu le PageRank toolbar. Pas besoin de crawler : un navigateur, les devtools et de la culture suffisent. Un code trouvé se tape dans la barre de recherche (ou <code>seo.unlock('CODE')</code> dans la console).",
      en: TOTAL + " easter eggs for SEOs who remember Toolbar PageRank. No crawler needed: a browser, devtools and some culture will do. Found a code? Type it in the search bar (or <code>seo.unlock('CODE')</code> in the console)."
    },
    close: { fr: "Fermer", en: "Close" },
    reset: { fr: "Recommencer", en: "Start over" },
    resetSure: { fr: "Sûr ? Re-clique", en: "Sure? Click again" },
    locked: { fr: "Indice", en: "Hint" },
    openLabel: { fr: "Chasse aux œufs SEO : ", en: "SEO egg hunt: " },
    finaleT: { fr: "Tout trouvé.", en: "All found." },
    finaleP: {
      fr: "Tu es soit un SEO senior, soit un recruteur très motivé. Dans les deux cas, on devrait parler.",
      en: "You're either a senior SEO or a very motivated recruiter. Either way, we should talk."
    },
    finaleCta: { fr: "Me contacter", en: "Get in touch" },
    mailSubject: { fr: "J'ai trouvé les " + TOTAL + " easter eggs", en: "I found all " + TOTAL + " easter eggs" }
  };

  const LEVELS = [
    [0, { fr: "Visiteur (not provided)", en: "Visitor (not provided)" }],
    [0.0001, { fr: "Stagiaire SEO", en: "SEO intern" }],
    [0.1, { fr: "Junior : tu connais la balise title", en: "Junior: you know the title tag" }],
    [0.25, { fr: "Confirmé : tu as survécu à Penguin", en: "Mid-level: you survived Penguin" }],
    [0.5, { fr: "Senior : tu réponds 'ça dépend'", en: "Senior: you answer 'it depends'" }],
    [0.75, { fr: "Senior 10+ : tu as connu le PageRank toolbar", en: "Senior 10+: you remember Toolbar PageRank" }],
    [1, { fr: "Légende : niveau WebRankInfo 2008", en: "Legend: WebRankInfo 2008 level" }]
  ];

  // ---------- État ----------
  let found = new Set();
  try {
    const raw = JSON.parse(localStorage.getItem(LS_KEY) || "[]");
    if (Array.isArray(raw)) raw.forEach((id) => byId[id] && found.add(id));
  } catch (e) {}
  const save = () => { try { localStorage.setItem(LS_KEY, JSON.stringify([...found])); } catch (e) {} };
  const ratio = () => found.size / TOTAL;
  const pr = () => (found.size === TOTAL ? 10 : Math.floor(ratio() * 10));
  const level = () => { let l = LEVELS[0][1]; for (const [min, lab] of LEVELS) if (ratio() >= min) l = lab; return L(l); };
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

  // ---------- PR toolbar ----------
  function renderPR() {
    d.querySelectorAll("[data-pr]").forEach((btn) => {
      const bar = btn.querySelector(".pr__bar");
      if (bar && !bar.children.length) for (let i = 0; i < 10; i++) bar.appendChild(d.createElement("i"));
      if (bar) [...bar.children].forEach((seg, i) => seg.classList.toggle("on", i < pr()));
      const n = btn.querySelector(".pr__n");
      if (n) n.textContent = pr() + "/10";
      const label = "PageRank " + pr() + "/10, " + L(UI.openLabel) + found.size + "/" + TOTAL;
      btn.setAttribute("aria-label", label);
      btn.title = label;
    });
  }

  // ---------- Toast ----------
  let toastEl, toastTimer;
  function toast({ icon = "🥚", title = "", msg = "", meta = "" }) {
    if (!toastEl) {
      toastEl = d.createElement("div");
      toastEl.className = "toast";
      toastEl.setAttribute("role", "status");
      toastEl.setAttribute("aria-live", "polite");
      toastEl.innerHTML = '<span class="toast__ico" aria-hidden="true"></span><span class="toast__t"></span><button class="toast__x" type="button" aria-label="' + L(UI.close) + '">×</button><span class="toast__m"></span><span class="toast__p"></span>';
      toastEl.querySelector(".toast__x").addEventListener("click", () => toastEl.classList.remove("is-on"));
      toastEl.addEventListener("click", (e) => { if (!e.target.closest(".toast__x") && toastEl.dataset.egg) openLog(); });
      body.appendChild(toastEl);
    }
    toastEl.querySelector(".toast__ico").textContent = icon;
    toastEl.querySelector(".toast__t").textContent = title;
    toastEl.querySelector(".toast__m").textContent = msg;
    toastEl.querySelector(".toast__p").textContent = meta;
    toastEl.dataset.egg = meta ? "1" : "";
    toastEl.classList.remove("is-on");
    void toastEl.offsetWidth;
    toastEl.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-on"), Math.min(9000, 3800 + msg.length * 35));
  }

  // ---------- Journal (dialog) ----------
  let dlg;
  function buildLog() {
    if (dlg) return dlg;
    dlg = d.createElement("dialog");
    dlg.className = "quest";
    dlg.setAttribute("data-lenis-prevent", "");
    dlg.setAttribute("aria-labelledby", "quest-title");
    dlg.innerHTML = '<div class="quest__in"></div>';
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    dlg.addEventListener("close", () => { if (window.__lenis) window.__lenis.start(); });
    body.appendChild(dlg);
    return dlg;
  }
  function renderLog(mode) {
    if (!dlg) return;
    const box = dlg.querySelector(".quest__in");
    const closeBtn = '<button class="quest__close" type="button" aria-label="' + L(UI.close) + '">×</button>';
    if (mode === "finale") {
      const cta = EMAIL
        ? '<a class="btn btn--solid" href="mailto:' + EMAIL + "?subject=" + encodeURIComponent(L(UI.mailSubject)) + '">' + L(UI.finaleCta) + "</a>"
        : '<a class="btn btn--solid" href="' + (lang === "en" ? "/en#contact" : "/#contact") + '">' + L(UI.finaleCta) + "</a>";
      box.innerHTML =
        '<div class="quest__top"><h2 id="quest-title">' + found.size + "/" + TOTAL + "</h2>" + closeBtn + "</div>" +
        '<div class="finale"><div class="finale__big">PR 10/10</div><p><strong>' + L(UI.finaleT) + "</strong> " + L(UI.finaleP) + "</p>" + cta + "</div>";
    } else {
      let h = '<div class="quest__top"><h2 id="quest-title">' + L(UI.title) + "</h2>" + closeBtn + "</div>";
      h += '<p class="quest__lvl">' + esc(level()) + "</p>";
      h += '<div class="quest__meter" aria-hidden="true"><i style="width:' + Math.round(ratio() * 100) + '%"></i></div>';
      h += '<p class="quest__count">' + found.size + " / " + TOTAL + " · PageRank " + pr() + "/10</p>";
      h += '<p class="quest__intro">' + L(UI.intro) + "</p>";
      for (const c of CATS) {
        const list = EGGS.filter((e) => e.cat === c.id);
        const n = list.filter((e) => found.has(e.id)).length;
        h += '<section class="quest__cat"><h3>' + L(c.t) + "<span>" + n + "/" + list.length + "</span></h3><ul>";
        for (const e of list) {
          const ok = found.has(e.id);
          h += '<li class="' + (ok ? "is-found" : "") + '"><span aria-hidden="true">' + (ok ? "🥚" : "🔒") + "</span><div>" +
            (ok ? "<b>" + esc(L(e.t)) + "</b><p>" + esc(L(e.msg)) + "</p>" : '<p><span class="sr-only">' + L(UI.locked) + " : </span>" + esc(L(e.hint)) + "</p>") +
            "</div></li>";
        }
        h += "</ul></section>";
      }
      h += '<div class="quest__foot"><button type="button" data-reset>' + L(UI.reset) + "</button></div>";
      box.innerHTML = h;
      const r = box.querySelector("[data-reset]");
      r.addEventListener("click", () => {
        if (r.dataset.sure) { found = new Set(); save(); renderPR(); renderLog(); }
        else { r.dataset.sure = "1"; r.textContent = L(UI.resetSure); }
      });
    }
    box.querySelector(".quest__close").addEventListener("click", () => dlg.close());
  }
  function openLog(mode) {
    buildLog();
    renderLog(mode);
    if (!dlg.open) {
      if (window.__lenis) window.__lenis.stop();
      try { dlg.showModal(); } catch (e) { dlg.setAttribute("open", ""); }
    }
  }

  // ---------- Unlock ----------
  function unlock(id) {
    const egg = byId[id];
    if (!egg) return false;
    const isNew = !found.has(id);
    if (isNew) { found.add(id); save(); }
    renderPR();
    if (dlg && dlg.open) renderLog();
    toast({
      title: (isNew ? L(UI.found) : L(UI.already)) + " : " + L(egg.t),
      msg: L(egg.msg),
      meta: found.size + "/" + TOTAL + " · PageRank " + pr() + "/10"
    });
    if (isNew && found.size === TOTAL) setTimeout(finale, 2200);
    return isNew;
  }
  function finale() { confetti(); openLog("finale"); }
  function confetti() {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = d.createElement("div");
    box.className = "confetti";
    box.setAttribute("aria-hidden", "true");
    const set = ["🥚", "🐼", "🐧", "✦", "🥚", "🔗", "🥚"];
    for (let i = 0; i < 60; i++) {
      const s = d.createElement("i");
      s.textContent = set[i % set.length];
      s.style.left = Math.random() * 100 + "vw";
      s.style.animationDuration = 2.4 + Math.random() * 2.6 + "s";
      s.style.animationDelay = Math.random() * 1.2 + "s";
      box.appendChild(s);
    }
    body.appendChild(box);
    setTimeout(() => box.remove(), 6500);
  }

  // ---------- Requêtes (barre de recherche) ----------
  const norm = (s) => String(s).normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, " ").trim();
  async function sha256(s) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s));
    return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  const RULES = [
    ["s-site", /^site:/],
    ["s-cache", /^cache:/],
    ["s-ops", /^(allintitle|intitle|allinurl|inurl|allintext|intext|filetype|ext|link|related|info|allinanchor|inanchor|before|after|define|daterange):/],
    ["s-itdepends", /^(it depends|ca depend|ca depends|that depends)[ .!]*$/],
    ["s-matt", /matt ?cutts/],
    ["s-andrieu", /andrieu|abondance|reussir son referencement/],
    ["s-peyronnet", /peyronnet|babbar|yourtext ?\.? ?guru/],
    ["s-ninja", /ninja ?linker|dragesco/],
    ["s-bourrelly", /bourrelly|^cocon semantique$/],
    ["s-cigogne", /mangeurs? de cigognes?/],
    ["s-wri", /webrankinfo|^wri$|duffez/],
    ["s-dmoz", /dmoz|open directory project/],
    ["s-notprovided", /not provided/]
  ];
  async function query(raw) {
    const q = norm(raw);
    if (!q) return { handled: false };
    if (/^(help|aide|\?|seo\.help\(\))$/.test(q)) { openLog(); return { handled: true }; }
    if (/^black ?hat( seo)?$/.test(q)) { toggleBlackhat(); return { handled: true }; }
    for (const [id, re] of RULES) if (re.test(q)) { unlock(id); return { handled: true }; }
    const code = String(raw).normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (code.length >= 5 && window.crypto && crypto.subtle) {
      try {
        const h = await sha256(code);
        const egg = EGGS.find((e) => e.h === h);
        if (egg) { unlock(egg.id); return { handled: true }; }
      } catch (e) {}
    }
    return { handled: false };
  }

  // ---------- Black hat ----------
  function toggleBlackhat() {
    const on = !body.classList.contains("blackhat");
    if (on && !d.querySelector(".bh-marquee")) {
      const m = d.createElement("div");
      m.className = "bh-marquee bh-only";
      m.setAttribute("aria-hidden", "true");
      const kw = lang === "fr"
        ? "★ BIENVENUE SUR MON SITE !!! ★ consultant seo paris pas cher ★ meilleur consultant seo france ★ referencement google 1ere page garantie ★ backlinks pas cher ★ ajoutez ce site a vos favoris ★ "
        : "★ WELCOME TO MY HOMEPAGE !!! ★ cheap seo consultant paris ★ best seo expert france ★ guaranteed google first page ★ cheap backlinks ★ bookmark this site ★ ";
      m.innerHTML = "<span>" + kw.repeat(2) + "</span>";
      body.prepend(m);
      const c = d.createElement("div");
      c.className = "bh-counter bh-only";
      c.setAttribute("aria-hidden", "true");
      const n = String(1337 + found.size * 42).padStart(7, "0");
      c.innerHTML = (lang === "fr" ? "Vous êtes le " : "You are visitor #") + "<b>" + n + "</b>" + (lang === "fr" ? "e visiteur" : "") +
        "<small>" + (lang === "fr" ? "Site optimisé pour Internet Explorer 6 en 800x600" : "Best viewed with Internet Explorer 6 at 800x600") + "</small>";
      const foot = d.querySelector(".foot");
      (foot || body).before(c);
    }
    body.classList.toggle("blackhat", on);
    d.querySelectorAll("[data-blackhat]").forEach((b) => b.setAttribute("aria-pressed", on ? "true" : "false"));
    if (on) unlock("p-blackhat");
  }

  // ---------- Déclencheurs ----------
  const KONAMI = ["arrowup", "arrowup", "arrowdown", "arrowdown", "arrowleft", "arrowright", "arrowleft", "arrowright", "b", "a"];
  let kpos = 0;
  d.addEventListener("keydown", (e) => {
    const k = (e.key || "").toLowerCase();
    kpos = k === KONAMI[kpos] ? kpos + 1 : k === KONAMI[0] ? 1 : 0;
    if (kpos === KONAMI.length) { kpos = 0; googleDance(); }
  });
  function googleDance() {
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
      html.classList.add("google-dance");
      setTimeout(() => html.classList.remove("google-dance"), 1800);
      const p = d.createElement("div");
      p.className = "parade";
      p.setAttribute("aria-hidden", "true");
      [["🐼", "Panda"], ["🐧", "Penguin"], ["🐦", "Hummingbird"], ["🕊️", "Pigeon"]].forEach(([e, n], i) => {
        const s = d.createElement("span");
        s.innerHTML = e + "<small>" + n + "</small>";
        s.style.animationDelay = i * 0.55 + "s";
        p.appendChild(s);
      });
      body.appendChild(p);
      setTimeout(() => p.remove(), 8000);
    }
    unlock("p-konami");
  }

  // Taux de rebond
  const baseTitle = d.title;
  let wasHidden = false;
  d.addEventListener("visibilitychange", () => {
    if (d.hidden) {
      wasHidden = true;
      d.title = lang === "fr" ? "Reviens, mon taux de rebond 😢" : "Come back, my bounce rate 😢";
    } else {
      d.title = baseTitle;
      if (wasHidden) setTimeout(() => unlock("p-bounce"), 400);
    }
  });

  // Texte caché sélectionné
  let selT;
  d.addEventListener("selectionchange", () => {
    clearTimeout(selT);
    selT = setTimeout(() => {
      const st = d.querySelector(".stuffing");
      const s = window.getSelection && window.getSelection();
      if (st && s && !s.isCollapsed && s.containsNode(st, true)) unlock("p-hidden");
    }, 250);
  });

  // Impression
  window.addEventListener("beforeprint", () => unlock("p-print"));

  // Mobilegeddon
  if (!body.hasAttribute("data-egg")) {
    let maxW = window.innerWidth;
    let rT;
    window.addEventListener("resize", () => {
      clearTimeout(rT);
      rT = setTimeout(() => {
        maxW = Math.max(maxW, window.innerWidth);
        if (maxW >= 900 && window.innerWidth <= 520) unlock("p-mobile");
      }, 200);
    });
  }

  // URL
  function checkUrl() {
    if (new URLSearchParams(location.search).has("_escaped_fragment_")) setTimeout(() => unlock("v-escaped"), 900);
    if (location.hash.startsWith("#!")) setTimeout(() => unlock("v-hashbang"), 900);
  }
  window.addEventListener("hashchange", () => { if (location.hash.startsWith("#!")) unlock("v-hashbang"); });

  // Googlebot : seulement après une vraie interaction humaine
  if (/googlebot/i.test(navigator.userAgent)) {
    const evs = ["pointerdown", "keydown", "wheel", "touchstart"];
    const once = () => { evs.forEach((ev) => window.removeEventListener(ev, once)); unlock("v-googlebot"); };
    evs.forEach((ev) => window.addEventListener(ev, once, { passive: true }));
  }

  // Pages œufs (page 2, pbn, wp-admin, 404)
  const visit = body.getAttribute("data-egg");
  if (visit) setTimeout(() => unlock(visit), 800);

  // Boutons PR + chapeau
  d.addEventListener("click", (e) => {
    if (e.target.closest("[data-pr]")) { e.preventDefault(); openLog(); }
    if (e.target.closest("[data-blackhat]")) { e.preventDefault(); toggleBlackhat(); }
  });

  // ---------- Console ----------
  const api = {
    help() {
      console.log(lang === "fr"
        ? "seo.progress() : ta progression\nseo.unlock('CODE') : valider un code\nseo.hunt() : ouvrir le journal"
        : "seo.progress(): your progress\nseo.unlock('CODE'): submit a code\nseo.hunt(): open the log");
      return "🥚";
    },
    progress() { return found.size + "/" + TOTAL + " · PageRank " + pr() + "/10 · " + level(); },
    unlock(code) { query(String(code || "")).then((r) => { if (!r.handled) console.log(lang === "fr" ? "Code inconnu. Ça dépend." : "Unknown code. It depends."); }); return "…"; },
    hunt() { openLog(); return "🥚"; }
  };
  try { Object.defineProperty(window, "seo", { value: Object.freeze(api), configurable: false }); } catch (e) { window.seo = api; }
  const banner = [
    "%c",
    " __  __       _   _     _     ",
    "|  \\/  | __ _| |_| |__ (_)___ ",
    "| |\\/| |/ _` | __| '_ \\| / __|",
    "| |  | | (_| | |_| | | | \\__ \\",
    "|_|  |_|\\__,_|\\__|_| |_|_|___/",
    ""
  ].join("\n");
  console.log(banner, "color:#2747D6;font-weight:bold;font-family:monospace");
  console.log(
    lang === "fr"
      ? "%cConsole ouverte : tu es un SEO technique.\nCode : DEVTOOLS (à taper dans la barre de recherche du site)\nTape seo.help() pour la suite."
      : "%cConsole open: you're a technical SEO.\nCode: DEVTOOLS (type it in the site's search bar)\nType seo.help() for more.",
    "color:#1A7F3C;font-size:13px"
  );

  // ---------- Expose ----------
  window.SEOQuest = { unlock, query, openLog, toast, toggleBlackhat, total: TOTAL, get lang() { return lang; } };
  renderPR();
  checkUrl();
})();
