"use client";
import Image from "next/image";
import Screen from "./screen";
import { MainHeading, P, Raptor, SecondHeading } from "./textStyles";
import { ServiceCard } from "./ServiceCard";
import { ButtonLink, TextLink } from "./links";
import { CallButton } from "./CallButton";
import { ContactForm } from "@/components/contact_form";
import { LogoCarousel } from "./logocarousel";
import Statistics from "@/components/Statistics";
import GoogleReviews from "@/components/GoogleReviews";
import { Check, Star, ExternalLink } from "lucide-react";
import { RATING } from "@/lib/seo/localBusiness";
import { Accordion, Chip } from "@heroui/react";
import { onFaqTriggerKeyDown } from "./faqKeyboard";

export type FaqItem = { question: string; answer: string };

// Strengths listed next to the contact form, each one a HeroUI v3 Chip with a check icon.
const STRENGTHS = ["Réponse rapide", "Devis personnalisé et gratuit", "Experts Engagés", "Transparence", "Qualité"];

// One FAQ column: the HeroUI v3 Accordion with its own styles. The data-faq-* markers drive
// the arrow, Home and End keys of faqKeyboard.ts.
function FaqAccordion({ items }: { items: FaqItem[] }) {
  return (
    <Accordion data-faq-column>
      {items.map((item, i) => (
        <Accordion.Item key={i}>
          <Accordion.Heading level={2}>
            <Accordion.Trigger data-faq-trigger onKeyDown={onFaqTriggerKeyDown}>
              {item.question}
              <Accordion.Indicator />
            </Accordion.Trigger>
          </Accordion.Heading>
          <Accordion.Panel>
            <Accordion.Body>{item.answer}</Accordion.Body>
          </Accordion.Panel>
        </Accordion.Item>
      ))}
    </Accordion>
  );
}

