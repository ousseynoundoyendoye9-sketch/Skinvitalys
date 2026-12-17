// ═══════════════════════════════════════════════════════════════
//  Outils partagés par toutes les fonctions.
//
//  Tout est rangé dans Netlify Blobs, la base incluse avec le site :
//    boutique/motdepasse   empreinte du mot de passe de « Mes commandes »
//    boutique/cle          clé de signature des sessions, créée toute seule
//    comptes/<téléphone>   comptes clients
//    commandes/<date>_<n°> commandes reçues
//  Aucun jeton d'accès n'est nécessaire : l'ancienne version en utilisait
//  un (NETLIFY_TOKEN), et tout s'arrêtait le jour où il expirait.
//
//  Variables à définir dans Netlify (Environment variables) :
//    MOT_DE_PASSE_INITIAL   mot de passe de départ de « Mes commandes »,
//                           valable tant qu'il n'a pas été changé
//    PHRASE_SECURITE        nom qui autorise « Mot de passe oublié »
// ═══════════════════════════════════════════════════════════════
import crypto from "node:crypto";
import { getStore } from "@netlify/blobs";

export const magasin = (name) => getStore({ name, consistency: "strong" });

export function reponse(statut, corps) {
  return new Response(JSON.stringify(corps), {
    status: statut,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });
}

// Le mot de passe n'est jamais stocké, seulement cette empreinte.
export function empreinte(motDePasse, sel) {
  return crypto.scryptSync(motDePasse, sel, 32).toString("hex");
}

export function egal(a, b) {
  const x = Buffer.from(String(a));
  const y = Buffer.from(String(b));
  return x.length === y.length && crypto.timingSafeEqual(x, y);
}

// Ralentit les essais de mot de passe au hasard.
export const pause = (ms) => new Promise((r) => setTimeout(r, ms));

// ── Mot de passe de la boutique ────────────────────────────────────
export async function motDePasseValide(saisie) {
  if (!saisie) return false;
  const enVigueur = await magasin("boutique").get("motdepasse", { type: "json" });
  if (enVigueur) {
    return egal(empreinte(String(saisie), enVigueur.sel), enVigueur.empreinte);
  }
  const initial = process.env.MOT_DE_PASSE_INITIAL;
  return Boolean(initial) && egal(saisie, initial);
}

export async function enregistrerMotDePasse(nouveau) {
  const sel = crypto.randomBytes(16).toString("hex");
  await magasin("boutique").setJSON("motdepasse", {
    empreinte: empreinte(nouveau, sel),
    sel,
    date: new Date().toISOString(),
  });
}

// Le nom de sécurité qui autorise « Mot de passe oublié ».
// Comparé sans tenir compte des majuscules ni des espaces en trop :
// « ma  boutique » vaut « MA BOUTIQUE ».
const normaliser = (s) => String(s || "").trim().replace(/\s+/g, " ").toUpperCase();

export function phraseValide(saisie) {
  const attendue = process.env.PHRASE_SECURITE;
  return Boolean(attendue) && Boolean(saisie) && egal(normaliser(saisie), normaliser(attendue));
}

export function configurationManquante() {
  return process.env.MOT_DE_PASSE_INITIAL
    ? null
    : "Configuration incomplète sur Netlify : MOT_DE_PASSE_INITIAL.";
}
