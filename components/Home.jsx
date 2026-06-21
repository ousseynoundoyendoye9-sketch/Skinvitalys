// Home page sections — hero, category index, philosophy

function Hero({ setRoute, heroHeadline, heroSub }) {
  const words = [
    { text: "ÉCLAT",     cls: "sv-display sv-hero-word sv-hero-word-display" },
    { text: "DOUCEUR",   cls: "sv-display sv-hero-word sv-hero-word-display" },
    { text: "Confiance", cls: "sv-hero-word sv-hero-word-script" }
  ];

  return (
    <section className="sv-hero" data-screen-label="Hero">
      {/* Layer 1 */}
      <div className="sv-hero-bg" />
      <div className="sv-hero-stars">
        {[...Array(40)].map((_, i) => (
          <span key={i} style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 90}%`,
            opacity: 0.1 + ((i * 17) % 50) / 100,
            animationDelay: `${i * 0.2}s`
          }} />
        ))}
      </div>

      {/* Layer 2 — mots animés en cascade */}
      <div className="sv-hero-words" aria-hidden="false">
        <h1 className="sv-hero-title-stack">
          {words.map((w, i) => (
            <motion.span
              key={w.text}
              className={w.cls}
              initial={{ opacity: 0, y: 60, filter: "blur(12px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 1.1, delay: 0.3 + i * 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {w.text}
            </motion.span>
          ))}
        </h1>
      </div>

      {/* Layer 3 — image personnages */}
      <motion.div
        className="sv-hero-img"
        style={{ backgroundImage: `url("assets/hero-cloud.png")` }}
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.6, ease: "easeOut" }}
      />
      <div className="sv-hero-vignette" />

      {/* Top meta */}
      <motion.div
        className="sv-hero-tags"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
      >
        <span>EST. 2026</span>
        <span className="sv-dot">•</span>
        <span>PARIS</span>
        <span className="sv-dot">•</span>
        <span>FRANCE</span>
      </motion.div>

      {/* Bottom-left CTA */}
      <motion.div
        className="sv-hero-cta-floating"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 1.1, ease: "easeOut" }}
      >
        <button className="sv-btn-outline" onClick={() => setRoute({ page: "catalog", category: "collagenes" })}>
          Découvrir la collection
        </button>
        <button className="sv-link-under" onClick={() => setRoute({ page: "inspiration" })}>
          Notre philosophie
        </button>
      </motion.div>

      {/* Bottom-right tagline pill */}
      <motion.div
        className="sv-hero-tagline-pill sv-glass"
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 1.3, ease: "easeOut" }}
      >
        <span className="sv-italic">{heroSub}</span>
      </motion.div>
    </section>
  );
}

function CategoryIndex({ setRoute, categories }) {
  const order = ["collagenes", "lait", "gels", "parfums", "huiles"];
  return (
    <section className="sv-cat-index" data-screen-label="Catégories">
      <div className="sv-section-head">
        <p className="sv-eyebrow sv-italic">— Quatre univers —</p>
        <h2 className="sv-display sv-section-title">LE RITUEL COMPLET</h2>
        <p className="sv-italic sv-section-lead">
          De l'éclat du visage à la lumière du cheveu — quatre collections, une même obsession du geste.
        </p>
      </div>

      <ul className="sv-cat-grid">
        {order.map((id, i) => {
          const c = categories[id];
          return (
            <motion.li
              key={id}
              className="sv-cat-card"
              onClick={() => setRoute({ page: "catalog", category: id })}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8, transition: { duration: 0.3 } }}
            >
              <div className="sv-cat-num">0{i + 1}</div>
              <div className="sv-cat-visual" style={{
                background: `radial-gradient(circle at 50% 60%, ${c.accent}55, transparent 70%)`
              }}>
                <BottleSilhouette
                  variant={["dropper", "jar", "bottle", "tube", "pump"][i]}
                  accent={c.accent}
                  soft={c.accentSoft} />
              </div>
              <div className="sv-cat-meta">
                <p className="sv-eyebrow sv-italic">Collection</p>
                <h3 className="sv-display sv-cat-name" style={{ color: c.accent }}>{c.name.toUpperCase()}</h3>
                <p className="sv-italic sv-soft">{c.tagline}</p>
                <span className="sv-cat-arrow">→</span>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </section>
  );
}

function PhilosophyStrip() {
  return (
    <section className="sv-philo" data-screen-label="Philosophie">
      <div className="sv-philo-grid">
        <div className="sv-philo-pre">
          <p className="sv-eyebrow sv-italic">— Manifeste —</p>
        </div>
        <h2 className="sv-display sv-philo-title">
          UN SOIN<br />SANS GENRE,<br />
          <span className="sv-rose">AVEC ÂME.</span>
        </h2>
        <p className="sv-italic sv-philo-text">
          Nous croyons que la peau ne se classe pas. Qu'elle ne se range ni dans une case,
          ni dans un rayon. Chaque formulation SkinVitalys est pensée pour l'humain — homme
          ou femme — pour son grain, sa texture, son histoire.
        </p>
      </div>

      <div className="sv-philo-pillars">
        {[
          { n: "01", t: "FORMULÉ EN FRANCE", s: "Laboratoires de Provence — concentrations cliniques." },
          { n: "02", t: "MIXTE PAR DESIGN", s: "Une seule formule, deux peaux, un même rituel." },
          { n: "03", t: "INGRÉDIENTS RARES", s: "Collagène marin, huiles d'Argan, vétiver d'Haïti." },
          { n: "04", t: "GESTE LENT", s: "Le soin est un temps. Nous le respectons." }
        ].map((p) => (
          <div key={p.n} className="sv-pillar">
            <span className="sv-pillar-num">{p.n}</span>
            <h4 className="sv-display">{p.t}</h4>
            <p className="sv-italic sv-soft">{p.s}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

window.Hero = Hero;
window.CategoryIndex = CategoryIndex;
window.PhilosophyStrip = PhilosophyStrip;
