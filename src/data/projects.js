// Seules les informations confirmées sont renseignées.
// - image : chemin dans /public, ou null tant qu'il n'y a pas de capture
// - services : à remplir avec ce que WebLiss a réellement livré
export const projects = [
  {
    slug: "service-marque",
    name: "Service Marque",
    sector: "Services juridiques",
    description: "Site web pour une entreprise de services juridiques.",
    services: [],
    image: null, // "/work/service-marque.webp"
    imageAlt: "Aperçu du site Service Marque",
  },
  {
    slug: "auto-book",
    name: "Auto Book",
    sector: "Location de voitures",
    description: "Plateforme web dédiée à la location de voitures.",
    services: [],
    image: null, // "/work/auto-book.webp"
    imageAlt: "Aperçu de la plateforme Auto Book",
  },
  {
    slug: "majestic-morocco-tours",
    name: "Majestic Morocco Tours",
    sector: "Tourisme",
    description: "Site web pour une activité de tourisme au Maroc.",
    services: [],
    image: null, // "/work/majestic-morocco-tours.webp"
    imageAlt: "Aperçu du site Majestic Morocco Tours",
  },
];