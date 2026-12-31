"use client";

import { Avatar, Button, Card, ScrollShadow } from "@heroui/react";
import { SecondHeading, P } from "@/app/_components/textStyles";
import { ButtonLink } from "@/app/_components/links";
import { Stars } from "@/app/_components/Stars";
import { ChevronDown, ChevronUp, ExternalLink } from "lucide-react";
import { useRef, useState, useEffect, useCallback, type FocusEvent } from "react";
import { useReducedMotion } from "framer-motion";
import { GOOGLE_REVIEWS_URL, GOOGLE_WRITE_REVIEW_URL, reviews, type GoogleReview } from "@/data/reviews";

// Auto-scroll speed: 1 px every 30 ms, as before, now driven by requestAnimationFrame.
const CAROUSEL_SPEED_PX_PER_MS = 1 / 30;

const CARD_BODY_HEIGHT = "10rem"; /* hauteur fixe pour éviter le déplacement au "Voir plus" */

// Initials shown by Avatar.Fallback while the photo loads, or instead of a photo that fails.
function getInitials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => Array.from(word)[0].toUpperCase())
    .join("");
}

// HeroUI v3 Card and Avatar with their own styles; the classes only size and place the card
// in the scrolling row.
function ReviewCard({ review, expanded, onToggle }: { review: GoogleReview; expanded: boolean; onToggle: () => void }) {
  // "Voir plus" when the 3-line clamp actually cuts the text, measured on the rendered card (a
  // character count missed short reviews in narrow cards). The length guess only serves the
  // first render, before measuring.
  const textRef = useRef<HTMLParagraphElement>(null);
  const [isClamped, setIsClamped] = useState(review.text.length > 180);
  useEffect(() => {
    const el = textRef.current;
    if (!el) return;
    const measure = () => setIsClamped(el.scrollHeight > el.clientHeight + 1);
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(el);
    return () => resize.disconnect();
  }, [expanded]);
  const needsExpand = expanded || isClamped;
  return (
    <Card className="shrink-0 w-[calc((100%-2rem)/3)] min-w-[260px] max-w-[400px] snap-start">
      <Card.Header>
        <div className="flex items-center gap-2">
          <Avatar size="sm">
            <Avatar.Image src={review.authorPhotoUrl} alt={review.authorName} referrerPolicy="no-referrer" />
            <Avatar.Fallback>{getInitials(review.authorName)}</Avatar.Fallback>
          </Avatar>
          <div className="flex flex-col min-w-0">
            <p className="font-semibold text-foreground text-sm truncate">{review.authorName}</p>
            <Stars rating={review.rating} />
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        <div className="flex flex-col" style={{ minHeight: CARD_BODY_HEIGHT, maxHeight: CARD_BODY_HEIGHT }}>
          {expanded ? (
            <div className="flex-1 min-h-0 overflow-y-auto pr-1 text-muted text-sm leading-relaxed whitespace-pre-line">
              {review.text}
            </div>
          ) : (
            <p ref={textRef} className="text-muted text-sm leading-relaxed whitespace-pre-line line-clamp-3">
              {review.text}
            </p>
          )}
          {needsExpand && (
            <Button variant="ghost" size="sm" onPress={onToggle} className="mt-2 self-start shrink-0">
              {expanded ? (
                <>
                  <ChevronUp aria-hidden /> Voir moins
                </>
              ) : (
                <>
                  <ChevronDown aria-hidden /> Voir plus
                </>
              )}
            </Button>
          )}
        </div>
      </Card.Content>
    </Card>
  );
}

