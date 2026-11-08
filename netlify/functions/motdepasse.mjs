// Change le mot de passe de « Mes commandes ».
// Le nouveau n'est jamais stocké : seule son empreinte, signée par le
// serveur, part dans le formulaire « securite ».
import {
  reponse,
  motDePasseValide,
  enregistrerMotDePasse,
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

  const { actuel, nouveau } = corps;
  if (typeof nouveau !== "string" || nouveau.length < 6) {
    return reponse(400, { erreur: "Le nouveau mot de passe doit faire au moins 6 caractères." });
  }

  try {
    if (!(await motDePasseValide(actuel))) {
      await pause(1000);
      return reponse(401, { erreur: "Mot de passe actuel incorrect." });
    }

    await enregistrerMotDePasse(nouveau);
    return reponse(200, { ok: true });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "Le changement a échoué." });
  }
};
