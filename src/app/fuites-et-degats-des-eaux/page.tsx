import type { Metadata } from "next";
import {
  Bath, BrickWall, CloudRain, Droplets, Fence, Flame, Grid2x2, House, Layers, PanelTop, Wrench,
} from "lucide-react";
import Screen from "@/app/_components/screen";
import HeroWithPhoto from "@/app/_components/HeroWithPhoto";
import StepsWithPhoto, { type Step } from "@/app/_components/StepsWithPhoto";
import { GoogleRating } from "@/app/_components/GoogleRating";
import { IconCards, type IconCard } from "@/app/_components/IconCards";
import { MainHeading, SecondHeading } from "@/app/_components/textStyles";
import { ButtonLink, TextLink } from "@/app/_components/links";
import { CallButton, PHONE_HREF, PHONE_LABEL } from "@/app/_components/CallButton";
import ClientQuotes from "@/app/_components/ClientQuotes";
import QuoteSection from "@/app/_components/QuoteSection";
import { Breadcrumbs } from "@/app/_components/jsonld";
import { leakQuotes } from "@/data/reviewQuotes";
import { LOCAL_BUSINESS_ID } from "@/lib/seo/localBusiness";
import { pageOpenGraph } from "@/lib/seo/openGraph";

const PATH = "/fuites-et-degats-des-eaux";
const baseUrl = "https://www.macar.be";
const pageUrl = `${baseUrl}${PATH}`;
const H1 = "Réparation de fuites et dégâts des eaux à Bruxelles";
const DESCRIPTION =
  "Fuite de toiture ou de plomberie à Bruxelles : Macar répare la cause, puis remet en état plafonds, murs et sols. Visite et devis gratuits.";

export const metadata: Metadata = {
  title: `${H1} | Macar`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph({ title: `${H1} | Macar`, description: DESCRIPTION, path: PATH }),
};

const firstSteps: Step[] = [
  {
    title: "Limitez les dégâts",
    text: "Si l'eau vient d'un tuyau, coupez l'arrivée d'eau. Si elle approche d'une prise ou d'une lampe, coupez le courant au tableau (l'interrupteur général en cas de doute), jamais avec les mains ou les pieds mouillés. Placez un seau.",
  },
  {
    title: "Prenez des photos et prévenez votre assureur",
    text: "Photographiez les dégâts avant de déplacer les meubles, puis appelez votre assureur sans attendre. En principe, il faut son accord avant les réparations définitives.",
  },
  {
    title: "Appelez-nous",
    text: (
      <>
        Au <TextLink underline href={PHONE_HREF}>{PHONE_LABEL}</TextLink>, du lundi au vendredi, de 8 h à 17 h.
        Dites-nous où l&apos;eau apparaît et depuis quand, et nous convenons d&apos;une visite.
      </>
    ),
  },
];

// Work already invoiced (checked in Macar's quotes on 2026-12-30) or listed in src/lib/services.ts.
// Do not add work here without the same check: no tarping, and leak detection is not a Macar service.
const causes: IconCard[] = [
  {
    icon: House,
    title: "Toit en pente",
    text: "Tuiles et faîtières abîmées, arêtiers, pied du toit, tour des velux.",
  },
  {
    icon: Layers,
    title: "Toit plat",
    text: "Étanchéité réparée ou refaite en Derbigum ou en EPDM, solins, avaloirs.",
  },
  {
    icon: CloudRain,
    title: "Corniches et descentes d'eau",
    text: "Chéneaux en zinc, boiseries de corniche, avaloirs, descentes d'eau pluviale.",
  },
  {
    icon: Flame,
    title: "Cheminée",
    text: "Solins, joints et cimentage, quand l'eau entre autour de la cheminée.",
  },
  {
    icon: Fence,
    title: "Terrasses et balcons",
    text: "Étanchéité, solins, carrelage et joints.",
  },
  {
    icon: Wrench,
    title: "Tuyaux dans les murs",
    text: "Nous ouvrons le mur, nous remplaçons la partie abîmée du tuyau, puis nous refermons.",
  },
  {
    icon: Bath,
    title: "Salle de bain et cuisine",
    text: "Mitigeur encastré, siphon, décharge d'évier, joints autour de la douche.",
  },
  {
    icon: Droplets,
    title: "Canalisations",
    text: "Tuyaux en grès remplacés par du PVC, chambres de visite refaites.",
  },
];

const repairs: IconCard[] = [
  {
    icon: PanelTop,
    title: "Plafonds",
    text: "Parties abîmées grattées et enduites, ou nouveau plafond en gyproc, puis peinture.",
  },
  {
    icon: BrickWall,
    title: "Murs",
    text: "Plafonnage décollé enlevé et refait, enduisage, peinture.",
  },
  {
    icon: Grid2x2,
    title: "Sols",
    text: "Parquet, carrelage et plinthes remplacés.",
  },
];

