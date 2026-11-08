function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// ═══════════════════════════════════════════════════════════════
//  PAGE COLLAGÈNES — 3 sections sur mesure
//  1. Hero  : dégradé rose→noir radial, main détourée, verre liquide
//  2. Produits : "NOS PRODUITS" pleine largeur, cartes noires décalées
//  3. Éditorial : spirale vidéo, texte qui s'éclaire, lien page suivante
// ═══════════════════════════════════════════════════════════════

// Chemin d'asset sûr : les noms de fichiers contiennent espaces et accents
function cgAsset(nom) {
  return "assets/" + encodeURIComponent(nom);
}
function cgPrix(n) {
  return n.toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
}
var CG_PRODUITS = [{
  id: "cg1",
  marque: "Nature's Bounty",
  nom: "Cheveux, Peau & Ongles",
  format: "80 gélifiés · saveur fraise",
  prix: 12000,
  img: "collagen1_sansfond.webp",
  visuels: ["collagen numero 1 2 visuel 1.webp", "collagen numero 1 2 visuel 2.webp", "collagen numero 1 2 visuel 3.webp"],
  accroche: "La formule n°1 des vitamines cheveux, peau et ongles.",
  description: "Des gélifiés fondants à la fraise, enrichis en biotine et en collagène, " + "pensés pour nourrir la fibre capillaire, affermir la peau et renforcer les ongles. " + "Le geste quotidien le plus simple de la routine.",
  details: [["Contenance", "80 gélifiés"], ["Saveur", "Fraise"], ["Usage", "2 gélifiés par jour"], ["Origine", "Canada · Sénégal"]]
}, {
  id: "cg2",
  marque: "Nature's Bounty",
  nom: "Cheveux, Peau & Ongles",
  format: "180 gélifiés · format cure",
  prix: 15000,
  img: "collagen2_sansfond.webp",
  visuels: ["collagen numero 1 2 visuel 1.webp", "collagen numero 1 2 visuel 2.webp", "collagen numero 1 2 visuel 3.webp"],
  accroche: "Le format cure longue durée, pour ne jamais s'interrompre.",
  description: "La même formule culte en grand format : plus de trois mois de rituel sans rupture. " + "La régularité est le seul secret d'une peau redensifiée et d'une chevelure dense.",
  details: [["Contenance", "180 gélifiés"], ["Saveur", "Fraise"], ["Usage", "2 gélifiés par jour"], ["Origine", "Canada · Sénégal"]]
}, {
  id: "cg3",
  marque: "Webber Naturals",
  nom: "Collagen30 with Biotin",
  format: "120 comprimés · peptides bioactifs",
  prix: 25000,
  img: "collagen3_cadre.webp",
  visuels: ["collagen numero 3 visuel 1.webp", "collagen numero 3 visuel 2.webp", "collagen numero 3 visuel 3.webp"],
  accroche: "Peau renouvelée, cheveux nourris, ongles fortifiés en moins de 30 jours.",
  description: "Des peptides de collagène bioactifs cliniquement étudiés, associés à la biotine. " + "Stimule le renouvellement cellulaire pour atténuer les ridules autour des yeux " + "et redonner à la peau sa densité.",
  details: [["Contenance", "120 comprimés"], ["Actif", "Peptides de collagène + biotine"], ["Résultat", "Visible en moins de 30 jours"], ["Origine", "Canada · Sénégal"]]
}, {
  id: "cg4",
  marque: "Webber Naturals",
  nom: "Marine Collagen30",
  format: "120 capsules végétariennes · bioélastine",
  prix: 25000,
  img: "collagen4_cadre.webp",
  visuels: ["collagen numero 4 visuel 1.webp", "collagen numero 4 visuel 2.webp", "collagen numero 4 visuel 3.webp"],
  accroche: "Un visage plus jeune en 28 jours, par le collagène marin.",
  description: "Collagène marin issu de poissons sauvages, associé à des peptides de bioélastine. " + "Formulé pour réduire les rides profondes et restaurer l'élasticité naturelle de la peau.",
  details: [["Contenance", "120 capsules végé."], ["Actif", "Collagène marin + bioélastine"], ["Résultat", "Visible en 28 jours"], ["Origine", "Canada · Sénégal"]]
}, {
  id: "cg5",
  marque: "Webber Naturals",
  nom: "Collagen30 Anti-Rides",
  format: "110 gélifiés · saveur sureau · 2500 mg",
  prix: 25000,
  img: "collagen5_sansfond.webp",
  visuels: ["collagen numero 5 visuel 1.webp", "collagen numero 5 visuel 2.webp", "collagen numero 5 visuel 3.webp"],
  accroche: "Peau magnifique — 2500 mg de peptides, en gélifié fondant.",
  description: "La dose clinique de peptides de collagène bioactifs, dans un gélifié facile à mâcher " + "à la saveur de sureau. Aide à augmenter l'élasticité de la peau et à réduire " + "les rides profondes.",
  details: [["Contenance", "110 gélifiés"], ["Dosage", "2500 mg"], ["Saveur", "Sureau"], ["Origine", "Canada · Sénégal"]]
}];

