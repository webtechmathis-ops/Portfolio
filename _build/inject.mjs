// Étape de build Vercel : copie le site dans public/ et remplace __SITE_EMAIL__
// par la variable d'environnement SITE_EMAIL (Vercel > Project > Settings > Environment Variables).
// L'adresse n'est donc jamais écrite en dur dans le dépôt.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const out = path.join(root, "public");
const email = (process.env.SITE_EMAIL || "").trim();
const valid = /^[^@\s"<>]+@[^@\s"<>]+\.[^@\s"<>]+$/.test(email);
if (!valid) console.warn("[inject] SITE_EMAIL absente ou invalide : les blocs mail seront masqués sur le site.");

const SKIP = new Set([".git", ".github", "_build", "public", "api", "private", "node_modules", ".vercel", "README.md", ".gitignore", ".vercelignore", "vercel.json", "package.json", "package-lock.json"]);
const TEXT = new Set([".html", ".txt", ".xml", ".js", ".css", ".json", ".webmanifest", ".md"]);

fs.rmSync(out, { recursive: true, force: true });

let files = 0;
function walk(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const ent of fs.readdirSync(src, { withFileTypes: true })) {
    if (src === root && SKIP.has(ent.name)) continue;
    const s = path.join(src, ent.name);
    const t = path.join(dst, ent.name);
    if (ent.isDirectory()) { walk(s, t); continue; }
    if (TEXT.has(path.extname(ent.name))) {
      let txt = fs.readFileSync(s, "utf8");
      if (txt.includes("__SITE_EMAIL__")) {
        if (!valid) txt = txt.replaceAll('"email":"mailto:__SITE_EMAIL__",', "");
        txt = txt.replaceAll("__SITE_EMAIL__", valid ? email : "");
      }
      fs.writeFileSync(t, txt);
    } else {
      fs.copyFileSync(s, t);
    }
    files++;
  }
}
walk(root, out);
console.log(`[inject] ${files} fichiers copiés dans public/ (${valid ? "adresse injectée" : "sans adresse"}).`);
