import { Glow } from "@/components/Glow";
import { AboutPhotos } from "./AboutPhotos";

/* Тексти дослівно з docs/about.md. */
export function AboutIntro() {
  return (
    <section
      id="about-intro"
      aria-labelledby="about-intro-title"
      className="mx-auto grid max-w-page gap-8 py-section lg:grid-cols-2 lg:items-center"
    >
      <div data-enter-children className="relative flex max-w-reading flex-col gap-6">
        <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
        <h1 data-enter="title" id="about-intro-title" className="text-heading md:text-display">
          Nazywam się Serhii Orlenko
        </h1>
        <p className="text-lead text-text-muted">
          Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji.
        </p>
        <p>
          Pierwsze zlecenia na strony wziąłem w 2021 roku. Najbardziej lubię patrzeć, jak z luźnego
          pomysłu powstaje coś, z czego ludzie naprawdę korzystają.
        </p>
        <p>
          Latem 2025 roku sam byłem po drugiej stronie i przez cały sezon prowadziłem punkt z
          lodami. Przygotowałem dla niego stronę, ulotki i profil na Facebooku. Wiem więc, jak
          trudno znaleźć na to czas, kiedy masz na głowie całą firmę.
        </p>
        <p>Po pracy jeżdżę na rowerze i gram na gitarze.</p>
      </div>
      <AboutPhotos enter />
    </section>
  );
}
