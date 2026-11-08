// ═══════════════════════════════════════════════════════════════
//  Outils partagés par les fonctions « commandes » et « motdepasse ».
//
//  Variables à définir dans Netlify (Site configuration > Environment
//  variables) :
//    NETLIFY_TOKEN          jeton d'accès personnel (User settings >
//                           Applications > Personal access tokens) :
//                           sert à lire les formulaires reçus.
//    MOT_DE_PASSE_INITIAL   mot de passe de départ de « Mes commandes »,
//                           valable tant qu'il n'a pas été changé depuis
//                           le site.
//
//  Rangé hors de netlify/functions : Netlify ne le publie pas comme une
//  fonction, il est seulement importé par les deux autres.
// ═══════════════════════════════════════════════════════════════
import crypto from "node:crypto";

const API = "https://api.netlify.com/api/v1";

export function reponse(statut, corps) {
  return new Response(JSON.stringify(corps), {
    status: statut,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

async function api(chemin) {
  const r = await fetch(API + chemin, {
    headers: { Authorization: `Bearer ${process.env.NETLIFY_TOKEN}` },
  });
  if (!r.ok) throw new Error(`API Netlify ${r.status} sur ${chemin}`);
  return r.json();
}

// Identifiant du site : fourni par Netlify en général, sinon retrouvé
// d'après l'adresse du site.
async function idDuSite() {
  if (process.env.SITE_ID) return process.env.SITE_ID;
  const hote = new URL(process.env.URL).host;
  const sites = await api("/sites?filter=all&per_page=100");
  const site = sites.find((s) =>
    [s.url, s.ssl_url, s.custom_domain && `https://${s.custom_domain}`]
      .filter(Boolean)
      .some((u) => new URL(u).host === hote)
  );
  if (!site) throw new Error("Site introuvable : définir la variable SITE_ID.");
  return site.id;
}

// Toutes les réponses reçues par un formulaire, la plus récente d'abord.
// Renvoie null si le formulaire n'existe pas encore (aucun déploiement
// ne l'a encore détecté).
export async function reponsesDuFormulaire(nom, maxPages = 10) {
  const formulaires = await api(`/sites/${await idDuSite()}/forms`);
  const form = formulaires.find((f) => f.name === nom);
  if (!form) return null;

  const tout = [];
  for (let page = 1; page <= maxPages; page++) {
    const lot = await api(`/forms/${form.id}/submissions?per_page=100&page=${page}`);
    tout.push(...lot);
    if (lot.length < 100) break;
  }
  return tout;
}

// ── Mot de passe ───────────────────────────────────────────────────
// Le formulaire « securite » est public : n'importe qui peut y poster.
// Chaque empreinte est donc signée avec une clé que seul le serveur
// connaît ; une entrée sans signature valide est ignorée.

export function empreinte(motDePasse, sel) {
  return crypto.scryptSync(motDePasse, sel, 32).toString("hex");
}

export function signer(empreinteHex, sel, date) {
  return crypto
    .createHmac("sha256", process.env.NETLIFY_TOKEN)
    .update(`${empreinteHex}|${sel}|${date}`)
    .digest("hex");
}

function egal(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// La dernière empreinte signée par le serveur, ou null s'il n'y en a pas.
async function empreinteEnVigueur() {
  const entrees = (await reponsesDuFormulaire("securite", 2)) || [];
  for (const e of entrees) {
    const { empreinte: h, sel, date, signature } = e.data || {};
    if (h && sel && date && signature && egal(signer(h, sel, date), signature)) {
      return { empreinte: h, sel };
    }
  }
  return null;
}

export async function motDePasseValide(saisie) {
  if (!saisie) return false;
  const enVigueur = await empreinteEnVigueur();
  if (enVigueur) {
    return egal(empreinte(saisie, enVigueur.sel), enVigueur.empreinte);
  }
  const initial = process.env.MOT_DE_PASSE_INITIAL;
  return Boolean(initial) && egal(saisie, initial);
}

// Enregistre un nouveau mot de passe : seule son empreinte, signée par le
// serveur, part dans le formulaire « securite ».
// Netlify Forms n'a pas d'API d'écriture : on poste au site lui-même,
// comme le ferait le navigateur.
export async function enregistrerMotDePasse(nouveau) {
  const sel = crypto.randomBytes(16).toString("hex");
  const date = new Date().toISOString();
  const h = empreinte(nouveau, sel);
  const r = await fetch(`${process.env.URL}/`, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      "form-name": "securite",
      empreinte: h,
      sel,
      date,
      signature: signer(h, sel, date),
    }).toString(),
  });
  if (!r.ok) throw new Error(`Formulaire securite : ${r.status}`);
}

// Le nom de sécurité qui autorise « Mot de passe oublié ».
// Comparé sans tenir compte des majuscules ni des espaces en trop :
// « ma  boutique » vaut « MA BOUTIQUE ».
const normaliser = (s) => String(s || "").trim().replace(/\s+/g, " ").toUpperCase();

export function phraseValide(saisie) {
  const attendue = process.env.PHRASE_SECURITE;
  return Boolean(attendue) && Boolean(saisie) && egal(normaliser(saisie), normaliser(attendue));
}

// Ralentit les essais de mot de passe au hasard.
export const pause = (ms) => new Promise((r) => setTimeout(r, ms));

export function configurationManquante() {
  const manque = ["NETLIFY_TOKEN", "MOT_DE_PASSE_INITIAL"].filter(
    (v) => !process.env[v]
  );
  return manque.length
    ? `Configuration incomplète sur Netlify : ${manque.join(", ")}.`
    : null;
}
