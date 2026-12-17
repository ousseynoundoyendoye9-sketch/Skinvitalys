// ═══════════════════════════════════════════════════════════════
//  TABLEAU DE BORD — réservé à la boutique
//  Accessible par le menu latéral, protégé par mot de passe.
//  Le mot de passe n'est jamais dans cette page : il est vérifié par
//  la fonction serveur, seule à le connaître.
// ═══════════════════════════════════════════════════════════════

function cdPrix(n) {
  return Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
}
function cdMemeJour(iso, jour) {
  const d = new Date(iso);
  return d.getFullYear() === jour.getFullYear() && d.getMonth() === jour.getMonth() && d.getDate() === jour.getDate();
}
function cdHeure(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  return d.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function Commandes() {
  const [motDePasse, setMotDePasse] = React.useState("");
  const [connecte, setConnecte] = React.useState(false);
  const [commandes, setCommandes] = React.useState([]);
  const [chargement, setChargement] = React.useState(false);
  const [erreur, setErreur] = React.useState("");
  const [note, setNote] = React.useState("");
  const [filtre, setFiltre] = React.useState("jour");

  // Changement de mot de passe — le nouveau n'est connu que de la boutique
  const [ouvrirMdp, setOuvrirMdp] = React.useState(false);
  const [nouveau, setNouveau] = React.useState("");
  const [confirmation, setConfirmation] = React.useState("");
  const [msgMdp, setMsgMdp] = React.useState("");
  const [envoiMdp, setEnvoiMdp] = React.useState(false);
  const changerMotDePasse = async e => {
    e.preventDefault();
    setMsgMdp("");
    if (nouveau.length < 6) {
      setMsgMdp("Le nouveau mot de passe doit faire au moins 6 caractères.");
      return;
    }
    if (nouveau !== confirmation) {
      setMsgMdp("Les deux saisies ne correspondent pas.");
      return;
    }
    setEnvoiMdp(true);
    try {
      const r = await fetch("/.netlify/functions/motdepasse", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          actuel: motDePasse,
          nouveau
        })
      });
      const data = await r.json();
      if (!r.ok) {
        setMsgMdp(data.erreur || "Le changement a échoué.");
      } else {
        setMsgMdp("Mot de passe modifié. Notez-le : il n'est récupérable nulle part.");
        setMotDePasse(nouveau); // la session reste ouverte
        setNouveau("");
        setConfirmation("");
      }
    } catch (err) {
      setMsgMdp("Service injoignable.");
    }
    setEnvoiMdp(false);
  };

  // Un client a oublié son mot de passe : la boutique supprime son compte
  // et il en recrée un avec le même numéro. Ses commandes sont gardées.
  const [ouvrirClient, setOuvrirClient] = React.useState(false);
  const [telClient, setTelClient] = React.useState("");
  const [msgClient, setMsgClient] = React.useState("");
  const [envoiClient, setEnvoiClient] = React.useState(false);
  const libererClient = async e => {
    e.preventDefault();
    setMsgClient("");
    setEnvoiClient(true);
    try {
      const {
        ok,
        data
      } = await appelComptes({
        action: "liberer",
        tel: telClient,
        boutique: motDePasse
      });
      setMsgClient(ok ? "Compte supprimé. Le client peut en recréer un avec ce numéro." : data.erreur || "La suppression a échoué.");
      if (ok) setTelClient("");
    } catch (err) {
      setMsgClient("Service injoignable.");
    }
    setEnvoiClient(false);
  };

  // Mot de passe oublié — autorisé par le nom de sécurité de la boutique
  const [ouvrirOubli, setOuvrirOubli] = React.useState(false);
  const [phrase, setPhrase] = React.useState("");
  const [msgOubli, setMsgOubli] = React.useState("");
  const [envoiOubli, setEnvoiOubli] = React.useState(false);
  const reinitialiser = async e => {
    e.preventDefault();
    setMsgOubli("");
    if (!phrase.trim()) {
      setMsgOubli("Entrez le nom de sécurité.");
      return;
    }
    if (nouveau.length < 6) {
      setMsgOubli("Le nouveau mot de passe doit faire au moins 6 caractères.");
      return;
    }
    if (nouveau !== confirmation) {
      setMsgOubli("Les deux saisies ne correspondent pas.");
      return;
    }
    setEnvoiOubli(true);
    try {
      const r = await fetch("/.netlify/functions/reinitialiser", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          phrase,
          nouveau
        })
      });
      const data = await r.json();
      if (!r.ok) {
        setMsgOubli(data.erreur || "La réinitialisation a échoué.");
      } else {
        setMsgOubli("Mot de passe modifié. Entrez-le ci-dessus pour vous connecter.");
        setMotDePasse("");
        setPhrase("");
        setNouveau("");
        setConfirmation("");
      }
    } catch (err) {
      setMsgOubli("Service injoignable.");
    }
    setEnvoiOubli(false);
  };
  const charger = React.useCallback(async mdp => {
    setChargement(true);
    setErreur("");
    try {
      const r = await fetch("/.netlify/functions/commandes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          motDePasse: mdp
        })
      });
      const data = await r.json();
      if (!r.ok) {
        setErreur(data.erreur || "Accès refusé.");
        setConnecte(false);
      } else {
        setCommandes(data.commandes || []);
        setNote(data.note || "");
        setConnecte(true);
        // Le mot de passe reste en mémoire le temps de la session
        // uniquement : rien n'est écrit sur l'appareil.
      }
    } catch (e) {
      setErreur("Impossible de joindre le service. Cette page ne fonctionne " + "qu'une fois le site en ligne, pas en local.");
    }
    setChargement(false);
  }, []);
  const aujourdhui = new Date();
  const visibles = filtre === "jour" ? commandes.filter(c => cdMemeJour(c.date, aujourdhui)) : commandes;
  const total = visibles.reduce((a, c) => a + c.total, 0);

  // ── Écran de connexion ─────────────────────────────────────────
  if (!connecte) {
    return /*#__PURE__*/React.createElement("section", {
      className: "cd-page"
    }, /*#__PURE__*/React.createElement("div", {
      className: "cd-connexion"
    }, /*#__PURE__*/React.createElement("p", {
      className: "cd-eyebrow"
    }, "Espace boutique"), /*#__PURE__*/React.createElement("h1", {
      className: "cd-titre sv-display"
    }, "MES COMMANDES"), /*#__PURE__*/React.createElement("p", {
      className: "sv-italic sv-soft cd-sous"
    }, "Cet espace est r\xE9serv\xE9 \xE0 SkinVitalis."), /*#__PURE__*/React.createElement("form", {
      onSubmit: e => {
        e.preventDefault();
        charger(motDePasse);
      },
      className: "cd-form"
    }, /*#__PURE__*/React.createElement("input", {
      className: "sv-champ",
      type: "password",
      placeholder: "Mot de passe",
      value: motDePasse,
      onChange: e => setMotDePasse(e.target.value),
      autoFocus: true
    }), /*#__PURE__*/React.createElement("button", {
      className: "sv-btn-solid",
      type: "submit",
      disabled: chargement
    }, chargement ? "Vérification…" : "Entrer")), erreur && /*#__PURE__*/React.createElement("p", {
      className: "sv-erreur cd-erreur"
    }, erreur), /*#__PURE__*/React.createElement("div", {
      className: "cd-securite"
    }, /*#__PURE__*/React.createElement("button", {
      className: "cd-securite-titre",
      onClick: () => {
        setOuvrirOubli(!ouvrirOubli);
        setMsgOubli("");
      }
    }, ouvrirOubli ? "▾" : "▸", " Mot de passe oubli\xE9"), ouvrirOubli && /*#__PURE__*/React.createElement("form", {
      className: "cd-securite-form",
      onSubmit: reinitialiser
    }, /*#__PURE__*/React.createElement("p", {
      className: "sv-italic sv-soft cd-securite-aide"
    }, "Entrez le nom de s\xE9curit\xE9 de la boutique, puis choisissez un nouveau mot de passe."), /*#__PURE__*/React.createElement("input", {
      className: "sv-champ",
      type: "password",
      placeholder: "Nom de s\xE9curit\xE9",
      value: phrase,
      onChange: e => setPhrase(e.target.value),
      autoComplete: "off"
    }), /*#__PURE__*/React.createElement("input", {
      className: "sv-champ",
      type: "password",
      placeholder: "Nouveau mot de passe (6 caract\xE8res minimum)",
      value: nouveau,
      onChange: e => setNouveau(e.target.value),
      autoComplete: "new-password"
    }), /*#__PURE__*/React.createElement("input", {
      className: "sv-champ",
      type: "password",
      placeholder: "Confirmez le nouveau mot de passe",
      value: confirmation,
      onChange: e => setConfirmation(e.target.value),
      autoComplete: "new-password"
    }), /*#__PURE__*/React.createElement("button", {
      className: "sv-btn-solid",
      type: "submit",
      disabled: envoiOubli
    }, envoiOubli ? "Enregistrement…" : "Changer le mot de passe"), msgOubli && /*#__PURE__*/React.createElement("p", {
      className: "cd-securite-msg"
    }, msgOubli)))));
  }

  // ── Tableau de bord ────────────────────────────────────────────
  return /*#__PURE__*/React.createElement("section", {
    className: "cd-page"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cd-entete"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("p", {
    className: "cd-eyebrow"
  }, "Espace boutique"), /*#__PURE__*/React.createElement("h1", {
    className: "cd-titre sv-display"
  }, "MES COMMANDES")), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline cd-rafraichir",
    onClick: () => charger(motDePasse),
    disabled: chargement
  }, chargement ? "…" : "Actualiser")), /*#__PURE__*/React.createElement("div", {
    className: "cd-chiffres"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cd-chiffre"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cd-chiffre-val sv-display"
  }, visibles.length), /*#__PURE__*/React.createElement("span", {
    className: "cd-chiffre-lib"
  }, filtre === "jour" ? "commandes aujourd'hui" : "commandes au total")), /*#__PURE__*/React.createElement("div", {
    className: "cd-chiffre"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cd-chiffre-val sv-display"
  }, cdPrix(total)), /*#__PURE__*/React.createElement("span", {
    className: "cd-chiffre-lib"
  }, "montant"))), /*#__PURE__*/React.createElement("div", {
    className: "cd-filtres"
  }, /*#__PURE__*/React.createElement("button", {
    className: `cd-filtre ${filtre === "jour" ? "actif" : ""}`,
    onClick: () => setFiltre("jour")
  }, "Aujourd'hui"), /*#__PURE__*/React.createElement("button", {
    className: `cd-filtre ${filtre === "tout" ? "actif" : ""}`,
    onClick: () => setFiltre("tout")
  }, "Toutes (", commandes.length, ")")), note && /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft cd-note"
  }, note), visibles.length === 0 ? /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft cd-vide"
  }, filtre === "jour" ? "Aucune commande aujourd'hui." : "Aucune commande enregistrée pour l'instant.") : /*#__PURE__*/React.createElement("ul", {
    className: "cd-liste"
  }, visibles.map((c, i) => /*#__PURE__*/React.createElement("li", {
    key: c.numero + i,
    className: "cd-carte"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cd-carte-haut"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cd-num"
  }, c.numero), /*#__PURE__*/React.createElement("span", {
    className: "cd-date"
  }, cdHeure(c.date))), /*#__PURE__*/React.createElement("p", {
    className: "cd-client"
  }, c.client), /*#__PURE__*/React.createElement("p", {
    className: "cd-articles"
  }, c.articles), /*#__PURE__*/React.createElement("div", {
    className: "cd-carte-bas"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cd-total"
  }, cdPrix(c.total)), /*#__PURE__*/React.createElement("span", {
    className: "cd-mode"
  }, c.paiement)), /*#__PURE__*/React.createElement("div", {
    className: "cd-contact"
  }, /*#__PURE__*/React.createElement("a", {
    className: "cd-tel",
    href: `https://wa.me/${c.telephone.replace(/[^0-9]/g, "")}`,
    target: "_blank",
    rel: "noopener noreferrer"
  }, c.telephone), /*#__PURE__*/React.createElement("span", {
    className: "cd-adresse"
  }, c.adresse))))), /*#__PURE__*/React.createElement("div", {
    className: "cd-securite"
  }, /*#__PURE__*/React.createElement("button", {
    className: "cd-securite-titre",
    onClick: () => {
      setOuvrirClient(!ouvrirClient);
      setMsgClient("");
    }
  }, ouvrirClient ? "▾" : "▸", " Un client a oubli\xE9 son mot de passe"), ouvrirClient && /*#__PURE__*/React.createElement("form", {
    className: "cd-securite-form",
    onSubmit: libererClient
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft cd-securite-aide"
  }, "Entrez le num\xE9ro du client. Son compte est supprim\xE9, puis il en recr\xE9e un avec le m\xEAme num\xE9ro. Ses commandes pass\xE9es restent ici."), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "tel",
    inputMode: "tel",
    placeholder: "Num\xE9ro du client",
    value: telClient,
    onChange: e => setTelClient(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-solid",
    type: "submit",
    disabled: envoiClient || !telClient.trim()
  }, envoiClient ? "Suppression…" : "Supprimer ce compte"), msgClient && /*#__PURE__*/React.createElement("p", {
    className: "cd-securite-msg"
  }, msgClient))), /*#__PURE__*/React.createElement("div", {
    className: "cd-securite"
  }, /*#__PURE__*/React.createElement("button", {
    className: "cd-securite-titre",
    onClick: () => setOuvrirMdp(!ouvrirMdp)
  }, ouvrirMdp ? "▾" : "▸", " Changer mon mot de passe"), ouvrirMdp && /*#__PURE__*/React.createElement("form", {
    className: "cd-securite-form",
    onSubmit: changerMotDePasse
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft cd-securite-aide"
  }, "Votre nouveau mot de passe n'est enregistr\xE9 nulle part en clair : le site ne conserve qu'une empreinte, qui permet de le v\xE9rifier sans jamais permettre de le lire. Personne d'autre que vous ne le conna\xEEtra \u2014 notez-le soigneusement."), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "password",
    placeholder: "Nouveau mot de passe (6 caract\xE8res minimum)",
    value: nouveau,
    onChange: e => setNouveau(e.target.value),
    autoComplete: "new-password"
  }), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "password",
    placeholder: "Confirmez le nouveau mot de passe",
    value: confirmation,
    onChange: e => setConfirmation(e.target.value),
    autoComplete: "new-password"
  }), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-solid",
    type: "submit",
    disabled: envoiMdp
  }, envoiMdp ? "Enregistrement…" : "Enregistrer"), msgMdp && /*#__PURE__*/React.createElement("p", {
    className: "cd-securite-msg"
  }, msgMdp))));
}
window.Commandes = Commandes;