// Home.jsx — Hero · Exigence · Rituel Complet · Nos Produits + Footer
var {
  useEffect,
  useRef,
  useState
} = React;

/* ===================================================
   UTILITAIRE — Image avec fallback élégant brand
=================================================== */
function ImgFallback({
  src,
  alt,
  className,
  style,
  placeholder
}) {
  const [err, setErr] = useState(false);
  if (err || !src) {
    return /*#__PURE__*/React.createElement("div", {
      className: `sv-img-ph ${className || ''}`,
      style: style,
      "aria-label": alt
    }, placeholder && /*#__PURE__*/React.createElement("span", {
      className: "sv-italic",
      style: {
        fontSize: 13,
        opacity: 0.4,
        color: '#E8A4B0'
      }
    }, placeholder));
  }
  return /*#__PURE__*/React.createElement("img", {
    src: src,
    alt: alt,
    className: className,
    style: style,
    onError: () => setErr(true)
  });
}

/* ===================================================
   01 — HERO
=================================================== */
function Hero({
  setRoute,
  heroSub
}) {
  const ref = useRef(null);
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // Entrée hero
      const tl = gsap.timeline({
        defaults: {
          ease: 'power3.out'
        }
      });
      tl.from('.sv-hw', {
        opacity: 0,
        y: 70,
        filter: 'blur(16px)',
        duration: 1.1,
        stagger: 0.25
      }).from('.sv-hero-img', {
        opacity: 0,
        scale: 1.05,
        duration: 1.8,
        ease: 'power2.out'
      }, 0.2).from('.sv-hero-cta-floating', {
        opacity: 0,
        y: 24,
        duration: 0.8
      }, '-=0.6').from('.sv-hero-product-card', {
        opacity: 0,
        x: 40,
        duration: 0.8
      }, '-=0.7');

      // Effet staircase — hero rétrécit comme un escalier quand section 2 arrive
      const exigenceEl = document.querySelector('.sv-exigence');
      if (exigenceEl) {
        gsap.to(ref.current, {
          scale: 0.86,
          borderRadius: '28px',
          filter: 'brightness(0.4)',
          ease: 'none',
          scrollTrigger: {
            trigger: exigenceEl,
            start: 'top bottom',
            end: 'top top',
            scrub: 1.8
          }
        });
      }
    }, ref);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-hero",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-bg"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-words"
  }, /*#__PURE__*/React.createElement("h1", {
    className: "sv-hero-title-stack"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-hw sv-display sv-hero-word sv-hero-word-display",
    style: {
      color: '#E8A4B0'
    }
  }, "\xC9CLAT"), /*#__PURE__*/React.createElement("span", {
    className: "sv-hw sv-display sv-hero-word sv-hero-word-display",
    style: {
      color: '#E8A4B0'
    }
  }, "DOUCEUR"), /*#__PURE__*/React.createElement("span", {
    className: "sv-hw sv-italic sv-hero-word sv-hero-word-script",
    style: {
      color: '#F5F0EE',
      fontFamily: "'Cormorant Garamond', serif"
    }
  }, "Confiance"))), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-img",
    style: {
      backgroundImage: 'url("assets/hero-cloud.webp")'
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-vignette"
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-cta-floating"
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-outline",
    onClick: () => setRoute({
      page: 'catalog',
      category: 'collagenes'
    })
  }, "D\xC9COUVRIR LA COLLECTION")), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-product-card",
    onClick: () => setRoute({
      page: 'catalog',
      category: 'lait'
    })
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-pc-img-wrap"
  }, /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/aveeno_fond_noir.webp",
    alt: "Aveeno Lait de Corps",
    className: "sv-hero-pc-img",
    placeholder: ""
  })), /*#__PURE__*/React.createElement("div", {
    className: "sv-hero-pc-info"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-display sv-hero-pc-name"
  }, "LAIT DE CORPS"), /*#__PURE__*/React.createElement("button", {
    className: "sv-hero-pc-link",
    onClick: e => {
      e.stopPropagation();
      setRoute({
        page: 'catalog',
        category: 'lait'
      });
    }
  }, "D\xE9couvrir le produit \u2192"))));
}

