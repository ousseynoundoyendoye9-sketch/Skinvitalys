// ═══════════════════════════════════════════════════════════════
//  PAGE SOINS & NETTOYANTS
//  Réutilise le moule Collagenes (mêmes sections, mêmes animations,
//  mêmes cartes) : seul le contenu ci-dessous change.
// ═══════════════════════════════════════════════════════════════

const SOIN_PRODUITS = [
  {
    id: "sn1",
    marque: "Garnier",
    nom: "AHA BHA Charbon",
    format: "Crème contrôle sébum 8H · 50 ml",
    prix: 8500,
    img: "soin1_cadre.webp",
    visuels: [
      "soin 1 visuel 1.webp",
      "soin 1 visuel 2.webp",
    ],
    accroche: "Huit heures de matité, sans assécher la peau.",
    description:
      "Une crème au charbon purifiant, associée aux acides AHA et BHA qui " +
      "désincrustent les pores en douceur. Elle absorbe l'excès de sébum " +
      "pendant huit heures et laisse le grain de peau net et matifié.",
    details: [
      ["Contenance", "50 ml"],
      ["Actifs", "Charbon · AHA · BHA"],
      ["Peau", "Mixte à grasse"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn2",
    marque: "Olay",
    nom: "Super Serum Body Wash",
    format: "Peaux normales · 591 ml",
    prix: 16000,
    img: "soin2_cadre.webp",
    visuels: [
      "soin 2 visuel 1.webp",
      "soin 2 visuel 2.webp",
      "soin 2 visuel 3.webp",
    ],
    accroche: "Cinq actifs de sérum réunis dans un nettoyant corps.",
    description:
      "Un gel lavant qui se comporte comme un sérum : niacinamide, BHA, " +
      "peptide de collagène, vitamine E et beurre de karité en une seule " +
      "formule. La peau ressort nettoyée, nourrie et visiblement lumineuse.",
    details: [
      ["Contenance", "591 ml"],
      ["Actifs", "Niacinamide · BHA · Collagène · Vit. E"],
      ["Peau", "Normale"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn3",
    marque: "Olay",
    nom: "Renewing Retinol",
    format: "Retinol Serum Complex · 591 ml",
    prix: 16000,
    img: "soin3_cadre.webp",
    visuels: [
      "soin 3  visuel 1.webp",
      "soin 3 visuel 2.webp",
    ],
    accroche: "Le rétinol au service du renouvellement cellulaire, sous la douche.",
    description:
      "Un nettoyant corps enrichi en complexe de rétinol et en vitamine B3, " +
      "pensé pour soutenir le renouvellement des cellules. En quatorze jours, " +
      "la peau paraît visiblement plus lisse et plus uniforme.",
    details: [
      ["Contenance", "591 ml"],
      ["Actifs", "Rétinol · Vitamine B3"],
      ["Résultat", "Peau plus lisse en 14 jours"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn4",
    marque: "Olay",
    nom: "Super Serum Body Wash",
    format: "Peaux très sèches · 591 ml",
    prix: 16000,
    img: "soin4_cadre.webp",
    visuels: [
      "soin 4 visuel 1.webp",
      "soin 4 visuel 2.webp",
      "soin 4 visuel 3.webp",
    ],
    accroche: "La même richesse de sérum, calibrée pour les peaux assoiffées.",
    description:
      "La version nourrissante du Super Serum : niacinamide, BHA, peptide de " +
      "collagène, vitamine C et beurre de karité. Elle nettoie sans jamais " +
      "tirailler et laisse un voile de confort sur les peaux très sèches.",
    details: [
      ["Contenance", "591 ml"],
      ["Actifs", "Niacinamide · BHA · Collagène · Vit. C"],
      ["Peau", "Très sèche"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn5",
    marque: "CeraVe",
    nom: "Nettoyant Hydratant",
    format: "Peau normale à sèche · 473 ml",
    prix: 15500,
    img: "soin5_cadre.webp",
    visuels: ["soin5_v1.webp", "soin5_v2.webp"],
    accroche: "Nettoie sans jamais dépouiller la peau de ses défenses.",
    description:
      "Un nettoyant sans savon, développé avec des dermatologues, qui lave et " +
      "hydrate en même temps. Ses trois céramides essentiels et son acide " +
      "hyaluronique restaurent la barrière protectrice au lieu de l'agresser.",
    details: [
      ["Contenance", "473 ml"],
      ["Actifs", "3 céramides · Acide hyaluronique"],
      ["Peau", "Normale à sèche"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn6",
    marque: "CeraVe",
    nom: "Nettoyant Moussant",
    format: "Peau normale à grasse · 473 ml",
    prix: 15500,
    img: "soin6_cadre.webp",
    visuels: ["soin6_v1.webp", "soin6_v2.webp"],
    accroche: "Élimine l'excès de sébum sans dérégler la peau.",
    description:
      "La version moussante, calibrée pour les peaux qui brillent. Elle retire " +
      "l'excès de sébum et les impuretés sans perturber la barrière protectrice, " +
      "grâce aux céramides, à la niacinamide et à l'acide hyaluronique.",
    details: [
      ["Contenance", "473 ml"],
      ["Actifs", "3 céramides · Niacinamide · Acide hyaluronique"],
      ["Peau", "Normale à grasse"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn7",
    marque: "Cetaphil",
    nom: "Nettoyant Doux",
    format: "Peaux sensibles · 473 ml",
    prix: 14500,
    img: "soin7_cadre.webp",
    visuels: ["soin7_v1.webp", "soin7_v2.webp"],
    accroche: "La référence des peaux sensibles depuis des décennies.",
    description:
      "Un nettoyant d'une douceur reconnue, qui lave et hydrate la peau sensible " +
      "tout en protégeant sa barrière d'hydratation. Glycérine hydratante et " +
      "niacinamide : rien d'agressif, rien de superflu.",
    details: [
      ["Contenance", "473 ml"],
      ["Actifs", "Glycérine · Niacinamide"],
      ["Peau", "Sensible"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "sn8",
    marque: "Cetaphil",
    nom: "Pain Nettoyant Doux",
    format: "Format économique · 3 × 127 g",
    prix: 5000,
    img: "soin8_cadre.webp",
    visuels: ["soin8_v1.webp", "soin8_v2.webp"],
    accroche: "Trois pains sans savon, pour tous les types de peau.",
    description:
      "Un pain moussant sans savon qui nettoie en douceur, sans irriter ni " +
      "dessécher. Le format économique de trois unités en fait le geste " +
      "quotidien le plus simple et le plus abordable de la collection.",
    details: [
      ["Contenance", "3 × 127 g — 382 g au total"],
      ["Formule", "Sans savon, moussante"],
      ["Peau", "Tous types de peau"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
];

const SOIN_CONFIG = {
  hero: {
    mot: "SOINS & NETTOYANTS",
    sousTitre:
      "Des essentiels quotidiens pour nettoyer, hydrater et révéler l'éclat naturel de votre peau.",
    imageMain: "main_soin_final.webp",
  },
  produits: {
    produits: SOIN_PRODUITS,
    decalages: [0, -54, 26, -34, 14, -46, 30, -22],
    eyebrow: "— Huit références —",
  },
  editorial: {
    fichierVideo: "video soin.mp4",
    paragraphe:
      "Prenez soin de votre peau avec notre sélection de nettoyants et de soins " +
      "corporels. Des formules conçues pour nettoyer en douceur, hydrater " +
      "intensément et révéler une peau plus saine, plus douce et naturellement " +
      "éclatante.",
    suivantLabel: "Parfums & Déodorants",
    suivantCategorie: "parfums",
  },
};

function SoinsNettoyants({ setRoute, onAddToCart }) {
  return <Collagenes setRoute={setRoute} onAddToCart={onAddToCart} config={SOIN_CONFIG} />;
}

window.SoinsNettoyants = SoinsNettoyants;
