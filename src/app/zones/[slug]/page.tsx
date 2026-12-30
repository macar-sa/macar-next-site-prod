import type { Metadata } from "next";
import { Separator } from "@heroui/react/separator";
import { ExternalLink } from "lucide-react";
import { notFound } from "next/navigation";
import Screen from "@/app/_components/screen";
import { MainHeading } from "@/app/_components/textStyles";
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
        <Screen name="zone-hero" customClassesInner="text-left" animate={false}>
          <div className="lg:mt-16 max-w-3xl xl:max-w-4xl">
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
            <div className="mt-8 flex flex-col gap-4 text-base lg:text-lg text-muted leading-relaxed lg:leading-7">
              {body.split("\n\n").map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {districts.map((d) => (
                <p key={d.slug}>
                  Voir aussi notre page{" "}
                  <TextLink underline href={`/zones/${d.slug}`}>{`${d.name} (${d.postal})`}</TextLink>.
                </p>
              ))}
            </div>
          </div>
        </Screen>

        {zone.headquarters && (
          <Screen name="zone-headquarters" customClassesInner="text-left">
            <div className="w-full max-w-full">
              <Separator className="mb-8" />
              <h2 className="mb-4 text-sm font-medium text-muted">Notre siège à {zone.name}</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl text-base">
                <div>
                  <p className="font-medium">Adresse</p>
                  <p className="mt-2 text-muted">
                    {address.streetAddress} <br />
                    B-{address.postalCode} Bruxelles/Brussel
                  </p>
                  <p className="mt-2 text-sm">
                    <TextLink
                      href={hasMap}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="gap-1"
                    >
                      Voir sur Google Maps
                      <ExternalLink className="w-3.5 h-3.5" aria-hidden />
                    </TextLink>
                  </p>
                </div>
                <div>
                  <p className="font-medium">Horaires</p>
                  <p className="mt-2 text-muted">
                    Lun-Ven · {weekdays.opens}-{weekdays.closes} <br />
                    Sam-Dim · Fermé
                  </p>
                </div>
              </div>
            </div>
          </Screen>
        )}

        <Screen name="zone-services" customClassesInner="text-left">
          <div className="w-full max-w-full">
            <Separator className="mb-8" />
            <h2 className="mb-4 text-sm font-medium text-muted">Nos services à {zone.name}</h2>
            <nav
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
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
          </div>
        </Screen>

        <Screen name="zone-other-zones" customClassesInner="text-left">
          <div className="w-full max-w-full pb-8">
            <Separator className="mb-8" />
            <h2 className="mb-4 text-sm font-medium text-muted">Autres zones desservies à Bruxelles</h2>
            <div className="flex flex-wrap gap-2">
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
