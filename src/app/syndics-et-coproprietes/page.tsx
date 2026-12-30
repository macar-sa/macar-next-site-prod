import type { Metadata } from "next";
import Image from "next/image";
import { Card } from "@heroui/react/card";
import {
  BrickWall, CalendarCheck, CloudRain, DoorOpen, Droplets, Fence, Flame, Layers, ListChecks, PaintRoller, ShieldCheck, Split,
} from "lucide-react";
import Screen from "@/app/_components/screen";
import HeroWithPhoto from "@/app/_components/HeroWithPhoto";
import { GoogleRating } from "@/app/_components/GoogleRating";
import { IconBadge } from "@/app/_components/IconBadge";
import { MainHeading, SecondHeading } from "@/app/_components/textStyles";
import { ButtonLink, TextLink } from "@/app/_components/links";
import { CallButton } from "@/app/_components/CallButton";
import QuoteSection from "@/app/_components/QuoteSection";
import { Breadcrumbs } from "@/app/_components/jsonld";
import { LOCAL_BUSINESS_ID } from "@/lib/seo/localBusiness";
import { pageOpenGraph } from "@/lib/seo/openGraph";

const PATH = "/syndics-et-coproprietes";
const baseUrl = "https://www.macar.be";
const pageUrl = `${baseUrl}${PATH}`;
const H1 = "Travaux pour syndics et copropriétés à Bruxelles";
const DESCRIPTION =
  "Macar travaille pour les syndics et les copropriétés à Bruxelles : toit plat, corniches, façade, balcons, canalisations, suites d'une fuite. Devis gratuit.";

export const metadata: Metadata = {
  title: `${H1} | Macar`,
  description: DESCRIPTION,
  alternates: { canonical: PATH },
  openGraph: pageOpenGraph({ title: `${H1} | Macar`, description: DESCRIPTION, path: PATH }),
};

// Work already invoiced to co-ownerships (checked in Macar's quotes on 2026-12-30), completed by
// src/lib/services.ts for the techniques. Do not add work here without the same check.
const works = [
  {
    icon: Layers,
    title: "Toit plat",
    text: "Étanchéité refaite en Derbigum ou en EPDM, isolation, relevés, avaloirs et coupoles.",
  },
  {
    icon: CloudRain,
    title: "Corniches et descentes d'eau",
    text: "Chéneaux et solins en zinc, boiseries de corniche, avaloirs, descentes d'eau pluviale.",
  },
  {
    icon: Flame,
    title: "Cheminées",
    text: "Joints refaits, cimentage, solins et étanchéité autour de la cheminée.",
  },
  {
    icon: BrickWall,
    title: "Façade",
    text: "Joints de briques refaits, cimentage, peinture, isolation sous crépi.",
  },
  {
    icon: Fence,
    title: "Balcons et terrasses",
    text: "Armatures traitées contre la rouille, ciment réparé, étanchéité, carrelage, peinture des dessous et des balustrades.",
  },
  {
    icon: Droplets,
    title: "Canalisations",
    text: "Décharges remplacées sur plusieurs étages, tuyaux en grès remplacés par du PVC, chambres de visite créées ou refaites.",
  },
  {
    icon: DoorOpen,
    title: "Hall et cage d'escalier",
    text: "Carrelage du hall, remplacement de vitres dans la cage d'escalier.",
  },
  {
    icon: PaintRoller,
    title: "Appartements après une fuite",
    text: "Plafonds, enduisage, peinture, carrelage et parquet remis en état.",
  },
];

// What a manager gets. Payment terms and contract clauses stay in the quote (owner decision).
const quoteFacts = [
  {
    icon: CalendarCheck,
    title: "Visite et devis gratuits",
    text: "Nous venons voir l'immeuble avant de chiffrer.",
  },
  {
    icon: ListChecks,
    title: "Détaillé poste par poste",
    text: "Chaque travail a sa ligne : les copropriétaires voient ce qui est prévu.",
  },
  {
    icon: Split,
    title: "Avec des options",
    text: "Quand deux solutions sont possibles, nous pouvons chiffrer les deux dans le même devis.",
  },
  {
    icon: ShieldCheck,
    title: "Entreprise assurée",
    text: "Une assurance responsabilité civile entreprise nous couvre pendant le chantier et après la livraison.",
  },
];

const reportSteps = [
  {
    title: "Envoyez-nous le rapport",
    text: (
      <>
        Par email à <TextLink underline href="mailto:info@macar.be">info@macar.be</TextLink>, qu&apos;il vienne d&apos;un
        expert ou d&apos;une société de détection de fuites.
      </>
    ),
  },
  {
    title: "Nous venons sur place",
    text: "Nous vérifions chaque poste du rapport, puis nous faisons un devis ligne par ligne, aligné sur ce rapport.",
  },
  {
    title: "Nous faisons les travaux",
    text: "Nous réparons la cause de la fuite et nous remettons en état les appartements touchés.",
  },
];

const serviceJsonLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${pageUrl}#service`,
  name: H1,
  serviceType: "Travaux en copropriété",
  description: DESCRIPTION,
  provider: { "@id": LOCAL_BUSINESS_ID },
  audience: { "@type": "Audience", audienceType: "Syndics et copropriétés" },
  areaServed: { "@type": "AdministrativeArea", name: "Région de Bruxelles-Capitale" },
  url: pageUrl,
};

export default function SyndicsPage() {
  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Accueil", url: `${baseUrl}/` },
          { name: "Syndics et copropriétés", url: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <main className="flex min-h-screen flex-col">
        <HeroWithPhoto
          name="syndics-hero"
          photo={{ src: "/blog/isolation-cover.jpg", alt: "Ouvrier sur un échafaudage, devant la façade d'un immeuble en briques" }}
        >
          <MainHeading>
            <h1 className="leading-tight">{H1}</h1>
          </MainHeading>
          <p className="mt-4 text-base lg:text-lg text-muted">
            Un toit plat qui fuit, une corniche abîmée, une décharge à remplacer sur plusieurs étages : nous
            travaillons pour des syndics et des copropriétés, avant tout à Bruxelles. Visite et devis gratuits.
            Pour une urgence, nous intervenons en journée, du lundi au vendredi.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <CallButton />
            <ButtonLink href="#contact" variant="tertiary">Demander un devis gratuit</ButtonLink>
          </div>
          <p className="mt-4 text-sm">
            <GoogleRating />
          </p>
        </HeroWithPhoto>

        <Screen name="syndics-works" customClassesInner="text-left">
          <SecondHeading>
            <h2>Ce que nous faisons dans un immeuble</h2>
          </SecondHeading>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {works.map((work) => (
              <Card key={work.title}>
                <IconBadge icon={work.icon} />
                <Card.Header>
                  <Card.Title>{work.title}</Card.Title>
                  <Card.Description>{work.text}</Card.Description>
                </Card.Header>
              </Card>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted">
            Le détail des techniques est sur les pages{" "}
            <TextLink underline href="/services/toiture">Toiture</TextLink>,{" "}
            <TextLink underline href="/services/renovation">Rénovation</TextLink> et{" "}
            <TextLink underline href="/services/plomberie">Plomberie</TextLink>.
          </p>
        </Screen>

        <Screen name="syndics-report" customClassesInner="text-left">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div className="relative aspect-video lg:aspect-auto lg:min-h-96 overflow-hidden rounded-3xl">
              <Image
                src="/blog/sinistre-cover.jpg"
                alt="Plafond d'appartement taché par une infiltration, un seau posé en dessous"
                fill
                sizes="(max-width: 1024px) 100vw, 80vw"
                className="object-cover"
              />
            </div>
            <div className="lg:py-4">
              <SecondHeading>
                <h2>Après un rapport d&apos;expert ou de détection de fuite</h2>
              </SecondHeading>
              <ol className="mt-8 flex flex-col gap-6">
                {reportSteps.map((step, i) => (
                  <li key={step.title} className="flex gap-4">
                    <span
                      aria-hidden
                      className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-medium text-accent-foreground"
                    >
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="font-medium text-foreground">{step.title}</h3>
                      <p className="mt-1 text-muted">{step.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-muted">
                À lire :{" "}
                <TextLink underline href="/blog/degats-eaux-toiture-sinistre-assurance">
                  Dégâts des eaux et sinistre toiture : que faire et comment gérer son dossier d&apos;assurance
                </TextLink>
              </p>
            </div>
          </div>
        </Screen>

        <Screen name="syndics-quote" customClassesInner="text-left">
          <SecondHeading>
            <h2>Un devis à présenter en assemblée générale</h2>
          </SecondHeading>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {quoteFacts.map((fact) => (
              <Card key={fact.title}>
                <IconBadge icon={fact.icon} />
                <Card.Header>
                  <Card.Title>{fact.title}</Card.Title>
                  <Card.Description>{fact.text}</Card.Description>
                </Card.Header>
              </Card>
            ))}
          </div>
        </Screen>

        <QuoteSection intro="Décrivez l'immeuble et les travaux dans le formulaire, nous revenons vers vous pour en parler." />

        <Screen name="syndics-zones" customClassesInner="text-left">
          <p className="pb-8 text-sm text-muted">
            Dans quelle commune se trouve votre immeuble ? Voir nos{" "}
            <TextLink underline href="/zones">zones desservies</TextLink>.
          </p>
        </Screen>
      </main>
    </>
  );
}
