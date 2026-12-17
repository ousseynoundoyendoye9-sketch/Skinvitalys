// Comptes clients : numéro de téléphone et session.
import crypto from "node:crypto";
import { egal, magasin } from "./securite.mjs";

const SESSION_MS = 90 * 24 * 3600 * 1000;

export const texte = (v, max) => String(v ?? "").trim().replace(/\s+/g, " ").slice(0, max);

// « 77 123 45 67 », « +221 77 123 45 67 » et « 00221771234567 » sont le
// même numéro. Sans indicatif, 9 chiffres = Sénégal, 10 = Canada.
export function normaliserTel(saisie) {
  let n = String(saisie ?? "").replace(/\D/g, "").replace(/^00/, "");
  if (n.length === 9 && n.startsWith("7")) n = "221" + n;
  else if (n.length === 10 && !n.startsWith("0")) n = "1" + n;
  return n.length >= 10 && n.length <= 15 ? n : null;
}

// Créée au premier usage. onlyIfNew : si deux appels la créent en même
// temps, les deux finissent par relire la même.
async function cleSignature() {
  const boutique = magasin("boutique");
  const cle = await boutique.get("cle");
  if (cle) return cle;
  await boutique.set("cle", crypto.randomBytes(32).toString("hex"), { onlyIfNew: true });
  return boutique.get("cle");
}

async function signer(contenu) {
  return crypto.createHmac("sha256", await cleSignature()).update(contenu).digest("hex");
}

// La session est liée au sel du compte : supprimer ou recréer le compte
// rend les anciennes sessions invalides.
export async function creerJeton(tel, sel) {
  const fin = Date.now() + SESSION_MS;
  return `${tel}.${fin}.${await signer(`${tel}|${fin}|${sel}`)}`;
}

// Le compte auquel appartient ce jeton, ou null s'il n'est pas valable.
export async function compteDeSession(jeton) {
  const [tel, fin, signature] = String(jeton || "").split(".");
  if (!/^\d{10,15}$/.test(tel) || !(Number(fin) > Date.now())) return null;
  const compte = await magasin("comptes").get(tel, { type: "json" });
  if (!compte || !egal(signature, await signer(`${tel}|${fin}|${compte.sel}`))) return null;
  return compte;
}
