// ═══════════════════════════════════════════════════════════════
//  PAGE LAITS DE CORPS
//  Réutilise le moule Collagenes (mêmes sections, mêmes animations,
//  mêmes cartes) : seul le contenu ci-dessous change.
// ═══════════════════════════════════════════════════════════════

const LAIT_PRODUITS = [
  {
    id: "lc1",
    marque: "Aveeno",
    nom: "Skin Relief Moisturizing",
    format: "Lotion apaisante · 532 ml",
    prix: 5000,
    img: "lait1_cadre.webp",
    visuels: [
      "lait de corps numéro 1 visuel 1.webp",
      "lait de corps numéro 1 visuel 2.webp",
    ],
    accroche: "Le soulagement cliniquement prouvé des peaux très sèches.",
    description:
      "Une lotion sans parfum qui apaise les démangeaisons et répare les peaux " +
      "très sèches. Son hydratation continue de 24 heures redonne au corps " +
      "confort et souplesse, dès la première application.",
    details: [
      ["Contenance", "532 ml"],
      ["Peau", "Très sèche, sujette aux démangeaisons"],
      ["Parfum", "Sans parfum"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "lc2",
    marque: "Aveeno",
    nom: "Daily Moisturizing",
    format: "Lotion quotidienne · 709 ml",
    prix: 5000,
    img: "lait2_cadre.webp",
    visuels: [
      "lait de corps numero 2 visuel 1.webp",
      "lait de corps numero 2 visuel 2.webp",
    ],
    accroche: "Nourrit intensément la peau sèche, 24 heures durant.",
    description:
      "La lotion culte à l'avoine colloïdale d'Aveeno. Elle nourrit intensément " +
      "la peau sèche et l'enveloppe d'une hydratation cliniquement prouvée qui " +
      "dure 24 heures. Sans parfum, dans son grand format familial.",
    details: [
      ["Contenance", "709 ml"],
      ["Actif", "Avoine colloïdale"],
      ["Parfum", "Sans parfum"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "lc3",
    marque: "Vaseline",
    nom: "Cocoa Radiant",
    format: "Intensive Care · 600 ml",
    prix: 5000,
    img: "lait3_cadre.webp",
    visuels: [
      "lait de corps numéro 3 visuel 1.webp",
      "lait de corps numéro 3 visuel 2.webp",
    ],
    accroche: "L'éclat naturel du pur beurre de cacao, sans effet gras.",
    description:
      "Enrichie en pur beurre de cacao et en gelée Vaseline, cette lotion " +
      "nourrit la peau sèche et révèle un éclat doré naturel. Sa texture " +
      "non grasse pénètre vite et laisse la peau lumineuse et satinée.",
    details: [
      ["Contenance", "600 ml"],
      ["Actif", "Pur beurre de cacao"],
      ["Fini", "Lumineux, non gras"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "lc4",
    marque: "Cetaphil",
    nom: "Crème Hydratante",
    format: "Peau sèche à très sèche · 566 g",
    prix: 14500,
    img: "lait4_cadre.webp",
    visuels: ["lait4_v1.webp", "lait4_v2.webp"],
    accroche: "Quarante-huit heures d'hydratation, sans effet gras.",
    description:
      "Une crème riche, testée et recommandée par les dermatologues, pensée " +
      "pour les peaux sèches à très sèches. L'huile d'amande douce nourrit, " +
      "la vitamine E protège, et la provitamine B5 apaise les tiraillements.",
    details: [
      ["Contenance", "566 g"],
      ["Actifs", "Huile d'amande douce · Vitamine E · Pro-vitamine B5"],
      ["Peau", "Sèche à très sèche"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "lc5",
    marque: "CeraVe",
    nom: "Crème Hydratante",
    format: "Peau normale à sèche · 539 g",
    prix: 11500,
    img: "lait5_cadre.webp",
    visuels: ["lait5_v1.webp", "lait5_v2.webp"],
    accroche: "Restaure la barrière protectrice de la peau, jour après jour.",
    description:
      "Développée avec des dermatologues, cette crème associe trois céramides " +
      "essentiels à l'acide hyaluronique. Sa technologie MVE libère les actifs " +
      "progressivement, pour une hydratation qui dure sans jamais étouffer la peau.",
    details: [
      ["Contenance", "539 g"],
      ["Actifs", "Céramides · Acide hyaluronique"],
      ["Technologie", "MVE — libération progressive"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
  {
    id: "lc6",
    marque: "Cetaphil",
    nom: "Daily Advance Ultra",
    format: "Lotion au beurre de karité · 473 ml",
    prix: 14500,
    img: "lait6_cadre.webp",
    visuels: ["lait6_v1.webp", "lait6_v2.webp"],
    accroche: "Le beurre de karité au secours des peaux rugueuses et sensibles.",
    description:
      "Une lotion ultra-hydratante qui nourrit instantanément et régénère la " +
      "peau en profondeur pendant quarante-huit heures. Enrichie en niacinamide " +
      "et en vitamine B5, elle convient aux peaux sensibles, sèches et rugueuses.",
    details: [
      ["Contenance", "473 ml"],
      ["Actifs", "Beurre de karité · Niacinamide · Vitamine B5"],
      ["Peau", "Sèche, rugueuse, sensible"],
      ["Origine", "Canada · Sénégal"],
    ],
  },
];

const LAIT_CONFIG = {
  hero: {
    mot: "LAIT DE CORPS",
    sousTitre: "La peau, vêtue de douceur.",
    imageMain: "main_lait_final.webp",
  },
  produits: {
    produits: LAIT_PRODUITS,
    decalages: [0, -54, 26, -34, 14, -46],
    eyebrow: "— Six références —",
  },
  editorial: {
    fichierVideo: "video lait de corps.mp4",
    paragraphe:
      "La collection Lait de Corps se construit autour d'actifs maîtres dosés à " +
      "concentration clinique. Chaque texture est étudiée pour s'adapter à toutes les " +
      "peaux — masculines comme féminines. Sélectionné au Canada, disponible au Sénégal.",
    suivantLabel: "Soins & Nettoyants",
    suivantCategorie: "gels",
  },
};

function LaitsDeCorps({ setRoute, onAddToCart }) {
  return <Collagenes setRoute={setRoute} onAddToCart={onAddToCart} config={LAIT_CONFIG} />;
}

window.LaitsDeCorps = LaitsDeCorps;
