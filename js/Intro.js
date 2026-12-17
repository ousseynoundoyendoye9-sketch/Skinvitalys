// ═══════════════════════════════════════════════════════════════
//  INTRO — les produits défilent au-dessus d'une barre de chargement,
//  puis un rayon de lumière coupe l'écran en deux et le site s'ouvre.
//  Jouée une fois par visite. Un clic la passe.
// ═══════════════════════════════════════════════════════════════

// La couleur est celle de la lumière pendant que le produit est affiché.
// Le dernier est celui que le rayon coupe en deux.
var IN_PRODUITS = [{
  img: "collagen1_sansfond.webp",
  couleur: "#F0789A"
}, {
  img: "lait3_cadre.webp",
  couleur: "#F07A32"
}, {
  img: "parfum1_cadre.webp",
  couleur: "#7CC653"
}, {
  img: "makeup1_cadre.webp",
  couleur: "#F3C03C"
}, {
  img: "hero_olay.webp",
  couleur: "#FF9DB4"
}];
var IN_PAR_PRODUIT = 0.52; // secondes
var IN_ATTENTE_MAX = 4000; // ms : réseau lent, on ouvre quand même
var IN_SECOURS = 9000;
var IN_ECLATS = 28;
function inCharger(noms) {
  return Promise.all(noms.map(n => new Promise(fini => {
    const img = new Image();
    img.onload = img.onerror = fini;
    img.src = cgAsset(n);
  })));
}
function IntroSplash({
  onOuvre,
  onDone
}) {
  const racine = React.useRef(null);
  const passer = React.useRef(() => {});
  React.useEffect(() => {
    const gsap = window.gsap;
    const el = racine.current;
    const reduit = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    document.body.style.overflow = "hidden";
    let termine = false;
    const finir = () => {
      if (termine) return;
      termine = true;
      document.body.style.overflow = "";
      onDone();
    };
    const rendreLeScroll = () => {
      document.body.style.overflow = "";
    };
    if (!gsap || !el || reduit) {
      const t = setTimeout(() => {
        onOuvre();
        finir();
      }, reduit ? 500 : 1200);
      return () => {
        clearTimeout(t);
        rendreLeScroll();
      };
    }
    const q = gsap.utils.selector(el);
    let ouverture = false;
    const ouvrir = () => {
      if (ouverture || termine) return;
      ouverture = true;
      defile.progress(1).pause();
      const tl = gsap.timeline({
        onComplete: finir
      });
      tl.to(q(".in-barre"), {
        scaleX: 0,
        opacity: 0,
        duration: 0.22,
        ease: "power2.in"
      }).fromTo(q(".in-rayon"), {
        scaleY: 0,
        opacity: 1
      }, {
        scaleY: 1,
        duration: 0.3,
        ease: "power3.in"
      }, 0.1).add(onOuvre).to(q(".in-moitie-g"), {
        xPercent: -52,
        duration: 0.95,
        ease: "power4.inOut"
      }, "ouvre").to(q(".in-moitie-d"), {
        xPercent: 52,
        duration: 0.95,
        ease: "power4.inOut"
      }, "ouvre").to(q(".in-rayon"), {
        scaleX: 14,
        opacity: 0,
        duration: 0.6,
        ease: "power2.out"
      }, "ouvre");

      // éclats projetés depuis le rayon, de part et d'autre
      q(".in-eclat").forEach((e, i) => {
        const cote = i % 2 ? 1 : -1;
        const taille = gsap.utils.random(5, 20);
        tl.fromTo(e, {
          width: taille,
          height: taille,
          x: 0,
          y: gsap.utils.random(-0.34, 0.34) * window.innerHeight,
          scale: 0,
          opacity: 1
        }, {
          x: cote * gsap.utils.random(0.06, 0.4) * window.innerWidth,
          y: "+=" + gsap.utils.random(-130, 60),
          scale: 1,
          duration: gsap.utils.random(0.6, 1.05),
          ease: "power3.out"
        }, "ouvre").to(e, {
          opacity: 0,
          scale: 0.2,
          duration: 0.3
        }, "ouvre+=0.66");
      });
      tl.set(el, {
        pointerEvents: "none"
      }, "ouvre");
    };
    passer.current = ouvrir;

    // Sécurité : sur un appareil trop lent pour l'animation, le site
    // s'affiche quand même.
    const secours = setTimeout(() => {
      onOuvre();
      finir();
    }, IN_SECOURS);

    // ── Défilé des produits ─────────────────────────────────────────
    // Chaque image est présente deux fois, une par moitié d'écran : les
    // deux copies bougent ensemble et ne se séparent qu'à l'ouverture.
    const total = IN_PRODUITS.length * IN_PAR_PRODUIT;
    const defile = gsap.timeline();
    defile.set(el, {
      autoAlpha: 1
    }).fromTo(q(".in-remplie"), {
      scaleX: 0
    }, {
      scaleX: 1,
      duration: total,
      ease: "power1.inOut"
    }, 0);
    IN_PRODUITS.forEach((p, i) => {
      const t = i * IN_PAR_PRODUIT;
      const images = q(`.in-produit-${i}`);
      if (i === 0) {
        defile.fromTo(images, {
          opacity: 0,
          scale: 0.82
        }, {
          opacity: 1,
          scale: 1,
          duration: 0.34,
          ease: "back.out(1.8)"
        }, 0);
        return;
      }
      defile.to(el, {
        "--in-couleur": p.couleur,
        duration: 0.24,
        ease: "none"
      }, t).set(images, {
        opacity: 1
      }, t).fromTo(images, {
        clipPath: "inset(-8% 108% -8% -8%)",
        scale: 0.94
      }, {
        clipPath: "inset(-8% -8% -8% -8%)",
        scale: 1,
        duration: 0.28,
        ease: "power2.inOut"
      }, t).fromTo(q(`.in-produit-${i - 1}`), {
        clipPath: "inset(-8% -8% -8% -8%)"
      }, {
        clipPath: "inset(-8% -8% -8% 108%)",
        duration: 0.28,
        ease: "power2.inOut",
        immediateRender: false
      }, t);
    });

    // Le site s'ouvre quand le défilé est fini ET que la page d'accueil
    // est prête, pour ne jamais découvrir une hero à moitié vide.
    const pret = Promise.race([Promise.all([inCharger([...IN_PRODUITS.map(p => p.img), ...HP_PRODUITS.map(p => p.img)]), document.fonts ? document.fonts.ready : null]), new Promise(r => setTimeout(r, IN_ATTENTE_MAX))]);
    defile.eventCallback("onComplete", () => {
      pret.then(ouvrir);
    });
    return () => {
      clearTimeout(secours);
      termine = true;
      gsap.killTweensOf(el.querySelectorAll("*"));
      defile.kill();
      rendreLeScroll();
    };
  }, []);
  const moitie = cote => /*#__PURE__*/React.createElement("div", {
    className: `in-moitie in-moitie-${cote}`,
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("div", {
    className: "in-teinte"
  }), IN_PRODUITS.map((p, i) => /*#__PURE__*/React.createElement("img", {
    key: p.img,
    className: `in-produit in-produit-${i}`,
    src: cgAsset(p.img),
    alt: "",
    draggable: "false"
  })));
  return /*#__PURE__*/React.createElement("div", {
    className: "in-intro",
    ref: racine,
    style: {
      "--in-couleur": IN_PRODUITS[0].couleur
    },
    onClick: () => passer.current(),
    role: "status",
    "aria-label": "Chargement de SkinVitalis"
  }, moitie("g"), moitie("d"), /*#__PURE__*/React.createElement("div", {
    className: "in-barre",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("span", {
    className: "in-remplie"
  })), /*#__PURE__*/React.createElement("div", {
    className: "in-rayon",
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", {
    className: "in-eclats",
    "aria-hidden": "true"
  }, Array.from({
    length: IN_ECLATS
  }, (_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    className: "in-eclat"
  }))));
}
window.IntroSplash = IntroSplash;