const questions: { question: string; answer: React.ReactNode }[] = [
  {
    question: "Mon toit fuit, qui appeler ?",
    answer:
      "Un couvreur. Macar répare les fuites de toiture à Bruxelles, sur les toits en pente comme sur les toits plats. Nous venons voir par où l'eau entre : une tuile, un solin, la corniche, la cheminée ou l'étanchéité. Vous recevez ensuite un devis gratuit.",
  },
  {
    question: "Comment savoir d'où vient la fuite ?",
    answer:
      "Selon le cas, nous la cherchons nous-mêmes ou une société spécialisée la localise. Nous faisons ensuite la réparation, sur la base de son rapport s'il y en a un.",
  },
  {
    question: "Faut-il attendre l'expert avant de réparer ?",
    answer: (
      <>
        En principe oui pour les réparations définitives, sauf accord de votre assureur. Vous pouvez limiter les
        dégâts sans attendre, en gardant des photos. Notre article explique{" "}
        <TextLink underline href="/blog/degats-eaux-toiture-sinistre-assurance">
          comment gérer votre dossier d&apos;assurance
        </TextLink>
        .
      </>
    ),
  },
  {
    question: "J'ai déjà un rapport. Que faire ?",
    answer: (
      <>
        Envoyez-le à <TextLink underline href="mailto:info@macar.be">info@macar.be</TextLink>, qu&apos;il vienne
        d&apos;un expert ou d&apos;une société spécialisée. Nous vérifions chaque poste sur place, puis nous faisons un
        devis ligne par ligne, aligné sur ce rapport.
      </>
    ),
  },
  {
    question: "L'eau vient de l'appartement du dessus ou de chez le voisin. Que faire ?",
    answer: (
      <>
        Prévenez l&apos;occupant, votre assureur et, dans une copropriété, le syndic. La cause doit être réparée en
        premier, ensuite nous remettons vos pièces en état. Nous travaillons aussi pour les{" "}
        <TextLink underline href="/syndics-et-coproprietes">syndics et copropriétés</TextLink>.
      </>
    ),
  },
  {
    question: "Venez-vous la nuit ou le week-end ?",
    answer: "Non. Nous intervenons en journée, du lundi au vendredi, y compris pour les urgences.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pageUrl}#service`,
  name: H1,
  serviceType: "Réparation de fuites et remise en état après un dégât des eaux",
  description: DESCRIPTION,
  provider: { "@id": LOCAL_BUSINESS_ID },
  areaServed: { "@type": "AdministrativeArea", name: "Région de Bruxelles-Capitale" },
  url: pageUrl,
};

export default function LeaksPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Accueil", url: `${baseUrl}/` },
          { name: "Fuites et dégâts des eaux", url: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <main className="flex min-h-screen flex-col">
        <HeroWithPhoto
          name="leaks-hero"
          photo={{ src: "/blog/sinistre-cover.jpg", alt: "Plafond d'appartement taché par une infiltration, un seau posé en dessous" }}
        >
          <MainHeading>
            <h1 className="leading-tight">{H1}</h1>
          </MainHeading>
          <p className="mt-4 text-base lg:text-lg text-muted">
            Le toit fuit, un tuyau a lâché dans le mur, le plafond est taché : Macar répare la cause, puis remet en
            état les plafonds, les murs et les sols. Pour la toiture, la plomberie et les finitions, vous n&apos;avez
            qu&apos;une entreprise à appeler. Visite et devis gratuits. Pour une urgence, nous intervenons en journée,
            du lundi au vendredi.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CallButton />
            <ButtonLink href="#contact" variant="tertiary">Demander un devis gratuit</ButtonLink>
          </div>
          <p className="mt-4 text-sm">
            <GoogleRating />
          </p>
        </HeroWithPhoto>

        <StepsWithPhoto
          name="leaks-first-steps"
          // No-break space: the question mark never wraps alone.
          title={"Que faire tout de suite\u00a0?"}
          photo={{ src: "/blog/toiture-cover.jpg", alt: "Couvreur qui pose des ardoises sur le toit d'une maison de ville" }}
          steps={firstSteps}
        />

        <Screen name="leaks-causes" customClassesInner="text-left">
          <SecondHeading>
            <h2>Nous réparons la cause</h2>
          </SecondHeading>
          <IconCards items={causes} />
          <p className="mt-6 text-sm text-muted">
            Le détail des techniques est sur les pages{" "}
            <TextLink underline href="/services/toiture">Toiture</TextLink> et{" "}
            <TextLink underline href="/services/plomberie">Plomberie</TextLink>.
          </p>
        </Screen>

        <Screen name="leaks-repairs" customClassesInner="text-left">
          <SecondHeading>
            <h2>Puis nous remettons les pièces en état</h2>
          </SecondHeading>
          <p className="mt-4 max-w-prose text-muted">
            Un plafond repeint avant la réparation de la fuite risque de se tacher à nouveau. Nous commençons donc par
            la cause, nous laissons sécher, puis nous faisons les finitions.
          </p>
          <IconCards items={repairs} columns={3} />
        </Screen>

        <Screen name="leaks-questions" customClassesInner="text-left">
          <SecondHeading>
            <h2>Vos questions</h2>
          </SecondHeading>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {questions.map((item) => (
              <div key={item.question}>
                <h3 className="font-medium text-foreground">{item.question}</h3>
                <p className="mt-2 text-muted">{item.answer}</p>
              </div>
            ))}
          </div>
        </Screen>

        <ClientQuotes quotes={leakQuotes} />

        <QuoteSection intro="Dites-nous où l'eau apparaît, depuis quand, et ce qu'elle a abîmé. Si vous avez un rapport, signalez-le dans votre message." />

        <Screen name="leaks-zones" customClassesInner="text-left">
          <p className="pb-8 text-sm text-muted">
            Nous venons dans toutes les communes de Bruxelles : voir nos{" "}
            <TextLink underline href="/zones">zones desservies</TextLink>.
          </p>
        </Screen>
      </main>
    </>
  );
}
