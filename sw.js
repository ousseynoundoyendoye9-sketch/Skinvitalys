/**
 * Service worker de SkinVitalis.
 *
 * Deux objectifs : rendre le site installable sur l'écran d'accueil, et
 * le garder consultable hors connexion.
 *
 * Stratégie « réseau d'abord », volontairement.
 * La tentation serait de servir le cache en priorité, plus rapide. Mais
 * la boutique est mise à jour à la main : un cache prioritaire afficherait
 * des prix périmés pendant des jours, sans moyen simple pour le visiteur
 * de forcer la mise à jour. Ici, dès qu'il y a du réseau, on montre la
 * version fraîche ; le cache ne sert que de filet quand la connexion
 * manque — cas fréquent au Sénégal.
 *
 * Penser à changer VERSION à chaque déploiement : cela vide les anciens
 * caches. « node build.js » ne le fait pas tout seul.
 */
const VERSION = "skinvitalis-v7";

// Le strict minimum pour afficher quelque chose hors connexion.
const SOCLE = [
  "./",
  "./index.html",
  "./style.css",
  "./manifest.json",
  "./assets/icone-192.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(VERSION)
      // addAll échoue en bloc si un seul fichier manque : on ajoute
      // pièce par pièce pour qu'une absence ne casse pas l'installation.
      .then((cache) => Promise.allSettled(SOCLE.map((u) => cache.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((noms) =>
        Promise.all(noms.filter((n) => n !== VERSION).map((n) => caches.delete(n)))
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;

  // On ne touche ni aux envois de formulaire, ni aux appels de paiement,
  // ni à ce qui vient d'un autre domaine (polices, GSAP, Stripe).
  if (req.method !== "GET") return;
  if (new URL(req.url).origin !== self.location.origin) return;
  if (req.url.includes("/.netlify/functions/")) return;

  e.respondWith(
    fetch(req)
      .then((rep) => {
        // On ne garde que les réponses complètes : mettre en cache une
        // réponse partielle (206, cas des vidéos) lèverait une erreur.
        if (rep && rep.status === 200 && rep.type === "basic") {
          const copie = rep.clone();
          caches.open(VERSION).then((c) => c.put(req, copie)).catch(() => {});
        }
        return rep;
      })
      .catch(() =>
        caches.match(req).then((c) => {
          if (c) return c;
          // Navigation sans réseau et sans cache : on retombe sur l'accueil.
          if (req.mode === "navigate") return caches.match("./index.html");
          return new Response("", { status: 504, statusText: "Hors connexion" });
        })
      )
  );
});
