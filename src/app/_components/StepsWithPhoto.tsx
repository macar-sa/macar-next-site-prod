import Image from "next/image";
import Screen from "./screen";
import { SecondHeading } from "./textStyles";

export type Step = { title: string; text: React.ReactNode };

// Numbered steps with a photo on their left, or under them on phones and tablets, where it would
// otherwise follow the photo of the first screen. As in HeroWithPhoto, the alt says what the photo
// shows, without presenting it as a Macar site.
export default function StepsWithPhoto({
  name,
  title,
  photo,
  steps,
  children,
}: {
  name: string;
  title: string;
  photo: { src: string; alt: string };
  steps: Step[];
  children?: React.ReactNode;
}) {
  return (
    <Screen name={name} customClassesInner="text-left">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div className="lg:py-4">
          <SecondHeading>
            <h2>{title}</h2>
          </SecondHeading>
          <ol className="mt-8 flex flex-col gap-6">
            {steps.map((step, i) => (
              <li key={step.title} className="flex gap-4">
                <span
                  aria-hidden
                  className="flex size-10 shrink-0 items-center justify-center rounded-full bg-accent font-medium text-accent-foreground"
                >
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-medium text-foreground">{step.title}</h3>
                  <p className="mt-1 text-muted">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
          {children}
        </div>
        <div className="relative lg:order-first aspect-video lg:aspect-auto lg:min-h-96 overflow-hidden rounded-3xl">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </Screen>
  );
}
