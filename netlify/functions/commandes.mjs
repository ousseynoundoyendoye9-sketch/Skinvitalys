// Renvoie les commandes reçues à la page « Mes commandes », si le mot de
// passe est bon.
import {
  reponse,
  magasin,
  motDePasseValide,
  configurationManquante,
  pause,
} from "../lib/securite.mjs";

const MAX = 500;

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
    if (!(await motDePasseValide(corps.motDePasse))) {
      await pause(1000);
      return reponse(401, { erreur: "Mot de passe incorrect." });
    }

    // Les clés commencent par la date : l'ordre alphabétique est l'ordre
    // chronologique. La plus récente d'abord.
    const store = magasin("commandes");
    const cles = (await store.list()).blobs.map((b) => b.key).sort().reverse();
    const commandes = await Promise.all(
      cles.slice(0, MAX).map((k) => store.get(k, { type: "json" }))
    );

    return reponse(200, {
      commandes: commandes.filter(Boolean),
      note: cles.length > MAX ? `Les ${MAX} commandes les plus récentes sont affichées.` : "",
    });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "Le service des commandes ne répond pas." });
  }
};