// Décalages verticaux des cartes — l'escalier qui « monte » au scroll
var CG_DECALAGE = [0, -54, 26, -34, 14];

// ═══════════════════════════════════════════════════════════════
//  ICÔNES (inline, pas de dépendance externe)
// ═══════════════════════════════════════════════════════════════
function CgIcone({
  nom
}) {
  const commun = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round"
  };
  if (nom === "goutte") return /*#__PURE__*/React.createElement("svg", commun, /*#__PURE__*/React.createElement("path", {
    d: "M12 2.7s6 6.4 6 10.4a6 6 0 0 1-12 0c0-4 6-10.4 6-10.4z"
  }));
  if (nom === "feuille") return /*#__PURE__*/React.createElement("svg", commun, /*#__PURE__*/React.createElement("path", {
    d: "M11 20A7 7 0 0 1 4 13c0-6 7-9 16-9 0 9-3 16-9 16z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M4 20c3-4 6-6 9-7"
  }));
  if (nom === "eclat") return /*#__PURE__*/React.createElement("svg", commun, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l1.9 5.6L19.5 10l-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.4z"
  }));
  return /*#__PURE__*/React.createElement("svg", commun, /*#__PURE__*/React.createElement("path", {
    d: "M12 3l7.5 3v5.5c0 4.4-3.1 8.3-7.5 9.5-4.4-1.2-7.5-5.1-7.5-9.5V6z"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.3 12.2l1.9 1.9 3.6-3.9"
  }));
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 1 — HERO
//  Les valeurs par défaut sont celles de la page Collagènes ; la page
//  Laits de Corps (et les suivantes) passent les leurs en props.
// ═══════════════════════════════════════════════════════════════
function CgHero({
  onVoirProduits,
  mot = "COLLAGÈNES",
  sousTitre = "Le luxe d'une peau redensifiée, jour après jour.",
  imageMain = "main_collagene_final.webp"
}) {
  const racine = React.useRef(null);
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap || !racine.current) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out"
        }
      });

      // Les lettres se lèvent une à une — cadence volontairement posée.
      tl.from(".cg-hero-lettre", {
        yPercent: 115,
        opacity: 0,
        duration: 0.9,
        stagger: 0.075
      })
      // la main monte depuis le bas et s'y arrête : elle reste plantée,
      // aucun flottement — elle appartient au sol de la section
      .from(".cg-hero-produit", {
        yPercent: 12,
        opacity: 0,
        duration: 1.15,
        ease: "power2.out"
      }, 0.15).from(".cg-hero-cta > *", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1
      }, 0.9).from(".cg-hero-icone", {
        y: -14,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08
      }, 0.5).from(".cg-hero-signature", {
        opacity: 0,
        duration: 1.2
      }, 1);

      // La carte de verre glisse depuis la gauche. Elle a son propre
      // déclencheur de scroll : elle se rejoue à chaque fois qu'on
      // revient dessus, au lieu de ne jouer qu'une fois au chargement.
      if (window.ScrollTrigger) {
        gsap.from(".cg-verre-carte", {
          x: -110,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          delay: 0.5,
          scrollTrigger: {
            trigger: ".cg-verre-carte",
            start: "top 92%",
            toggleActions: "play none none reverse"
          }
        });

        // parallaxe légère sur le mot seul ; la main ne bouge pas
        gsap.to(".cg-hero-mot", {
          yPercent: -18,
          opacity: 0.4,
          ease: "none",
          scrollTrigger: {
            trigger: racine.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6
          }
        });
      }
    }, racine);
    return () => ctx.revert();
  }, []);

  // ── Le titre doit tenir dans le panneau ──────────────────────────
  // Il est en nowrap : un titre long comme PARFUMS & DÉODORANTS
  // débordait de 175px sur téléphone et se faisait couper.
  // On réduit sa taille juste ce qu'il faut pour qu'il rentre.
  React.useEffect(() => {
    const ajuster = () => {
      const racineEl = racine.current;
      if (!racineEl) return;
      const mot = racineEl.querySelector(".cg-hero-mot");
      const texte = racineEl.querySelector(".cg-hero-texte");
      const panneau = racineEl.querySelector(".cg-hero-panneau");
      if (!mot || !texte || !panneau) return;
      mot.style.fontSize = ""; // repartir de la valeur du CSS
      const gauche = texte.getBoundingClientRect().left - panneau.getBoundingClientRect().left;
      const dispo = panneau.clientWidth - gauche * 2;
      const large = mot.scrollWidth;
      if (large > dispo && dispo > 0) {
        const base = parseFloat(getComputedStyle(mot).fontSize);
        mot.style.fontSize = Math.floor(base * (dispo / large)) + "px";
      }
    };

    // les polices doivent être chargées, sinon la mesure est fausse
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajuster);
    ajuster();
    window.addEventListener("resize", ajuster);
    window.addEventListener("orientationchange", ajuster);
    return () => {
      window.removeEventListener("resize", ajuster);
      window.removeEventListener("orientationchange", ajuster);
    };
  }, [mot]);
  return /*#__PURE__*/React.createElement("section", {
    className: "cg-hero",
    ref: racine
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-panneau cg-transition"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-halo",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-grain",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-icones"
  }, [{
    i: "goutte",
    t: "Hydratation profonde"
  }, {
    i: "feuille",
    t: "Actifs d'origine naturelle"
  }, {
    i: "eclat",
    t: "Éclat & fermeté"
  }, {
    i: "bouclier",
    t: "Testé cliniquement"
  }].map(x => /*#__PURE__*/React.createElement("span", {
    key: x.i,
    className: "cg-hero-icone",
    title: x.t,
    "aria-label": x.t
  }, /*#__PURE__*/React.createElement(CgIcone, {
    nom: x.i
  })))), /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-texte"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "cg-hero-mot sv-display",
    "aria-label": mot
  }, mot.split("").map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "cg-hero-lettre-masque"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-hero-lettre"
  }, c === " " ? " " : c)))), /*#__PURE__*/React.createElement("div", {
    className: "cg-verre-carte"
  }, /*#__PURE__*/React.createElement("p", {
    className: "cg-hero-sub"
  }, sousTitre)), /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-cta"
  }, /*#__PURE__*/React.createElement("button", {
    className: "cg-verre-pilule",
    onClick: onVoirProduits
  }, /*#__PURE__*/React.createElement("span", null, "Acheter maintenant")), /*#__PURE__*/React.createElement("button", {
    className: "cg-fleche-rond",
    onClick: onVoirProduits,
    "aria-label": "Aller \xE0 la s\xE9lection de produits"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 5v14M5 12l7 7 7-7"
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "cg-hero-signature",
    "aria-hidden": "true"
  }, "SkinVitalis"), /*#__PURE__*/React.createElement("img", {
    className: "cg-hero-produit",
    src: cgAsset(imageMain),
    alt: "Main tenant le produit phare de la collection",
    draggable: "false"
  })));
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 2 — PRODUITS
// ═══════════════════════════════════════════════════════════════
function CgProduits({
  ancre,
  onOuvrir,
  produits = CG_PRODUITS,
  decalages = CG_DECALAGE,
  eyebrow = "— Cinq références —",
  // true pour une grille de 3 colonnes (9 produits : 3 × 3, sans carte isolée)
  troisColonnes = false
}) {
  const racine = React.useRef(null);
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger || !racine.current) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // le grand mot se dévoile
      gsap.from(".cg-grandmot", {
        yPercent: 60,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cg-grandmot",
          start: "top 88%"
        }
      });
      const cartes = gsap.utils.toArray(".cg-carte");

      // Entrée : opacité et échelle uniquement.
      // On ne touche PAS à y ici — la parallaxe ci-dessous s'en sert, et
      // deux tweens sur la même propriété se battent en permanence.
      gsap.from(cartes, {
        opacity: 0,
        scale: 0.94,
        duration: 0.5,
        ease: "power3.out",
        stagger: 0.04,
        transformOrigin: "50% 100%",
        scrollTrigger: {
          trigger: ".cg-rangee",
          start: "top 82%"
        }
      });

      // Parallaxe : chaque carte monte à sa propre vitesse quand on descend,
      // et redescend quand on remonte (c'est scrub qui rend le lien réversible).
      if (!reduit) {
        cartes.forEach((carte, i) => {
          const vitesse = [-96, -168, -64, -140, -84][i % 5];
          gsap.fromTo(carte, {
            y: 0
          }, {
            y: vitesse,
            ease: "none",
            scrollTrigger: {
              trigger: racine.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.35
            }
          });
        });
      }
    }, racine);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "cg-produits cg-transition",
    ref: el => {
      racine.current = el;
      if (ancre) ancre.current = el;
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-produits-tete"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-eyebrow"
  }, eyebrow), /*#__PURE__*/React.createElement("svg", {
    className: "cg-grandmot",
    viewBox: "0 0 1000 132",
    role: "img",
    "aria-label": "Nos produits"
  }, /*#__PURE__*/React.createElement("text", {
    x: "500",
    y: "104",
    textAnchor: "middle",
    textLength: "990",
    lengthAdjust: "spacingAndGlyphs"
  }, "NOS PRODUITS"))), /*#__PURE__*/React.createElement("div", {
    className: "cg-rangee" + (troisColonnes ? " cg-rangee-trois" : "")
  }, produits.map((p, i) => /*#__PURE__*/React.createElement("article", {
    key: p.id,
    className: "cg-carte",
    style: {
      "--decalage": decalages[i % decalages.length] + "px"
    },
    onClick: () => onOuvrir(p),
    role: "button",
    tabIndex: 0,
    onKeyDown: e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onOuvrir(p);
      }
    },
    "aria-label": `${p.nom} — ${cgPrix(p.prix)} — voir les détails`
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-carte-visuel"
  }, /*#__PURE__*/React.createElement("img", {
    src: cgAsset(p.img),
    alt: `${p.marque} ${p.nom}`,
    draggable: "false"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cg-carte-voile"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-carte-marque"
  }, p.marque), /*#__PURE__*/React.createElement("h3", {
    className: "cg-carte-nom sv-display"
  }, p.nom), /*#__PURE__*/React.createElement("p", {
    className: "cg-carte-format"
  }, p.format), /*#__PURE__*/React.createElement("div", {
    className: "cg-carte-pied"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-carte-prix sv-display"
  }, cgPrix(p.prix)), /*#__PURE__*/React.createElement("span", {
    className: "cg-carte-plus",
    "aria-hidden": "true"
  }, "\u2192"))), /*#__PURE__*/React.createElement("div", {
    className: "cg-carte-etiquette"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-carte-etiquette-nom"
  }, p.nom), /*#__PURE__*/React.createElement("span", {
    className: "cg-carte-etiquette-prix"
  }, cgPrix(p.prix)))))));
}

