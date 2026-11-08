// Catalog — style TrueKind : fond clair, blocs alternés, typo premium mixte
var {
  useState,
  useEffect
} = React;
function fmtPrice(n) {
  return n.toLocaleString("fr-SN") + " FCFA";
}
var moodLight = {
  gold: {
    bg: "#FDFAF5"
  },
  rose: {
    bg: "#FDF8F8"
  },
  blue: {
    bg: "#F5F8FB"
  },
  purple: {
    bg: "#F8F5FC"
  },
  amber: {
    bg: "#FDF7F3"
  }
};
function Catalog({
  category,
  onAddToCart,
  setRoute
}) {
  const c = window.SKINVITALYS_DATA.categories[category];
  const [hovered, setHovered] = useState(null);
  const [quickView, setQuickView] = useState(null);
  const [sortBy, setSortBy] = useState("featured");
  const [added, setAdded] = useState(null);
  if (!c) return null;
  useEffect(() => {
    document.documentElement.style.setProperty("--accent", c.accent);
    document.documentElement.style.setProperty("--accent-soft", c.accentSoft);
  }, [c]);
  const mood = moodLight[c.mood] || moodLight.rose;
  const sorted = [...c.products].sort((a, b) => {
    if (sortBy === "price-asc") return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });
  const handleAdd = p => {
    onAddToCart({
      id: p.id,
      name: p.name,
      subtitle: p.subtitle,
      price: p.price,
      accent: c.accent,
      qty: 1
    });
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1600);
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-page",
    style: {
      background: mood.bg
    }
  }, /*#__PURE__*/React.createElement("header", {
    className: "sv-cat-hero",
    style: {
      background: `linear-gradient(160deg, #0A0A0A 55%, ${c.accent}28 100%)`
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-hero-inner"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "sv-breadcrumb sv-italic"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setRoute({
      page: "home"
    })
  }, "Accueil"), /*#__PURE__*/React.createElement("span", {
    className: "sv-bsep"
  }, "\xB7"), /*#__PURE__*/React.createElement("span", null, c.name)), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-hero-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display sv-cat-hero-word",
    style: {
      color: c.accent
    }
  }, c.name.toUpperCase()), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-cat-hero-sub"
  }, c.hero)), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-hero-stats"
  }, [{
    val: c.products.length,
    label: "Références"
  }, {
    val: "H & F",
    label: "Usage"
  }, {
    val: "Canada",
    label: "Origine"
  }, {
    val: "Sénégal",
    label: "Marché"
  }].map((s, i) => /*#__PURE__*/React.createElement(React.Fragment, {
    key: i
  }, i > 0 && /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-stat-divider"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-stat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display sv-cat-stat-val",
    style: {
      color: c.accent
    }
  }, s.val), /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, s.label))))), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-cat-hero-desc"
  }, c.description))), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-pillars"
  }, [{
    label: "Sélection Canada",
    sub: "Chaque produit sourcé avec exigence"
  }, {
    label: "100% Certifié",
    sub: "Testé, validé, sans compromis"
  }, {
    label: "Pour Homme & Femme",
    sub: "Une seule formule, deux peaux"
  }, {
    label: "Livraison Sénégal",
    sub: "Expédition rapide partout au pays"
  }].map((p, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "sv-tk-pillar"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-tk-pillar-icon",
    style: {
      color: c.accent
    }
  }, "\u2726"), /*#__PURE__*/React.createElement("strong", {
    className: "sv-display sv-tk-pillar-label"
  }, p.label), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft sv-tk-pillar-sub"
  }, p.sub)))), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-toolbar-tk"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-pills"
  }, ["Tous", "Nouveautés", "Best-sellers", "Rituel jour", "Rituel nuit"].map(l => /*#__PURE__*/React.createElement("span", {
    key: l,
    className: `sv-cat-pill ${l === "Tous" ? "active" : ""}`,
    style: l === "Tous" ? {
      borderColor: c.accent,
      color: c.accent
    } : {}
  }, l))), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-sort"
  }, /*#__PURE__*/React.createElement("label", {
    className: "sv-italic sv-soft"
  }, "Trier : "), /*#__PURE__*/React.createElement("select", {
    value: sortBy,
    onChange: e => setSortBy(e.target.value)
  }, /*#__PURE__*/React.createElement("option", {
    value: "featured"
  }, "S\xE9lection"), /*#__PURE__*/React.createElement("option", {
    value: "price-asc"
  }, "Prix croissant"), /*#__PURE__*/React.createElement("option", {
    value: "price-desc"
  }, "Prix d\xE9croissant")))), /*#__PURE__*/React.createElement("ul", {
    className: "sv-tk-grid"
  }, sorted.map((p, idx) => /*#__PURE__*/React.createElement(motion.li, {
    key: p.id,
    className: "sv-tk-card",
    initial: {
      opacity: 0,
      y: 28
    },
    whileInView: {
      opacity: 1,
      y: 0
    },
    viewport: {
      once: true,
      margin: "-50px"
    },
    transition: {
      duration: 0.55,
      delay: idx * 0.07,
      ease: [0.22, 1, 0.36, 1]
    },
    onMouseEnter: () => setHovered(p.id),
    onMouseLeave: () => setHovered(null)
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-card-img",
    style: {
      background: `linear-gradient(170deg, ${c.accentSoft}45 0%, ${mood.bg} 100%)`
    }
  }, p.badge && /*#__PURE__*/React.createElement("span", {
    className: "sv-tk-badge",
    style: {
      background: c.accent
    }
  }, p.badge), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-card-num sv-eyebrow",
    style: {
      color: c.accent
    }
  }, "N\xB0 ", String(idx + 1).padStart(2, "0")), /*#__PURE__*/React.createElement(BottleSilhouette, {
    variant: variantFor(p.id),
    accent: c.accent,
    soft: c.accentSoft,
    label: p.name.split(" ")[0].toUpperCase()
  }), /*#__PURE__*/React.createElement("div", {
    className: `sv-tk-card-overlay ${hovered === p.id ? "visible" : ""}`
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-tk-overlay-btn",
    onClick: () => setQuickView(p)
  }, "Aper\xE7u rapide"))), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-card-meta"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sv-tk-card-name"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#0A0A0A",
      fontSize: "1em"
    }
  }, p.name.split(" ").slice(0, 2).join(" ").toUpperCase()), p.name.split(" ").length > 2 && /*#__PURE__*/React.createElement("span", {
    className: "sv-italic",
    style: {
      color: "#7a6a6a",
      fontSize: "0.88em",
      display: "block",
      marginTop: 2
    }
  }, p.name.split(" ").slice(2).join(" "))), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft sv-tk-card-sub"
  }, p.subtitle), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-card-foot"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display sv-tk-price",
    style: {
      color: c.accent
    }
  }, fmtPrice(p.price)), /*#__PURE__*/React.createElement("button", {
    className: `sv-tk-add-btn ${added === p.id ? "added" : ""}`,
    style: {
      borderColor: c.accent,
      color: added === p.id ? "#fff" : c.accent,
      background: added === p.id ? c.accent : "transparent"
    },
    onClick: () => handleAdd(p)
  }, added === p.id ? "✓ Ajouté" : "+ Panier")))))), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-editorial"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-edit-text"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic",
    style: {
      color: c.accent
    }
  }, "\u2014 Le mot du laboratoire \u2014"), /*#__PURE__*/React.createElement("h2", {
    className: "sv-tk-edit-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#0A0A0A"
    }
  }, "UN GESTE PAR JOUR,"), /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-tk-edit-em",
    style: {
      color: "#7a6a6a"
    }
  }, "une peau"), /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: c.accent
    }
  }, " TRANSFORM\xC9E.")), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-tk-edit-body"
  }, "La collection ", /*#__PURE__*/React.createElement("strong", null, c.name), " se construit autour d'actifs ma\xEEtres dos\xE9s \xE0 concentration clinique. Chaque texture est \xE9tudi\xE9e pour s'adapter \xE0 toutes les peaux \u2014 masculines comme f\xE9minines. S\xE9lectionn\xE9 au Canada, disponible au S\xE9n\xE9gal."), /*#__PURE__*/React.createElement("ul", {
    className: "sv-tk-edit-list"
  }, ["Sans parfum de synthèse", "Testé sous contrôle dermatologique", "Sélectionné au Canada", "Livré au Sénégal"].map(item => /*#__PURE__*/React.createElement("li", {
    key: item
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: c.accent
    }
  }, "\xB7"), " ", item)))), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-edit-visual",
    style: {
      background: `radial-gradient(ellipse at 50% 60%, ${c.accent}28 0%, ${mood.bg} 70%)`
    }
  }, /*#__PURE__*/React.createElement(BottleSilhouette, {
    variant: variantFor(c.id + "_feat"),
    accent: c.accent,
    soft: c.accentSoft
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-tk-edit-tag sv-italic",
    style: {
      color: c.accent
    }
  }, c.tagline))), /*#__PURE__*/React.createElement(AnimatePresence, null, quickView && /*#__PURE__*/React.createElement(motion.div, {
    className: "sv-modal",
    onClick: () => setQuickView(null),
    initial: {
      opacity: 0
    },
    animate: {
      opacity: 1
    },
    exit: {
      opacity: 0
    },
    transition: {
      duration: 0.22
    }
  }, /*#__PURE__*/React.createElement(motion.div, {
    className: "sv-modal-panel sv-modal-panel-tk",
    onClick: e => e.stopPropagation(),
    initial: {
      opacity: 0,
      y: 28
    },
    animate: {
      opacity: 1,
      y: 0
    },
    exit: {
      opacity: 0,
      y: 20
    },
    transition: {
      duration: 0.32,
      ease: [0.22, 1, 0.36, 1]
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-close",
    onClick: () => setQuickView(null)
  }, "\xD7"), /*#__PURE__*/React.createElement("div", {
    className: "sv-modal-grid"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-modal-visual",
    style: {
      background: `radial-gradient(circle at 50% 60%, ${c.accent}44, transparent 70%)`
    }
  }, /*#__PURE__*/React.createElement(BottleSilhouette, {
    variant: variantFor(quickView.id),
    accent: c.accent,
    soft: c.accentSoft
  })), /*#__PURE__*/React.createElement("div", {
    className: "sv-modal-text"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic",
    style: {
      color: c.accent
    }
  }, c.name), /*#__PURE__*/React.createElement("h2", {
    className: "sv-tk-modal-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      color: "#0A0A0A"
    }
  }, quickView.name.split(" ").slice(0, 2).join(" ").toUpperCase()), quickView.name.split(" ").length > 2 && /*#__PURE__*/React.createElement("span", {
    className: "sv-italic",
    style: {
      color: c.accent,
      display: "block"
    }
  }, quickView.name.split(" ").slice(2).join(" "))), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-soft",
    style: {
      fontSize: 15
    }
  }, quickView.subtitle), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic",
    style: {
      marginTop: 18,
      lineHeight: 1.75,
      color: "#4a3a3a",
      fontSize: 14
    }
  }, "Une formulation dense, a\xE9rienne, qui fond instantan\xE9ment sur la peau. Concentr\xE9e en actifs pr\xE9cieux, pens\xE9e pour homme comme pour femme. S\xE9lectionn\xE9e au Canada, exp\xE9di\xE9e depuis Dakar."), /*#__PURE__*/React.createElement("div", {
    className: "sv-modal-price"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-display",
    style: {
      fontSize: 26,
      color: c.accent
    }
  }, fmtPrice(quickView.price)), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline",
    style: {
      borderColor: c.accent,
      color: c.accent
    },
    onClick: () => {
      handleAdd(quickView);
      setQuickView(null);
    }
  }, "Ajouter au panier")), /*#__PURE__*/React.createElement("ul", {
    className: "sv-modal-list"
  }, /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "CONTENU"), " ", /*#__PURE__*/React.createElement("span", {
    className: "sv-italic"
  }, quickView.subtitle)), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "USAGE"), " ", /*#__PURE__*/React.createElement("span", {
    className: "sv-italic"
  }, "Matin & soir")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "PEAU"), " ", /*#__PURE__*/React.createElement("span", {
    className: "sv-italic"
  }, "Tous types de peau")), /*#__PURE__*/React.createElement("li", null, /*#__PURE__*/React.createElement("span", {
    className: "sv-eyebrow"
  }, "ORIGINE"), " ", /*#__PURE__*/React.createElement("span", {
    className: "sv-italic"
  }, "Canada \xB7 S\xE9n\xE9gal")))))))), /*#__PURE__*/React.createElement(CategoryHop, {
    currentId: category,
    setRoute: setRoute
  }));
}
function CategoryHop({
  currentId,
  setRoute
}) {
  const ids = ["collagenes", "lait", "gels", "parfums", "makeup"];
  const idx = ids.indexOf(currentId);
  const next = ids[(idx + 1) % ids.length];
  const prev = ids[(idx - 1 + ids.length) % ids.length];
  const cats = window.SKINVITALYS_DATA.categories;
  return /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-hop"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setRoute({
      page: "catalog",
      category: prev
    }),
    className: "sv-cat-hop-side"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, "\u2190 Pr\xE9c\xE9dent"), /*#__PURE__*/React.createElement("span", {
    className: "sv-display sv-cat-hop-name",
    style: {
      color: cats[prev].accent
    }
  }, cats[prev].name.toUpperCase())), /*#__PURE__*/React.createElement("div", {
    className: "sv-cat-hop-mid"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, idx + 1, " / ", ids.length)), /*#__PURE__*/React.createElement("button", {
    onClick: () => setRoute({
      page: "catalog",
      category: next
    }),
    className: "sv-cat-hop-side right"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-italic sv-soft"
  }, "Suivant \u2192"), /*#__PURE__*/React.createElement("span", {
    className: "sv-display sv-cat-hop-name",
    style: {
      color: cats[next].accent
    }
  }, cats[next].name.toUpperCase())));
}
window.Catalog = Catalog;