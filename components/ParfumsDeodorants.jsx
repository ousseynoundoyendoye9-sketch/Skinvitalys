// ═══════════════════════════════════════════════════════════════
//  PAGE PARFUMS & DÉODORANTS
//  Réutilise le moule Collagenes (mêmes sections, mêmes animations,
//  mêmes cartes) : seul le contenu ci-dessous change.
// ═══════════════════════════════════════════════════════════════

const PARFUM_PRODUITS = [
  {
    id: "pd1",
    marque: "Native",
    nom: "Concombre & Menthe",
    format: "Déodorant · 75 g",
    prix: 7000,
    img: "parfum1_cadre.webp",
    visuels: [
      "parfum 1 visuel 1.webp",
      "parfum 1 visuel 2.webp",
    ],
    accroche: "La fraîcheur verte du concombre, réveillée par la menthe.",
    description:
      "Un déodorant sans aluminium ni parabène, à la fraîcheur nette et " +
      "végétale. Le concombre apaise, la menthe réveille : une protection " +
      "franche qui tient toute la journée sans jamais peser.",
    details: [
      ["Contenance", "75 g"],
      ["Senteur", "Concombre & menthe"],
      ["Formule", "Sans aluminium · sans parabène"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "pd2",
    marque: "Native",
    nom: "Vanille & Bois de Santal",
    format: "Déodorant · 75 g",
    prix: 7000,
    img: "parfum2_cadre.webp",
    visuels: [
      "parfum 2 visuel 1.webp",
      "parfum 2 visuel 2.webp",
    ],
    accroche: "La chaleur de la vanille, la profondeur du santal.",
    description:
      "Un sillage ambré et enveloppant, où la douceur de la vanille " +
      "rencontre la noblesse du bois de santal. Sans aluminium ni " +
      "parabène, il protège longuement tout en laissant un parfum de peau.",
    details: [
      ["Contenance", "75 g"],
      ["Senteur", "Vanille & bois de santal"],
      ["Formule", "Sans aluminium · sans parabène"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "pd3",
    marque: "Native",
    nom: "Sel Marin & Cèdre",
    format: "Déodorant · 75 g",
    prix: 7000,
    img: "parfum3_cadre.webp",
    visuels: [
      "parfum 3 visuel 1.webp",
      "parfum 3 visuel 2.webp",
    ],
    accroche: "L'air du large adossé à la force du cèdre.",
    description:
      "Une signature minérale et boisée, à la fois vive et rassurante. " +
      "Le sel marin apporte la fraîcheur, le cèdre la tenue. Sans " +
      "aluminium ni parabène, pour une confiance qui dure du matin au soir.",
    details: [
      ["Contenance", "75 g"],
      ["Senteur", "Sel marin & cèdre"],
      ["Formule", "Sans aluminium · sans parabène"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "pd4",
    marque: "Native",
    nom: "Eucalyptus & Menthe",
    format: "Déodorant · 75 g",
    prix: 7000,
    img: "parfum4_cadre.webp",
    visuels: [
      "parfum 4 visuel 1.webp",
      "parfum 4 visuel 2.webp",
    ],
    accroche: "Une bouffée d'eucalyptus, la clarté de la menthe.",
    description:
      "Le plus tonique de la collection. L'eucalyptus dégage, la menthe " +
      "rafraîchit, et la formule sans aluminium ni parabène accompagne " +
      "les journées les plus actives sans jamais faiblir.",
    details: [
      ["Contenance", "75 g"],
      ["Senteur", "Eucalyptus & menthe"],
      ["Formule", "Sans aluminium · sans parabène"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
];

const PARFUM_CONFIG = {
  hero: {
    mot: "PARFUMS & DÉODORANTS",
    sousTitre:
      "Découvrez notre sélection de parfums et déodorants conçus pour vous offrir une fraîcheur durable et une élégance au quotidien.",
    imageMain: "main_parfum_final.webp",
  },
  produits: {
    produits: PARFUM_PRODUITS,
    decalages: [0, -54, 26, -34],
    eyebrow: "— Quatre références —",
  },
  editorial: {
    fichierVideo: "video parfum.mp4",
    titre: ["Fraîcheur qui dure,", "confiance qui vous accompagne."],
    paragraphe:
      "Exprimez votre personnalité grâce à une collection de parfums et de " +
      "déodorants alliant élégance, confort et protection. Chaque produit est " +
      "sélectionné pour vous offrir une sensation de fraîcheur durable et une " +
      "confiance au quotidien.",
    suivantLabel: "Makeup",
    suivantCategorie: "makeup",
  },
};

function ParfumsDeodorants({ setRoute, onAddToCart }) {
  return <Collagenes setRoute={setRoute} onAddToCart={onAddToCart} config={PARFUM_CONFIG} />;
}

window.ParfumsDeodorants = ParfumsDeodorants;
