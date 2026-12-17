// ═══════════════════════════════════════════════════════════════
//  HERO DE L'ACCUEIL
//  Le logo en très grand se dessine, reste, s'efface et revient ; trois
//  produits tombent devant lui puis flottent et suivent la souris.
// ═══════════════════════════════════════════════════════════════
const { useState: hpEtat, useEffect: hpEffet, useRef: hpRef } = React;

// Un clic ouvre la fiche du produit (id = celui de sa page).
// « profondeur » : plus elle est grande, plus il suit la souris.
const HP_PRODUITS = [
  { cle: "a", id: "cg1", categorie: "collagenes", nom: "Collagènes Nature's Bounty", img: "hero_collagene.webp", angle: -15, profondeur: 26 },
  { cle: "b", id: "sn2", categorie: "gels", nom: "Olay Super Serum", img: "hero_olay.webp", angle: 9, profondeur: 44 },
  { cle: "c", id: "pd2", categorie: "parfums", nom: "Déodorant Native Vanille & Bois de Santal", img: "hero_native.webp", angle: 15, profondeur: 32 },
];

// Logo vectorisé (components/LogoTraces.jsx). Chaque tracé se dessine,
// se remplit, reste un moment, s'efface, puis recommence : même principe
// que le logo du pied de page d'UniEats.
function HpTraces({ traces, debut }) {
  return traces.map((t, i) => (
    <path key={i} d={t.d} pathLength="1" className={t.clair ? "hp-clair" : undefined} style={{ "--i": debut + i }} />
  ));
}

function Hero({ setRoute, pret }) {
  const ref = hpRef(null);

  hpEffet(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST || !pret) return;
    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      // La hero rétrécit et s'assombrit quand la section suivante arrive.
      // Une fois recouverte, le logo se met en pause : inutile de
      // l'animer là où personne ne le voit.
      const suivante = document.querySelector(".sv-exigence");
      if (suivante) {
        gsap.to(ref.current, {
          scale: 0.86, borderRadius: "28px", filter: "brightness(0.4)", ease: "none",
          scrollTrigger: {
            trigger: suivante, start: "top bottom", end: "top top", scrub: 1.8,
            onLeave: () => ref.current.classList.add("hp-pause"),
            onEnterBack: () => ref.current.classList.remove("hp-pause"),
          },
        });
      }

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hp-mot-ligne", { yPercent: 110, duration: 0.95, stagger: 0.1, ease: "power4.out", delay: 0.35 });
        gsap.from(".hp-cta, .hp-signature", { opacity: 0, y: 16, duration: 0.7, stagger: 0.1, ease: "power3.out", delay: 0.95 });

        gsap.utils.toArray(".hp-produit").forEach((p, i) => {
          const { angle } = HP_PRODUITS[i];
          const flotte = p.querySelector(".hp-flotte");
          gsap.set(flotte, { rotate: angle });
          // chute depuis le haut, en tournant, avec un léger rebond
          gsap.from(p, { y: () => -window.innerHeight * 1.05, duration: 1.35, ease: "back.out(1.15)", delay: 0.2 + i * 0.16 });
          gsap.from(flotte, {
            rotate: angle + (i % 2 ? 70 : -70), duration: 1.5, ease: "back.out(1.3)", delay: 0.2 + i * 0.16,
            // puis flottement sans fin, chacun à son rythme
            onComplete: () => {
              gsap.to(flotte, { y: -20 - i * 5, duration: 2.5 + i * 0.45, ease: "sine.inOut", yoyo: true, repeat: -1 });
              gsap.to(flotte, { rotate: angle + (i % 2 ? -7 : 7), duration: 3.3 + i * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 });
            },
          });
        });
      });

      // Souris : les produits glissent, le logo part légèrement à l'opposé
      mm.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
        const cibles = gsap.utils.toArray(".hp-souris").map((e, i) => ({
          x: gsap.quickTo(e, "x", { duration: 0.9, ease: "power3.out" }),
          y: gsap.quickTo(e, "y", { duration: 0.9, ease: "power3.out" }),
          p: HP_PRODUITS[i].profondeur,
        }));
        const logo = gsap.quickTo(".hp-embleme", "x", { duration: 1.2, ease: "power3.out" });
        const bouger = (e) => {
          const dx = e.clientX / window.innerWidth - 0.5;
          const dy = e.clientY / window.innerHeight - 0.5;
          cibles.forEach((c) => { c.x(dx * c.p * 2); c.y(dy * c.p); });
          logo(dx * -18);
        };
        const el = ref.current;
        el.addEventListener("mousemove", bouger);
        return () => el.removeEventListener("mousemove", bouger);
      });
    }, ref);

    return () => { mm.revert(); ctx.revert(); };
  }, [pret]);

  return (
    <section className={`sv-hero hp-hero${pret ? " hp-pret" : ""}`} ref={ref}>
      <div className="hp-lueur" aria-hidden="true" />

      <svg className="hp-embleme" viewBox="6 8 582 564" aria-hidden="true">
        <HpTraces traces={LOGO_EMBLEME} debut={0} />
      </svg>
      <svg className="hp-marque" viewBox="8 8 1008 122" role="img" aria-label="SkinVitalis">
        <HpTraces traces={LOGO_MOT} debut={6} />
      </svg>

      <div className="hp-texte">
        <h1 className="hp-mots">
          <span className="hp-mot"><span className="hp-mot-ligne sv-display">Éclat</span></span>{" "}
          <span className="hp-mot hp-rose"><span className="hp-mot-ligne sv-display">Douceur</span></span>{" "}
          <span className="hp-mot hp-script"><span className="hp-mot-ligne">Confiance</span></span>
        </h1>
        <button className="hp-cta" onClick={() => setRoute({ page: "catalog", category: "collagenes" })}>
          Découvrir la collection
        </button>
      </div>

      {HP_PRODUITS.map((p) => (
        <div key={p.cle} className={`hp-produit hp-produit-${p.cle}`}>
          <div className="hp-souris">
            <div className="hp-flotte" style={{ transform: `rotate(${p.angle}deg)` }}>
              <button
                aria-label={`Voir ${p.nom}`}
                onClick={() => setRoute({ page: "catalog", category: p.categorie, produit: p.id })}
              >
                <img src={cgAsset(p.img)} alt="" draggable="false" />
              </button>
            </div>
          </div>
        </div>
      ))}

      <p className="hp-signature">
        <span>Soin du corps, cheveux, visage</span>
        <span className="hp-rose">Pour homme &amp; femme</span>
      </p>
    </section>
  );
}

window.Hero = Hero;
