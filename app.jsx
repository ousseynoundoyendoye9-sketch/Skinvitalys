// Main app — route state + tweaks panel
const { useState, useEffect } = React;

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "heroHeadline": "RÉVÈLE TA PEAU",
  "heroSub": "La beauté commence par le soin.",
  "rosePrimary": "#E8A4B0",
  "roseDeep": "#C97D8C",
  "showPhilosophy": true,
  "showInspiration": true
}/*EDITMODE-END*/;

function IntroSplash({ onDone }) {
  const ref = React.useRef(null);

  useEffect(() => {
    const gsap = window.gsap;
    document.body.style.overflow = "hidden";

    const finish = () => {
      document.body.style.overflow = "";
      onDone();
    };

    if (!gsap || !ref.current) {
      const t = setTimeout(finish, 1400);
      return () => clearTimeout(t);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: finish });
      tl.set(ref.current, { autoAlpha: 1 })
        // le mot apparaît, déjà coupé en deux moitiés
        .from(".sv-intro-half", {
          opacity: 0, duration: 0.5, ease: "power2.out"
        })
        .to({}, { duration: 0.55 }) // pause — le nom reste visible au centre
        // les deux moitiés du texte + rideaux s'écartent comme une fenêtre qui s'ouvre
        .to(".sv-intro-curtain-left, .sv-intro-half-left", {
          xPercent: -100, duration: 0.9, ease: "power4.inOut"
        }, "open")
        .to(".sv-intro-curtain-right, .sv-intro-half-right", {
          xPercent: 100, duration: 0.9, ease: "power4.inOut"
        }, "open")
        .to(ref.current, { autoAlpha: 0, duration: 0.2 }, "open+=0.75");
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <div className="sv-intro" ref={ref}>
      <div className="sv-intro-curtain sv-intro-curtain-left" />
      <div className="sv-intro-curtain sv-intro-curtain-right" />
      <div className="sv-intro-word" aria-hidden="true">
        <span className="sv-intro-half sv-intro-half-left">SKINVITALIS</span>
        <span className="sv-intro-half sv-intro-half-right">SKINVITALIS</span>
      </div>
    </div>
  );
}

// Le panier survit au rafraîchissement et à la fermeture du navigateur.
// Sans cela une cliente qui recharge la page perd toute sa sélection —
// et la plupart du temps elle ne recommence pas.
const SV_PANIER_CLE = "sv-panier";

function lirePanier() {
  try {
    const brut = localStorage.getItem(SV_PANIER_CLE);
    if (!brut) return [];
    const data = JSON.parse(brut);
    if (!Array.isArray(data)) return [];
    // On ne garde que des lignes exploitables : un panier corrompu
    // ferait planter l'affichage au chargement.
    return data.filter(
      (x) => x && typeof x.id === "string" && typeof x.price === "number" && x.qty > 0
    );
  } catch (e) {
    return [];
  }
}

function App() {
  const [route, setRoute] = useState({ page: "home" });
  const [cart, setCart] = useState(lirePanier);
  const [scrolled, setScrolled] = useState(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const [introDone, setIntroDone] = useState(() => sessionStorage.getItem("sv-intro-seen") === "1");

  // Apply tweak colors
  useEffect(() => {
    document.documentElement.style.setProperty("--rose", t.rosePrimary);
    document.documentElement.style.setProperty("--rose-deep", t.roseDeep);
    document.documentElement.style.setProperty(
      "--rose-grad",
      `linear-gradient(135deg, ${t.rosePrimary} 0%, ${t.roseDeep} 60%, ${t.roseDeep} 100%)`
    );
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
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Reset scroll on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [route]);

  const addToCart = (item) => {
    setCart((c) => {
      const found = c.find((x) => x.id === item.id);
      if (found) {
        return c.map((x) => (x.id === item.id ? { ...x, qty: x.qty + item.qty } : x));
      }
      return [...c, item];
    });
  };

  const pageKey = route.page + (route.category || "");

  return (
    <>
      {!introDone && (
        <IntroSplash
          onDone={() => {
            sessionStorage.setItem("sv-intro-seen", "1");
            setIntroDone(true);
          }}
        />
      )}

      <Nav route={route} setRoute={setRoute} cart={cart} setCart={setCart} scrolled={scrolled} />

      <main key={pageKey} className="sv-page-enter">
        {route.page === "home" && (
          <>
            <Hero setRoute={setRoute} heroSub={t.heroSub} />
            <Exigence />
            <RituelComplet setRoute={setRoute} />
            <NosProduits setRoute={setRoute} />
            <BentoGallery />
          </>
        )}
        {route.page === "catalog" && route.category === "collagenes" && (
          <Collagenes setRoute={setRoute} onAddToCart={addToCart} />
        )}
        {route.page === "catalog" && route.category === "lait" && (
          <LaitsDeCorps setRoute={setRoute} onAddToCart={addToCart} />
        )}
        {route.page === "catalog" && route.category === "gels" && (
          <SoinsNettoyants setRoute={setRoute} onAddToCart={addToCart} />
        )}
        {route.page === "catalog" && route.category === "parfums" && (
          <ParfumsDeodorants setRoute={setRoute} onAddToCart={addToCart} />
        )}
        {route.page === "catalog" && route.category === "makeup" && (
          <Makeup setRoute={setRoute} onAddToCart={addToCart} />
        )}
        {route.page === "catalog"
          && !["collagenes", "lait", "gels", "parfums", "makeup"].includes(route.category) && (
          <Catalog category={route.category} onAddToCart={addToCart} setRoute={setRoute} />
        )}
        {/* Page Philosophie retirée en attendant sa refonte.
            Le composant Inspiration reste dans le dépôt : il suffira de
            rétablir cette route et les liens du menu pour la remettre. */}

        {/* Espace boutique — protégé par mot de passe côté serveur */}
        {route.page === "commandes" && <Commandes />}
      </main>

      <Footer setRoute={setRoute} />

      <TweaksPanel title="Tweaks">
        <TweakSection title="Hero copy">
          <TweakText label="Headline (display)" value={t.heroHeadline} onChange={(v) => setTweak("heroHeadline", v)} />
          <TweakText label="Subtitle (italic)" value={t.heroSub} onChange={(v) => setTweak("heroSub", v)} />
        </TweakSection>
        <TweakSection title="Rose-gold palette">
          <TweakColor
            label="Primary rose"
            value={t.rosePrimary}
            options={["#E8A4B0", "#D4AFB9", "#CFA084", "#B89BC4"]}
            onChange={(v) => setTweak("rosePrimary", v)} />
          <TweakColor
            label="Deep rose"
            value={t.roseDeep}
            options={["#C97D8C", "#A8657A", "#8B5A4E", "#7B5F8A"]}
            onChange={(v) => setTweak("roseDeep", v)} />
        </TweakSection>
        <TweakSection title="Sections">
          <TweakToggle label="Show Philosophy strip on home" value={t.showPhilosophy} onChange={(v) => setTweak("showPhilosophy", v)} />
          <TweakToggle label="Enable Inspiration page" value={t.showInspiration} onChange={(v) => setTweak("showInspiration", v)} />
        </TweakSection>
        <TweakSection title="Navigate">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            <TweakButton onClick={() => setRoute({ page: "home" })}>Home</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "collagenes" })}>Collagènes</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "lait" })}>Lait</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "gels" })}>Gels</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "parfums" })}>Parfums</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "makeup" })}>Makeup</TweakButton>
          </div>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
