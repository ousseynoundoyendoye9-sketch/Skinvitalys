// « Mot de passe oublié » de la page « Mes commandes ».
// Pas besoin de l'ancien mot de passe, mais il faut le nom de sécurité
// (variable PHRASE_SECURITE sur Netlify, jamais écrite dans le code).
import {
  reponse,
  phraseValide,
  enregistrerMotDePasse,
  configurationManquante,
  pause,
} from "../lib/securite.mjs";

export default async (req) => {
  if (req.method !== "POST") return reponse(405, { erreur: "Méthode refusée." });

  const manque = configurationManquante();
  if (manque) return reponse(500, { erreur: manque });
  if (!process.env.PHRASE_SECURITE) {
    return reponse(500, { erreur: "Configuration incomplète sur Netlify : PHRASE_SECURITE." });
  }

  let corps;
  try {
    corps = await req.json();
  } catch {
    return reponse(400, { erreur: "Requête invalide." });
  }

  const { phrase, nouveau } = corps;
  if (typeof nouveau !== "string" || nouveau.length < 6) {
    return reponse(400, { erreur: "Le nouveau mot de passe doit faire au moins 6 caractères." });
  }

  try {
    if (!phraseValide(phrase)) {
      // Plus long qu'un mauvais mot de passe : ce nom est plus facile à deviner.
      await pause(2500);
      return reponse(401, { erreur: "Nom de sécurité incorrect." });
    }

    await enregistrerMotDePasse(nouveau);
    return reponse(200, { ok: true });
  } catch (e) {
    console.error(e);
    return reponse(500, { erreur: "La réinitialisation a échoué." });
  }
};
