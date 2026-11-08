// Catalog — style TrueKind : fond clair, blocs alternés, typo premium mixte
const { useState, useEffect } = React;

function fmtPrice(n) {
  return n.toLocaleString("fr-SN") + " FCFA";
}

const moodLight = {
  gold:   { bg: "#FDFAF5" },
  rose:   { bg: "#FDF8F8" },
  blue:   { bg: "#F5F8FB" },
  purple: { bg: "#F8F5FC" },
  amber:  { bg: "#FDF7F3" },
};

function Catalog({ category, onAddToCart, setRoute }) {
  const c = window.SKINVITALYS_DATA.categories[category];
  const [hovered, setHovered]   = useState(null);
  const [quickView, setQuickView] = useState(null);
  const [sortBy, setSortBy]     = useState("featured");
  const [added, setAdded]       = useState(null);

  if (!c) return null;

  useEffect(() => {
    document.documentElement.style.setProperty("--accent", c.accent);
    document.documentElement.style.setProperty("--accent-soft", c.accentSoft);
  }, [c]);

  const mood = moodLight[c.mood] || moodLight.rose;

  const sorted = [...c.products].sort((a, b) => {
    if (sortBy === "price-asc")  return a.price - b.price;
    if (sortBy === "price-desc") return b.price - a.price;
    return 0;
  });

  const handleAdd = (p) => {
    onAddToCart({ id: p.id, name: p.name, subtitle: p.subtitle, price: p.price, accent: c.accent, qty: 1 });
    setAdded(p.id);
    setTimeout(() => setAdded(null), 1600);
  };

  return (
    <div className="sv-cat-page" style={{ background: mood.bg }}>

      {/* ═══ HERO BANNER ═══ */}
      <header className="sv-cat-hero" style={{
        background: `linear-gradient(160deg, #0A0A0A 55%, ${c.accent}28 100%)`
      }}>
        <div className="sv-cat-hero-inner">
          <nav className="sv-breadcrumb sv-italic">
            <button onClick={() => setRoute({ page: "home" })}>Accueil</button>
            <span className="sv-bsep">·</span>
            <span>{c.name}</span>
          </nav>

          <div className="sv-cat-hero-title">
            <span className="sv-display sv-cat-hero-word" style={{ color: c.accent }}>
              {c.name.toUpperCase()}
            </span>
            <span className="sv-italic sv-cat-hero-sub">{c.hero}</span>
          </div>

          <div className="sv-cat-hero-stats">
            {[
              { val: c.products.length, label: "Références" },
              { val: "H & F",           label: "Usage" },
              { val: "Canada",          label: "Origine" },
              { val: "Sénégal",         label: "Marché" },
            ].map((s, i) => (
              <React.Fragment key={i}>
                {i > 0 && <div className="sv-cat-stat-divider" />}
                <div className="sv-cat-stat">
                  <span className="sv-display sv-cat-stat-val" style={{ color: c.accent }}>{s.val}</span>
                  <span className="sv-eyebrow">{s.label}</span>
                </div>
              </React.Fragment>
            ))}
          </div>

          <p className="sv-italic sv-cat-hero-desc">{c.description}</p>
        </div>
      </header>

      {/* ═══ ENGAGEMENTS — bande TrueKind ═══ */}
      <div className="sv-tk-pillars">
        {[
          { label: "Sélection Canada",    sub: "Chaque produit sourcé avec exigence" },
          { label: "100% Certifié",       sub: "Testé, validé, sans compromis" },
          { label: "Pour Homme & Femme",  sub: "Une seule formule, deux peaux" },
          { label: "Livraison Sénégal",   sub: "Expédition rapide partout au pays" },
        ].map((p, i) => (
          <div key={i} className="sv-tk-pillar">
            <span className="sv-tk-pillar-icon" style={{ color: c.accent }}>✦</span>
            <strong className="sv-display sv-tk-pillar-label">{p.label}</strong>
            <span className="sv-italic sv-soft sv-tk-pillar-sub">{p.sub}</span>
          </div>
        ))}
      </div>

      {/* ═══ TOOLBAR ═══ */}
      <div className="sv-cat-toolbar-tk">
        <div className="sv-cat-pills">
          {["Tous", "Nouveautés", "Best-sellers", "Rituel jour", "Rituel nuit"].map(l => (
            <span key={l} className={`sv-cat-pill ${l === "Tous" ? "active" : ""}`}
              style={l === "Tous" ? { borderColor: c.accent, color: c.accent } : {}}>{l}</span>
          ))}
        </div>
        <div className="sv-cat-sort">
          <label className="sv-italic sv-soft">Trier : </label>
          <select value={sortBy} onChange={e => setSortBy(e.target.value)}>
            <option value="featured">Sélection</option>
            <option value="price-asc">Prix croissant</option>
            <option value="price-desc">Prix décroissant</option>
          </select>
        </div>
      </div>

      {/* ═══ GRILLE PRODUITS ═══ */}
      <ul className="sv-tk-grid">
        {sorted.map((p, idx) => (
          <motion.li
            key={p.id}
            className="sv-tk-card"
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.55, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
            onMouseEnter={() => setHovered(p.id)}
            onMouseLeave={() => setHovered(null)}
          >
            <div className="sv-tk-card-img" style={{
              background: `linear-gradient(170deg, ${c.accentSoft}45 0%, ${mood.bg} 100%)`
            }}>
              {p.badge && <span className="sv-tk-badge" style={{ background: c.accent }}>{p.badge}</span>}
              <div className="sv-tk-card-num sv-eyebrow" style={{ color: c.accent }}>
                N° {String(idx + 1).padStart(2, "0")}
              </div>
              <BottleSilhouette
                variant={variantFor(p.id)}
                accent={c.accent}
                soft={c.accentSoft}
                label={p.name.split(" ")[0].toUpperCase()}
              />
              <div className={`sv-tk-card-overlay ${hovered === p.id ? "visible" : ""}`}>
                <button className="sv-tk-overlay-btn" onClick={() => setQuickView(p)}>
                  Aperçu rapide
                </button>
              </div>
            </div>

            <div className="sv-tk-card-meta">
              {/* Titre mixte : Big Shoulders + Cormorant */}
              <h3 className="sv-tk-card-name">
                <span className="sv-display" style={{ color: "#0A0A0A", fontSize: "1em" }}>
                  {p.name.split(" ").slice(0, 2).join(" ").toUpperCase()}
                </span>
                {p.name.split(" ").length > 2 && (
                  <span className="sv-italic" style={{ color: "#7a6a6a", fontSize: "0.88em", display: "block", marginTop: 2 }}>
                    {p.name.split(" ").slice(2).join(" ")}
                  </span>
                )}
              </h3>
              <p className="sv-italic sv-soft sv-tk-card-sub">{p.subtitle}</p>
              <div className="sv-tk-card-foot">
                <span className="sv-display sv-tk-price" style={{ color: c.accent }}>
                  {fmtPrice(p.price)}
                </span>
                <button
                  className={`sv-tk-add-btn ${added === p.id ? "added" : ""}`}
                  style={{
                    borderColor: c.accent,
                    color:       added === p.id ? "#fff" : c.accent,
                    background:  added === p.id ? c.accent : "transparent"
                  }}
                  onClick={() => handleAdd(p)}
                >
                  {added === p.id ? "✓ Ajouté" : "+ Panier"}
                </button>
              </div>
            </div>
          </motion.li>
        ))}
      </ul>

      {/* ═══ BLOC ÉDITORIAL ALTERNÉ ═══ */}
      <div className="sv-tk-editorial">
        <div className="sv-tk-edit-text">
          <p className="sv-eyebrow sv-italic" style={{ color: c.accent }}>— Le mot du laboratoire —</p>
          <h2 className="sv-tk-edit-title">
            <span className="sv-display" style={{ color: "#0A0A0A" }}>UN GESTE PAR JOUR,</span>
            <br />
            <span className="sv-italic sv-tk-edit-em" style={{ color: "#7a6a6a" }}>une peau</span>
            <span className="sv-display" style={{ color: c.accent }}> TRANSFORMÉE.</span>
          </h2>
          <p className="sv-italic sv-tk-edit-body">
            La collection <strong>{c.name}</strong> se construit autour d'actifs maîtres dosés à concentration clinique.
            Chaque texture est étudiée pour s'adapter à toutes les peaux — masculines comme féminines.
            Sélectionné au Canada, disponible au Sénégal.
          </p>
          <ul className="sv-tk-edit-list">
            {["Sans parfum de synthèse", "Testé sous contrôle dermatologique", "Sélectionné au Canada", "Livré au Sénégal"].map(item => (
              <li key={item}><span style={{ color: c.accent }}>·</span> {item}</li>
            ))}
          </ul>
        </div>
        <div className="sv-tk-edit-visual" style={{
          background: `radial-gradient(ellipse at 50% 60%, ${c.accent}28 0%, ${mood.bg} 70%)`
        }}>
          <BottleSilhouette variant={variantFor(c.id + "_feat")} accent={c.accent} soft={c.accentSoft} />
          <div className="sv-tk-edit-tag sv-italic" style={{ color: c.accent }}>{c.tagline}</div>
        </div>
      </div>

      {/* ═══ MODAL APERÇU ═══ */}
      <AnimatePresence>
        {quickView && (
          <motion.div className="sv-modal" onClick={() => setQuickView(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
          >
            <motion.div className="sv-modal-panel sv-modal-panel-tk"
              onClick={e => e.stopPropagation()}
              initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
              <button className="sv-close" onClick={() => setQuickView(null)}>×</button>
              <div className="sv-modal-grid">
                <div className="sv-modal-visual" style={{
                  background: `radial-gradient(circle at 50% 60%, ${c.accent}44, transparent 70%)`
                }}>
                  <BottleSilhouette variant={variantFor(quickView.id)} accent={c.accent} soft={c.accentSoft} />
                </div>
                <div className="sv-modal-text">
                  <p className="sv-eyebrow sv-italic" style={{ color: c.accent }}>{c.name}</p>
                  <h2 className="sv-tk-modal-title">
                    <span className="sv-display" style={{ color: "#0A0A0A" }}>
                      {quickView.name.split(" ").slice(0,2).join(" ").toUpperCase()}
                    </span>
                    {quickView.name.split(" ").length > 2 && (
                      <span className="sv-italic" style={{ color: c.accent, display: "block" }}>
                        {quickView.name.split(" ").slice(2).join(" ")}
                      </span>
                    )}
                  </h2>
                  <p className="sv-italic sv-soft" style={{ fontSize: 15 }}>{quickView.subtitle}</p>
                  <p className="sv-italic" style={{ marginTop: 18, lineHeight: 1.75, color: "#4a3a3a", fontSize: 14 }}>
                    Une formulation dense, aérienne, qui fond instantanément sur la peau. Concentrée en
                    actifs précieux, pensée pour homme comme pour femme.
                    Sélectionnée au Canada, expédiée depuis Dakar.
                  </p>
                  <div className="sv-modal-price">
                    <span className="sv-display" style={{ fontSize: 26, color: c.accent }}>{fmtPrice(quickView.price)}</span>
                    <button className="sv-btn-outline"
                      style={{ borderColor: c.accent, color: c.accent }}
                      onClick={() => { handleAdd(quickView); setQuickView(null); }}>
                      Ajouter au panier
                    </button>
                  </div>
                  <ul className="sv-modal-list">
                    <li><span className="sv-eyebrow">CONTENU</span> <span className="sv-italic">{quickView.subtitle}</span></li>
                    <li><span className="sv-eyebrow">USAGE</span> <span className="sv-italic">Matin &amp; soir</span></li>
                    <li><span className="sv-eyebrow">PEAU</span> <span className="sv-italic">Tous types de peau</span></li>
                    <li><span className="sv-eyebrow">ORIGINE</span> <span className="sv-italic">Canada · Sénégal</span></li>
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CategoryHop currentId={category} setRoute={setRoute} />
    </div>
  );
}

function CategoryHop({ currentId, setRoute }) {
  const ids  = ["collagenes", "lait", "gels", "parfums", "makeup"];
  const idx  = ids.indexOf(currentId);
  const next = ids[(idx + 1) % ids.length];
  const prev = ids[(idx - 1 + ids.length) % ids.length];
  const cats = window.SKINVITALYS_DATA.categories;

  return (
    <div className="sv-cat-hop">
      <button onClick={() => setRoute({ page: "catalog", category: prev })} className="sv-cat-hop-side">
        <span className="sv-italic sv-soft">← Précédent</span>
        <span className="sv-display sv-cat-hop-name" style={{ color: cats[prev].accent }}>
          {cats[prev].name.toUpperCase()}
        </span>
      </button>
      <div className="sv-cat-hop-mid">
        <span className="sv-italic sv-soft">{idx + 1} / {ids.length}</span>
      </div>
      <button onClick={() => setRoute({ page: "catalog", category: next })} className="sv-cat-hop-side right">
        <span className="sv-italic sv-soft">Suivant →</span>
        <span className="sv-display sv-cat-hop-name" style={{ color: cats[next].accent }}>
          {cats[next].name.toUpperCase()}
        </span>
      </button>
    </div>
  );
}

window.Catalog = Catalog;
