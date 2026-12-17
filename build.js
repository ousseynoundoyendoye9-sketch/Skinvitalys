/**
 * Compile le JSX une bonne fois pour toutes.
 *
 * Sans ça, le navigateur télécharge Babel (~3 Mo) et recompile TOUS les
 * composants à chaque ouverture de page. Sur un téléphone d'entrée de
 * gamme, cela fait plusieurs secondes d'écran blanc avant l'affichage.
 *
 * On réutilise le Babel déjà présent dans vendor/ : aucune installation.
 *
 * Usage :  node build.js
 */
const fs = require("fs");
const path = require("path");

const RACINE = __dirname;
const SORTIE = path.join(RACINE, "js");

const FICHIERS = [
  "components/Bottle.jsx",
  "components/Compte.jsx",
  "components/Recherche.jsx",
  "components/Nav.jsx",
  "components/LogoTraces.jsx",
  "components/Hero.jsx",
  "components/Intro.jsx",
  "components/Home.jsx",
  "components/Catalog.jsx",
  "components/Collagenes.jsx",
  "components/LaitsDeCorps.jsx",
  "components/SoinsNettoyants.jsx",
  "components/ParfumsDeodorants.jsx",
  "components/Makeup.jsx",
  "components/Inspiration.jsx",
  "components/Commandes.jsx",
  "tweaks-panel.jsx",
  "app.jsx",
];

// Babel standalone est un paquet UMD : en Node il part dans
// module.exports, pas sur l'objet global comme dans un navigateur.
const charge = require(path.join(RACINE, "vendor", "babel.min.js"));
const Babel = (charge && typeof charge.transform === "function")
  ? charge
  : (global.Babel || globalThis.Babel);

if (!Babel || typeof Babel.transform !== "function") {
  console.error("Babel introuvable dans vendor/babel.min.js");
  process.exit(1);
}

fs.mkdirSync(SORTIE, { recursive: true });

let total = 0;
let erreurs = 0;

for (const rel of FICHIERS) {
  const src = path.join(RACINE, rel);
  if (!fs.existsSync(src)) {
    console.warn(`  ignoré (absent) : ${rel}`);
    continue;
  }
  const code = fs.readFileSync(src, "utf8");
  try {
    let out = Babel.transform(code, {
      presets: [["react", { runtime: "classic" }]],
      filename: rel,
      compact: false,
    }).code;

    // Les fichiers étaient chargés en type="text/babel" : chacun avait sa
    // propre portée. En scripts classiques ils partagent la portée globale,
    // or plusieurs déclarent « const { useState } = React ». Redéclarer un
    // const est une erreur fatale qui empêche tout le fichier de s'exécuter.
    // On repasse les déclarations de premier niveau (colonne 0) en var,
    // qui tolère la redéclaration.
    out = out.replace(/^(const|let)\s/gm, "var ");

    const dest = path.join(SORTIE, path.basename(rel).replace(/\.jsx$/, ".js"));
    fs.writeFileSync(dest, out, "utf8");
    total += Buffer.byteLength(out);
    console.log(`  ${rel}  ->  js/${path.basename(dest)}`);
  } catch (e) {
    erreurs++;
    console.error(`  ERREUR sur ${rel} : ${e.message}`);
  }
}

console.log(`\n${FICHIERS.length - erreurs} fichier(s) compilé(s), ${(total / 1024).toFixed(0)} Ko`);
if (erreurs) {
  console.error(`${erreurs} erreur(s) — le site n'a PAS été mis à jour correctement.`);
  process.exit(1);
}
