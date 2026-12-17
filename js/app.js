// Main app — route state + tweaks panel
var {
  useState,
  useEffect
} = React;
var TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroHeadline": "RÉVÈLE TA PEAU",
  "heroSub": "La beauté commence par le soin.",
  "rosePrimary": "#E8A4B0",
  "roseDeep": "#C97D8C",
  "showPhilosophy": true,
  "showInspiration": true
} /*EDITMODE-END*/;

// Le panier survit au rafraîchissement et à la fermeture du navigateur.
// Sans cela une cliente qui recharge la page perd toute sa sélection —
// et la plupart du temps elle ne recommence pas.
var SV_PANIER_CLE = "sv-panier";
function lirePanier() {
  try {
    const brut = localStorage.getItem(SV_PANIER_CLE);
    if (!brut) return [];
    const data = JSON.parse(brut);
    if (!Array.isArray(data)) return [];
    // On ne garde que des lignes exploitables : un panier corrompu
    // ferait planter l'affichage au chargement.
    return data.filter(x => x && typeof x.id === "string" && typeof x.price === "number" && x.qty > 0);
  } catch (e) {
    return [];
  }
}
function App() {
  const [route, setRoute] = useState({
    page: "home"
  });
  const [cart, setCart] = useState(lirePanier);
  const [scrolled, setScrolled] = useState(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [introDone, setIntroDone] = useState(() => sessionStorage.getItem("sv-intro-seen") === "1");
  // La hero démarre quand l'intro s'ouvre, pas cachée derrière elle
  const [heroPret, setHeroPret] = useState(introDone);

  // Apply tweak colors
  useEffect(() => {
    document.documentElement.style.setProperty("--rose", t.rosePrimary);
    document.documentElement.style.setProperty("--rose-deep", t.roseDeep);
    document.documentElement.style.setProperty("--rose-grad", `linear-gradient(135deg, ${t.rosePrimary} 0%, ${t.roseDeep} 60%, ${t.roseDeep} 100%)`);
  }, [t.rosePrimary, t.roseDeep]);

  // Le panier est réécrit à chaque changement : rien à sauvegarder à la main
  useEffect(() => {
    try {
      localStorage.setItem(SV_PANIER_CLE, JSON.stringify(cart));
    } catch (e) {
      // stockage plein ou navigation privée : le panier reste en mémoire
    }
  }, [cart]);

  // Scroll detection
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, {
      passive: true
    });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: "instant"
    });
  }, [route]);
  const addToCart = item => {
    setCart(c => {
      const found = c.find(x => x.id === item.id);
      if (found) {
        return c.map(x => x.id === item.id ? {
          ...x,
          qty: x.qty + item.qty
        } : x);
      }
      return [...c, item];
    });
  };
  const pageKey = route.page + (route.category || "");
  return /*#__PURE__*/React.createElement(React.Fragment, null, !introDone && /*#__PURE__*/React.createElement(IntroSplash, {
    onOuvre: () => setHeroPret(true),
    onDone: () => {
      sessionStorage.setItem("sv-intro-seen", "1");
      setIntroDone(true);
    }
  }), /*#__PURE__*/React.createElement(Nav, {
    route: route,
    setRoute: setRoute,
    cart: cart,
    setCart: setCart,
    scrolled: scrolled
  }), /*#__PURE__*/React.createElement("main", {
    key: pageKey,
    className: "sv-page-enter"
  }, route.page === "home" && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Hero, {
    setRoute: setRoute,
    pret: heroPret
  }), /*#__PURE__*/React.createElement(Exigence, null), /*#__PURE__*/React.createElement(RituelComplet, {
    setRoute: setRoute
  }), /*#__PURE__*/React.createElement(NosProduits, {
    setRoute: setRoute
  }), /*#__PURE__*/React.createElement(BentoGallery, null)), route.page === "catalog" && route.category === "collagenes" && /*#__PURE__*/React.createElement(Collagenes, {
    route: route,
    setRoute: setRoute,
    onAddToCart: addToCart
  }), route.page === "catalog" && route.category === "lait" && /*#__PURE__*/React.createElement(LaitsDeCorps, {
    route: route,
    setRoute: setRoute,
    onAddToCart: addToCart
  }), route.page === "catalog" && route.category === "gels" && /*#__PURE__*/React.createElement(SoinsNettoyants, {
    route: route,
    setRoute: setRoute,
    onAddToCart: addToCart
  }), route.page === "catalog" && route.category === "parfums" && /*#__PURE__*/React.createElement(ParfumsDeodorants, {
    route: route,
    setRoute: setRoute,
    onAddToCart: addToCart
  }), route.page === "catalog" && route.category === "makeup" && /*#__PURE__*/React.createElement(Makeup, {
    route: route,
    setRoute: setRoute,
    onAddToCart: addToCart
  }), route.page === "catalog" && !["collagenes", "lait", "gels", "parfums", "makeup"].includes(route.category) && /*#__PURE__*/React.createElement(Catalog, {
    category: route.category,
    onAddToCart: addToCart,
    setRoute: setRoute
  }), route.page === "commandes" && /*#__PURE__*/React.createElement(Commandes, null)), /*#__PURE__*/React.createElement(Footer, {
    setRoute: setRoute
  }), /*#__PURE__*/React.createElement(TweaksPanel, {
    title: "Tweaks"
  }, /*#__PURE__*/React.createElement(TweakSection, {
    title: "Hero copy"
  }, /*#__PURE__*/React.createElement(TweakText, {
    label: "Headline (display)",
    value: t.heroHeadline,
    onChange: v => setTweak("heroHeadline", v)
  }), /*#__PURE__*/React.createElement(TweakText, {
    label: "Subtitle (italic)",
    value: t.heroSub,
    onChange: v => setTweak("heroSub", v)
  })), /*#__PURE__*/React.createElement(TweakSection, {
    title: "Rose-gold palette"
  }, /*#__PURE__*/React.createElement(TweakColor, {
    label: "Primary rose",
    value: t.rosePrimary,
    options: ["#E8A4B0", "#D4AFB9", "#CFA084", "#B89BC4"],
    onChange: v => setTweak("rosePrimary", v)
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Deep rose",
    value: t.roseDeep,
    options: ["#C97D8C", "#A8657A", "#8B5A4E", "#7B5F8A"],
    onChange: v => setTweak("roseDeep", v)
  })), /*#__PURE__*/React.createElement(TweakSection, {
    title: "Sections"
  }, /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Show Philosophy strip on home",
    value: t.showPhilosophy,
    onChange: v => setTweak("showPhilosophy", v)
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Enable Inspiration page",
    value: t.showInspiration,
    onChange: v => setTweak("showInspiration", v)
  })), /*#__PURE__*/React.createElement(TweakSection, {
    title: "Navigate"
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: 8
    }
  }, /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "home"
    })
  }, "Home"), /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "catalog",
      category: "collagenes"
    })
  }, "Collag\xE8nes"), /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "catalog",
      category: "lait"
    })
  }, "Lait"), /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "catalog",
      category: "gels"
    })
  }, "Gels"), /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "catalog",
      category: "parfums"
    })
  }, "Parfums"), /*#__PURE__*/React.createElement(TweakButton, {
    onClick: () => setRoute({
      page: "catalog",
      category: "makeup"
    })
  }, "Makeup")))));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));