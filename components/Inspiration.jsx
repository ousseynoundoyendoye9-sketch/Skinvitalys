// Inspiration — style TrueKind : alternance fond clair, grands titres mixtes, brand Sénégal
// + Footer mis à jour

function Inspiration() {
  const blocks = [
    {
      eyebrow: "Notre Manifeste",
      titleDisplay: "UNE NOUVELLE",
      titleItalic: "philosophie",
      titleDisplay2: "DU SOIN.",
      body: "SkinVitalys est née d'une conviction simple : le soin n'a pas de genre. Chaque formule est pensée pour s'adapter — à la peau qui rase, à celle qui se maquille, à celle qui vit, simplement. Sélectionnés au Canada, nos produits sont disponibles au Sénégal pour une clientèle exigeante.",
      align: "left",
      bg: "#F5F0EE",
      textColor: "#0A0A0A",
      accentColor: "#C97D8C",
    },
    {
      eyebrow: "Nos Ingrédients",
      titleDisplay: "DES ACTIFS",
      titleItalic: "d'exception",
      titleDisplay2: "& RARES.",
      body: "Collagène marin pêché dans l'Atlantique nord, huile d'Argan pressée à froid au Maroc, vétiver d'Haïti distillé en petites quantités. Chaque actif est sourcé pour sa puissance — et son histoire.",
      align: "right",
      bg: "#EDE5E1",
      textColor: "#0A0A0A",
      accentColor: "#C9A86A",
    },
    {
      eyebrow: "Le Geste",
      titleDisplay: "LE TEMPS",
      titleItalic: "comme",
      titleDisplay2: "INGRÉDIENT.",
      body: "Nos rituels ne se hâtent pas. Trois minutes par jour suffisent — à condition qu'elles soient pleinement habitées. Le soin n'est pas un acte fonctionnel : c'est un retour à soi. Une parenthèse de luxe au quotidien.",
      align: "left",
      bg: "#F5F0EE",
      textColor: "#0A0A0A",
      accentColor: "#5B7A9A",
    },
    {
      eyebrow: "La Mixité",
      titleDisplay: "POUR HOMME.",
      titleItalic: "pour femme.",
      titleDisplay2: "POUR TOUS.",
      body: "Nos formules sont neutres en parfum, équilibrées en texture, calibrées en pH. Pas de version « pour lui », pas de version « pour elle » — une seule version, juste, partagée. Disponibles au Sénégal.",
      align: "right",
      bg: "#1a1a1a",
      textColor: "#F5F0EE",
      accentColor: "#E8A4B0",
    }
  ];

  return (
    <section className="sv-insp" data-screen-label="Inspiration">

      {/* ═══ INTRO ═══ */}
      <motion.div
        className="sv-insp-intro"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="sv-eyebrow sv-italic">— Notre univers —</p>
        {/* Titre mixte premium */}
        <h1 className="sv-insp-title-mix">
          <span className="sv-display" style={{ color: "#F5F0EE" }}>LA BEAUTÉ,</span>
          <br />
          <span className="sv-italic" style={{ color: "#C97D8C", fontFamily: "'Cormorant Garamond', serif", fontSize: "0.75em" }}>
            une présence.
          </span>
        </h1>
        <p className="sv-italic sv-insp-lead">
          Quatre principes guident chacune de nos formulations.
          Quatre façons de penser un soin qui prend soin — depuis le Canada jusqu'au Sénégal.
        </p>
      </motion.div>

      {/* ═══ BLOCS ALTERNÉS — style TrueKind ═══ */}
      {blocks.map((b, i) => (
        <motion.div
          key={i}
          className={`sv-tk-insp-block ${b.align}`}
          style={{ background: b.bg, color: b.textColor }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          {/* Texte */}
          <div className="sv-tk-insp-text">
            <p className="sv-eyebrow sv-italic" style={{ color: b.accentColor }}>— {b.eyebrow} —</p>

            {/* Titre mixte 2 polices + 2 couleurs */}
            <h2 className="sv-tk-insp-title">
              <span className="sv-display" style={{ color: b.textColor, display: "block" }}>
                {b.titleDisplay}
              </span>
              <span className="sv-italic" style={{
                color: b.accentColor, display: "block",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "0.82em", lineHeight: 1
              }}>
                {b.titleItalic}
              </span>
              <span className="sv-display" style={{ color: b.accentColor, display: "block" }}>
                {b.titleDisplay2}
              </span>
            </h2>

            <p className="sv-italic sv-tk-insp-body" style={{ color: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.75)" : "#5a4f4c" }}>
              {b.body}
            </p>
            <div className="sv-tk-insp-num sv-display" style={{ color: b.accentColor + "33" }}>
              0{i + 1}
            </div>
          </div>

          {/* Image / placeholder */}
          <div className="sv-tk-insp-visual">
            <div className="sv-placeholder-frame" style={{
              borderColor: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.2)" : "rgba(10,10,10,0.12)"
            }}>
              <div className="sv-placeholder-stripes" style={{
                background: b.textColor === "#F5F0EE"
                  ? "repeating-linear-gradient(45deg, rgba(245,240,238,0.04) 0 12px, rgba(245,240,238,0.08) 12px 24px)"
                  : "repeating-linear-gradient(45deg, rgba(10,10,10,0.04) 0 12px, rgba(10,10,10,0.08) 12px 24px)"
              }} />
              <p className="sv-placeholder-label" style={{
                color: b.textColor === "#F5F0EE" ? "rgba(245,240,238,0.6)" : "rgba(10,10,10,0.45)"
              }}>
                [ {b.eyebrow.toUpperCase()} — PHOTO ÉDITORIALE ]
              </p>
            </div>
          </div>
        </motion.div>
      ))}

      {/* ═══ SECTION CANADA × SÉNÉGAL ═══ */}
      <div className="sv-tk-origin">
        <div className="sv-tk-origin-inner">
          <p className="sv-eyebrow sv-italic" style={{ color: "#C97D8C" }}>— Provenance & Marché —</p>
          <h2 className="sv-tk-origin-title">
            <span className="sv-display" style={{ color: "#F5F0EE" }}>CANADA</span>
            <span className="sv-italic" style={{ color: "#C97D8C", fontFamily: "'Cormorant Garamond', serif" }}> rencontre </span>
            <span className="sv-display" style={{ color: "#E8A4B0" }}>SÉNÉGAL.</span>
          </h2>
          <p className="sv-italic" style={{ color: "rgba(245,240,238,0.7)", maxWidth: 560, margin: "24px auto 0", lineHeight: 1.8 }}>
            Chaque produit SkinVitalys est soigneusement sélectionné au Canada pour sa formulation premium
            et son efficacité prouvée. Il est ensuite acheminé et commercialisé au Sénégal, pour une clientèle
            qui exige le meilleur — sans compromis sur la qualité.
          </p>
          <div className="sv-tk-origin-flags">
            <div className="sv-tk-flag">
              <span className="sv-display" style={{ color: "#C9A86A" }}>🇨🇦</span>
              <span className="sv-eyebrow">Sourcing Canada</span>
            </div>
            <div className="sv-tk-flag-arrow sv-display" style={{ color: "#C97D8C" }}>→</div>
            <div className="sv-tk-flag">
              <span className="sv-display" style={{ color: "#C9A86A" }}>🇸🇳</span>
              <span className="sv-eyebrow">Marché Sénégal</span>
            </div>
          </div>
        </div>
      </div>

      {/* ═══ CITATION ═══ */}
      <div className="sv-insp-quote">
        <p className="sv-display sv-quote-mark">"</p>
        <blockquote className="sv-italic">
          La peau garde la mémoire de tout. Du soleil. Du vent.
          Du soin que l'on porte — ou que l'on oublie.
        </blockquote>
        <p className="sv-quote-attr sv-italic sv-soft">— Fondatrice, SkinVitalys</p>
      </div>
    </section>
  );
}

/* ═══════════════════ FOOTER ═══════════════════ */
function Footer({ setRoute }) {
  const items = [
    { id: "collagenes", label: "Collagènes" },
    { id: "lait",       label: "Lait de Corps" },
    { id: "gels",       label: "Gels de Douche" },
    { id: "parfums",    label: "Parfums & Déodorants" },
    { id: "huiles",     label: "Huiles & Cheveux" },
  ];

  return (
    <footer className="sv-footer" data-screen-label="Footer">
      <div className="sv-footer-top">
        <div className="sv-footer-brand">
          <h2 className="sv-display sv-footer-logo">
            SKIN<span className="sv-rose">VITALYS</span>
          </h2>
          <p className="sv-italic sv-soft sv-footer-tagline">
            Soin du Corps · Cheveux · Visage
          </p>
          <p className="sv-italic sv-rose-bold sv-footer-tagline" style={{ marginTop: 4 }}>
            Pour Homme &amp; Femme.
          </p>
          <p className="sv-italic" style={{ color: "rgba(245,240,238,0.4)", fontSize: 12, marginTop: 12 }}>
            Sélection Canada · Marché Sénégal
          </p>
        </div>

        <div className="sv-footer-cols">
          <div className="sv-footer-col">
            <h4 className="sv-eyebrow">COLLECTIONS</h4>
            <ul>
              {items.map(it => (
                <li key={it.id}>
                  <button onClick={() => setRoute({ page: "catalog", category: it.id })}>{it.label}</button>
                </li>
              ))}
            </ul>
          </div>
          <div className="sv-footer-col">
            <h4 className="sv-eyebrow">LA MAISON</h4>
            <ul>
              <li><button onClick={() => setRoute({ page: "inspiration" })}>Notre Philosophie</button></li>
              <li><button>Nos Engagements</button></li>
              <li><button>Sourcing Canada</button></li>
              <li><button>Presse</button></li>
            </ul>
          </div>
          <div className="sv-footer-col">
            <h4 className="sv-eyebrow">SERVICE CLIENT</h4>
            <ul>
              <li><button>Conseil personnalisé</button></li>
              <li><button>Livraison au Sénégal</button></li>
              <li><button>Retours & Échanges</button></li>
              <li><button>Nous contacter</button></li>
            </ul>
          </div>
        </div>

        <div className="sv-footer-news">
          <h4 className="sv-eyebrow">RESTONS LIÉS</h4>
          <p className="sv-italic sv-soft">
            Recevez nos nouveautés, rituels saisonniers et offres exclusives pour le Sénégal.
          </p>
          <form className="sv-news-form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="votre.adresse@email.com" />
            <button type="submit">→</button>
          </form>
          <div className="sv-socials">
            <span className="sv-italic sv-soft">Suivre : </span>
            <a>Instagram</a>
            <span className="sv-soft">·</span>
            <a>Facebook</a>
            <span className="sv-soft">·</span>
            <a>TikTok</a>
            <span className="sv-soft">·</span>
            <a>WhatsApp</a>
          </div>
        </div>
      </div>

      <div className="sv-footer-marquee">
        <div className="sv-footer-marquee-track sv-display">
          <span>SKINVITALYS</span><span className="sv-rose">·</span>
          <span>CANADA</span><span className="sv-rose">·</span>
          <span>SÉNÉGAL</span><span className="sv-rose">·</span>
          <span>SKINVITALYS</span><span className="sv-rose">·</span>
          <span>CANADA</span><span className="sv-rose">·</span>
          <span>SÉNÉGAL</span><span className="sv-rose">·</span>
        </div>
      </div>

      <div className="sv-footer-base">
        <p className="sv-italic sv-soft">© MMXXVI · SkinVitalys · Sélection Canada pour le Sénégal</p>
        <ul className="sv-footer-legal">
          <li><a>Mentions légales</a></li>
          <li><a>CGV</a></li>
          <li><a>Confidentialité</a></li>
          <li><a>Cookies</a></li>
        </ul>
        <p className="sv-italic sv-soft">Dakar, Sénégal</p>
      </div>
    </footer>
  );
}

window.Inspiration = Inspiration;
window.Footer = Footer;