// ═══════════════════════════════════════════════════════════════
//  POPUP PRODUIT
// ═══════════════════════════════════════════════════════════════
function CgPopup({
  produit,
  onFermer,
  onAjouter
}) {
  const [actif, setActif] = React.useState(0);
  React.useEffect(() => {
    setActif(0);
  }, [produit && produit.id]);

  // onFermer change à chaque rendu du parent : on le garde dans une ref pour
  // que l'effet ne se rejoue pas (sinon l'overflow d'origine est perdu)
  const fermerRef = React.useRef(onFermer);
  React.useEffect(() => {
    fermerRef.current = onFermer;
  }, [onFermer]);

  // ce composant n'est monté que lorsqu'un produit est ouvert
  React.useEffect(() => {
    const auClavier = e => {
      if (e.key === "Escape") fermerRef.current();
    };
    document.addEventListener("keydown", auClavier);
    const avant = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", auClavier);
      document.body.style.overflow = avant;
    };
  }, []);
  if (!produit) return null;

  // Portail vers <body> : pendant l'animation d'entrée de page,
  // `.sv-page-enter` porte un transform, ce qui en fait un bloc conteneur
  // et décalerait le `position: fixed` du popup hors de l'écran.
  return ReactDOM.createPortal(/*#__PURE__*/React.createElement(motion.div, {
    className: "cg-popup-fond",
    onClick: onFermer,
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
      duration: 0.24
    },
    role: "dialog",
    "aria-modal": "true",
    "aria-label": produit.nom
  }, /*#__PURE__*/React.createElement(motion.div, {
    className: "cg-popup",
    onClick: e => e.stopPropagation(),
    initial: {
      opacity: 0,
      y: 34,
      scale: 0.98
    },
    animate: {
      opacity: 1,
      y: 0,
      scale: 1
    },
    exit: {
      opacity: 0,
      y: 22,
      scale: 0.98
    },
    transition: {
      duration: 0.34,
      ease: [0.22, 1, 0.36, 1]
    }
  }, /*#__PURE__*/React.createElement("button", {
    className: "cg-popup-fermer",
    onClick: onFermer,
    "aria-label": "Fermer"
  }, "\xD7"), /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-grille"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-visuels"
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-grand"
  }, /*#__PURE__*/React.createElement("img", {
    src: cgAsset(produit.visuels[actif]),
    alt: `${produit.nom} — visuel ${actif + 1}`
  })), /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-vignettes"
  }, produit.visuels.map((v, i) => /*#__PURE__*/React.createElement("button", {
    key: v + i,
    className: "cg-popup-vignette" + (i === actif ? " actif" : ""),
    onClick: () => setActif(i),
    "aria-label": `Visuel ${i + 1}`
  }, /*#__PURE__*/React.createElement("img", {
    src: cgAsset(v),
    alt: ""
  }))))), /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-texte"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-popup-marque"
  }, produit.marque), /*#__PURE__*/React.createElement("h2", {
    className: "cg-popup-nom sv-display"
  }, produit.nom), /*#__PURE__*/React.createElement("p", {
    className: "cg-popup-accroche"
  }, produit.accroche), /*#__PURE__*/React.createElement("p", {
    className: "cg-popup-desc"
  }, produit.description), /*#__PURE__*/React.createElement("ul", {
    className: "cg-popup-details"
  }, produit.details.map(([k, v]) => /*#__PURE__*/React.createElement("li", {
    key: k
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-popup-cle"
  }, k), /*#__PURE__*/React.createElement("span", {
    className: "cg-popup-val"
  }, v)))), /*#__PURE__*/React.createElement("div", {
    className: "cg-popup-achat"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-popup-prix sv-display"
  }, cgPrix(produit.prix)), /*#__PURE__*/React.createElement("button", {
    className: "cg-popup-btn",
    onClick: () => {
      onAjouter(produit);
      onFermer();
    }
  }, "Ajouter au panier")))))), document.body);
}

