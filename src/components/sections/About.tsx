import { TextLink } from "@/components/TextLink";
import { AboutPhotos } from "./AboutPhotos";

/* Тексти дослівно з docs/homepage.md, розділ 7. Фон і висота як у решти секцій (рішення 29.12.2026). */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      <div data-reveal-children className="flex max-w-reading flex-col gap-6">
        <h2 id="about-title" className="text-heading">
          Nazywam się Serhii i projektuję strony dla firm z całej Polski
        </h2>
        <p className="text-lead">
          Sam prowadziłem punkt z lodami, dlatego wiem, ile czasu wymaga własna firma. Nie jestem
          agencją, więc wszystko ustalasz bezpośrednio ze mną.
        </p>
        <TextLink href="/about" className="self-start">
          Więcej o mnie
        </TextLink>
      </div>

      {/* До 1024 px фото над текстом, далі праворуч. */}
      <AboutPhotos className="order-first lg:order-none" />
    </section>
  );
}
