export interface Review {
  author: string;
  rating: number;
  text: string;
}

export const googleAggregate = {
  ratingValue: 4.9,
  ratingCount: 61,
};

// Copied word for word from the CleanNgo Google profile: never write or edit one here.
export const reviews: Review[] = [
  {
    author: "Coralie D.",
    rating: 5,
    text: "Je recommande volontiers CleanNgo: ponctuel, très sympathique et facile à joindre. Il travaille avec sérieux et soin, mes vitres sont impeccables et les prix sont très raisonnables.",
  },
  {
    author: "Anthony S.",
    rating: 5,
    text: "J'ai fait appel à Clean Ngo pour un ménage après déménagement pour l'état des lieux après m'être retrouvé en difficulté. Non seulement ils ont pu m'aider malgré la requête faite sous des délais très courts, mais en plus la qualité du travail était exceptionnelle. Je recommande vivement leur service, je n'hésiterai personnellement pas à de nouveau faire appel à eux si jamais l'occasion se représente. Encore merci.",
  },
  {
    author: "Juliette V.",
    rating: 5,
    text: "Excellent travail à Woluwe-Saint-Pierre. La terrasse et les vitres ont été nettoyées avec beaucoup de soin. Très beau résultat et équipe professionnelle.",
  },
  {
    author: "Naimi",
    rating: 5,
    text: "Nettoyage après travaux professionnel et efficace. Merci à CleanNGo pour son intervention, le résultat est impeccable.",
  },
  {
    author: "Sophie R.",
    rating: 5,
    text: "Appartement dans un état de saleté indescriptible qui, en fin de journée, était dans un état de propreté absolument impressionnant ! L’équipe est professionnelle, réactive… et, qui plus est, tellement souriante et aimable ! Je recommande sans aucune hésitation !",
  },
  {
    author: "Kim Uyên P.",
    rating: 5,
    text: "J’ai fait appel à Clean Ngo pour le nettoyage de mes corniches. Ponctualité, amabilité et travail impeccable! On fera appel à Clean Ngo chaque année! Nous recommandons à 100%!",
  },
  {
    author: "Funda G.",
    rating: 5,
    text: "Très bon travail ! Les vitres et les châssis n’étaient pas faciles à nettoyer, mais tout a été fait avec soin et efficacité. Équipe sympathique et professionnelle. Merci pour le service !",
  },
  {
    author: "Matheo D.",
    rating: 5,
    text: "Excellent service à Bruxelles ! Mes vitres et ma véranda sont impeccables, avec un travail très soigné et professionnel. Équipe ponctuelle, efficace et sympathique. Je recommande vivement CleanNgo pour le nettoyage de vitres et de vérandas !",
  },
  {
    author: "Evelyne M.",
    rating: 5,
    text: "Excellent professionnel ! Le travail de Pascal est irréprochable à des prix plus que corrects! Ponctuel, appliqué et très sympa. Le nettoyage de mes vitres a été fait à la perfection. Un service de grande qualité que je recommande sans hésiter.",
  },
];

export const contactReviews: Review[] = [
  {
    author: "Yaëlle C.",
    rating: 5,
    text: "Professionnel, sérieux, ponctuel. Je vous le recommande",
  },
  {
    author: "Augustin B.",
    rating: 5,
    text: "Nettoyage de très haute qualité et flexibilité au top, encore un tout grand merci !",
  },
  {
    author: "Francesco D.",
    rating: 5,
    text: "Merci, très bon travail pour le nettoyage de fin de location. Tout était parfait pour l’état des lieux.",
  },
  {
    author: "Catherine E.",
    rating: 5,
    text: "Ngo effectue un travail soigné et de qualité. Nous recommandons.",
  },
];

export const reviewColumns: Review[][] = [
  reviews.slice(0, 3),
  reviews.slice(3, 6),
  reviews.slice(6, 9),
];

/**
 * Deterministic rotation so commune × service pages don't all show the same
 * testimonials in the same order. No fabricated per-commune reviews are
 * generated: this only reorders/samples the real review pool using a seed
 * derived from the page (e.g. "ixelles-nettoyage-vitres").
 */
export function getRotatingReviews(seed: string, count = 3): Review[] {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const start = hash % reviews.length;
  const rotated = reviews.slice(start).concat(reviews.slice(0, start));
  return rotated.slice(0, count);
}
