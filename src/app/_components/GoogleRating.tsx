import { Star } from "lucide-react";
import { TextLink } from "./links";
import { RATING } from "@/lib/seo/localBusiness";

// Google rating, linked to the reviews of the home page.
export function GoogleRating() {
  const value = RATING.value.replace(".", ",");
  return (
    <TextLink
      href="/#reviews"
      className="gap-2"
      aria-label={`Note ${value} sur 5, ${RATING.count} avis Google`}
    >
      <span className="flex items-center gap-0.5" aria-hidden>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
        ))}
      </span>
      <span>{value}</span>
      <span>· {RATING.count} avis Google</span>
    </TextLink>
  );
}
