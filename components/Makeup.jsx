// ═══════════════════════════════════════════════════════════════
//  PAGE MAKEUP
//  Réutilise le moule Collagenes (mêmes sections, mêmes animations,
//  mêmes cartes) : seul le contenu ci-dessous change.
// ═══════════════════════════════════════════════════════════════

const MAKEUP_TEINTE = ["Teinte", "À préciser à la commande"];

const MAKEUP_PRODUITS = [
  {
    id: "mk1",
    marque: "Eelhoe",
    nom: "Masque Yeux Or",
    format: "Patchs yeux · 60 pièces",
    prix: 7000,
    img: "makeup1_cadre.webp",
    visuels: [
      "makeup 1 visuel 1.webp",
      "makeup 1 visuel 2.webp",
      "makeup 1 visuel 3.webp",
      "makeup 1 visuel 4.webp",
    ],
    accroche: "Un moment de soin doré pour le contour des yeux.",
    description:
      "Des patchs dorés au collagène et à l'acide hyaluronique, à poser sous " +
      "les yeux sur une peau propre. Laissez agir 15 à 20 minutes, retirez-les, " +
      "puis rincez le visage à l'eau tiède.",
    details: [
      ["Contenance", "60 patchs"],
      ["Actifs", "Collagène · acide hyaluronique"],
      ["Temps de pose", "15 à 20 minutes"],
      ["Peau sensible", "Faire un test sur le bras avant"],
    ],
  },
  {
    id: "mk2",
    marque: "Romantic Flower",
    nom: "Perfecting Powder",
    format: "Poudre compacte · 10 g",
    prix: 4500,
    img: "makeup2_cadre.webp",
    visuels: [
      "makeup 2 visuel 1.webp",
      "makeup 2 visuel 2.webp",
      "makeup 2 visuel 3.webp",
      "makeup 2 visuel 4.webp",
    ],
    accroche: "Une poudre fine pour un teint mat qui dure.",
    description:
      "Une poudre compacte à la texture fine, pour matifier le teint et " +
      "travailler le contour du visage. Son fini mat tient dans la durée " +
      "et résiste à l'eau.",
    details: [
      ["Contenance", "10 g"],
      ["Fini", "Mat"],
      ["Usage", "Teint & contour"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk3",
    marque: "Lakerain",
    nom: "Serum Boosted Skin Tint",
    format: "Stick teint · 18 g",
    prix: 6500,
    img: "makeup3_cadre.webp",
    visuels: [
      "makeup 3 visuel 1.webp",
      "makeup 3 visuel 2.webp",
      "makeup 3 visuel 3.webp",
      "makeup 3 visuel 4.webp",
    ],
    accroche: "Un teint unifié en trois gestes, houppette comprise.",
    description:
      "Un stick teint à la texture soyeuse, hydratant et lumineux. Tournez la " +
      "base pour faire sortir le produit, appliquez sur la peau, puis estompez " +
      "du bout des doigts ou avec la houppette fournie.",
    details: [
      ["Contenance", "18 g"],
      ["Texture", "Soyeuse et hydratante"],
      ["Accessoire", "Houppette incluse"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk4",
    marque: "Pecolovers",
    nom: "Glowup",
    format: "Stick contour · visage & corps",
    prix: 3500,
    img: "makeup4_cadre.webp",
    visuels: [
      "makeup 4 visuel 1.webp",
      "makeup 4 visuel 2.webp",
      "makeup 4 visuel 3.webp",
      "makeup 4 visuel 4.webp",
    ],
    accroche: "Le contour se dessine d'un seul trait.",
    description:
      "Un stick compact pour sculpter les pommettes, le nez et la mâchoire. " +
      "Tracez là où vous voulez du relief, puis estompez. Il s'utilise aussi " +
      "sur le corps.",
    details: [
      ["Format", "Stick"],
      ["Usage", "Visage & corps"],
      ["Effet", "Contour et relief"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk5",
    marque: "Funpark",
    nom: "Poudre Waterproof",
    format: "Poudre compacte",
    prix: 4500,
    img: "makeup5_cadre.webp",
    visuels: [
      "makeup 5 visuel 1.webp",
      "makeup 5 visuel 2.webp",
      "makeup 5 visuel 3.webp",
      "makeup 5 visuel 4.webp",
    ],
    accroche: "L'eau perle dessus, le teint reste en place.",
    description:
      "Une poudre compacte waterproof : les gouttes d'eau glissent à sa " +
      "surface sans la dissoudre. Elle laisse un teint net et se glisse " +
      "partout dans son boîtier violet à cadran.",
    details: [
      ["Résistance", "Waterproof"],
      ["Usage", "Teint"],
      ["Boîtier", "7 cm de diamètre"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk6",
    marque: "Romantic Flower",
    nom: "HD Liquid Foundation",
    format: "Fond de teint liquide · lot de 2",
    prix: 4500,
    img: "makeup6_cadre.webp",
    visuels: [
      "makeup 6 visuel 1.webp",
      "makeup 6 visuel 2.webp",
      "makeup 6 visuel 3.webp",
      "makeup 6 visuel 4.webp",
    ],
    accroche: "Un fini mat qui résiste à l'eau et à la sueur.",
    description:
      "Un fond de teint liquide à la couvrance modulable, qui tient toute la " +
      "journée. Sa formule anti-brillance reste légère sur la peau et laisse " +
      "un fini mat naturel.",
    details: [
      ["Conditionnement", "Lot de 2 tubes"],
      ["Fini", "Mat naturel"],
      ["Résistance", "Eau & sueur"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk7",
    marque: "Young Vision",
    nom: "Matte Bronzer",
    format: "Poudre bronzante · 6 g",
    prix: 4500,
    img: "makeup7_cadre.webp",
    visuels: [
      "makeup 7 visuel 1.webp",
      "makeup 7 visuel 2.webp",
      "makeup 7 visuel 3.webp",
      "makeup 7 visuel 4.webp",
    ],
    accroche: "Pour réchauffer le teint ou sculpter le visage.",
    description:
      "Une poudre bronzante mate qui résiste à la sueur et limite les " +
      "brillances. Prenez un peu de produit au pinceau, tapotez pour retirer " +
      "l'excès, puis appliquez sur le visage ou les clavicules.",
    details: [
      ["Contenance", "6 g"],
      ["Fini", "Mat"],
      ["Usage", "Contour ou bronzer"],
      MAKEUP_TEINTE,
    ],
  },
  {
    id: "mk8",
    marque: "Odos",
    nom: "Baume Lèvres Vitamine C",
    format: "Baume à lèvres · 3,6 g",
    prix: 3000,
    img: "makeup8_cadre.webp",
    visuels: [
      "makeup 8 visuel 1.webp",
      "makeup 8 visuel 2.webp",
      "makeup 8 visuel 3.webp",
    ],
    accroche: "Un baume qui change de couleur sur vos lèvres.",
    description:
      "Un baume à lèvres hydratant à la vitamine C, dont la couleur évolue " +
      "une fois appliqué. Il se présente dans un étui doré, à garder " +
      "toujours sur soi.",
    details: [
      ["Contenance", "3,6 g"],
      ["Actif", "Vitamine C"],
      ["Effet", "Couleur changeante"],
    ],
  },
  {
    id: "mk9",
    marque: "Lakerain",
    nom: "Base Blur Balm",
    format: "BB crème · 30 ml",
    prix: 4500,
    img: "makeup9_cadre.webp",
    visuels: [
      "makeup 9 visuel 1.webp",
      "makeup 9 visuel 2.webp",
      "makeup 9 visuel 3.webp",
    ],
    accroche: "Une BB crème légère qui floute le teint.",
    description:
      "Une BB crème au fini mat doux, légère sur la peau et longue tenue. " +
      "Elle s'utilise seule pour unifier le teint, ou comme base avant " +
      "le maquillage.",
    details: [
      ["Contenance", "30 ml"],
      ["Fini", "Mat doux"],
      ["Texture", "Légère"],
      MAKEUP_TEINTE,
    ],
  },
];

const MAKEUP_CONFIG = {
  hero: {
    mot: "MAKEUP",
    sousTitre:
      "Teint, contour, regard et lèvres : notre sélection de maquillage pour révéler votre beauté au quotidien.",
    imageMain: "main_makeup_final.webp",
  },
  produits: {
    produits: MAKEUP_PRODUITS,
    decalages: [0, -54, 26],
    eyebrow: "— Neuf références —",
    troisColonnes: true,
  },
  editorial: {
    fichierVideo: "video makeup.mp4",
    titre: ["Votre teint,", "votre lumière."],
    paragraphe:
      "Du premier geste de teint à la touche finale sur les lèvres, composez " +
      "le maquillage qui vous ressemble. Des textures choisies pour sublimer " +
      "votre peau et tenir tout au long de la journée.",
    suivantLabel: "Collagènes",
    suivantCategorie: "collagenes",
  },
};

function Makeup({ setRoute, onAddToCart }) {
  return <Collagenes setRoute={setRoute} onAddToCart={onAddToCart} config={MAKEUP_CONFIG} />;
}

window.Makeup = Makeup;
