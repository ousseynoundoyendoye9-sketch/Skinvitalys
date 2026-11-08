// Renvoie les commandes reçues par le formulaire « commandes » à la
// page « Mes commandes », si le mot de passe est bon.
import {
  reponse,
  reponsesDuFormulaire,
  motDePasseValide,
  configurationManquante,
  pause,
} from "../lib/securite.mjs";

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

    const entrees = await reponsesDuFormulaire("commandes");
    if (entrees === null) {
      return reponse(200, {
        commandes: [],
        note: "Le formulaire des commandes n'est pas encore activé sur Netlify.",
      });
    }

    const commandes = entrees.map((e) => {
      const d = e.data || {};
      return {
        numero: d.numero || "—",
        date: d.date || e.created_at,
        client: d.client || "—",
        telephone: d.telephone || "",
        adresse: d.adresse || "—",
        articles: d.articles || "",
        total: Number(d.total) || 0,
        paiement: d.paiement || "—",
      };
    });

    return reponse(200, { commandes, note: "" });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "Le service des commandes ne répond pas." });
  }
};
