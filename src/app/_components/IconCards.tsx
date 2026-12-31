import type { LucideIcon } from "lucide-react";
import { Card } from "@heroui/react/card";
import { IconBadge } from "./IconBadge";

export type IconCard = { icon: LucideIcon; title: string; text: string };

// Grid of short cards, each one an icon, a title and a sentence.
export function IconCards({ items, columns = 4 }: { items: IconCard[]; columns?: 3 | 4 }) {
  return (
    <div className={`mt-8 grid grid-cols-1 gap-4 ${columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2 xl:grid-cols-4"}`}>
      {items.map((item) => (
        <Card key={item.title}>
          <IconBadge icon={item.icon} />
          <Card.Header>
            <Card.Title>{item.title}</Card.Title>
            <Card.Description>{item.text}</Card.Description>
          </Card.Header>
        </Card>
      ))}
    </div>
  );
}
