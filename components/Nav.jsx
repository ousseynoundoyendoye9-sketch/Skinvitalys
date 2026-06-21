// Top navigation bar + cart drawer + side menu
const { useState, useEffect } = React;

function Nav({ route, setRoute, cart, setCart, scrolled }) {
  const [cartOpen, setCartOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const items = [
    { id: "collagenes", label: "Collagènes" },
    { id: "lait", label: "Lait de Corps" },
    { id: "gels", label: "Gels de Douche" },
    { id: "parfums", label: "Parfums & Déodorants" },
    { id: "huiles", label: "Huiles & Cheveux" }
  ];

  const cartCount = cart.reduce((a, b) => a + b.qty, 0);
  const cartTotal = cart.reduce((a, b) => a + b.qty * b.price, 0);

  const removeFromCart = (id) => {
    setCart((c) => c.filter((x) => x.id !== id));
  };
  const updateQty = (id, delta) => {
    setCart((c) =>
      c
        .map((x) => (x.id === id ? { ...x, qty: Math.max(0, x.qty + delta) } : x))
        .filter((x) => x.qty > 0)
    );
  };

  return (
    <>
      <nav className="sv-nav sv-nav-floating">
        <div className="sv-nav-inner">
          <button className="sv-icon-btn sv-glass sv-glass-round" aria-label="Menu" onClick={() => setMenuOpen(true)}>
            <svg width="18" height="12" viewBox="0 0 22 14" fill="none">
              <line x1="0" y1="2" x2="22" y2="2" stroke="currentColor" strokeWidth="1.2" />
              <line x1="0" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </button>

          <ul className="sv-nav-menu">
            {items.map((it) => (
              <li key={it.id}>
                <button
                  onClick={() => setRoute({ page: "catalog", category: it.id })}
                  className={`sv-nav-link sv-glass sv-glass-pill ${route.category === it.id ? "active" : ""}`}>
                  {it.label}
                </button>
              </li>
            ))}
          </ul>

          <div className="sv-nav-icons">
            <button className="sv-icon-btn sv-glass sv-glass-round" aria-label="Recherche">
              <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.2" />
                <line x1="12.5" y1="12.5" x2="17" y2="17" stroke="currentColor" strokeWidth="1.2" />
              </svg>
            </button>
            <button className="sv-icon-btn sv-glass sv-glass-round" aria-label="Compte">
              <svg width="13" height="15" viewBox="0 0 16 18" fill="none">
                <circle cx="8" cy="5" r="4" stroke="currentColor" strokeWidth="1.2" />
                <path d="M1 17 C1 12 5 10 8 10 C11 10 15 12 15 17" stroke="currentColor" strokeWidth="1.2" fill="none" />
              </svg>
            </button>
            <button className="sv-icon-btn sv-glass sv-glass-round sv-cart-btn" aria-label="Panier" onClick={() => setCartOpen(true)}>
              <svg width="15" height="15" viewBox="0 0 18 18" fill="none">
                <path d="M2 5 L4 5 L6 13 L15 13 L17 7 L5 7" stroke="currentColor" strokeWidth="1.2" fill="none" />
                <circle cx="7" cy="16" r="1" fill="currentColor" />
                <circle cx="13" cy="16" r="1" fill="currentColor" />
              </svg>
              {cartCount > 0 && <span className="sv-cart-pill">{cartCount}</span>}
            </button>

            <button className="sv-logo-mark" onClick={() => setRoute({ page: "home" })}>
              <span className="sv-logo-text">
                <span style={{ color: "#F5F0EE" }}>SKIN</span>
                <span className="sv-rose">VITALYS</span>
              </span>
              <span className="sv-logo-tagline">Pour Homme &amp; Femme</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Side menu */}
      <div className={`sv-side-menu ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
        <div className="sv-side-menu-panel" onClick={(e) => e.stopPropagation()}>
          <button className="sv-close" onClick={() => setMenuOpen(false)} aria-label="Fermer">×</button>
          <p className="sv-side-eyebrow">L'univers SkinVitalys</p>
          <ul className="sv-side-list">
            <li><button onClick={() => { setRoute({ page: "home" }); setMenuOpen(false); }}>Accueil</button></li>
            {items.map((it) => (
              <li key={it.id}>
                <button onClick={() => { setRoute({ page: "catalog", category: it.id }); setMenuOpen(false); }}>
                  {it.label}
                </button>
              </li>
            ))}
            <li><button onClick={() => { setRoute({ page: "inspiration" }); setMenuOpen(false); }}>Philosophie</button></li>
          </ul>
          <div className="sv-side-foot">
            <p className="sv-italic sv-soft">
              "La beauté n'est pas un masque. C'est une présence."
            </p>
          </div>
        </div>
      </div>

      {/* Cart drawer */}
      <div className={`sv-cart-drawer ${cartOpen ? "open" : ""}`} onClick={() => setCartOpen(false)}>
        <div className="sv-cart-panel" onClick={(e) => e.stopPropagation()}>
          <div className="sv-cart-head">
            <h3 className="sv-display">VOTRE PANIER</h3>
            <button className="sv-close" onClick={() => setCartOpen(false)}>×</button>
          </div>
          {cart.length === 0 ? (
            <div className="sv-cart-empty">
              <p className="sv-italic sv-soft">Votre panier est vide.</p>
              <p className="sv-italic sv-soft" style={{ marginTop: 6, fontSize: 13 }}>
                Laissez-vous guider vers nos rituels.
              </p>
              <button className="sv-btn-outline" style={{ marginTop: 28 }}
                onClick={() => { setCartOpen(false); setRoute({ page: "catalog", category: "collagenes" }); }}>
                Découvrir la collection
              </button>
            </div>
          ) : (
            <>
              <ul className="sv-cart-list">
                {cart.map((item) => (
                  <li key={item.id}>
                    <div className="sv-cart-thumb" style={{ background: `linear-gradient(135deg, ${item.accent}33, ${item.accent}11)` }}>
                      <BottleSilhouette variant={variantFor(item.id)} accent={item.accent} soft={item.accent} />
                    </div>
                    <div className="sv-cart-meta">
                      <p className="sv-cart-name">{item.name}</p>
                      <p className="sv-italic sv-soft" style={{ fontSize: 13 }}>{item.subtitle}</p>
                      <div className="sv-qty">
                        <button onClick={() => updateQty(item.id, -1)}>−</button>
                        <span>{item.qty}</span>
                        <button onClick={() => updateQty(item.id, 1)}>+</button>
                        <button className="sv-remove" onClick={() => removeFromCart(item.id)}>Retirer</button>
                      </div>
                    </div>
                    <div className="sv-cart-price">{(item.price * item.qty).toFixed(0)}€</div>
                  </li>
                ))}
              </ul>
              <div className="sv-cart-foot">
                <div className="sv-cart-row">
                  <span className="sv-italic sv-soft">Sous-total</span>
                  <span className="sv-rose-bold">{cartTotal.toFixed(0)}€</span>
                </div>
                <div className="sv-cart-row">
                  <span className="sv-italic sv-soft">Livraison</span>
                  <span className="sv-soft">{cartTotal >= 80 ? "Offerte" : "8€"}</span>
                </div>
                <div className="sv-cart-total">
                  <span>TOTAL</span>
                  <span>{(cartTotal + (cartTotal >= 80 ? 0 : 8)).toFixed(0)}€</span>
                </div>
                <button className="sv-btn-solid">Procéder au paiement</button>
                <p className="sv-italic sv-soft" style={{ fontSize: 12, textAlign: "center", marginTop: 14 }}>
                  Échantillons précieux glissés dans chaque commande
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  );
}

window.Nav = Nav;
