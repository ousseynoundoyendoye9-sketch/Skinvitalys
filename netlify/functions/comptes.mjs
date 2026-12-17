// Comptes clients, obligatoires pour commander.
// Rangés dans Netlify Blobs, un document par numéro de téléphone.
// Le mot de passe n'est jamais stocké : seulement son empreinte.
//
// Actions : inscription, connexion, moi (vérifie la session), et
// liberer (la boutique supprime un compte au mot de passe oublié, pour
// que le client puisse en recréer un avec le même numéro).
import crypto from "node:crypto";
import {
  reponse,
  empreinte,
  egal,
  magasin,
  motDePasseValide,
  configurationManquante,
  pause,
} from "../lib/securite.mjs";
import { texte, normaliserTel, creerJeton, compteDeSession } from "../lib/comptes.mjs";

const ESSAIS_MAX = 5;
const BLOCAGE_MS = 15 * 60 * 1000;

// Ce que le navigateur reçoit : jamais l'empreinte ni le sel.
const pourLeClient = async (c, tel) => ({
  nom: c.nom,
  tel: c.tel,
  adresse: c.adresse,
  jeton: await creerJeton(tel, c.sel),
});

export default async (req) => {
  if (req.method !== "POST") return reponse(405, { erreur: "Méthode refusée." });

  const manque = configurationManquante();
  if (manque) return reponse(500, { erreur: manque });

  let corps;
  try {
    corps = await req.json();
  } catch {
    return reponse(400, { erreur: "Requête invalide." });
  }

  try {
    const comptes = magasin("comptes");

    if (corps.action === "moi") {
      if (!(await compteDeSession(corps.jeton))) {
        return reponse(401, { erreur: "Session expirée. Reconnectez-vous." });
      }
      return reponse(200, { ok: true });
    }

    const tel = normaliserTel(corps.tel);
    if (!tel) return reponse(400, { erreur: "Ce numéro de téléphone n'est pas valide." });

    if (corps.action === "inscription") {
      const nom = texte(corps.nom, 80);
      const mdp = String(corps.motDePasse ?? "");
      if (!nom) return reponse(400, { erreur: "Indiquez votre nom." });
      if (mdp.length < 6 || mdp.length > 200) {
        return reponse(400, { erreur: "Choisissez un mot de passe d'au moins 6 caractères." });
      }
      const sel = crypto.randomBytes(16).toString("hex");
      const compte = {
        nom,
        tel: texte(corps.tel, 25),
        adresse: texte(corps.adresse, 200),
        sel,
        empreinte: empreinte(mdp, sel),
        creeLe: new Date().toISOString(),
        echecs: 0,
      };
      // onlyIfNew : personne ne peut écraser le compte d'un autre numéro
      const { modified } = await comptes.setJSON(tel, compte, { onlyIfNew: true });
      if (!modified) {
        return reponse(409, { erreur: "Ce numéro a déjà un compte. Choisissez « J'ai déjà un compte »." });
      }
      return reponse(200, { compte: await pourLeClient(compte, tel) });
    }

    if (corps.action === "connexion") {
      const c = await comptes.get(tel, { type: "json" });
      if (c && c.bloqueJusqua > Date.now()) {
        return reponse(429, { erreur: "Trop d'essais. Réessayez dans 15 minutes." });
      }
      const mdp = String(corps.motDePasse ?? "").slice(0, 200);
      if (!c || !egal(empreinte(mdp, c.sel), c.empreinte)) {
        if (c) {
          const echecs = (c.echecs || 0) + 1;
          const bloque = echecs >= ESSAIS_MAX;
          await comptes.setJSON(tel, {
            ...c,
            echecs: bloque ? 0 : echecs,
            bloqueJusqua: bloque ? Date.now() + BLOCAGE_MS : 0,
          });
        }
        await pause(1000);
        return reponse(401, { erreur: "Numéro ou mot de passe incorrect." });
      }
      if (c.echecs) await comptes.setJSON(tel, { ...c, echecs: 0 });
      return reponse(200, { compte: await pourLeClient(c, tel) });
    }

    if (corps.action === "liberer") {
      if (!(await motDePasseValide(corps.boutique))) {
        await pause(1000);
        return reponse(401, { erreur: "Mot de passe de la boutique incorrect." });
      }
      if (!(await comptes.get(tel))) {
        return reponse(404, { erreur: "Aucun compte avec ce numéro." });
      }
      await comptes.delete(tel);
      return reponse(200, { ok: true });
    }

    return reponse(400, { erreur: "Action inconnue." });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "Le service des comptes ne répond pas. Réessayez dans un instant." });
  }
};
