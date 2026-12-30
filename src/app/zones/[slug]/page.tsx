import type { Metadata } from "next";
import { Card } from "@heroui/react/card";
import { Clock, ExternalLink, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import Screen from "@/app/_components/screen";
import HeroWithPhoto from "@/app/_components/HeroWithPhoto";
import { GoogleRating } from "@/app/_components/GoogleRating";
import { LeakPageLink } from "@/app/_components/LeakPageLink";
import { IconBadge } from "@/app/_components/IconBadge";
import { MainHeading, SecondHeading } from "@/app/_components/textStyles";
import { ButtonLink, TextLink } from "@/app/_components/links";
import { CallButton } from "@/app/_components/CallButton";
import { ServiceCard } from "@/app/_components/ServiceCard";
import { Breadcrumbs } from "@/app/_components/jsonld";
import { communes, getZone, quartiers, zones } from "@/lib/seo/communes";
import { services } from "@/lib/services";
import { LOCAL_BUSINESS_ID, localBusinessJsonLd } from "@/lib/seo/localBusiness";
import { intros } from "./intros";
import { pageOpenGraph } from "@/lib/seo/openGraph";

const baseUrl = "https://www.macar.be";
// Headquarters block: address, hours and map link come from the business data.
const { address, openingHoursSpecification, hasMap } = localBusinessJsonLd;
const [weekdays] = openingHoursSpecification;

export function generateStaticParams() {
  return zones.map((z) => ({ slug: z.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const zone = getZone(slug);
  if (!zone) return {};
  return {
    title: `Rénovation, plomberie, électricité et toiture à ${zone.name} | Macar`,
    description: `Macar intervient à ${zone.name} (${zone.postal}) pour la rénovation, la plomberie, l'électricité et la toiture. Devis gratuit, équipe basée à Bruxelles depuis 2002.`,
    alternates: { canonical: `/zones/${zone.slug}` },
    openGraph: pageOpenGraph({
      title: `Rénovation à ${zone.name} | Macar`,
      description: `Rénovation, plomberie, électricité et toiture à ${zone.name}. Devis gratuit.`,
      path: `/zones/${zone.slug}`,
    }),
  };
}

export default async function ZonePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const zone = getZone(slug);
  if (!zone) notFound();

  const pageUrl = `${baseUrl}/zones/${zone.slug}`;
  // No generic fallback: a zone without its own text fails the static build.
  const body = intros[zone.slug];
  if (!body) throw new Error(`Texte manquant pour la zone ${zone.slug} (zones/[slug]/intros.ts)`);
  // First paragraph next to the photo, the others below it (data-zone-text: read by the e2e tests).
  const [lead, ...paragraphs] = body.split("\n\n");

  // Set on a district (Laeken), and districts of this commune (Bruxelles-Ville).
  const parent = zone.partOf ? getZone(zone.partOf) : undefined;
  const districts = quartiers.filter((q) => q.partOf === zone.slug);

  const localServiceJsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Rénovation, plomberie, électricité et toiture à ${zone.name}`,
    description: `Macar, entreprise de rénovation, plomberie, électricité et toiture intervenant à ${zone.name} et dans toute la Région de Bruxelles-Capitale.`,
    provider: { "@id": LOCAL_BUSINESS_ID },
    areaServed: parent
      ? { "@type": "Place", name: zone.name, containedInPlace: { "@type": "City", name: parent.name } }
      : { "@type": "City", name: zone.name },
    url: pageUrl,
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Accueil", url: `${baseUrl}/` },
          { name: "Zones", url: `${baseUrl}/zones` },
          { name: zone.name, url: pageUrl },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localServiceJsonLd) }}
      />
      <main className="flex min-h-screen flex-col">
        <HeroWithPhoto
          name="zone-hero"
          photo={{ src: "/blog/toiture-cover.jpg", alt: "Couvreur qui pose des ardoises sur le toit d'une maison de ville" }}
        >
          <MainHeading>
            <h1 className="leading-tight">
              Rénovation, plomberie, électricité et toiture à {zone.name}
            </h1>
          </MainHeading>
          {/* Buttons before the long introduction, so a phone shows them in the first screen. */}
          <div className="mt-6 flex flex-wrap gap-4">
            <CallButton />
            <ButtonLink href="/#contact" variant="tertiary">Demander un devis gratuit</ButtonLink>
          </div>
          <p className="mt-4 text-sm">
            <GoogleRating />
          </p>
          <div className="mt-8 flex flex-col gap-4 text-base lg:text-lg text-muted leading-relaxed lg:leading-7">
            <p data-zone-text>{lead}</p>
            {districts.map((d) => (
              <p key={d.slug}>
                Voir aussi notre page{" "}
                <TextLink underline href={`/zones/${d.slug}`}>{`${d.name} (${d.postal})`}</TextLink>.
              </p>
            ))}
          </div>
        </HeroWithPhoto>

        {paragraphs.length > 0 && (
          <Screen name="zone-text" customClassesInner="text-left">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-12 text-base text-muted leading-relaxed">
              {paragraphs.map((paragraph) => (
                <p key={paragraph} data-zone-text>{paragraph}</p>
              ))}
            </div>
          </Screen>
        )}

        {zone.headquarters && (
          <Screen name="zone-headquarters" customClassesInner="text-left">
            <SecondHeading>
              <h2>Notre siège à {zone.name}</h2>
            </SecondHeading>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card>
                <IconBadge icon={MapPin} />
                <Card.Header>
                  <Card.Title>Adresse</Card.Title>
                  <Card.Description>
                    {address.streetAddress} <br />
                    B-{address.postalCode} Bruxelles/Brussel
                  </Card.Description>
                </Card.Header>
                <Card.Footer>
                  <TextLink href={hasMap} target="_blank" rel="noopener noreferrer" className="gap-1 text-sm">
                    Voir sur Google Maps
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                  </TextLink>
                </Card.Footer>
              </Card>
              <Card>
                <IconBadge icon={Clock} />
                <Card.Header>
                  <Card.Title>Horaires</Card.Title>
                  <Card.Description>
                    Lun-Ven · {weekdays.opens}-{weekdays.closes} <br />
                    Sam-Dim · Fermé
                  </Card.Description>
                </Card.Header>
              </Card>
            </div>
          </Screen>
        )}

        <Screen name="zone-services" customClassesInner="text-left">
          <div className="w-full max-w-full">
            <SecondHeading>
              <h2>Nos services à {zone.name}</h2>
            </SecondHeading>
            <nav
              className="mt-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
              aria-label={`Services Macar à ${zone.name}`}
            >
              {services.map((s) => (
                <ServiceCard
                  key={s.id}
                  href={`/services/${s.id}`}
                  image={s.image}
                  title={s.title}
                  description={s.summary}
                  footer="Voir le détail"
                />
              ))}
            </nav>
            <p className="mt-6 text-sm text-muted">
              <LeakPageLink />
            </p>
          </div>
        </Screen>

        <Screen name="zone-other-zones" customClassesInner="text-left">
          <div className="w-full max-w-full pb-8">
            <SecondHeading>
              <h2>Autres zones desservies à Bruxelles</h2>
            </SecondHeading>
            <div className="mt-8 flex flex-wrap gap-2">
              {communes
                .filter((c) => c.slug !== zone.slug)
                .map((c) => (
                  <ButtonLink key={c.slug} href={`/zones/${c.slug}`} variant="tertiary" size="sm">
                    {c.name}
                  </ButtonLink>
                ))}
            </div>
          </div>
        </Screen>
      </main>
    </>
  );
}
