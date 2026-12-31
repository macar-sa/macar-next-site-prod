import { Star } from "lucide-react";

// Rating of one review, read as a single image ("5 étoiles").
export function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-0.5" role="img" aria-label={`${rating} étoiles`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          className={`w-3.5 h-3.5 ${i < rating ? "fill-amber-400 text-amber-400" : "text-separator"}`}
          aria-hidden
        />
      ))}
    </span>
  );
}
