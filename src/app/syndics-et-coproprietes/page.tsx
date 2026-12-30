import type { Metadata } from "next";
import { Card } from "@heroui/react/card";
import { Separator } from "@heroui/react/separator";
import Screen from "@/app/_components/screen";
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
    title: "Toit plat",
    text: "Étanchéité refaite en Derbigum ou en EPDM, isolation, relevés, avaloirs et coupoles.",
  },
  {
    title: "Corniches et descentes d'eau",
    text: "Chéneaux et solins en zinc, boiseries de corniche, avaloirs, descentes d'eau pluviale.",
  },
  {
    title: "Cheminées",
    text: "Joints refaits, cimentage, solins et étanchéité autour de la cheminée.",
  },
  {
    title: "Façade",
    text: "Joints de briques refaits, cimentage, peinture, isolation sous crépi.",
  },
  {
    title: "Balcons et terrasses",
    text: "Armatures traitées contre la rouille, ciment réparé, étanchéité, carrelage, peinture des dessous et des balustrades.",
  },
  {
    title: "Canalisations",
    text: "Décharges remplacées sur plusieurs étages, tuyaux en grès remplacés par du PVC, chambres de visite créées ou refaites.",
  },
  {
    title: "Hall et cage d'escalier",
    text: "Carrelage du hall, remplacement de vitres dans la cage d'escalier.",
  },
  {
    title: "Appartements après une fuite",
    text: "Plafonds, enduisage, peinture, carrelage et parquet remis en état.",
  },
];

const quoteFacts = [
  "Chaque poste est détaillé, et l'échafaudage est toujours chiffré à part.",
  "Quand deux solutions sont possibles, nous pouvons les chiffrer en options dans le même devis.",
  "Le devis est gratuit et valable 30 jours.",
  "Le paiement est réparti sur le chantier : 5 % à la signature, 40 % au début des travaux, 45 % en cours de chantier et 10 % à la fin.",
  "Les démarches auprès de la commune et de la police (stationnement, échafaudage sur le trottoir) restent à la charge de la copropriété.",
  "Nous sommes couverts par une assurance responsabilité civile entreprise, pendant le chantier et après la livraison.",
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
        <Screen name="syndics-hero" customClassesInner="text-left" animate={false}>
          <div className="lg:mt-16 max-w-3xl xl:max-w-4xl">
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
          </div>
        </Screen>

        <Screen name="syndics-works" customClassesInner="text-left">
          <Separator className="mb-8" />
          <SecondHeading>
            <h2>Ce que nous faisons dans un immeuble</h2>
          </SecondHeading>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
            {works.map((work) => (
              <Card key={work.title}>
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

        <Screen name="syndics-quote" customClassesInner="text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12">
            <div>
              <SecondHeading>
                <h2>Un devis à présenter en assemblée générale</h2>
              </SecondHeading>
              <ul className="mt-6 text-base text-muted leading-relaxed space-y-2 list-disc list-outside pl-5 max-w-prose">
                {quoteFacts.map((fact) => (
                  <li key={fact}>{fact}</li>
                ))}
              </ul>
            </div>
            <div>
              <SecondHeading>
                <h2>Après un rapport d&apos;expert ou de détection de fuite</h2>
              </SecondHeading>
              <div className="mt-6 flex flex-col gap-4 text-base text-muted leading-relaxed max-w-prose">
                <p>
                  Une société de détection de fuites ou un expert a rendu son rapport ? Envoyez-le-nous à{" "}
                  <TextLink underline href="mailto:info@macar.be">info@macar.be</TextLink>. Nous venons vérifier les
                  postes sur place, puis nous faisons un devis ligne par ligne, aligné sur ce rapport.
                </p>
                <p>
                  Nous réparons la cause de la fuite et nous remettons en état les appartements touchés.
                </p>
                <p>
                  À lire :{" "}
                  <TextLink underline href="/blog/degats-eaux-toiture-sinistre-assurance">
                    Dégâts des eaux et sinistre toiture : que faire et comment gérer son dossier d&apos;assurance
                  </TextLink>
                </p>
              </div>
            </div>
          </div>
        </Screen>

        <QuoteSection intro="Décrivez l'immeuble et les travaux dans le formulaire, nous revenons vers vous pour en parler." />

        <Screen name="syndics-zones" customClassesInner="text-left">
          <Separator className="mb-8" />
          <p className="pb-8 text-sm text-muted">
            Dans quelle commune se trouve votre immeuble ? Voir nos{" "}
            <TextLink underline href="/zones">zones desservies</TextLink>.
          </p>
        </Screen>
      </main>
    </>
  );
}