export default function GoogleReviews() {
  const scrollRef = useRef<HTMLDivElement>(null);
  // The auto-scroll stops while the pointer or a finger is on the carousel, while the keyboard
  // focus is inside it, and never starts for visitors who ask for reduced motion (WCAG 2.2.2).
  const [isHovered, setIsHovered] = useState(false);
  const [hasFocus, setHasFocus] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isPaused = isHovered || hasFocus || !!prefersReducedMotion;
  const [expandedCards, setExpandedCards] = useState<Record<number, boolean>>({});

  const toggleCard = useCallback((index: number) => {
    setExpandedCards((prev) => ({ ...prev, [index]: !prev[index] }));
  }, []);

  useEffect(() => {
    if (isPaused || !scrollRef.current) return;
    const el = scrollRef.current;
    // Scroll-snap would catch each 1 px step and bring it back to the snap point, so snapping
    // and smooth scrolling are off while the carousel runs and restored on pause and unmount.
    el.style.scrollSnapType = "none";
    el.style.scrollBehavior = "auto";
    // The scroll range is measured once and on resize, not on every frame; the position is kept
    // as a float so sub-pixel steps add up even where the browser rounds scrollLeft.
    let maxScroll = el.scrollWidth - el.clientWidth;
    const resize = new ResizeObserver(() => { maxScroll = el.scrollWidth - el.clientWidth; });
    resize.observe(el);
    let position = el.scrollLeft;
    // A scroll made while the carousel runs (find in page, end of a swipe) moves the position:
    // carry on from there instead of pulling the row back. Our own sub-pixel writes stay within 2 px.
    const onScroll = () => {
      if (Math.abs(el.scrollLeft - position) > 2) position = el.scrollLeft;
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    let last: number | null = null;
    let frame = 0;
    const step = (now: number) => {
      if (last !== null && maxScroll > 0) {
        // Frames stop in a background tab: cap the step so coming back is not one big jump.
        const elapsed = Math.min(now - last, 50);
        // At the end of the list, loop back to the start.
        position = position >= maxScroll - 1 ? 0 : position + elapsed * CAROUSEL_SPEED_PX_PER_MS;
        el.scrollLeft = position;
      }
      last = now;
      frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      el.removeEventListener("scroll", onScroll);
      el.style.scrollSnapType = "";
      el.style.scrollBehavior = "smooth";
    };
  }, [isPaused]);

  const pauseCarousel = useCallback(() => setIsHovered(true), []);
  const resumeCarousel = useCallback(() => setIsHovered(false), []);
  const onFocusIn = useCallback(() => setHasFocus(true), []);
  // Focus moving between two buttons of the carousel stays inside: no resume.
  const onFocusOut = useCallback((e: FocusEvent<HTMLDivElement>) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHasFocus(false);
  }, []);

  return (
    <div className="w-full">
      <SecondHeading>
        <h2>Avis Google</h2>
      </SecondHeading>
      <P customClasses="mt-4 max-w-prose">
        <p>Découvrez ce que nos clients disent de leur expérience avec nous.</p>
      </P>
      <div className="w-full mt-6">
        {/* HeroUI v3 ScrollShadow: it is the scrolling row, and its fade marks the edge where more
            reviews follow. The auto-scroll moves its scrollLeft. */}
        <ScrollShadow
          ref={scrollRef}
          orientation="horizontal"
          hideScrollBar
          className="flex gap-4 overflow-y-hidden snap-x snap-proximity md:snap-mandatory py-2 px-3 -mx-1 min-h-[180px] touch-pan-x overscroll-x-contain overscroll-y-none"
          onMouseEnter={pauseCarousel}
          onMouseLeave={resumeCarousel}
          onTouchStart={pauseCarousel}
          onTouchEnd={resumeCarousel}
          onFocus={onFocusIn}
          onBlur={onFocusOut}
          style={{ scrollBehavior: "smooth", WebkitOverflowScrolling: "touch" }}
        >
          {reviews.map((review, i) => (
            <ReviewCard
              key={i}
              review={review}
              expanded={!!expandedCards[i]}
              onToggle={() => toggleCard(i)}
            />
          ))}
        </ScrollShadow>
        <div className="mt-4 flex flex-wrap gap-4">
          <ButtonLink href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" variant="tertiary">
            Voir tous les avis sur Google
            <ExternalLink aria-hidden />
          </ButtonLink>
          <ButtonLink href={GOOGLE_WRITE_REVIEW_URL} target="_blank" rel="noopener noreferrer" variant="tertiary">
            Laisser un avis
            <ExternalLink aria-hidden />
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}
