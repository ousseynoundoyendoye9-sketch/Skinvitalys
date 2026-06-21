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

function App() {
  const [route, setRoute] = useState({ page: "home" });
  const [cart, setCart] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);

  // Apply tweak colors
  useEffect(() => {
    document.documentElement.style.setProperty("--rose", t.rosePrimary);
    document.documentElement.style.setProperty("--rose-deep", t.roseDeep);
    document.documentElement.style.setProperty(
      "--rose-grad",
      `linear-gradient(135deg, ${t.rosePrimary} 0%, ${t.roseDeep} 60%, ${t.roseDeep} 100%)`
    );
  }, [t.rosePrimary, t.roseDeep]);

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
      <Nav route={route} setRoute={setRoute} cart={cart} setCart={setCart} scrolled={scrolled} />

      <main key={pageKey} className="sv-page-enter">
        {route.page === "home" && (
          <>
            <Hero setRoute={setRoute} heroHeadline={t.heroHeadline} heroSub={t.heroSub} />
            <CategoryIndex setRoute={setRoute} categories={window.SKINVITALYS_DATA.categories} />
            {t.showPhilosophy && <PhilosophyStrip />}
          </>
        )}
        {route.page === "catalog" && (
          <Catalog category={route.category} onAddToCart={addToCart} setRoute={setRoute} />
        )}
        {route.page === "inspiration" && t.showInspiration && (
          <Inspiration />
        )}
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
            <TweakButton onClick={() => setRoute({ page: "catalog", category: "huiles" })}>Huiles</TweakButton>
            <TweakButton onClick={() => setRoute({ page: "inspiration" })}>Inspiration</TweakButton>
          </div>
        </TweakSection>
      </TweaksPanel>
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
