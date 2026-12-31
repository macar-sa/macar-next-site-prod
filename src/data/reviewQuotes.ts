import { reviews } from "./reviews";

export type ReviewQuote = { authorName: string; rating: number; text: string; translated?: boolean };

// Word-for-word passage of a Google review. The build fails when the review or the passage does
// not exist, so a quote can never drift from what the client wrote. "[…]" marks what is left out,
// and a review that Google translated is announced as such.
function quote(authorName: string, passage: string): ReviewQuote {
  const review = reviews.find((r) => r.authorName === authorName);
  if (!review || !review.text.includes(passage)) {
    throw new Error(`reviewQuotes.ts: passage not found in the review of ${authorName}`);
  }
  const translated = review.text.includes("(Traduit de l'italien)");
  const start = review.text.startsWith(passage) ? "" : "[…] ";
  const end = review.text.endsWith(passage) ? "" : " […]";
  return { authorName, rating: review.rating, text: `${start}${passage}${end}`, translated };
}

const andre = quote(
  "Andre Vangrunderbeek",
  "Très bonne entreprise : bon dialogue avec nous avant, pendant et après le chantier, prix corrects, exécution soignée, date de début de chantier respectée de même que les délais.",
);
const carole = quote(
  "Carole Jenner",
  "Installation de fenêtres doubles et triples était très bien exécutée et le site bien nettoyé par la suite.",
);
const cathe = quote(
  "Cathe",
  "Mon appartement a été entièrement rénové : électricité, sols, salle de bain, cuisine… Tout a été réalisé avec beaucoup de soin et le résultat est impeccable.",
);
const chimney = quote(
  "Nathalie Claus",
  "Nous travaillons avec la société depuis 11 ans suite à des dégâts de cheminée dû à la foudre. L'assurance avait fait appel à MACAR.",
);
const trust = quote(
  "Nathalie Claus",
  "Le travail bien fait, le respect des horaires, la propreté, les conseils, la disponibilité et la sympathie de la direction et des ouvriers font que nous faisons systématiquement confiance à cette entreprise.",
);
const claim = quote(
  "Gym Byke",
  "Une équipe de professionnels que nous connaissons depuis dix ans. Elle nous a été recommandée par un courtier d'assurances après que nous ayons eu un sinistre.\nNous n'avons jamais eu de problèmes avec cette société.",
);
const roofWall = quote(
  "Max Jauniaux",
  "Rapide, ponctuel, sympathique et professionnel.\nJe les ait contacté pour un travail de rénovation des jointures des tuiles d'un muret sur le toit",
);
const bathroom = quote(
  "anne-marie knaepen",
  "Services impeccables travaux parfait, ouvriers très gentils et propres\nMa salle de bain est magnifique.",
);
const detailedQuote = quote(
  "Quentin Gontier",
  "je n’ai jamais vu de devis aussi détaillé. C’est pourtant exactement ce que j’attends d’un entrepreneur soucieux du travail bien fait.",
);
const clearAdvice = quote(
  "Quentin Gontier",
  "Ils proposent des alternatives pertinentes et expliquent très clairement les travaux à réaliser ainsi que les techniques utilisées.",
);
const facade = quote(
  "Thomas Dorchain",
  "Nous avons fait appel à M.A.CAR pour réaliser l'isolation de notre façade et la rénovation d'une chambre.\nLe travail a été fort bien réalisé dans les 2 cas.",
);

// Three quotes per page, first those about the same kind of work.
export const serviceQuotes: Record<string, ReviewQuote[]> = {
  toiture: [roofWall, chimney, andre],
  plomberie: [bathroom, cathe, clearAdvice],
  electricite: [cathe, clearAdvice, andre],
  renovation: [facade, cathe, carole],
};
export const syndicsQuotes = [andre, detailedQuote, trust];
export const leakQuotes = [chimney, roofWall, claim];
