import { LOCAL_BUSINESS_ID } from "@/lib/seo/localBusiness";

export type GoogleReview = {
  authorName: string;
  authorPhotoUrl: string;
  rating: number;
  text: string;
  ownerResponse?: string;
};

// Google listing on its reviews tab, and Google's own form to leave a review.
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/maps/place/Macar/@50.877796,4.3408706,17z/data=!4m8!3m7!1s0x47c3c3b79029f705:0xf83dc2c32ee6c273!8m2!3d50.877796!4d4.3408706!9m1!1b1!16s%2Fg%2F11lcp66xw1";
export const GOOGLE_WRITE_REVIEW_URL =
  "https://search.google.com/local/writereview?placeid=ChIJBfcpkLfDw0cRc8LmLsPCPfg";

// Newest first. Latest ones read on Google Maps on 2026-12-31.
export const reviews: GoogleReview[] = [
  {
    authorName: "Andre Vangrunderbeek",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocI7eLhx3fObMIZxUjdrbc0vcFOyJuCHawsyYfNDpoTpGUTo0Q=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Très bonne entreprise : bon dialogue avec nous avant, pendant et après le chantier, prix corrects, exécution soignée, date de début de chantier respectée de même que les délais.",
  },
  {
    authorName: "Thomas Dorchain",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJ6osrFpIaUQuw2V4wlWBnAxfewmlGKUzPzTI32eFeRJGxJb6I=w72-h72-p-rp-mo-ba12-br100",
    rating: 5,
    text: "Nous avons fait appel à M.A.CAR pour réaliser l'isolation de notre façade et la rénovation d'une chambre.\nLe travail a été fort bien réalisé dans les 2 cas. Les patrons sont à l'écoute, facilement joignable et de bons conseils. Ils sont à la recherche de la meilleure solution pour les clients et pas pour leur propre profit. En cas de pépin sur le chantier, on est averti, consulté et une solution est toujours trouvée. Les ouvriers sont très respectueux et travaillent comme s'il s'agissait de leur propre maison. Notre entourage fait d'ailleurs appel à eux et expriment la même satisfaction.\nJe les conseils les yeux fermés\nEncore merci à eux",
  },
  {
    authorName: "Quentin Gontier",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIKDjsXfR7aEnqqWxNXlix-R1L-UgBXGt-ayK5Ge6PzQt-sGQ=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Cela fait presque 2 ans que je travaille avec Macar sur plusieurs gros chantiers, et je n’ai jamais vu de devis aussi détaillé. C’est pourtant exactement ce que j’attends d’un entrepreneur soucieux du travail bien fait.\n\nShkelzen, ses frères et toute leur équipe sont toujours à l’écoute. Ils proposent des alternatives pertinentes et expliquent très clairement les travaux à réaliser ainsi que les techniques utilisées. J’ai également bénéficié à de nombreuses reprises de leurs précieux conseils pour des travaux que je réalise moi-même.\n\nJe ne demande tout simplement plus d’autres devis, car je sais que le travail sera toujours bien fait, à un prix très honnête, avec une réactivité exceptionnelle et des solutions adaptées. Lorsque c’est possible, ils proposent également des alternatives, toujours avec des explications claires. Le suivi après travaux est toujours garanti.\n\nC’est une entreprise sérieuse, honnête et réactive, sur laquelle on peut vraiment compter !",
  },
  {
    authorName: "Jean-Marc blois",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjXeUD78mTMAdlSt3lU8zXh1AyFw2C_WNLE7xRqpVL1RqdE1CcOk=w72-h72-p-rp-mo-ba12-br100",
    rating: 5,
    text: "Je suis très content des travaux effectués chez moi. Cette société est très professionnelle dans ses réalisations et respectueuse des délais. Les dates ont été respectées. Je conseille vivement cette entreprise. Encore un grand merci à cette société pour le travail et pour son prix que je trouve très raisonnable.\nLongue vie à vous.",
  },
  {
    authorName: "Carole Jenner",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLl3qOs5F7lDajIyDVC1vovKxCpE1itMgF1d-CVETny7fS_-g=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Installation de fenêtres doubles et triples était très bien exécutée et le site bien nettoyé par la suite.",
  },
  {
    authorName: "Cathe",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKVe803dq8oizkwxCkx6gfc9cD4NoBz_lj_StrYQkv9Xpk0jA=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Je recommande cette entreprise sans la moindre hésitation. L'entrepreneur a été professionnel et à l'écoute du début à la fin des travaux.\n\nMon appartement a été entièrement rénové : électricité, sols, salle de bain, cuisine… Tout a été réalisé avec beaucoup de soin et le résultat est impeccable.\n\nCe que j'ai aussi apprécié, c'est le suivi après les travaux. Ils restent disponibles, répondent toujours au téléphone et, s'il y a le moindre petit souci, ils reviennent rapidement pour le résoudre. C'est très rassurant de pouvoir compter sur eux.\n\nUne entreprise sérieuse, fiable et digne de confiance, que je recommande sans aucune hésitation.",
  },
  {
    authorName: "Safdar Butt",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocI-GwuXLavQ-pIyEDkaWSJe-Lnupl7yZt1s3vOA3H0-fFuswQ=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "",
  },
  {
    authorName: "Nathalie Claus",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocJ2n_6DtDwxGp6UuJTkt8_6pcHfq12n8Plw4ShUjPRnTsikGA=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Nous travaillons avec la société depuis 11 ans suite à des dégâts de cheminée dû à la foudre. L'assurance avait fait appel à MACAR. Le travail bien fait, le respect des horaires, la propreté, les conseils, la disponibilité et la sympathie de la direction et des ouvriers font que nous faisons systématiquement confiance à cette entreprise. Nous avons déjà pû profiter de plusieurs de leurs expertises.\nMacar est devenu Notre Entrepreneur.",
  },
  {
    authorName: "Riny Nijenhof",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjU3OsvtkeU5ASUB8ItLwLQWk_TYs3TY0O5BqE_IU114IwPrIGc=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Macar-Construction m'avait été conseillé par ma voisine après une rénovation approfondie par cette firme de son appartement. J'ai pu constater et admirer l'excellence des travaux exécutés et bien que, comparé à ma voisine, ma demande d'intervention de la société Macar était bien plus modeste, (remplacement d'une vitre cassée), les sympathiques et compétentes collaborateurs de Macar se sont acquitté à mon entière satisfaction du travail de remplacement avec diligence et grand soin. Aussi, je recommande de tout cœur et avec grand plaisir la société Macar pour tous travaux de construction, rénovation et réparation.",
  },
  {
    authorName: "Max Jauniaux",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjWVJAoX2DOKVBR3ri_8-FeM6Nd_hdsKADCxRdvwrWstD4no5UeA=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Rapide, ponctuel, sympathique et professionnel.\nJe les ait contacté pour un travail de rénovation des jointures des tuiles d'un muret sur le toit, j'ai rapidement eu un retour et on s'est arrangé pour une visite afin d'établir un devis, nous avons été satisfait par la proposition, ils ont pu venir qq jours plus tard qd ca m'arrangeait, très pratique, et ont effectué le travail rapidement et professionnellement, en expliquant ensuite la marche à suivre et ce à quoi il fallait faire attention.\nC'était une longue phrase.\nJe suis satisfait et je recommande cette entreprise.",
  },
  {
    authorName: "WIKLOX YTB",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjWP41kLN5euWsJFgfBs2okUkUEup48zCv9oisPfmTK_cZVRRWP9=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Des vrais pros. Travail soigné et rapide. Très content.\nJamal",
  },
  {
    authorName: "Gym Byke",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocL0rvaQjF-QGwY5GtcQfbj_k4vlz09G6eWjWgaUNhfL5GcZFg=w72-h72-p-rp-mo-ba4-br100",
    rating: 5,
    text: "Une équipe de professionnels que nous connaissons depuis dix ans. Elle nous a été recommandée par un courtier d'assurances après que nous ayons eu un sinistre.\nNous n'avons jamais eu de problèmes avec cette société.\nJusqu'à présent les prix ont été honnêtes et le travail a toujours été très bien fait.\nNous espérons qu'ils continueront toujours ainsi.\n\n(Traduit de l'italien)",
  },
  {
    authorName: "Pascale APPELMANS",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocIpQCnfgOYVUYHEOTGzA2xq1wuYnRELaqi79yvxz3hdwDuIog=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Respect des horaires, grande gentillesse, disponibilité, rapidité, efficacité et travail impeccable !\nEntreprise à recommander à 100% !",
  },
  {
    authorName: "anne-marie knaepen",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a-/ALV-UjVmxRNyxnAS6rFmaj5I4vb4v3vTHqj34xxNQw1CvsV6lY07-98K=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Services impeccables travaux parfait, ouvriers très gentils et propres\nMa salle de bain est magnifique. Entreprise à recommander.\nMerci beaucoup",
  },
  {
    authorName: "Nathalie Cassiers",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocLctuS2e-RPWwEC4T3PI6Y4SLiURKN0mIX0_O0cvlNeM3k2ZA=w72-h72-p-rp-mo-br100",
    rating: 5,
    text: "Excellent travail. Je recommande cette entreprise.",
  },
  {
    authorName: "Mehmet Emin Özel (GAMALI)",
    authorPhotoUrl:
      "https://lh3.googleusercontent.com/a/ACg8ocKD4JArw830aMgmv1O5GoXx8fsFd6BkbhABO4A2khEQdOX6Yy8=w72-h72-p-rp-mo-ba3-br100",
    rating: 5,
    text: "",
  },
];

// Reviews with empty reviewBody fail Google Rich Results validation,
// so we filter them out of the JSON-LD (the card still shows in the carousel).
export const reviewsJsonLd = reviews
  .filter((r) => r.text.trim().length > 0)
  .map((r) => ({
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: { "@id": LOCAL_BUSINESS_ID },
    author: { "@type": "Person", name: r.authorName },
    reviewRating: {
      "@type": "Rating",
      ratingValue: r.rating,
      bestRating: 5,
      worstRating: 1,
    },
    reviewBody: r.text,
  }));
