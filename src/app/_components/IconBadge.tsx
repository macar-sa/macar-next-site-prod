import type { LucideIcon } from "lucide-react";

// Decorative icon in a soft accent square, at the top of a card.
export function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
      <Icon aria-hidden className="size-6" />
    </span>
  );
}
