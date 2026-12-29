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
      <div className="relative flex max-w-reading flex-col gap-6">
        <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
        <h1 id="about-intro-title" className="text-heading md:text-display">
          Nazywam się Serhii Orlenko
        </h1>
        <p className="text-lead text-text-muted">
          Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji.
        </p>
        <p>
          Zanim zająłem się projektowaniem, prowadziłem własną kawiarnię. Pamiętam, jak łatwo
          odłożyć stronę na później, kiedy na miejscu czekają klienci i dostawy. Dlatego
          przejmuję cały ten temat: od pierwszego szkicu po poprawki, gdy strona już działa.
        </p>
      </div>
      <AboutPhotos />
    </section>
  );
}
