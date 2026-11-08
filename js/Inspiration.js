// Inspiration — style TrueKind : alternance fond clair, grands titres mixtes, brand Sénégal
// + Footer mis à jour

function Inspiration() {
  const blocks = [{
    eyebrow: "Notre Manifeste",
    titleDisplay: "UNE NOUVELLE",
    titleItalic: "philosophie",
    titleDisplay2: "DU SOIN.",
    body: "SkinVitalis est née d'une conviction simple : le soin n'a pas de genre. Chaque formule est pensée pour s'adapter — à la peau qui rase, à celle qui se maquille, à celle qui vit, simplement. Sélectionnés au Canada, nos produits sont disponibles au Sénégal pour une clientèle exigeante.",
    align: "left",
    bg: "#F5F0EE",
    textColor: "#0A0A0A",
    accentColor: "#C97D8C"
  }, {
    eyebrow: "Nos Ingrédients",
    titleDisplay: "DES ACTIFS",
    titleItalic: "d'exception",
    titleDisplay2: "& RARES.",
    body: "Collagène marin pêché dans l'Atlantique nord, huile d'Argan pressée à froid au Maroc, vétiver d'Haïti distillé en petites quantités. Chaque actif est sourcé pour sa puissance — et son histoire.",
    align: "right",
    bg: "#EDE5E1",
    textColor: "#0A0A0A",
    accentColor: "#C9A86A"
  }, {
    eyebrow: "Le Geste",
    titleDisplay: "LE TEMPS",
    titleItalic: "comme",
    titleDisplay2: "INGRÉDIENT.",
    body: "Nos rituels ne se hâtent pas. Trois minutes par jour suffisent — à condition qu'elles soient pleinement habitées. Le soin n'est pas un acte fonctionnel : c'est un retour à soi. Une parenthèse de luxe au quotidien.",
    align: "left",
    bg: "#F5F0EE",
    textColor: "#0A0A0A",
    accentColor: "#5B7A9A"
  }, {
    eyebrow: "La Mixité",
    titleDisplay: "POUR HOMME.",
    titleItalic: "pour femme.",
    titleDisplay2: "POUR TOUS.",
    body: "Nos formules sont neutres en parfum, équilibrées en texture, calibrées en pH. Pas de version « pour lui », pas de version « pour elle » — une seule version, juste, partagée. Disponibles au Sénégal.",
    align: "right",
    bg: "#1a1a1a",
    textColor: "#F5F0EE",
    accentColor: "#E8A4B0"
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-insp",
    "data-screen-label": "Inspiration"
  }, /*#__PURE__*/React.createElement(motion.div, {
    className: "sv-insp-intro",
    initial: {
      opacity: 0,
      y: 40
    },
    animate: {
      opacity: 1,
      y: 0
    },
    transition: {
      duration: 0.9,
      ease: [0.22, 1, 0.36, 1]
    }
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic"
  }, "\u2014 Notre univers \u2014"), /*#__PURE__*/React.createElement("h1", {
    className: "sv-insp-title-mix"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#F5F0EE"
    }
  }, "LA BEAUT\xC9,"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic",
    style: {
      color: "#C97D8C",
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "0.75em"
    }
  }, "une pr\xE9sence.")), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-insp-lead"
  }, "Quatre principes guident chacune de nos formulations. Quatre fa\xE7ons de penser un soin qui prend soin \u2014 depuis le Canada jusqu'au S\xE9n\xE9gal.")), blocks.map((b, i) => /*#__PURE__*/React.createElement(motion.div, {
    key: i,
    className: `sv-tk-insp-block ${b.align}`,
    style: {
      background: b.bg,
      color: b.textColor
    },
    initial: {
      opacity: 0
    },
    whileInView: {
      opacity: 1
    },
    viewport: {
      once: true,
      margin: "-100px"
    },
    transition: {
      duration: 0.7,
      delay: 0.1
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-insp-text"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic",
    style: {
      color: b.accentColor
    }
  }, "\u2014 ", b.eyebrow, " \u2014"), /*#__PURE__*/React.createElement("h2", {
    className: "sv-tk-insp-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: b.textColor,
      display: "block"
    }
  }, b.titleDisplay), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic",
    style: {
      color: b.accentColor,
      display: "block",
      fontFamily: "'Cormorant Garamond', serif",
      fontSize: "0.82em",
      lineHeight: 1
    }
  }, b.titleItalic), /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: b.accentColor,
      display: "block"
    }
  }, b.titleDisplay2)), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-tk-insp-body",
    style: {
      color: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.75)" : "#5a4f4c"
    }
  }, b.body), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-insp-num sv-display",
    style: {
      color: b.accentColor + "33"
    }
  }, "0", i + 1)), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-insp-visual"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-placeholder-frame",
    style: {
      borderColor: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.2)" : "rgba(10,10,10,0.12)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-placeholder-stripes",
    style: {
      background: b.textColor === "#F5F0EE" ? "repeating-linear-gradient(45deg, rgba(245,240,238,0.04) 0 12px, rgba(245,240,238,0.08) 12px 24px)" : "repeating-linear-gradient(45deg, rgba(10,10,10,0.04) 0 12px, rgba(10,10,10,0.08) 12px 24px)"
    }
  }), /*#__PURE__*/React.createElement("p", {
    className: "sv-placeholder-label",
    style: {
      color: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.6)" : "rgba(10,10,10,0.45)"
    }
  }, "[ ", b.eyebrow.toUpperCase(), " \u2014 PHOTO \xC9DITORIALE ]"))))), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-origin"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-origin-inner"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic",
    style: {
      color: "#C97D8C"
    }
  }, "\u2014 Provenance & March\xE9 \u2014"), /*#__PURE__*/React.createElement("h2", {
    className: "sv-tk-origin-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#F5F0EE"
    }
  }, "CANADA"), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic",
    style: {
      color: "#C97D8C",
      fontFamily: "'Cormorant Garamond', serif"
    }
  }, " rencontre "), /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#E8A4B0"
    }
  }, "S\xC9N\xC9GAL.")), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic",
    style: {
      color: "rgba(245,240,238,0.7)",
      maxWidth: 560,
      margin: "24px auto 0",
      lineHeight: 1.8
    }
  }, "Chaque produit SkinVitalis est soigneusement s\xE9lectionn\xE9 au Canada pour sa formulation premium et son efficacit\xE9 prouv\xE9e. Il est ensuite achemin\xE9 et commercialis\xE9 au S\xE9n\xE9gal, pour une client\xE8le qui exige le meilleur \u2014 sans compromis sur la qualit\xE9."), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-origin-flags"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-flag"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#C9A86A"
    }
  }, "\uD83C\uDDE8\uD83C\uDDE6"), /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "Sourcing Canada")), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-flag-arrow sv-display",
    style: {
      color: "#C97D8C"
    }
  }, "\u2192"), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-flag"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#C9A86A"
    }
  }, "\uD83C\uDDF8\uD83C\uDDF3"), /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "March\xE9 S\xE9n\xE9gal"))))), /*#__PURE__*/React.createElement("div", {
    className: "sv-insp-quote"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-display sv-quote-mark"
  }, "\""), /*#__PURE__*/React.createElement("blockquote", {
    className: "sv-italic"
  }, "La peau garde la m\xE9moire de tout. Du soleil. Du vent. Du soin que l'on porte \u2014 ou que l'on oublie."), /*#__PURE__*/React.createElement("p", {
    className: "sv-quote-attr sv-italic sv-soft"
  }, "\u2014 Fondatrice, SkinVitalis")));
}
window.Inspiration = Inspiration;