export default function HomeView({ faq }: { faq: FaqItem[] }) {
  return (
    <main className="flex min-h-screen flex-col">
      <Screen name="landing page" animate={false}>
        <div className="lg:mt-16 grid lg:grid-cols-5 gap-8 text-left">
          <div className="col-span-3">
            <MainHeading>
              <h1 className="leading-tight">
                Rénovation, plomberie, électricité et toiture à Bruxelles
              </h1>
            </MainHeading>
            <p className="mt-3 text-base text-muted max-w-prose">
              Macar est une entreprise de rénovation, plomberie, installations
              électriques et toiture basée à Bruxelles (Belgique), active depuis
              2002.
            </p>
            {/* Phones: call and quote in the first screen (the right column comes after the logos). */}
            <div className="mt-6 flex flex-wrap gap-4 lg:hidden">
              <CallButton />
              <ButtonLink href="/#contact" variant="tertiary">Demander un devis gratuit</ButtonLink>
            </div>
            <p className="mt-4 text-sm">
              <TextLink
                href="/#reviews"
                className="gap-2"
                aria-label={`Note ${RATING.value.replace(".", ",")} sur 5, ${RATING.count} avis Google`}
              >
                <span className="flex items-center gap-0.5" aria-hidden>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                    />
                  ))}
                </span>
                <span>{RATING.value.replace(".", ",")}</span>
                <span>· {RATING.count} avis Google</span>
              </TextLink>
            </p>
            <div className="mt-4">
              <Raptor>
                <h5 className="mb-4 text-sm lg:text-base 2xl:text-lg">
                  &nbsp;&nbsp;Ils nous ont fait confiance
                </h5>
              </Raptor>
              <LogoCarousel />
            </div>
          </div>
          <div className="col-span-2">
            <P
              customClasses="mt-6 mb-6"
              content="Depuis 2002, notre équipe dédiée excelle dans la rénovation, la plomberie, les installations électriques et la toiture."
            />
            <div className="flex flex-wrap gap-4">
              <ButtonLink href="/#contact">Commencez votre projet !</ButtonLink>
              <ButtonLink href="/#services" variant="tertiary">Services</ButtonLink>
            </div>
          </div>
        </div>
        <div className="relative w-full mt-10 h-40 md:h-[400px]">
          <Image
            src="/landpage_pics/construction-tool.webp"
            alt="Chantier de rénovation Macar à Bruxelles"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1280px) 80vw, 1280px"
            className="object-cover"
          />
        </div>
      </Screen>

      <Screen name="Stats">
        <Statistics />
      </Screen>

      <Screen name="Avis Google" id="reviews">
        <GoogleReviews />
      </Screen>

      <Screen name="Nos Services" id="services">
        <div className="md:flex md:items-start justify-between">
          <div className="md:shrink-0 md:w-1/3">
            <SecondHeading>
              <h2>Nos Services</h2>
            </SecondHeading>
            <P customClasses="mt-4">
              <p className="leading-loose">
                Chez Macar, notre engagement envers nos clients est clair :
                nous croyons en la
                <span className="text-accent"> confiance</span>, la
                <span className="text-accent"> transparence</span>, et la
                <span className="text-accent"> qualité </span>
                à chaque étape de notre travail.
              </p>
            </P>
            <p className="mt-4 text-sm text-muted">
              Retrouvez le détail des prestations par domaine sur notre{" "}
              <TextLink underline href="/services">page Services</TextLink>.
            </p>
            <p className="mt-2 text-sm text-muted">
              Vous gérez un immeuble ? Voir nos{" "}
              <TextLink underline href="/syndics-et-coproprietes">travaux pour syndics et copropriétés</TextLink>.
            </p>
            <div className="mt-10 flex flex-col gap-3 w-fit">
              <ButtonLink href="/#contact" fullWidth>
                Commencez votre projet !
              </ButtonLink>
              <ButtonLink href="/services" variant="tertiary" fullWidth>
                Voir le détail des services
              </ButtonLink>
            </div>
          </div>
          <div className="md:w-2/3 md:pl-10 mt-10 md:mt-0">
            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-4">
              <ServiceCard
                href="/services/renovation"
                image="/services/renovation.png"
                imageAlt="Rénovation intérieure et extérieure par Macar"
                title="Rénovation intérieure et extérieure"
                description="Carrelage de salle de bain, isolation intérieure et extérieure, isolation de façade avec crépi, pose de parquet flottant, abattage de murs porteurs."
              />
              <ServiceCard
                href="/services/plomberie"
                image="/services/plomberie.png"
                imageAlt="Plomberie par Macar"
                title="Plomberie"
                description="Installation de robinetterie, remplacement de chauffe-eau et chaudière, installation complète de chauffage central, débouchage de canalisations, réparation de fuites."
              />
              <ServiceCard
                href="/services/electricite"
                image="/services/installation-electrique.png"
                imageAlt="Installation électrique par Macar"
                title="Installation Electrique"
                description="Mise aux normes de tableaux électriques, installation de prises de terre, pose de détecteurs de fumée, installation d'éclairage LED, câblage réseau."
              />
              <ServiceCard
                href="/services/toiture"
                image="/services/toiture.png"
                imageAlt="Toiture par Macar"
                title="Toiture"
                description="Remplacement de tuiles, construction de nouvelle toitures et charpentes, étanchéité de toit-terrasse, isolation, pose de velux, construction/réparation/nettoyage/entretien de corniches et gouttières."
              />
            </div>
          </div>
        </div>
      </Screen>

      <Screen name="Contact" id="contact">
        <div className="grid md:grid-cols-5 gap-8">
          <div className="col-span-2">
            <SecondHeading>
              <h2>Votre projet, notre mission!</h2>
            </SecondHeading>
            <P customClasses="mt-10">
              <p className="leading-loose">
                Macar est prêt à écouter et à mettre en action vos projets de
                rénovation. Remplissez ce formulaire et découvrez comment nous
                pouvons donner vie à vos idées avec efficacité et savoir-faire.
              </p>
            </P>
            <ul className="flex flex-wrap gap-3 mt-12">
              {STRENGTHS.map((label) => (
                <li key={label}>
                  <Chip color="accent" variant="soft" size="lg">
                    <Check aria-hidden size={14} />
                    <Chip.Label>{label}</Chip.Label>
                  </Chip>
                </li>
              ))}
            </ul>
            <div className="flex flex-col md:flex-col items-start gap-6 mt-12">
              <div>
                <P customClasses="font-medium">Téléphone</P>
                <P>
                  <TextLink href="tel:+32478235008">+32 478 23 50 08</TextLink>
                </P>
              </div>
              <div>
                <P customClasses="font-medium">Email</P>
                <P>
                  <TextLink href="mailto:info@macar.be">info@macar.be</TextLink>
                </P>
              </div>
              <div>
                <P customClasses="font-medium">Adresse</P>
                <P customClasses="text-muted">
                  {" "}
                  Avenue Prudent Bols, 43 <br />
                  B-1020 Bruxelles/Brussel
                </P>
                <p className="mt-2 text-sm">
                  <TextLink
                    href="https://www.google.com/maps/place/Macar+-+Construction,+Assistance,+R%C3%A9novation/@50.877796,4.3408706,17z/data=!3m1!4b1!4m6!3m5!1s0x47c3c3b79029f705:0xf83dc2c32ee6c273!8m2!3d50.877796!4d4.3408706!16s%2Fg%2F11lcp66xw1"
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
                <P customClasses="font-medium">Horaires</P>
                <P customClasses="text-muted">
                  Lun-Ven · 08:00-17:00 <br />
                  Sam-Dim · Fermé
                </P>
              </div>
            </div>
          </div>

          <div className="col-span-3"><ContactForm /></div>
        </div>
      </Screen>

      <Screen name="FAQ" id="faq">
        <SecondHeading customClasses="text-left">
          <h2>Questions fréquentes</h2>
        </SecondHeading>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <FaqAccordion items={faq.slice(0, Math.ceil(faq.length / 2))} />
          <FaqAccordion items={faq.slice(Math.ceil(faq.length / 2))} />
        </div>
      </Screen>
    </main>
  );
}
