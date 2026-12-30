import type { Metadata } from "next";
import { pageOpenGraph } from "@/lib/seo/openGraph";
import ServiceDetailBody from "@/app/_components/ServiceDetailBody";
import { toitureService } from "@/lib/services";

export const metadata: Metadata = {
  title: "Couvreur à Bruxelles : tuiles, toit plat, velux | Macar",
  description:
    "Macar, couvreur à Bruxelles depuis 2002 : couverture en tuiles, toit plat Derbigum/EPDM, velux et lucarnes, corniches et gouttières zinc. Devis gratuit.",
  alternates: { canonical: "/services/toiture" },
  openGraph: pageOpenGraph({ title: "Couvreur à Bruxelles | Macar", description: "Toiture en tuiles, toit plat Derbigum/EPDM, velux, corniches et gouttières zinc à Bruxelles. Devis gratuit.", path: "/services/toiture" }),
};

// Roofing ad landing page: Bruxelles-Ville and Laeken (headquarters) first, then the communes whose
// page describes roofing work.
const TOITURE_ZONES = ["bruxelles-ville", "laeken", "uccle", "woluwe-saint-pierre", "evere", "schaerbeek", "ixelles"];

export default function ToiturePage() {
  return (
    <ServiceDetailBody
      service={toitureService}
      zoneSlugs={TOITURE_ZONES}
      h1="Couvreur à Bruxelles : tuiles, toit plat, velux, corniches"
      intro="Macar intervient à Bruxelles pour tous vos travaux de toiture : couverture en tuiles, toit plat Derbigum et EPDM, velux et lucarnes, corniches et gouttières en zinc naturel, descentes d'eau pluviale. Devis gratuit, échafaudage chiffré dans le devis."
    />
  );
}
