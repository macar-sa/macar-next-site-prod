import { Card } from "@heroui/react/card";
import Screen from "./screen";
import { SecondHeading } from "./textStyles";
import { TextLink } from "./links";
import { Stars } from "./Stars";
import { GOOGLE_REVIEWS_URL } from "@/data/reviews";
import type { ReviewQuote } from "@/data/reviewQuotes";
import { ExternalLink } from "lucide-react";

// Three Google reviews before the quote form. No profile photo: they come from Google's servers
// and stay on the home page.
export default function ClientQuotes({ quotes }: { quotes: ReviewQuote[] }) {
  return (
    <Screen name="client-quotes" customClassesInner="text-left">
      <SecondHeading>
        <h2>Ce que disent nos clients</h2>
      </SecondHeading>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {quotes.map((q) => (
          <Card key={q.authorName}>
            <Stars rating={q.rating} />
            <Card.Content>
              <blockquote className="text-sm leading-relaxed text-muted whitespace-pre-line">
                {`«\u00a0${q.text}\u00a0»`}
              </blockquote>
            </Card.Content>
            <Card.Footer>
              <p className="text-sm">
                <span className="font-medium">{q.authorName}</span>
                {q.translated && <span className="text-muted"> (traduit de l&apos;italien)</span>}
              </p>
            </Card.Footer>
          </Card>
        ))}
      </div>
      <p className="mt-4 text-sm">
        <TextLink href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="gap-1">
          Voir tous les avis sur Google
          <ExternalLink className="w-3.5 h-3.5" aria-hidden />
        </TextLink>
      </p>
    </Screen>
  );
}
