import Screen from "./screen";
import { SecondHeading } from "./textStyles";
import { TextLink } from "./links";
import { ContactForm } from "@/components/contact_form";
import { PHONE_HREF, PHONE_LABEL } from "./CallButton";

// Quote request on the page itself (service pages, syndics page): the id "contact" keeps the
// page's own #contact links on the page.
export default function QuoteSection({ intro }: { intro: string }) {
  return (
    <Screen name="quote" id="contact" customClassesInner="text-left">
      <div className="grid md:grid-cols-5 gap-8">
        <div className="md:col-span-2">
          <SecondHeading>
            <h2>Demander un devis gratuit</h2>
          </SecondHeading>
          <p className="mt-6 text-base text-muted leading-relaxed">{intro}</p>
          <p className="mt-6 text-base">
            Vous préférez appeler ?{" "}
            <TextLink href={PHONE_HREF}>{PHONE_LABEL}</TextLink>
          </p>
          <p className="mt-1 text-sm text-muted">Du lundi au vendredi, de 8 h à 17 h.</p>
        </div>
        <div className="md:col-span-3">
          <ContactForm />
        </div>
      </div>
    </Screen>
  );
}
