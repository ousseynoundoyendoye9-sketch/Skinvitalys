// Top navigation bar + cart drawer + side menu
var {
  useState,
  useEffect
} = React;

// ═══════════════════════════════════════════════════════════════
//  COORDONNÉES DE LA BOUTIQUE — à modifier ici et nulle part ailleurs
// ═══════════════════════════════════════════════════════════════
var SV_WHATSAPP = "221785198858"; // sans + ni espaces
var SV_WAVE_NUMERO = "78 519 88 58"; // affiché au client

// Lien de paiement Wave, SANS le paramètre « amount ».
// Le montant est ajouté à la volée d'après le panier : un lien figé à
// 500 F ne servirait qu'à un seul produit. Si Wave refuse le montant
// dynamique, il faudra un lien par produit — le test le dira.
var SV_WAVE_LIEN = "https://pay.wave.com/m/M_sn_1GdyIVbQYZsp/c/sn/";

// Référence partagée entre le client et la boutique. Sans elle, Wave
// annonce « 7 000 F reçus » sans dire de qui ni pour quoi.
function svNumeroCommande() {
  const d = new Date();
  const jour = String(d.getFullYear()).slice(2) + String(d.getMonth() + 1).padStart(2, "0") + String(d.getDate()).padStart(2, "0");
  const hasard = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `SV-${jour}-${hasard}`;
}