// ═══════════════════════════════════════════════════════════════
//  SECTION 3 — ÉDITORIAL + SPIRALE
// ═══════════════════════════════════════════════════════════════
function CgEditorial({
  setRoute,
  fichierVideo = "collagene_flacon.mp4",
  paragraphe = "La collection Collagènes se construit autour d'actifs maîtres dosés à " + "concentration clinique. Chaque texture est étudiée pour s'adapter à toutes les peaux " + "— masculines comme féminines. Sélectionné au Canada, disponible au Sénégal.",
  suivantLabel = "Laits de Corps",
  suivantCategorie = "lait",
  // titre de la carte de verre, une entrée par ligne
  titre = ["Un geste par jour,", "une peau transformée."]
}) {
  const racine = React.useRef(null);
  const video = React.useRef(null);
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger || !racine.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".cg-edito-ligne", {
        yPercent: 110,
        opacity: 0,
        duration: 0.95,
        ease: "power3.out",
        stagger: 0.12,
        scrollTrigger: {
          trigger: ".cg-edito-carte",
          start: "top 85%"
        }
      });
      // la carte de verre arrive par la gauche, comme celle du hero
      gsap.from(".cg-edito-carte", {
        x: -90,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".cg-video-panneau",
          start: "top 78%"
        }
      });
      gsap.from(".cg-edito-para", {
        y: 30,
        opacity: 0,
        duration: 0.9,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cg-edito-para",
          start: "top 90%"
        }
      });
      gsap.from(".cg-edito-suivant", {
        y: 24,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".cg-edito-suivant",
          start: "top 95%"
        }
      });
    }, racine);
    return () => ctx.revert();
  }, []);

  // la vidéo ne tourne que lorsqu'elle est visible — économie CPU/batterie
  React.useEffect(() => {
    const el = video.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) el.play().catch(() => {});else el.pause();
    }, {
      threshold: 0.15
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "cg-edito cg-transition",
    ref: racine
  }, /*#__PURE__*/React.createElement("div", {
    className: "cg-video-panneau"
  }, /*#__PURE__*/React.createElement("video", {
    ref: video,
    className: "cg-video-fond",
    muted: true,
    loop: true,
    playsInline: true,
    autoPlay: true,
    preload: "metadata",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("source", {
    src: cgAsset(fichierVideo),
    type: "video/mp4"
  })), /*#__PURE__*/React.createElement("div", {
    className: "cg-verre-carte cg-edito-carte"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "cg-edito-titre sv-display"
  }, titre.map((ligne, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "cg-edito-masque"
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-edito-ligne"
  }, ligne))))), /*#__PURE__*/React.createElement("div", {
    className: "cg-video-voile",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "cg-edito-bas"
  }, /*#__PURE__*/React.createElement("p", {
    className: "cg-edito-para"
  }, paragraphe), /*#__PURE__*/React.createElement("button", {
    className: "cg-edito-suivant",
    onClick: () => setRoute({
      page: "catalog",
      category: suivantCategorie
    })
  }, /*#__PURE__*/React.createElement("span", {
    className: "cg-edito-suivant-label"
  }, suivantLabel), /*#__PURE__*/React.createElement("span", {
    className: "cg-edito-suivant-fleche",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.9",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M5 12h14M12 5l7 7-7 7"
  })))))));
}