/* ===================================================
   02 — SÉLECTIONNÉS AVEC EXIGENCE
=================================================== */
function Exigence() {
  const ref = useRef(null);
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // Montée cinématique de toute la section à l'entrée
      gsap.from(ref.current, {
        y: 130,
        opacity: 0.35,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 92%'
        }
      });

      // Titre — apparition mot par mot
      gsap.from('.sv-ex-word', {
        opacity: 0,
        y: 80,
        duration: 1.2,
        stagger: 0.22,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-ex-title-group',
          start: 'top 82%'
        }
      });

      // Produit — monte depuis le bas, incliné
      gsap.from('.sv-ex-product', {
        opacity: 0,
        y: 140,
        rotate: -28,
        duration: 1.6,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-ex-title-group',
          start: 'top 78%'
        }
      });

      // Portraits — glissement après titre
      gsap.from('.sv-ex-portrait-f', {
        opacity: 0,
        x: -90,
        rotate: -8,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-ex-portraits',
          start: 'top 88%'
        }
      });
      gsap.from('.sv-ex-portrait-h', {
        opacity: 0,
        x: 90,
        rotate: 8,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-ex-portraits',
          start: 'top 88%'
        }
      });

      // Cartes — montée forte et réelle au scroll (pas faible)
      const section = ref.current;
      gsap.utils.toArray('.sv-ex-card').forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          y: 200,
          duration: 1,
          ease: 'power3.out',
          delay: i * 0.12,
          scrollTrigger: {
            trigger: '.sv-ex-cards',
            start: 'top 90%'
          }
        });
        gsap.to(card, {
          y: -(120 + i * 40),
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 1 + i * 0.2
          }
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const cards = [{
    icon: '✦',
    title: 'SOINS SÉLECTIONNÉS AVEC EXIGENCE',
    text: "Chaque produit SkinVitalis est soigneusement choisi auprès de fournisseurs de confiance afin d'offrir qualité, sécurité et efficacité."
  }, {
    icon: '◈',
    title: 'RÉVÉLEZ VOTRE ÉCLAT NATUREL',
    text: 'Des soins conçus pour accompagner votre peau au quotidien et lui apporter douceur, hydratation et luminosité.'
  }, {
    icon: '❋',
    title: 'UNE SÉLECTION INTERNATIONALE',
    text: "Nos produits sont sélectionnés avec soin au Canada avant d'être proposés au Sénégal pour vous offrir le meilleur de la beauté moderne."
  }];
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-exigence",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-content-col"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-title-group"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-ex-word sv-ex-gold"
  }, "S\xC9LECTIONN\xC9S"), /*#__PURE__*/React.createElement("span", {
    className: "sv-ex-word sv-ex-avec"
  }, "avec"), /*#__PURE__*/React.createElement("span", {
    className: "sv-ex-word sv-ex-gold"
  }, "EXIGENCE")), /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-product"
  }, /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/aveeno_fond_noir.webp",
    alt: "Aveeno Skin Relief",
    className: "sv-ex-product-img",
    placeholder: ""
  })), /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-portraits"
  }, /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/portrait_femme_verte.webp",
    alt: "Portrait femme",
    className: "sv-ex-portrait-f",
    placeholder: ""
  }), /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/portrait_homme_vert.webp",
    alt: "Portrait homme",
    className: "sv-ex-portrait-h",
    placeholder: ""
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-cards"
  }, cards.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: "sv-ex-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-ex-card-icon"
  }, c.icon), /*#__PURE__*/React.createElement("h3", {
    className: "sv-ex-card-title"
  }, c.title), /*#__PURE__*/React.createElement("p", {
    className: "sv-ex-card-text"
  }, c.text))))));
}

