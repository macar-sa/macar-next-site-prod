import type { Metadata } from "next";
import HomeView, { type FaqItem } from "./_components/HomeView";
import { reviewsJsonLd } from "@/data/reviews";

export const metadata: Metadata = {
  title: "Macar : rénovation, plomberie, électricité, toiture à Bruxelles",
  description:
    "Macar est une entreprise de rénovation, plomberie, installations électriques et toiture basée à Bruxelles (Belgique), active depuis 2002. Devis et accompagnement pour vos projets.",
  alternates: { canonical: "/" },
};

const baseUrl = "https://www.macar.be";
const localBusinessId = baseUrl + "/#localbusiness";

// Client problems first, then questions about Macar. The structured data keeps the text only.
const faq: FaqItem[] = [
  {
    question: "Mon toit fuit, que faire ?",
    answer:
      "Placez un seau, photographiez les dégâts, puis éloignez les meubles. Prévenez votre assureur, puis appelez-nous au 0478 23 50 08 : nous venons voir par où l'eau entre et vous recevez un devis gratuit. Nous intervenons en journée, du lundi au vendredi.",
    link: { href: "/fuites-et-degats-des-eaux", label: "Que faire en cas de fuite" },
  },
  {
    question: "Que faire après un dégât des eaux ?",
    answer:
      "Prenez des photos et prévenez votre assureur. Avec son accord, faites réparer la cause, puis les plafonds, les murs et les sols : Macar fait les deux, en toiture comme en plomberie. Si vous avez un rapport d'expert, notre devis le suit ligne par ligne.",
    link: { href: "/fuites-et-degats-des-eaux", label: "Fuites et dégâts des eaux : ce que nous réparons" },
  },
  {
    question: "Mon installation électrique n'est pas conforme au RGIE. Pouvez-vous la remettre en ordre ?",
    answer:
      "Oui. Nous mettons en conformité le tableau électrique et les circuits, et nous fournissons le plan de l'installation. Un organisme agréé fait ensuite le contrôle.",
    link: { href: "/services/electricite", label: "Nos travaux d'électricité" },
  },
  {
    question: "Travaillez-vous pour les syndics et les copropriétés ?",
    answer:
      "Oui : toit plat, corniches, façade, balcons, canalisations, et remise en état d'appartements après une fuite. Le devis est détaillé poste par poste, à présenter en assemblée générale.",
    link: { href: "/syndics-et-coproprietes", label: "Nos travaux pour syndics et copropriétés" },
  },
  {
    question: "Comment contacter Macar pour un devis ?",
    answer:
      "Vous pouvez contacter Macar par téléphone au +32 478 23 50 08, par email à info@macar.be, ou en remplissant le formulaire de contact sur le site. Nous répondons rapidement et proposons des devis personnalisés et gratuits.",
  },
  {
    question: "Qu'est-ce que Macar ?",
    answer:
      "Macar est une entreprise belge spécialisée en rénovation, plomberie, installations électriques et toiture, basée à Bruxelles et active depuis 2002.",
  },
  {
    question: "Quels services propose Macar ?",
    answer:
      "Macar propose la rénovation intérieure et extérieure, la plomberie (chauffage, chaudière, robinetterie, canalisations), les installations électriques (tableaux, éclairage, câblage) et les travaux de toiture (tuiles, charpente, velux, étanchéité, gouttières).",
  },
  {
    question: "Où est située l'entreprise Macar ?",
    answer:
      "Macar est située au 43, avenue Prudent Bols, B-1020 Bruxelles (Belgique). Macar intervient partout en Belgique, et avant tout à Bruxelles, où l'entreprise est basée depuis 2002.",
  },
  {
    question: "Macar intervient-elle uniquement à Bruxelles ?",
    answer:
      "Non. Macar intervient partout en Belgique, et avant tout à Bruxelles, où l'entreprise est basée depuis 2002.",
  },
  {
    question: "Depuis quand Macar existe-t-elle ?",
    answer: "Macar a été fondée en 2002. L'équipe actuelle a repris les rênes en 2010 en préservant l'expertise et la confiance de la marque.",
  },
];

const services = [
  {
    slug: "renovation",
    name: "Rénovation intérieure et extérieure",
    description:
      "Carrelage de salle de bain, isolation intérieure et extérieure, isolation de façade avec crépi, pose de parquet flottant, abattage de murs porteurs.",
  },
  {
    slug: "plomberie",
    name: "Plomberie",
    description:
      "Canalisations et chambres de visite, chaudière et chauffage central, boiler et eau chaude sanitaire, toilettes et lavabos, douche et cuisine, réparation de fuites et étanchéité.",
  },
  {
    slug: "electricite",
    name: "Installation électrique",
    description:
      "Tableau électrique et mise en conformité, saignées et câblage, prises et interrupteurs, spots et éclairage, cuisine et salle de bain, fibre optique et prise TV.",
  },
  {
    slug: "toiture",
    name: "Toiture",
    description:
      "Couverture tuiles et ardoises, toit plat et étanchéité Derbigum/EPDM, corniches et gouttières zinc, velux et lucarnes, noues et arêtiers, cheminée et solins, descentes d'eau pluviale, coupoles.",
  },
];

const faqPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

const servicesJsonLd = services.map((s) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  name: s.name,
  description: s.description,
  url: `${baseUrl}/services/${s.slug}`,
  provider: { "@id": localBusinessId },
}));

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqPageJsonLd) }}
      />
      {servicesJsonLd.map((json, i) => (
        <script
          key={`service-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      ))}
      {reviewsJsonLd.map((json, i) => (
        <script
          key={`review-${i}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(json) }}
        />
      ))}
      <HomeView faq={faq} />
    </>
  );
}