// Prix en francs CFA, avec une espace fine entre les milliers
function svPrix(n) {
  return Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
}
function Nav({
  route,
  setRoute,
  cart,
  setCart,
  scrolled
}) {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [compteOuvert, setCompteOuvert] = useState(false);
  const [rechercheOuverte, setRechercheOuverte] = useState(false);
  const champRecherche = React.useRef(null);

  // ── Compte client ────────────────────────────────────────────────
  // Obligatoire pour commander. Il pré-remplit les coordonnées, qui
  // restent modifiables pour une livraison ailleurs.
  const [compte, setCompteEtat] = useState(lireCompte);
  const coordonnees = c => ({
    nom: c ? c.nom : "",
    tel: c ? c.tel : "",
    adresse: c ? c.adresse || "" : ""
  });
  const [client, setClient] = useState(() => coordonnees(compte));
  const setCompte = c => {
    garderCompte(c);
    setCompteEtat(c);
    setClient(coordonnees(c));
  };

  // Le serveur refuse la session si le compte a été supprimé ou si elle a
  // expiré. Une panne de réseau, elle, ne déconnecte personne.
  useEffect(() => {
    if (!compte) return;
    appelComptes({
      action: "moi",
      jeton: compte.jeton
    }).then(r => {
      if (r.statut === 401) setCompte(null);
    }).catch(() => {});
  }, []);

  // flushSync : le champ doit exister au moment du focus, sinon iPhone
  // n'ouvre pas le clavier (il n'accepte le focus que pendant l'appui).
  const ouvrirRecherche = () => {
    ReactDOM.flushSync(() => setRechercheOuverte(true));
    if (champRecherche.current) champRecherche.current.focus();
  };
  const [erreur, setErreur] = useState("");

  // Après le départ vers Wave, le panier laisse place à un écran de suivi :
  // sans lui le client paie et se retrouve devant rien, sans savoir si sa
  // commande est arrivée. C'est là que beaucoup abandonnent.
  const [commande, setCommande] = useState(null); // { numero, total, lignes }
  const [prevenu, setPrevenu] = useState(false);
  const items = [{
    id: "collagenes",
    label: "Collagènes"
  }, {
    id: "lait",
    label: "Lait de Corps"
  }, {
    id: "gels",
    label: "Soins & Nettoyants"
  }, {
    id: "parfums",
    label: "Parfums & Déodorants"
  }, {
    id: "makeup",
    label: "Makeup"
  }];
  const cartCount = cart.reduce((a, b) => a + b.qty, 0);
  const cartTotal = cart.reduce((a, b) => a + b.qty * b.price, 0);
  const removeFromCart = id => {
    setCart(c => c.filter(x => x.id !== id));
  };
  const updateQty = (id, delta) => {
    setCart(c => c.map(x => x.id === id ? {
      ...x,
      qty: Math.max(0, x.qty + delta)
    } : x).filter(x => x.qty > 0));
  };
  const coordonneesManquantes = () => {
    if (!compte) return true; // le panier affiche alors la création de compte
    if (!client.nom.trim() || !client.tel.trim()) {
      setErreur("Merci d'indiquer votre nom et votre numéro.");
      return true;
    }
    setErreur("");
    return false;
  };

  // Construit le message envoyé à la boutique. « paye » distingue les
  // deux cas : Wave prévient bien du montant reçu, mais jamais du contenu
  // de la commande ni de son auteur — c'est ce message qui fait le lien.
  const messageCommande = (numero, paye) => {
    const lignes = cart.map(i => `• ${i.qty} × ${i.name} — ${svPrix(i.price * i.qty)}`);
    return [paye ? "Bonjour SkinVitalis, je viens de payer ma commande par Wave :" : "Bonjour SkinVitalis, je souhaite commander :", "", `Commande n° ${numero}`, "", ...lignes, "", `TOTAL : ${svPrix(cartTotal)}`, "", `Nom : ${client.nom.trim()}`, `Téléphone : ${client.tel.trim()}`, client.adresse.trim() ? `Adresse : ${client.adresse.trim()}` : "", "", paye ? `Paiement Wave effectué depuis le ${client.tel.trim()}.` : `Je règle par Wave au ${SV_WAVE_NUMERO}.`].filter(Boolean).join("\n");
  };
  const ouvrirWhatsApp = texte => {
    window.open(`https://wa.me/${SV_WHATSAPP}?text=${encodeURIComponent(texte)}`, "_blank", "noopener");
  };

  // ── Enregistrement de la commande ────────────────────────────────
  // Appelé AU MOMENT du clic sur « Payer », pas après. Auparavant la
  // boutique n'était prévenue que si le client cliquait sur « J'ai payé » ;
  // s'il fermait l'onglet, la commande était perdue et Wave n'annonçait
  // qu'un montant, sans dire de qui ni pour quoi.
  //
  // L'échec est volontairement silencieux : une panne de stockage ne doit
  // jamais empêcher quelqu'un de payer.
  const enregistrerCommande = (numero, paiement) => {
    const champs = {
      "form-name": "commandes",
      numero,
      date: new Date().toISOString(),
      client: client.nom.trim(),
      telephone: client.tel.trim(),
      adresse: client.adresse.trim() || "—",
      articles: cart.map(i => `${i.qty} × ${i.name}`).join(" | "),
      total: String(Math.round(cartTotal)),
      paiement
    };

    // Deux copies : la base lue par « Mes commandes », et le formulaire
    // Netlify en secours. keepalive : l'envoi se termine même si WhatsApp
    // ou Wave passe au premier plan.
    fetch("/.netlify/functions/commander", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...champs,
        jeton: compte.jeton
      })
    }).catch(() => {});
    const corps = new URLSearchParams(champs).toString();
    return fetch("/", {
      method: "POST",
      keepalive: true,
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: corps
    }).catch(() => {
      /* hors ligne ou stockage indisponible : on continue quand même */
    });
  };

  // ── Commande par WhatsApp, sans paiement en ligne ────────────────
  const envoyerCommande = () => {
    if (coordonneesManquantes()) return;
    const numero = svNumeroCommande();
    enregistrerCommande(numero, "À la livraison / WhatsApp");
    ouvrirWhatsApp(messageCommande(numero, false));
  };

  // ── Paiement Wave ────────────────────────────────────────────────
  // Wave s'ouvre dans un onglet séparé et le panier passe en écran de
  // suivi. On garde une copie de la commande : le panier sera vidé, mais
  // le client doit pouvoir relire ce qu'il a commandé.
  const payerAvecWave = () => {
    if (coordonneesManquantes()) return;
    const numero = svNumeroCommande();

    // Un lien propre au produit n'a de sens que si le panier ne contient
    // que celui-là : sinon le paiement ne couvrirait qu'une partie de la
    // commande. Dans tous les autres cas on prend le lien général, qui
    // encaisse le total.
    const base = cart.length === 1 && cart[0].lienWave ? cart[0].lienWave : SV_WAVE_LIEN;
    const separateur = base.includes("?") ? "&" : "?";
    const lien = `${base}${separateur}amount=${Math.round(cartTotal)}`;
    enregistrerCommande(numero, "Wave");
    setCommande({
      numero,
      total: cartTotal,
      texte: messageCommande(numero, true)
    });
    setPrevenu(false);
    window.open(lien, "_blank", "noopener");
  };
  const confirmerPaiement = () => {
    if (!commande) return;
    ouvrirWhatsApp(commande.texte);
    setPrevenu(true);
  };
  const terminer = () => {
    setCommande(null);
    setPrevenu(false);
    setCart([]);
    setCartOpen(false);
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("nav", {
    className: "sv-nav sv-nav-floating"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-nav-inner"
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-icon-btn sv-glass sv-glass-round",
    "aria-label": "Menu",
    onClick: () => setMenuOpen(true)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "12",
    viewBox: "0 0 22 14",
    fill: "none"
  }, /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "2",
    x2: "22",
    y2: "2",
    stroke: "currentColor",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "0",
    y1: "12",
    x2: "16",
    y2: "12",
    stroke: "currentColor",
    strokeWidth: "1.2"
  }))), /*#__PURE__*/React.createElement("ul", {
    className: "sv-nav-menu"
  }, items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.id
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setRoute({
      page: "catalog",
      category: it.id
    }),
    className: `sv-nav-link sv-glass sv-glass-pill ${route.category === it.id ? "active" : ""}`
  }, it.label)))), /*#__PURE__*/React.createElement("div", {
    className: "sv-nav-icons"
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-icon-btn sv-glass sv-glass-round",
    "aria-label": "Recherche",
    onClick: ouvrirRecherche
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "8",
    r: "6",
    stroke: "currentColor",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("line", {
    x1: "12.5",
    y1: "12.5",
    x2: "17",
    y2: "17",
    stroke: "currentColor",
    strokeWidth: "1.2"
  }))), /*#__PURE__*/React.createElement("button", {
    className: "sv-icon-btn sv-glass sv-glass-round",
    "aria-label": "Mon compte",
    title: "Mon compte",
    onClick: () => setCompteOuvert(true)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "13",
    height: "15",
    viewBox: "0 0 16 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "8",
    cy: "5",
    r: "4",
    stroke: "currentColor",
    strokeWidth: "1.2"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M1 17 C1 12 5 10 8 10 C11 10 15 12 15 17",
    stroke: "currentColor",
    strokeWidth: "1.2",
    fill: "none"
  }))), /*#__PURE__*/React.createElement("button", {
    className: "sv-icon-btn sv-glass sv-glass-round sv-cart-btn",
    "aria-label": "Panier",
    onClick: () => setCartOpen(true)
  }, /*#__PURE__*/React.createElement("svg", {
    width: "15",
    height: "15",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 5 L4 5 L6 13 L15 13 L17 7 L5 7",
    stroke: "currentColor",
    strokeWidth: "1.2",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "16",
    r: "1",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "13",
    cy: "16",
    r: "1",
    fill: "currentColor"
  })), cartCount > 0 && /*#__PURE__*/React.createElement("span", {
    className: "sv-cart-pill"
  }, cartCount)), /*#__PURE__*/React.createElement("button", {
    className: "sv-logo-mark",
    onClick: () => setRoute({
      page: "home"
    })
  }, /*#__PURE__*/React.createElement("img", {
    src: "assets/logo_skinvitalys.webp",
    alt: "SkinVitalis",
    className: "sv-logo-img"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: `sv-side-menu ${menuOpen ? "open" : ""}`,
    onClick: () => setMenuOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-side-menu-panel",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-close",
    onClick: () => setMenuOpen(false),
    "aria-label": "Fermer"
  }, "\xD7"), /*#__PURE__*/React.createElement("p", {
    className: "sv-side-eyebrow"
  }, "L'univers SkinVitalis"), /*#__PURE__*/React.createElement("ul", {
    className: "sv-side-list"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setRoute({
        page: "home"
      });
      setMenuOpen(false);
    }
  }, "Accueil")), items.map(it => /*#__PURE__*/React.createElement("li", {
    key: it.id
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setRoute({
        page: "catalog",
        category: it.id
      });
      setMenuOpen(false);
    }
  }, it.label)))), /*#__PURE__*/React.createElement("div", {
    className: "sv-side-foot"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft"
  }, "\"La beaut\xE9 n'est pas un masque. C'est une pr\xE9sence.\"")))), rechercheOuverte && /*#__PURE__*/React.createElement(Recherche, {
    champRef: champRecherche,
    rayons: items,
    onFermer: () => setRechercheOuverte(false),
    setRoute: setRoute
  }), /*#__PURE__*/React.createElement("div", {
    className: `sv-cart-drawer ${compteOuvert ? "open" : ""}`,
    onClick: () => setCompteOuvert(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-panel",
    onClick: e => e.stopPropagation()
  }, compteOuvert && /*#__PURE__*/React.createElement(ComptePanneau, {
    compte: compte,
    setCompte: setCompte,
    onFermer: () => setCompteOuvert(false),
    setRoute: setRoute
  }))), /*#__PURE__*/React.createElement("div", {
    className: `sv-cart-drawer ${cartOpen ? "open" : ""}`,
    onClick: () => setCartOpen(false)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-panel",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-head"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sv-display"
  }, "VOTRE PANIER"), /*#__PURE__*/React.createElement("button", {
    className: "sv-close",
    onClick: () => setCartOpen(false)
  }, "\xD7")), commande ?
  /*#__PURE__*/
  /* ── Suivi de commande, après le départ vers Wave ────────── */
  React.createElement("div", {
    className: "sv-suivi"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-suivi-coche",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "34",
    height: "34",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M20 6L9 17l-5-5"
  }))), /*#__PURE__*/React.createElement("p", {
    className: "sv-suivi-titre sv-display"
  }, "Commande enregistr\xE9e"), /*#__PURE__*/React.createElement("p", {
    className: "sv-suivi-num"
  }, commande.numero), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft sv-suivi-aide"
  }, "Notez cette r\xE9f\xE9rence : elle identifie votre commande aupr\xE8s de SkinVitalis."), /*#__PURE__*/React.createElement("div", {
    className: "sv-suivi-montant"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, "Montant"), /*#__PURE__*/React.createElement("span", {
    className: "sv-rose-bold"
  }, svPrix(commande.total))), !prevenu ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "sv-suivi-etape"
  }, /*#__PURE__*/React.createElement("strong", null, "Derni\xE8re \xE9tape."), " Wave nous pr\xE9vient du montant re\xE7u, mais pas de ce que vous avez command\xE9. Envoyez-nous le d\xE9tail pour que nous puissions pr\xE9parer votre colis."), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-whatsapp",
    onClick: confirmerPaiement
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4 5.3 5.3 0 0 0 2.4.5 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3z"
  })), /*#__PURE__*/React.createElement("span", null, "J'ai pay\xE9 \u2014 envoyer ma commande"))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "sv-suivi-ok"
  }, "Nous avons re\xE7u votre commande. Vous serez contact\xE9 sur WhatsApp pour la livraison."), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline sv-suivi-fin",
    onClick: terminer
  }, "Terminer")), /*#__PURE__*/React.createElement("button", {
    className: "sv-suivi-retour",
    onClick: () => setCommande(null)
  }, "Revenir au panier")) : cart.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-empty"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft"
  }, "Votre panier est vide."), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft",
    style: {
      marginTop: 6,
      fontSize: 13
    }
  }, "Laissez-vous guider vers nos rituels."), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline",
    style: {
      marginTop: 28
    },
    onClick: () => {
      setCartOpen(false);
      setRoute({
        page: "catalog",
        category: "collagenes"
      });
    }
  }, "D\xE9couvrir la collection")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("ul", {
    className: "sv-cart-list"
  }, cart.map(item => /*#__PURE__*/React.createElement("li", {
    key: item.id
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-thumb",
    style: {
      background: `linear-gradient(135deg, ${item.accent}33, ${item.accent}11)`
    }
  }, /*#__PURE__*/React.createElement(BottleSilhouette, {
    variant: variantFor(item.id),
    accent: item.accent,
    soft: item.accent
  })), /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-meta"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-cart-name"
  }, item.name), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft",
    style: {
      fontSize: 13
    }
  }, item.subtitle), /*#__PURE__*/React.createElement("div", {
    className: "sv-qty"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => updateQty(item.id, -1)
  }, "\u2212"), /*#__PURE__*/React.createElement("span", null, item.qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => updateQty(item.id, 1)
  }, "+"), /*#__PURE__*/React.createElement("button", {
    className: "sv-remove",
    onClick: () => removeFromCart(item.id)
  }, "Retirer"))), /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-price"
  }, svPrix(item.price * item.qty))))), /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-foot"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, "Sous-total"), /*#__PURE__*/React.createElement("span", {
    className: "sv-rose-bold"
  }, svPrix(cartTotal))), /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-row"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, "Livraison"), /*#__PURE__*/React.createElement("span", {
    className: "sv-soft"
  }, "\xC0 convenir sur WhatsApp")), /*#__PURE__*/React.createElement("div", {
    className: "sv-cart-total"
  }, /*#__PURE__*/React.createElement("span", null, "TOTAL"), /*#__PURE__*/React.createElement("span", null, svPrix(cartTotal))), !compte ? /*#__PURE__*/React.createElement(CompteFormulaire, {
    intro: "Un compte est n\xE9cessaire pour commander. Votre panier est conserv\xE9.",
    onCompte: setCompte
  }) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "sv-form"
  }, /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "text",
    placeholder: "Votre nom *",
    value: client.nom,
    onChange: e => setClient({
      ...client,
      nom: e.target.value
    })
  }), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "tel",
    inputMode: "tel",
    placeholder: "Votre num\xE9ro *",
    value: client.tel,
    onChange: e => setClient({
      ...client,
      tel: e.target.value
    })
  }), /*#__PURE__*/React.createElement("input", {
    className: "sv-champ",
    type: "text",
    placeholder: "Quartier / adresse de livraison",
    value: client.adresse,
    onChange: e => setClient({
      ...client,
      adresse: e.target.value
    })
  }), erreur && /*#__PURE__*/React.createElement("p", {
    className: "sv-erreur"
  }, erreur)), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-whatsapp",
    onClick: envoyerCommande
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm0 18a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 20zm4.4-5.9c-.2-.1-1.4-.7-1.6-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.6-1.2a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.5-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4 5.3 5.3 0 0 0 2.4.5 2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.2-.2-.4-.3z"
  })), /*#__PURE__*/React.createElement("span", null, "Commander sur WhatsApp")), /*#__PURE__*/React.createElement("div", {
    className: "sv-wave"
  }, SV_WAVE_LIEN ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-wave",
    onClick: payerAvecWave
  }, "Payer ", svPrix(cartTotal), " avec Wave"), /*#__PURE__*/React.createElement("p", {
    className: "sv-wave-txt"
  }, "Wave s'ouvre dans un nouvel onglet. Revenez ensuite ici : une derni\xE8re \xE9tape nous transmet le d\xE9tail de votre commande.")) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("p", {
    className: "sv-wave-titre"
  }, "Paiement par Wave"), /*#__PURE__*/React.createElement("p", {
    className: "sv-wave-txt"
  }, "Envoyez ", /*#__PURE__*/React.createElement("strong", null, svPrix(cartTotal)), " au", " ", /*#__PURE__*/React.createElement("strong", {
    className: "sv-wave-num"
  }, SV_WAVE_NUMERO), ", puis indiquez-nous sur WhatsApp le num\xE9ro depuis lequel vous avez pay\xE9 \u2014 c'est ce qui nous permet de relier votre paiement \xE0 votre commande.")))), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft",
    style: {
      fontSize: 12,
      textAlign: "center",
      marginTop: 14
    }
  }, "\xC9chantillons pr\xE9cieux gliss\xE9s dans chaque commande"))))));
}
window.Nav = Nav;