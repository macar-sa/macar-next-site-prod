import Image from "next/image";
import Screen from "./screen";

// First screen of a page: text on the left, photo on the right (under the text on phones and
// tablets). The photo takes the height of the text, up to 36rem (stretched more, it blurs).
// It illustrates the work: its alt says what it shows, without presenting it as a Macar site.
export default function HeroWithPhoto({
  name,
  photo,
  children,
}: {
  name: string;
  photo: { src: string; alt: string };
  children: React.ReactNode;
}) {
  return (
    <Screen name={name} customClassesInner="text-left" animate={false}>
      <div className="lg:mt-4 grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
        <div className="lg:col-span-3 lg:py-8">{children}</div>
        <div className="relative lg:col-span-2 aspect-video lg:aspect-auto lg:min-h-96 lg:max-h-[36rem] overflow-hidden rounded-3xl">
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            priority
            // Wider than the frame: a landscape photo is cropped to a taller one.
            sizes="(max-width: 1024px) 100vw, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </Screen>
  );
}
