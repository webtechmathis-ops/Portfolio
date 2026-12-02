// GET /api/cv/fr | /api/cv/en
// Sert le CV en PDF seulement si Vercel BotID confirme un visiteur humain.
// Le client (assets/vendor/botid.min.js) résout un défi invisible et signe la requête fetch.
// Les PDF sont dans private/cv : ils ne sont jamais servis en statique.
const fs = require("node:fs");
const path = require("node:path");
const { checkBotId } = require("botid/server");

const FILES = {
  fr: "CV-Mathis-Bricourt-SEO-GEO.pdf",
  en: "Resume-Mathis-Bricourt-SEO-GEO-EN.pdf",
};

function deny(res, status, msg) {
  res.statusCode = status;
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.end(msg);
}

module.exports = async (req, res) => {
  res.setHeader("X-Robots-Tag", "noindex, nofollow");
  res.setHeader("Cache-Control", "private, no-store");

  const lang = String((req.query && req.query.lang) || "").toLowerCase();
  const file = FILES[lang];
  if (!file) return deny(res, 404, "CV introuvable / Resume not found");
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET");
    return deny(res, 405, "Method not allowed");
  }

  let verdict;
  try {
    verdict = await checkBotId();
  } catch (err) {
    console.error("[api/cv] BotID check failed:", err && err.message);
    return deny(res, 503, "Vérification indisponible, réessaie dans un instant. / Verification unavailable, please retry.");
  }
  if (!verdict || verdict.isBot || !verdict.isHuman) {
    return deny(res, 403, "Robot détecté : pas de CV pour les bots. Humain ? Active JavaScript ou écris-moi. / Bot detected. Human? Enable JavaScript or email me.");
  }

  let buf;
  try {
    buf = fs.readFileSync(path.join(process.cwd(), "private", "cv", file));
  } catch (err) {
    console.error("[api/cv] PDF missing:", err && err.message);
    return deny(res, 500, "Fichier indisponible / File unavailable");
  }
  res.statusCode = 200;
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'attachment; filename="' + file + '"');
  res.setHeader("Content-Length", String(buf.length));
  res.end(buf);
};
