// ═══════════════════════════════════════════════════════════════
//  COMPTE CLIENT
//  Obligatoire pour commander. Le numéro de téléphone sert
//  d'identifiant. Le mot de passe n'est jamais gardé sur l'appareil :
//  on n'y range qu'un jeton de session remis par le serveur.
// ═══════════════════════════════════════════════════════════════
const CP_CLE = "sv-compte";

function lireCompte() {
  try {
    const c = JSON.parse(localStorage.getItem(CP_CLE));
    return c && c.jeton && c.nom && c.tel ? c : null;
  } catch (e) {
    return null;
  }
}

function garderCompte(compte) {
  try {
    if (compte) localStorage.setItem(CP_CLE, JSON.stringify(compte));
    else localStorage.removeItem(CP_CLE);
  } catch (e) {
    // navigation privée : le compte reste ouvert jusqu'à la fermeture de la page
  }
}

async function appelComptes(corps) {
  const r = await fetch("/.netlify/functions/comptes", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(corps),
  });
  const data = await r.json().catch(() => ({}));
  return { ok: r.ok, statut: r.status, data };
}

// Création de compte et connexion, utilisé par le panier et par le
// panneau « Mon compte ».
function CompteFormulaire({ intro, onCompte }) {
  const [mode, setMode] = React.useState("inscription");
  const [champs, setChamps] = React.useState({ nom: "", tel: "", adresse: "", motDePasse: "" });
  const [erreur, setErreur] = React.useState("");
  const [envoi, setEnvoi] = React.useState(false);
  const nouveau = mode === "inscription";

  const changer = (cle) => (e) => setChamps({ ...champs, [cle]: e.target.value });

  const valider = async (e) => {
    e.preventDefault();
    if (nouveau && !champs.nom.trim()) return setErreur("Indiquez votre nom.");
    if (!champs.tel.trim()) return setErreur("Indiquez votre numéro de téléphone.");
    if (nouveau && champs.motDePasse.length < 6) {
      return setErreur("Choisissez un mot de passe d'au moins 6 caractères.");
    }
    if (!champs.motDePasse) return setErreur("Entrez votre mot de passe.");

    setErreur("");
    setEnvoi(true);
    try {
      const { ok, data } = await appelComptes({ action: mode, ...champs });
      if (ok && data.compte) {
        onCompte(data.compte);
        return;
      }
      setErreur(data.erreur || "Le service des comptes ne répond pas. Réessayez dans un instant.");
    } catch (err) {
      setErreur("Connexion impossible. Vérifiez votre réseau, puis réessayez.");
    }
    setEnvoi(false);
  };

  return (
    <form className="cp-form" onSubmit={valider}>
      <p className="cp-titre sv-display">{nouveau ? "Créez votre compte" : "Connectez-vous"}</p>
      {intro && <p className="cp-intro">{intro}</p>}

      {nouveau && (
        <input className="sv-champ" type="text" placeholder="Votre nom *" aria-label="Votre nom"
          autoComplete="name" value={champs.nom} onChange={changer("nom")} />
      )}
      <input className="sv-champ" type="tel" inputMode="tel" placeholder="Votre numéro de téléphone *"
        aria-label="Votre numéro de téléphone" autoComplete="tel" value={champs.tel} onChange={changer("tel")} />
      {nouveau && (
        <input className="sv-champ" type="text" placeholder="Quartier / adresse de livraison"
          aria-label="Adresse de livraison" autoComplete="street-address"
          value={champs.adresse} onChange={changer("adresse")} />
      )}
      <input className="sv-champ" type="password"
        placeholder={nouveau ? "Mot de passe (6 caractères minimum) *" : "Mot de passe *"}
        aria-label="Mot de passe" autoComplete={nouveau ? "new-password" : "current-password"}
        value={champs.motDePasse} onChange={changer("motDePasse")} />

      {erreur && <p className="sv-erreur" role="alert">{erreur}</p>}

      <button className="sv-btn-solid cp-valider" type="submit" disabled={envoi}>
        {envoi ? "Un instant…" : nouveau ? "Créer mon compte" : "Me connecter"}
      </button>

      <button type="button" className="cp-lien"
        onClick={() => { setMode(nouveau ? "connexion" : "inscription"); setErreur(""); }}>
        {nouveau ? "J'ai déjà un compte" : "Je n'ai pas encore de compte"}
      </button>

      {!nouveau && (
        <a className="cp-lien" target="_blank" rel="noopener noreferrer"
          href={`https://wa.me/${SV_WHATSAPP}?text=${encodeURIComponent("Bonjour SkinVitalis, j'ai oublié le mot de passe de mon compte.")}`}>
          Mot de passe oublié ? Écrivez-nous sur WhatsApp
        </a>
      )}
    </form>
  );
}

// Panneau ouvert par l'icône du menu
function ComptePanneau({ compte, setCompte, onFermer, setRoute }) {
  return (
    <>
      <div className="sv-cart-head">
        <h3 className="sv-display">MON COMPTE</h3>
        <button className="sv-close" onClick={onFermer} aria-label="Fermer">×</button>
      </div>

      <div className="cp-corps">
        {compte ? (
          <div className="cp-infos">
            <p className="cp-titre sv-display">Bonjour {compte.nom}</p>
            <p className="cp-intro">
              {compte.tel}
              {compte.adresse && <><br />{compte.adresse}</>}
            </p>
            <button className="sv-btn-outline" onClick={() => setCompte(null)}>Me déconnecter</button>
          </div>
        ) : (
          <CompteFormulaire
            intro="Un compte est nécessaire pour commander."
            onCompte={setCompte}
          />
        )}
      </div>

      <button className="cp-boutique" onClick={() => { onFermer(); setRoute({ page: "commandes" }); }}>
        Espace boutique (réservé à SkinVitalis)
      </button>
    </>
  );
}

Object.assign(window, { lireCompte, garderCompte, appelComptes, CompteFormulaire, ComptePanneau });