/* ===================================================
   03 — LE RITUEL COMPLET (scroll horizontal verrouillé)
=================================================== */
function RituelComplet({
  setRoute
}) {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const cats = [{
    id: 'collagenes',
    num: '01',
    name: 'COLLAGÈNES',
    desc: "Boostez l'élasticité de votre peau et réduisez les signes du temps avec nos compléments collagène soigneusement sélectionnés.",
    img: 'assets/native_fond_noir.webp',
    ph: 'Collagen30'
  }, {
    id: 'lait',
    num: '02',
    name: 'LAIT DE CORPS',
    desc: 'Une hydratation profonde et durable pour une peau douce, nourrie et lumineuse au quotidien.',
    img: 'assets/aveeno_fond_noir.webp',
    ph: 'Aveeno'
  }, {
    id: 'gels',
    num: '03',
    name: 'SOINS & NETTOYANTS',
    desc: 'Des formules purifiantes et enveloppantes pour transformer chaque soin en moment de bien-être intense.',
    img: 'assets/olay_fond_noir.webp',
    ph: 'Olay'
  }, {
    id: 'parfums',
    num: '04',
    name: 'PARFUMS & DÉODORANTS',
    desc: 'Une fraîcheur longue durée sans compromis, avec des formules respectueuses de votre peau.',
    img: 'assets/collagen30_sansfond.webp',
    ph: 'Native'
  }, {
    id: 'makeup',
    num: '05',
    name: 'MAKEUP',
    desc: 'Teint, contour, regard et lèvres : une sélection de maquillage pour révéler votre beauté au quotidien.',
    img: 'assets/makeup8_cadre.webp',
    ph: 'Makeup'
  }];
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // Eyebrow lettre par lettre
      const eyebrow = sectionRef.current.querySelector('.sv-rituel-eyebrow');
      if (eyebrow) {
        const letters = eyebrow.textContent.split('');
        eyebrow.innerHTML = letters.map(l => `<span style="display:inline-block;opacity:0;transform:translateY(16px)">${l === ' ' ? '&nbsp;' : l}</span>`).join('');
        gsap.to(eyebrow.querySelectorAll('span'), {
          opacity: 1,
          y: 0,
          duration: 0.035,
          stagger: 0.035,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: eyebrow,
            start: 'top 90%'
          }
        });
      }

      // Titre "LE RITUEL" mot par mot (slide up depuis masque)
      gsap.utils.toArray('.sv-rituel-tw').forEach((el, i) => {
        const wrapper = document.createElement('span');
        wrapper.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:bottom';
        el.parentNode.insertBefore(wrapper, el);
        wrapper.appendChild(el);
        gsap.from(el, {
          y: '105%',
          duration: 0.75,
          delay: i * 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current.querySelector('.sv-rituel-header'),
            start: 'top 88%'
          }
        });
      });

      // Sous-titre mot par mot
      const lead = sectionRef.current.querySelector('.sv-rituel-lead');
      if (lead) {
        const words = lead.textContent.split(' ');
        lead.innerHTML = words.map(w => `<span style="display:inline-block;opacity:0;transform:translateY(12px);margin-right:0.25em">${w}</span>`).join('');
        gsap.to(lead.querySelectorAll('span'), {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.045,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: lead,
            start: 'top 90%'
          }
        });
      }

      // Scroll horizontal — pause d'un viewport complet avant de bouger les cartes
      const track = trackRef.current;
      if (!track) return;
      const section = sectionRef.current;
      const getScrollDist = () => track.scrollWidth - section.offsetWidth;
      const pausePx = window.innerHeight;

      // Sur téléphone on n'épingle pas la section.
      // Épingler pendant que la barre d'adresse du navigateur mobile
      // se rétracte change la hauteur de la fenêtre en plein défilement :
      // ScrollTrigger recalcule et la page saute. On laisse plutôt le
      // doigt faire glisser la rangée, ce que le tactile fait déjà bien.
      const tactile = window.matchMedia('(hover: none), (pointer: coarse)').matches || window.innerWidth < 900;
      if (tactile) {
        track.style.overflowX = 'auto';
        track.style.scrollSnapType = 'x proximity';
        track.style.webkitOverflowScrolling = 'touch';
        gsap.set(track, {
          x: 0,
          clearProps: 'transform'
        });
      } else {
        ST.create({
          trigger: section,
          start: 'top top',
          end: () => `+=${pausePx + getScrollDist()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate(self) {
            const pauseRatio = pausePx / (pausePx + getScrollDist());
            // Aucun mouvement pendant la phase pause
            const moveProgress = Math.max(0, (self.progress - pauseRatio) / (1 - pauseRatio));
            gsap.set(track, {
              x: -getScrollDist() * moveProgress
            });
          }
        });
      }

      // Entrée des cartes staggered
      gsap.utils.toArray('.sv-rituel-card').forEach((card, i) => {
        gsap.from(card, {
          opacity: 0,
          x: 80,
          duration: 0.8,
          ease: 'power2.out',
          delay: i * 0.08,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 90%',
            toggleActions: 'play none none none'
          }
        });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-rituel",
    ref: sectionRef
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-rituel-header"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-eyebrow sv-italic sv-rituel-eyebrow"
  }, "\u2014 Cinq univers \u2014"), /*#__PURE__*/React.createElement("h2", {
    className: "sv-rituel-title"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-rituel-tw sv-display sv-rituel-word"
  }, "LE RITUEL"), /*#__PURE__*/React.createElement("span", {
    className: "sv-rituel-tw sv-italic sv-rituel-italic"
  }, " COMPLET")), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-rituel-lead"
  }, "De l'\xE9clat du visage \xE0 la lumi\xE8re du cheveu \u2014 une m\xEAme obsession du geste.")), /*#__PURE__*/React.createElement("div", {
    className: "sv-rituel-track",
    ref: trackRef
  }, cats.map(cat => /*#__PURE__*/React.createElement("div", {
    key: cat.id,
    className: "sv-rituel-card",
    onClick: () => !cat.soon && setRoute({
      page: 'catalog',
      category: cat.id
    }),
    style: {
      cursor: cat.soon ? 'default' : 'pointer'
    }
  }, !cat.soon && /*#__PURE__*/React.createElement("button", {
    className: "sv-rituel-card-cart",
    "aria-label": "Voir le produit",
    onClick: e => {
      e.stopPropagation();
      setRoute({
        page: 'catalog',
        category: cat.id
      });
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 5 L4 5 L6 13 L15 13 L17 7 L5 7",
    stroke: "currentColor",
    strokeWidth: "1.3",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "16",
    r: "1",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "13",
    cy: "16",
    r: "1",
    fill: "currentColor"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sv-rituel-card-img-wrap"
  }, cat.img ? /*#__PURE__*/React.createElement(ImgFallback, {
    src: cat.img,
    alt: cat.name,
    className: "sv-rituel-card-img",
    placeholder: cat.ph
  }) : /*#__PURE__*/React.createElement("div", {
    className: "sv-rituel-soon-ph"
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 48,
      opacity: 0.18,
      color: '#1A1A1A'
    }
  }, "\u2726")), cat.soon && /*#__PURE__*/React.createElement("div", {
    className: "sv-soon-badge"
  }, "Bient\xF4t disponible")), /*#__PURE__*/React.createElement("div", {
    className: "sv-rituel-card-meta"
  }, /*#__PURE__*/React.createElement("span", {
    className: "sv-rituel-num sv-italic"
  }, cat.num), /*#__PURE__*/React.createElement("h3", {
    className: "sv-display sv-rituel-card-name"
  }, cat.name), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-rituel-card-desc"
  }, cat.desc), !cat.soon && /*#__PURE__*/React.createElement("span", {
    className: "sv-rituel-cta"
  }, "\u2192 D\xE9couvrir"))))));
}

/* ===================================================
   04 — NOS PRODUITS VEDETTES
=================================================== */
function NosProduits({
  setRoute
}) {
  const ref = useRef(null);
  const prods = [{
    id: 'np1',
    name: 'Collagen30 with Biotin',
    sub: 'Webber Naturals',
    price: '25 000 FCFA',
    img: 'assets/native_cucumber_sansfond.webp',
    cat: 'collagenes'
  }, {
    id: 'np2',
    name: 'Aveeno Skin Relief Moisturizing Lotion',
    sub: '',
    price: '5 000 FCFA',
    img: 'assets/native_vanilla_sansfond.webp',
    cat: 'lait'
  }, {
    id: 'np3',
    name: 'Native Déodorant Vanilla & Sandalwood',
    sub: '',
    price: '7 000 FCFA',
    img: 'assets/aveeno_sansfond.webp',
    cat: 'parfums'
  }, {
    id: 'np4',
    name: 'Native Déodorant Cucumber & Mint',
    sub: '',
    price: '7 000 FCFA',
    img: 'assets/collagen30_sansfond.webp',
    cat: 'parfums'
  }];
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // Montée cinématique de toute la section à l'entrée
      gsap.from(ref.current, {
        y: 130,
        opacity: 0.35,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 92%'
        }
      });

      // Eyebrow lettre par lettre
      const eyebrow = ref.current.querySelector('.sv-produits-eyebrow');
      if (eyebrow) {
        const letters = eyebrow.textContent.split('');
        eyebrow.innerHTML = letters.map(l => `<span style="display:inline-block;opacity:0;transform:translateY(20px)">${l === ' ' ? '&nbsp;' : l}</span>`).join('');
        gsap.to(eyebrow.querySelectorAll('span'), {
          opacity: 1,
          y: 0,
          duration: 0.04,
          stagger: 0.04,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: eyebrow,
            start: 'top 88%'
          }
        });
      }

      // Titre mot par mot
      const title = ref.current.querySelector('.sv-produits-title');
      if (title) {
        const words = title.textContent.split(' ');
        title.innerHTML = words.map(w => `<span style="display:inline-block;overflow:hidden;margin-right:0.18em"><span style="display:inline-block;transform:translateY(110%)">${w}</span></span>`).join('');
        gsap.to(title.querySelectorAll('span > span'), {
          y: '0%',
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 88%'
          }
        });
      }

      // Cartes — apparaissent une par une, montée + fondu
      gsap.fromTo('.sv-prod-card', {
        opacity: 0,
        yPercent: 14,
        scale: 0.94
      }, {
        opacity: 1,
        yPercent: 0,
        scale: 1,
        duration: 0.7,
        stagger: 0.13,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-produits-grid',
          start: 'top 82%'
        }
      });

      // Parallaxe au scroll — chaque carte monte à une vitesse différente
      // (comme la référence : cartes décalées qui s'élèvent en scrollant)
      const speeds = [-70, -180, -110, -230];
      gsap.utils.toArray('.sv-prod-card').forEach((card, i) => {
        gsap.to(card, {
          y: speeds[i % speeds.length],
          ease: 'none',
          scrollTrigger: {
            trigger: '.sv-produits-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.2
          }
        });
      });

      // Hover dynamique (scale uniquement — le y est géré par la parallaxe)
      gsap.utils.toArray('.sv-prod-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
          gsap.to(card, {
            scale: 1.03,
            duration: 0.3,
            ease: 'power2.out'
          });
        });
        card.addEventListener('mouseleave', () => {
          gsap.to(card, {
            scale: 1,
            duration: 0.4,
            ease: 'power2.inOut'
          });
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-produits",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-produits-header"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-produits-eyebrow"
  }, "D\xE9couvrez"), /*#__PURE__*/React.createElement("h2", {
    className: "sv-display sv-produits-title"
  }, "NOS PRODUITS")), /*#__PURE__*/React.createElement("div", {
    className: "sv-produits-grid"
  }, prods.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.id,
    className: "sv-prod-card",
    onClick: () => setRoute({
      page: 'catalog',
      category: p.cat
    })
  }, /*#__PURE__*/React.createElement("button", {
    className: "sv-prod-cart-icon",
    "aria-label": "Ajouter au panier",
    onClick: e => {
      e.stopPropagation();
      setRoute({
        page: 'catalog',
        category: p.cat
      });
    }
  }, /*#__PURE__*/React.createElement("svg", {
    width: "20",
    height: "20",
    viewBox: "0 0 18 18",
    fill: "none"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M2 5 L4 5 L6 13 L15 13 L17 7 L5 7",
    stroke: "currentColor",
    strokeWidth: "1.3",
    fill: "none"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "7",
    cy: "16",
    r: "1",
    fill: "currentColor"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "13",
    cy: "16",
    r: "1",
    fill: "currentColor"
  }))), /*#__PURE__*/React.createElement("div", {
    className: "sv-prod-img-wrap"
  }, /*#__PURE__*/React.createElement(ImgFallback, {
    src: p.img,
    alt: p.name,
    className: "sv-prod-img",
    placeholder: p.name
  })), /*#__PURE__*/React.createElement("div", {
    className: "sv-prod-meta"
  }, /*#__PURE__*/React.createElement("h3", {
    className: "sv-prod-name"
  }, p.name), p.sub && /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-prod-sub"
  }, p.sub), /*#__PURE__*/React.createElement("p", {
    className: "sv-prod-price"
  }, p.price), /*#__PURE__*/React.createElement("button", {
    className: "sv-btn-add-cart",
    onClick: e => {
      e.stopPropagation();
      setRoute({
        page: 'catalog',
        category: p.cat
      });
    }
  }, "Ajouter au panier"))))));
}

/* ===================================================
   FOOTER — deux parties
=================================================== */
function Footer({
  setRoute
}) {
  const ref = useRef(null);
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // La carte monte devant l'image de fond
      gsap.from('.sv-footer-card', {
        opacity: 0,
        y: 90,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 75%'
        }
      });
      // Portraits dispersés — arrivent en léger décalé
      gsap.from('.sv-footer-portrait', {
        opacity: 0,
        y: 50,
        scale: 0.9,
        duration: 1,
        stagger: 0.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 70%'
        }
      });
      // Parallaxe douce sur l'image de fond
      gsap.to('.sv-footer-bg-img', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top bottom',
          end: 'bottom bottom',
          scrub: 1.2
        }
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const links = [{
    id: 'collagenes',
    label: 'Collagènes'
  }, {
    id: 'lait',
    label: 'Lait de Corps'
  }, {
    id: 'gels',
    label: 'Soins & Nettoyants'
  }, {
    id: 'parfums',
    label: 'Parfums & Déodorants'
  }, {
    id: 'makeup',
    label: 'Makeup'
  }];
  return /*#__PURE__*/React.createElement("footer", {
    className: "sv-footer",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-bg"
  }, /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/footer_produits_bg.png.webp",
    alt: "Groupe de produits SkinVitalis",
    className: "sv-footer-bg-img",
    placeholder: ""
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-bg-overlay"
  })), /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/footer_femme_gelum.webp",
    alt: "Portrait femme G\xE9lum",
    className: "sv-footer-portrait sv-fp-top-right",
    placeholder: ""
  }), /*#__PURE__*/React.createElement(ImgFallback, {
    src: "assets/footer_homme_gelum.webp",
    alt: "Portrait homme G\xE9lum",
    className: "sv-footer-portrait sv-fp-bottom-left",
    placeholder: ""
  }), /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-card"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-card-inner"
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-card-left"
  }, /*#__PURE__*/React.createElement("p", {
    className: "sv-footer-col-title"
  }, "Liens rapides"), /*#__PURE__*/React.createElement("nav", {
    className: "sv-footer-links",
    "aria-label": "Navigation rapide"
  }, links.map(l => /*#__PURE__*/React.createElement("button", {
    key: l.id,
    className: "sv-footer-link sv-italic",
    onClick: () => setRoute({
      page: 'catalog',
      category: l.id
    })
  }, l.label)))), /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-card-right"
  }, /*#__PURE__*/React.createElement("h2", {
    className: "sv-footer-big"
  }, "SkinVitalis"), /*#__PURE__*/React.createElement("p", {
    className: "sv-italic sv-footer-sub"
  }, "Pour Homme & Femme"))), /*#__PURE__*/React.createElement("div", {
    className: "sv-footer-socials"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://www.instagram.com/skinvitalis_",
    className: "sv-social",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Instagram"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }, /*#__PURE__*/React.createElement("rect", {
    x: "2",
    y: "2",
    width: "20",
    height: "20",
    rx: "5"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "12",
    cy: "12",
    r: "4"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "17.5",
    cy: "6.5",
    r: "1.3",
    fill: "currentColor",
    stroke: "none"
  })), /*#__PURE__*/React.createElement("span", null, "@skinvitalis_")), /*#__PURE__*/React.createElement("a", {
    href: "https://vm.tiktok.com/ZMAkwDhLV/",
    className: "sv-social",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "TikTok"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V9.02a8.19 8.19 0 0 0 4.79 1.53V7.12a4.85 4.85 0 0 1-1.02-.43z"
  })), /*#__PURE__*/React.createElement("span", null, "TikTok")), /*#__PURE__*/React.createElement("a", {
    href: "https://snapchat.com/t/PwALwTIa",
    className: "sv-social",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Snapchat"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "currentColor"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M12 2c2.7 0 4.6 2 4.7 4.7v1.8c.5.2 1-.2 1.5-.2.4 0 .8.3.8.7 0 .6-.9.8-1.5 1.1-.4.2-.7.3-.7.6 0 .8 2 3.2 3.8 3.6.3.1.5.3.5.6 0 .7-1.5 1-2.1 1.1-.2.4-.1 1.2-.6 1.2-.6 0-1.2-.2-1.9-.2-1.2 0-1.7.3-2.5 1-.7.6-1.4 1-2.5 1s-1.8-.4-2.5-1c-.8-.7-1.3-1-2.5-1-.7 0-1.3.2-1.9.2-.5 0-.4-.8-.6-1.2-.6-.1-2.1-.4-2.1-1.1 0-.3.2-.5.5-.6 1.8-.4 3.8-2.8 3.8-3.6 0-.3-.3-.4-.7-.6-.6-.3-1.5-.5-1.5-1.1 0-.4.4-.7.8-.7.5 0 1 .4 1.5.2V6.7C7.4 4 9.3 2 12 2z"
  })), /*#__PURE__*/React.createElement("span", null, "Snapchat")), /*#__PURE__*/React.createElement("a", {
    href: "https://whatsapp.com/channel/0029VbBEXpJ2P59k1EG6LT21",
    className: "sv-social",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Cha\xEEne WhatsApp"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M3 21l1.65-3.8A9 9 0 1 1 8.2 20.35L3 21"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M9.1 9.1c-.2.5-.4 1.3.2 2.1.5.7 1.5 2 2.7 2.7 1 .6 2 .5 2.6.2l1-1.1c.2-.2.2-.6-.1-.8l-1.4-1c-.2-.1-.5-.1-.7.1l-.4.5c-.2.2-.5.2-.7.1-.5-.3-1.5-1-2-2.2-.1-.2 0-.5.2-.7l.5-.4c.2-.2.3-.5.1-.7l-1-1.4c-.2-.3-.6-.3-.8-.1L9.1 9.1z"
  })), /*#__PURE__*/React.createElement("span", null, "Notre cha\xEEne")), /*#__PURE__*/React.createElement("a", {
    href: "https://chat.whatsapp.com/LQLBSLjjgoi8VnhD5Gmugz?mode=gi_t",
    className: "sv-social",
    target: "_blank",
    rel: "noopener noreferrer",
    "aria-label": "Groupe WhatsApp"
  }, /*#__PURE__*/React.createElement("svg", {
    width: "18",
    height: "18",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.4"
  }, /*#__PURE__*/React.createElement("circle", {
    cx: "9",
    cy: "8",
    r: "3"
  }), /*#__PURE__*/React.createElement("circle", {
    cx: "16.5",
    cy: "9.5",
    r: "2.3"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M3 19c0-2.8 2.7-4.5 6-4.5s6 1.7 6 4.5"
  }), /*#__PURE__*/React.createElement("path", {
    d: "M16.5 14c2.5 0 4.5 1.4 4.5 3.6"
  })), /*#__PURE__*/React.createElement("span", null, "Notre groupe"))), /*#__PURE__*/React.createElement("p", {
    className: "sv-footer-copy sv-italic"
  }, "\xA9 2026 SkinVitalis \u2014 Tous droits r\xE9serv\xE9s")));
}

/* === Exports === */
/* ===================================================
   05 — BENTO GALLERY
=================================================== */
function BentoGallery() {
  const ref = useRef(null);
  const cells = [{
    video: 'assets/bento_video_olay.mp4',
    poster: 'assets/bento_olay.png.webp',
    cls: 'sv-bento-c1',
    alt: 'Olay Super Serum'
  },
  // vidéo verticale — coin haut-gauche
  {
    img: 'assets/bento_beauté.png.webp',
    cls: 'sv-bento-c2',
    alt: 'La beauté'
  },
  // horizontal large
  {
    img: 'assets/bento_native_2.png.webp',
    cls: 'sv-bento-c3',
    alt: 'Native fraîcheur'
  },
  // horizontal
  {
    img: 'assets/bento_canada.png.webp',
    cls: 'sv-bento-c4',
    alt: 'Le meilleur du Canada'
  },
  // horizontal
  {
    img: 'assets/bento_soin.png.webp',
    cls: 'sv-bento-c5',
    alt: 'Des soins'
  },
  // horizontal large
  {
    img: 'assets/bento_native_3.png.webp',
    cls: 'sv-bento-c6',
    alt: 'Native lifestyle'
  },
  // horizontal large
  {
    video: 'assets/bento_video_native.mp4',
    poster: 'assets/bento_native_1.png.webp',
    cls: 'sv-bento-c7',
    alt: 'Native Cucumber & Mint'
  } // vidéo verticale — coin bas-droite
  ];
  useEffect(() => {
    const gsap = window.gsap;
    const ST = window.ScrollTrigger;
    if (!gsap || !ST) return;
    const ctx = gsap.context(() => {
      // Montée cinématique de toute la section à l'entrée
      gsap.from(ref.current, {
        y: 130,
        opacity: 0.35,
        duration: 1.1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 92%'
        }
      });

      // Titre d'intro
      gsap.from('.sv-bento-label span', {
        y: '110%',
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.sv-bento-label',
          start: 'top 90%'
        }
      });

      // Cellules apparaissent une par une — depuis des positions éparpillées
      const origins = [{
        x: -80,
        y: -60
      }, {
        x: 60,
        y: -40
      }, {
        x: 80,
        y: -60
      }, {
        x: -60,
        y: 40
      }, {
        x: 80,
        y: 40
      }, {
        x: -80,
        y: 60
      }, {
        x: 60,
        y: 60
      }];
      gsap.utils.toArray('.sv-bento-cell').forEach((cell, i) => {
        gsap.from(cell, {
          opacity: 0,
          x: origins[i].x,
          y: origins[i].y,
          scale: 0.82,
          duration: 0.9,
          delay: i * 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 78%'
          }
        });
      });

      // Parallaxe légère au scroll — chaque cellule à vitesse différente
      gsap.utils.toArray('.sv-bento-cell').forEach((cell, i) => {
        const speed = i % 3 === 0 ? -18 : i % 3 === 1 ? -10 : -24;
        gsap.to(cell, {
          y: speed,
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
          }
        });
      });

      // Hover — scale + luminosité + ombre
      gsap.utils.toArray('.sv-bento-cell').forEach(cell => {
        cell.addEventListener('mouseenter', () => {
          gsap.to(cell, {
            scale: 1.04,
            filter: 'brightness(1.12)',
            duration: 0.35,
            ease: 'power2.out'
          });
        });
        cell.addEventListener('mouseleave', () => {
          gsap.to(cell, {
            scale: 1,
            filter: 'brightness(1)',
            duration: 0.45,
            ease: 'power2.inOut'
          });
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  return /*#__PURE__*/React.createElement("section", {
    className: "sv-bento",
    ref: ref
  }, /*#__PURE__*/React.createElement("div", {
    className: "sv-bento-label"
  }, /*#__PURE__*/React.createElement("span", null, "NOTRE"), " ", /*#__PURE__*/React.createElement("span", {
    className: "sv-bento-label-italic"
  }, "univers")), /*#__PURE__*/React.createElement("div", {
    className: "sv-bento-grid"
  }, cells.map((c, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    className: `sv-bento-cell ${c.cls}`
  }, c.video ? /*#__PURE__*/React.createElement("video", {
    src: c.video,
    poster: c.poster,
    className: "sv-bento-img",
    autoPlay: true,
    muted: true,
    loop: true,
    playsInline: true,
    "aria-label": c.alt
  }) : /*#__PURE__*/React.createElement("img", {
    src: c.img,
    alt: c.alt,
    className: "sv-bento-img",
    loading: "lazy"
  })))));
}
window.ImgFallback = ImgFallback;
window.Hero = Hero;
window.Exigence = Exigence;
window.RituelComplet = RituelComplet;
window.NosProduits = NosProduits;
window.BentoGallery = BentoGallery;
window.Footer = Footer;

/* === Rétrocompatibilité (encore utilisé par Catalog) === */
window.CategoryIndex = function () {
  return null;
};
window.PhilosophyStrip = function () {
  return null;
};