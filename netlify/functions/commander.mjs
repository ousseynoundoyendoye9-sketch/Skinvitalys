// Enregistre une commande pour « Mes commandes ». Réservé aux clients
// connectés : c'est ici que le compte obligatoire est vraiment vérifié.
import { reponse, magasin } from "../lib/securite.mjs";
import { compteDeSession, texte } from "../lib/comptes.mjs";

export default async (req) => {
  if (req.method !== "POST") return reponse(405, { erreur: "Méthode refusée." });

  let c;
  try {
    c = await req.json();
  } catch {
    return reponse(400, { erreur: "Requête invalide." });
  }

  try {
    if (!(await compteDeSession(c.jeton))) {
      return reponse(401, { erreur: "Connectez-vous pour commander." });
    }
    const numero = texte(c.numero, 20);
    const articles = texte(c.articles, 2000);
    const total = Math.round(Number(c.total));
    if (!/^SV-\d{6}-[A-Z0-9]{1,6}$/.test(numero) || !articles || !(total > 0)) {
      return reponse(400, { erreur: "Commande incomplète." });
    }
    const date = new Date().toISOString();
    await magasin("commandes").setJSON(`${date}_${numero}`, {
      numero,
      date,
      client: texte(c.client, 80) || "—",
      telephone: texte(c.telephone, 25),
      adresse: texte(c.adresse, 200) || "—",
      articles,
      total,
      paiement: texte(c.paiement, 60) || "—",
    });
    return reponse(200, { ok: true });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "La commande n'a pas pu être enregistrée." });
  }
};