// ═══════════════════════════════════════════════════════════════
//  PAGE
// ═══════════════════════════════════════════════════════════════
function Collagenes({
  setRoute,
  onAddToCart,
  config
}) {
  // Sans config, la page est celle des Collagènes. Avec, elle devient le
  // moule commun : Laits de Corps (et les pages suivantes) passent la leur.
  const cfg = config || {};
  const [ouvert, setOuvert] = React.useState(null);
  const ancreProduits = React.useRef(null);
  const versProduits = React.useCallback(() => {
    const el = ancreProduits.current;
    if (!el) return;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({
      behavior: reduit ? "auto" : "smooth",
      block: "start"
    });
  }, []);
  const ajouter = React.useCallback(p => {
    if (typeof onAddToCart !== "function") return;
    onAddToCart({
      id: p.id,
      name: p.nom,
      subtitle: p.format,
      price: p.prix,
      accent: "#E8A4B0",
      qty: 1,
      // Lien de paiement propre au produit, s'il en a un.
      // Le panier s'en sert quand il ne contient que cet article.
      lienWave: p.lienWave || ""
    });
  }, [onAddToCart]);

  // ScrollTrigger doit se recalculer une fois les images chargées
  React.useEffect(() => {
    const rafraichir = () => window.ScrollTrigger && window.ScrollTrigger.refresh();
    const t = setTimeout(rafraichir, 400);
    window.addEventListener("load", rafraichir);
    return () => {
      clearTimeout(t);
      window.removeEventListener("load", rafraichir);
    };
  }, []);

  // ── Passage de relais entre sections ────────────────────────────
  // Chaque section s'efface et recule légèrement en quittant l'écran,
  // pendant que la suivante monte par-dessus : la sortie de l'une
  // découvre l'arrivée de l'autre.
  // On n'anime QUE la sortie. Ajouter une entrée sur le même élément
  // ferait travailler deux tweens sur transform en même temps, et ils
  // se contrediraient à chaque image.
  const racinePage = React.useRef(null);
  React.useEffect(() => {
    const gsap = window.gsap;
    if (!gsap || !window.ScrollTrigger || !racinePage.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".cg-transition").forEach(section => {
        // Opacité seule, volontairement : une transformation sur un
        // élément qui sert aussi de déclencheur modifie sa boîte, donc
        // les repères de ScrollTrigger, et le scroll devient saccadé.
        gsap.to(section, {
          opacity: 0.16,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "bottom 62%",
            end: "bottom top",
            scrub: 0.7
          }
        });
      });
    }, racinePage);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("div", {
    className: "cg-page",
    ref: racinePage
  }, /*#__PURE__*/React.createElement(CgHero, _extends({
    onVoirProduits: versProduits
  }, cfg.hero || {})), /*#__PURE__*/React.createElement(CgProduits, _extends({
    ancre: ancreProduits,
    onOuvrir: setOuvert
  }, cfg.produits || {})), /*#__PURE__*/React.createElement(CgEditorial, _extends({
    setRoute: setRoute
  }, cfg.editorial || {})), /*#__PURE__*/React.createElement(AnimatePresence, null, ouvert && /*#__PURE__*/React.createElement(CgPopup, {
    produit: ouvert,
    onFermer: () => setOuvert(null),
    onAjouter: ajouter
  })));
}
window.Collagenes = Collagenes;