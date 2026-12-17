// ═══════════════════════════════════════════════════════════════
//  RECHERCHE
//  Cherche dans les produits de toutes les pages. Un clic sur un
//  résultat ouvre la bonne page avec le popup du produit.
// ═══════════════════════════════════════════════════════════════

// Les listes viennent des pages produits : rien à recopier ici quand un
// produit est ajouté ou modifié.
function rcProduits() {
  const rayons = [["collagenes", "Collagènes", CG_PRODUITS], ["lait", "Lait de Corps", LAIT_PRODUITS], ["gels", "Soins & Nettoyants", SOIN_PRODUITS], ["parfums", "Parfums & Déodorants", PARFUM_PRODUITS], ["makeup", "Makeup", MAKEUP_PRODUITS]];
  return rayons.flatMap(([categorie, rayon, liste]) => liste.map(p => ({
    ...p,
    categorie,
    rayon,
    titre: rcSimplifier(`${p.marque} ${p.nom}`),
    texte: rcSimplifier([p.marque, p.nom, p.format, rayon, p.accroche, p.description].join(" "))
  })));
}

// « Crème » et « creme » doivent donner le même résultat
function rcSimplifier(s) {
  return String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}
function rcChercher(saisie) {
  const mots = rcSimplifier(saisie).split(/\s+/).filter(Boolean);
  if (!mots.length) return [];
  const trouves = rcProduits().filter(p => mots.every(m => p.texte.includes(m)));
  // ceux dont le nom correspond passent avant ceux trouvés par la description
  const rang = p => mots.every(m => p.titre.includes(m)) ? 0 : 1;
  return trouves.sort((a, b) => rang(a) - rang(b));
}
function Recherche({
  champRef,
  rayons,
  onFermer,
  setRoute
}) {
  const [saisie, setSaisie] = React.useState("");
  const resultats = rcChercher(saisie);
  React.useEffect(() => {
    const auClavier = e => {
      if (e.key === "Escape") onFermer();
    };
    document.addEventListener("keydown", auClavier);
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", auClavier);
      document.body.style.overflow = avant;
    };
  }, []);
  const aller = route => {
    onFermer();
    setRoute(route);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "rc-fond",
    onClick: onFermer,
    role: "dialog",
    "aria-modal": "true",
    "aria-label": "Recherche"
  }, /*#__PURE__*/React.createElement("div", {
    className: "rc-panneau",
    onClick: e => e.stopPropagation()
  }, /*#__PURE__*/React.createElement("form", {
    className: "rc-barre",
    role: "search",
    onSubmit: e => {
      e.preventDefault();
      champRef.current.blur();
    }
  }, /*#__PURE__*/React.createElement("input", {
    ref: champRef,
    className: "rc-champ",
    type: "search",
    enterKeyHint: "search",
    placeholder: "Rechercher un produit, une marque",
    "aria-label": "Rechercher un produit",
    autoComplete: "off",
    value: saisie,
    onChange: e => setSaisie(e.target.value)
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "rc-fermer",
    onClick: onFermer,
    "aria-label": "Fermer la recherche"
  }, "\xD7")), !saisie.trim() || resultats.length === 0 ? /*#__PURE__*/React.createElement("div", {
    className: "rc-vide"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft",
    "aria-live": "polite"
  }, saisie.trim() ? `Aucun produit ne correspond à « ${saisie.trim()} ». Parcourez nos rayons :` : "Ou parcourez nos rayons :"), /*#__PURE__*/React.createElement("div", {
    className: "rc-rayons"
  }, rayons.map(r => /*#__PURE__*/React.createElement("button", {
    key: r.id,
    className: "rc-rayon",
    onClick: () => aller({
      page: "catalog",
      category: r.id
    })
  }, r.label)))) : /*#__PURE__*/React.createElement("ul", {
    className: "rc-liste"
  }, resultats.map(p => /*#__PURE__*/React.createElement("li", {
    key: p.id
  }, /*#__PURE__*/React.createElement("button", {
    className: "rc-resultat",
    onClick: () => aller({
      page: "catalog",
      category: p.categorie,
      produit: p.id
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "rc-vignette"
  }, /*#__PURE__*/React.createElement("img", {
    src: cgAsset(p.img),
    alt: ""
  })), /*#__PURE__*/React.createElement("span", {
    className: "rc-infos"
  }, /*#__PURE__*/React.createElement("span", {
    className: "rc-nom"
  }, p.marque, " ", p.nom), /*#__PURE__*/React.createElement("span", {
    className: "rc-format"
  }, p.format)), /*#__PURE__*/React.createElement("span", {
    className: "rc-prix"
  }, cgPrix(p.prix))))))));
}
window.Recherche = Recherche;