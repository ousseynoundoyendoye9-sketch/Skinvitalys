// ═══════════════════════════════════════════════════════════════
//  COMPTE CLIENT
//  Obligatoire pour commander. Le numéro de téléphone sert
//  d'identifiant. Le mot de passe n'est jamais gardé sur l'appareil :
//  on n'y range qu'un jeton de session remis par le serveur.
// ═══════════════════════════════════════════════════════════════
var CP_CLE = "sv-compte";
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
    if (compte) localStorage.setItem(CP_CLE, JSON.stringify(compte));else localStorage.removeItem(CP_CLE);
  } catch (e) {
    // navigation privée : le compte reste ouvert jusqu'à la fermeture de la page
  }
}
async function appelComptes(corps) {
  const r = await fetch("/.netlify/functions/comptes", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(corps)
  });
  const data = await r.json().catch(() => ({}));
  return {
    ok: r.ok,
    statut: r.status,
    data
  };
}

// Création de compte et connexion, utilisé par le panier et par le
// panneau « Mon compte ».
function CompteFormulaire({
  intro,
  onCompte
}) {
  const [mode, setMode] = React.useState("inscription");
  const [champs, setChamps] = React.useState({
    nom: "",
    tel: "",
    adresse: "",
    motDePasse: ""
  });
  const [erreur, setErreur] = React.useState("");
  const [envoi, setEnvoi] = React.useState(false);
  const nouveau = mode === "inscription";
  const changer = cle => e => setChamps({
    ...champs,
    [cle]: e.target.value
  });
  const valider = async e => {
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
      const {
        ok,
        data
      } = await appelComptes({
        action: mode,
        ...champs
      });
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
  return /*#__PURE__*/React.createElement("form", {
    className: "cp-form",
    onSubmit: valider
  }, /*#__PURE__*/React.createElement("p", {
    className: "cp-titre sv-display"
  }, nouveau ? "Créez votre compte" : "Connectez-vous"), intro && /*#__PURE__*/React.createElement("p", {
    className: "cp-intro"
  }, intro), nouveau && /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "text",
    placeholder: "Votre nom *",
    "aria-label": "Votre nom",
    autoComplete: "name",
    value: champs.nom,
    onChange: changer("nom")
  }), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "tel",
    inputMode: "tel",
    placeholder: "Votre num\xE9ro de t\xE9l\xE9phone *",
    "aria-label": "Votre num\xE9ro de t\xE9l\xE9phone",
    autoComplete: "tel",
    value: champs.tel,
    onChange: changer("tel")
  }), nouveau && /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "text",
    placeholder: "Quartier / adresse de livraison",
    "aria-label": "Adresse de livraison",
    autoComplete: "street-address",
    value: champs.adresse,
    onChange: changer("adresse")
  }), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "password",
    placeholder: nouveau ? "Mot de passe (6 caractères minimum) *" : "Mot de passe *",
    "aria-label": "Mot de passe",
    autoComplete: nouveau ? "new-password" : "current-password",
    value: champs.motDePasse,
    onChange: changer("motDePasse")
  }), erreur && /*#__PURE__*/React.createElement("p", {
    className: "sv-erreur",
    role: "alert"
  }, erreur), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-solid cp-valider",
    type: "submit",
    disabled: envoi
  }, envoi ? "Un instant…" : nouveau ? "Créer mon compte" : "Me connecter"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "cp-lien",
    onClick: () => {
      setMode(nouveau ? "connexion" : "inscription");
      setErreur("");
    }
  }, nouveau ? "J'ai déjà un compte" : "Je n'ai pas encore de compte"), !nouveau && /*#__PURE__*/React.createElement("a", {
    className: "cp-lien",
    target: "_blank",
    rel: "noopener noreferrer",
    href: `https://wa.me/${SV_WHATSAPP}?text=${encodeURIComponent("Bonjour SkinVitalis, j'ai oublié le mot de passe de mon compte.")}`
  }, "Mot de passe oubli\xE9 ? \xC9crivez-nous sur WhatsApp"));
}

// Panneau ouvert par l'icône du menu
function ComptePanneau({
  compte,
  setCompte,
  onFermer,
  setRoute
}) {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sv-display"
  }, "MON COMPTE"), /*#__PURE__*/React.createElement("button", {
    className: "sv-close",
    onClick: onFermer,
    "aria-label": "Fermer"
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    className: "cp-corps"
  }, compte ? /*#__PURE__*/React.createElement("div", {
    className: "cp-infos"
  }, /*#__PURE__*/React.createElement("p", {
    className: "cp-titre sv-display"
  }, "Bonjour ", compte.nom), /*#__PURE__*/React.createElement("p", {
    className: "cp-intro"
  }, compte.tel, compte.adresse && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("br", null), compte.adresse)), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline",
    onClick: () => setCompte(null)
  }, "Me d\xE9connecter")) : /*#__PURE__*/React.createElement(CompteFormulaire, {
    intro: "Un compte est n\xE9cessaire pour commander.",
    onCompte: setCompte
  })), /*#__PURE__*/React.createElement("button", {
    className: "cp-boutique",
    onClick: () => {
      onFermer();
      setRoute({
        page: "commandes"
      });
    }
  }, "Espace boutique (r\xE9serv\xE9 \xE0 SkinVitalis)"));
}
Object.assign(window, {
  lireCompte,
  garderCompte,
  appelComptes,
  CompteFormulaire,
  ComptePanneau
});