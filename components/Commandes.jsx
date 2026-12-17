// ═══════════════════════════════════════════════════════════════
//  TABLEAU DE BORD — réservé à la boutique
//  Accessible par le menu latéral, protégé par mot de passe.
//  Le mot de passe n'est jamais dans cette page : il est vérifié par
//  la fonction serveur, seule à le connaître.
// ═══════════════════════════════════════════════════════════════

function cdPrix(n) {
  return Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " ") + " FCFA";
}

function cdMemeJour(iso, jour) {
  const d = new Date(iso);
  return (
    d.getFullYear() === jour.getFullYear() &&
    d.getMonth() === jour.getMonth() &&
    d.getDate() === jour.getDate()
  );
}

function cdHeure(iso) {
  const d = new Date(iso);
  if (isNaN(d)) return "—";
  return d.toLocaleString("fr-FR", {
    day: "2-digit", month: "2-digit",
    hour: "2-digit", minute: "2-digit",
  });
}

function Commandes() {
  const [motDePasse, setMotDePasse] = React.useState("");
  const [connecte, setConnecte] = React.useState(false);
  const [commandes, setCommandes] = React.useState([]);
  const [chargement, setChargement] = React.useState(false);
  const [erreur, setErreur] = React.useState("");
  const [note, setNote] = React.useState("");
  const [filtre, setFiltre] = React.useState("jour");

  // Changement de mot de passe — le nouveau n'est connu que de la boutique
  const [ouvrirMdp, setOuvrirMdp] = React.useState(false);
  const [nouveau, setNouveau] = React.useState("");
  const [confirmation, setConfirmation] = React.useState("");
  const [msgMdp, setMsgMdp] = React.useState("");
  const [envoiMdp, setEnvoiMdp] = React.useState(false);

  const changerMotDePasse = async (e) => {
    e.preventDefault();
    setMsgMdp("");

    if (nouveau.length < 6) {
      setMsgMdp("Le nouveau mot de passe doit faire au moins 6 caractères.");
      return;
    }
    if (nouveau !== confirmation) {
      setMsgMdp("Les deux saisies ne correspondent pas.");
      return;
    }

    setEnvoiMdp(true);
    try {
      const r = await fetch("/.netlify/functions/motdepasse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ actuel: motDePasse, nouveau }),
      });
      const data = await r.json();
      if (!r.ok) {
        setMsgMdp(data.erreur || "Le changement a échoué.");
      } else {
        setMsgMdp("Mot de passe modifié. Notez-le : il n'est récupérable nulle part.");
        setMotDePasse(nouveau);   // la session reste ouverte
        setNouveau("");
        setConfirmation("");
      }
    } catch (err) {
      setMsgMdp("Service injoignable.");
    }
    setEnvoiMdp(false);
  };

  // Un client a oublié son mot de passe : la boutique supprime son compte
  // et il en recrée un avec le même numéro. Ses commandes sont gardées.
  const [ouvrirClient, setOuvrirClient] = React.useState(false);
  const [telClient, setTelClient] = React.useState("");
  const [msgClient, setMsgClient] = React.useState("");
  const [envoiClient, setEnvoiClient] = React.useState(false);

  const libererClient = async (e) => {
    e.preventDefault();
    setMsgClient("");
    setEnvoiClient(true);
    try {
      const { ok, data } = await appelComptes({ action: "liberer", tel: telClient, boutique: motDePasse });
      setMsgClient(ok
        ? "Compte supprimé. Le client peut en recréer un avec ce numéro."
        : data.erreur || "La suppression a échoué.");
      if (ok) setTelClient("");
    } catch (err) {
      setMsgClient("Service injoignable.");
    }
    setEnvoiClient(false);
  };

  // Mot de passe oublié — autorisé par le nom de sécurité de la boutique
  const [ouvrirOubli, setOuvrirOubli] = React.useState(false);
  const [phrase, setPhrase] = React.useState("");
  const [msgOubli, setMsgOubli] = React.useState("");
  const [envoiOubli, setEnvoiOubli] = React.useState(false);

  const reinitialiser = async (e) => {
    e.preventDefault();
    setMsgOubli("");

    if (!phrase.trim()) {
      setMsgOubli("Entrez le nom de sécurité.");
      return;
    }
    if (nouveau.length < 6) {
      setMsgOubli("Le nouveau mot de passe doit faire au moins 6 caractères.");
      return;
    }
    if (nouveau !== confirmation) {
      setMsgOubli("Les deux saisies ne correspondent pas.");
      return;
    }

    setEnvoiOubli(true);
    try {
      const r = await fetch("/.netlify/functions/reinitialiser", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phrase, nouveau }),
      });
      const data = await r.json();
      if (!r.ok) {
        setMsgOubli(data.erreur || "La réinitialisation a échoué.");
      } else {
        setMsgOubli("Mot de passe modifié. Entrez-le ci-dessus pour vous connecter.");
        setMotDePasse("");
        setPhrase("");
        setNouveau("");
        setConfirmation("");
      }
    } catch (err) {
      setMsgOubli("Service injoignable.");
    }
    setEnvoiOubli(false);
  };

  const charger = React.useCallback(async (mdp) => {
    setChargement(true);
    setErreur("");
    try {
      const r = await fetch("/.netlify/functions/commandes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ motDePasse: mdp }),
      });
      const data = await r.json();
      if (!r.ok) {
        setErreur(data.erreur || "Accès refusé.");
        setConnecte(false);
      } else {
        setCommandes(data.commandes || []);
        setNote(data.note || "");
        setConnecte(true);
        // Le mot de passe reste en mémoire le temps de la session
        // uniquement : rien n'est écrit sur l'appareil.
      }
    } catch (e) {
      setErreur(
        "Impossible de joindre le service. Cette page ne fonctionne " +
        "qu'une fois le site en ligne, pas en local."
      );
    }
    setChargement(false);
  }, []);

  const aujourdhui = new Date();
  const visibles =
    filtre === "jour"
      ? commandes.filter((c) => cdMemeJour(c.date, aujourdhui))
      : commandes;

  const total = visibles.reduce((a, c) => a + c.total, 0);

  // ── Écran de connexion ─────────────────────────────────────────
  if (!connecte) {
    return (
      <section className="cd-page">
        <div className="cd-connexion">
          <p className="cd-eyebrow">Espace boutique</p>
          <h1 className="cd-titre sv-display">MES COMMANDES</h1>
          <p className="sv-italic sv-soft cd-sous">
            Cet espace est réservé à SkinVitalis.
          </p>

          <form
            onSubmit={(e) => { e.preventDefault(); charger(motDePasse); }}
            className="cd-form"
          >
            <input
              className="sv-champ"
              type="password"
              placeholder="Mot de passe"
              value={motDePasse}
              onChange={(e) => setMotDePasse(e.target.value)}
              autoFocus
            />
            <button className="sv-btn-solid" type="submit" disabled={chargement}>
              {chargement ? "Vérification…" : "Entrer"}
            </button>
          </form>

          {erreur && <p className="sv-erreur cd-erreur">{erreur}</p>}

          {/* ── Mot de passe oublié ─────────────────────────────────── */}
          <div className="cd-securite">
            <button
              className="cd-securite-titre"
              onClick={() => { setOuvrirOubli(!ouvrirOubli); setMsgOubli(""); }}
            >
              {ouvrirOubli ? "▾" : "▸"} Mot de passe oublié
            </button>

            {ouvrirOubli && (
              <form className="cd-securite-form" onSubmit={reinitialiser}>
                <p className="sv-italic sv-soft cd-securite-aide">
                  Entrez le nom de sécurité de la boutique, puis choisissez
                  un nouveau mot de passe.
                </p>

                <input
                  className="sv-champ"
                  type="password"
                  placeholder="Nom de sécurité"
                  value={phrase}
                  onChange={(e) => setPhrase(e.target.value)}
                  autoComplete="off"
                />
                <input
                  className="sv-champ"
                  type="password"
                  placeholder="Nouveau mot de passe (6 caractères minimum)"
                  value={nouveau}
                  onChange={(e) => setNouveau(e.target.value)}
                  autoComplete="new-password"
                />
                <input
                  className="sv-champ"
                  type="password"
                  placeholder="Confirmez le nouveau mot de passe"
                  value={confirmation}
                  onChange={(e) => setConfirmation(e.target.value)}
                  autoComplete="new-password"
                />

                <button className="sv-btn-solid" type="submit" disabled={envoiOubli}>
                  {envoiOubli ? "Enregistrement…" : "Changer le mot de passe"}
                </button>

                {msgOubli && <p className="cd-securite-msg">{msgOubli}</p>}
              </form>
            )}
          </div>
        </div>
      </section>
    );
  }

  // ── Tableau de bord ────────────────────────────────────────────
  return (
    <section className="cd-page">
      <div className="cd-entete">
        <div>
          <p className="cd-eyebrow">Espace boutique</p>
          <h1 className="cd-titre sv-display">MES COMMANDES</h1>
        </div>
        <button
          className="sv-btn-outline cd-rafraichir"
          onClick={() => charger(motDePasse)}
          disabled={chargement}
        >
          {chargement ? "…" : "Actualiser"}
        </button>
      </div>

      <div className="cd-chiffres">
        <div className="cd-chiffre">
          <span className="cd-chiffre-val sv-display">{visibles.length}</span>
          <span className="cd-chiffre-lib">
            {filtre === "jour" ? "commandes aujourd'hui" : "commandes au total"}
          </span>
        </div>
        <div className="cd-chiffre">
          <span className="cd-chiffre-val sv-display">{cdPrix(total)}</span>
          <span className="cd-chiffre-lib">montant</span>
        </div>
      </div>

      <div className="cd-filtres">
        <button
          className={`cd-filtre ${filtre === "jour" ? "actif" : ""}`}
          onClick={() => setFiltre("jour")}
        >
          Aujourd'hui
        </button>
        <button
          className={`cd-filtre ${filtre === "tout" ? "actif" : ""}`}
          onClick={() => setFiltre("tout")}
        >
          Toutes ({commandes.length})
        </button>
      </div>

      {note && <p className="sv-italic sv-soft cd-note">{note}</p>}

      {visibles.length === 0 ? (
        <p className="sv-italic sv-soft cd-vide">
          {filtre === "jour"
            ? "Aucune commande aujourd'hui."
            : "Aucune commande enregistrée pour l'instant."}
        </p>
      ) : (
        <ul className="cd-liste">
          {visibles.map((c, i) => (
            <li key={c.numero + i} className="cd-carte">
              <div className="cd-carte-haut">
                <span className="cd-num">{c.numero}</span>
                <span className="cd-date">{cdHeure(c.date)}</span>
              </div>

              <p className="cd-client">{c.client}</p>
              <p className="cd-articles">{c.articles}</p>

              <div className="cd-carte-bas">
                <span className="cd-total">{cdPrix(c.total)}</span>
                <span className="cd-mode">{c.paiement}</span>
              </div>

              <div className="cd-contact">
                <a
                  className="cd-tel"
                  href={`https://wa.me/${c.telephone.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {c.telephone}
                </a>
                <span className="cd-adresse">{c.adresse}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {/* ── Client au mot de passe oublié ────────────────────────── */}
      <div className="cd-securite">
        <button className="cd-securite-titre" onClick={() => { setOuvrirClient(!ouvrirClient); setMsgClient(""); }}>
          {ouvrirClient ? "▾" : "▸"} Un client a oublié son mot de passe
        </button>

        {ouvrirClient && (
          <form className="cd-securite-form" onSubmit={libererClient}>
            <p className="sv-italic sv-soft cd-securite-aide">
              Entrez le numéro du client. Son compte est supprimé, puis il en
              recrée un avec le même numéro. Ses commandes passées restent ici.
            </p>
            <input
              className="sv-champ"
              type="tel"
              inputMode="tel"
              placeholder="Numéro du client"
              value={telClient}
              onChange={(e) => setTelClient(e.target.value)}
            />
            <button className="sv-btn-solid" type="submit" disabled={envoiClient || !telClient.trim()}>
              {envoiClient ? "Suppression…" : "Supprimer ce compte"}
            </button>
            {msgClient && <p className="cd-securite-msg">{msgClient}</p>}
          </form>
        )}
      </div>

      {/* ── Changement de mot de passe ───────────────────────────── */}
      <div className="cd-securite">
        <button className="cd-securite-titre" onClick={() => setOuvrirMdp(!ouvrirMdp)}>
          {ouvrirMdp ? "▾" : "▸"} Changer mon mot de passe
        </button>

        {ouvrirMdp && (
          <form className="cd-securite-form" onSubmit={changerMotDePasse}>
            <p className="sv-italic sv-soft cd-securite-aide">
              Votre nouveau mot de passe n'est enregistré nulle part en clair :
              le site ne conserve qu'une empreinte, qui permet de le vérifier
              sans jamais permettre de le lire. Personne d'autre que vous ne
              le connaîtra — notez-le soigneusement.
            </p>

            <input
              className="sv-champ"
              type="password"
              placeholder="Nouveau mot de passe (6 caractères minimum)"
              value={nouveau}
              onChange={(e) => setNouveau(e.target.value)}
              autoComplete="new-password"
            />
            <input
              className="sv-champ"
              type="password"
              placeholder="Confirmez le nouveau mot de passe"
              value={confirmation}
              onChange={(e) => setConfirmation(e.target.value)}
              autoComplete="new-password"
            />

            <button className="sv-btn-solid" type="submit" disabled={envoiMdp}>
              {envoiMdp ? "Enregistrement…" : "Enregistrer"}
            </button>

            {msgMdp && <p className="cd-securite-msg">{msgMdp}</p>}
          </form>
        )}
      </div>
    </section>
  );
}

window.Commandes = Commandes;
