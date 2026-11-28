/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Format WebP par défaut conservé : testé en AVIF le 2026-09-16, la photo principale
    // de l'accueil pesait plus lourd (81 Ko contre 76 Ko) pour un encodage plus coûteux.
    // Défauts Next.js + 1440 : sur un téléphone en DPR 3, le bandeau d'accueil demande
    // ~1330 px de large. Sans ce palier, le navigateur saute directement à 1920.
    deviceSizes: [640, 750, 828, 1080, 1200, 1440, 1920, 2048, 3840],
    // 90 : réservé aux grandes photos pleine largeur de la v2 (bloc contact), plus nettes.
    qualities: [75, 90],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "reservoir-architecture.com" }],
        destination: "https://www.reservoir-architecture.com/:path*",
        permanent: true,
      },
      { source: "/bureaux", destination: "/equipements", permanent: true },
      { source: "/enseignement", destination: "/equipements", permanent: true },
      { source: "/tertiaire", destination: "/equipements", permanent: true },
      { source: "/architecture-commerciale-cjoo", destination: "/commerces", permanent: true },
      { source: "/copie-de-tertiaire", destination: "/logements", permanent: true },
      { source: "/copie-de-architecture-commerciale", destination: "/commerces", permanent: true },
      // Anciennes adresses encore signalées en 404 ou « noindex » par Search Console (2026-11-18).
      { source: "/copie-de-tertiaire-1", destination: "/logements", permanent: true },
      { source: "/copie-de-equipements", destination: "/equipements", permanent: true },
      { source: "/logements-collectifs", destination: "/logements", permanent: true },
      // Page Nice supprimée le 2026-11-28 (aucun projet de l'agence à Nice) : renvoi vers les villas.
      { source: "/villas-nice", destination: "/villas", permanent: true },
      { source: "/v1/villas-nice", destination: "/villas", permanent: true },
      // La v2 a remplacé la v1 à la racine le 2026-10-27 : anciennes adresses de test vers les vraies.
      { source: "/v2", destination: "/", permanent: true },
      { source: "/v2/:path*", destination: "/:path*", permanent: true },
      { source: "/accueil-v2", destination: "/", permanent: true },
      { source: "/template", destination: "/v1/template", permanent: false },
    ];
  },
};

export default nextConfig;
