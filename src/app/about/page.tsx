import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { Glow } from "@/components/Glow";
import { TextLink } from "@/components/TextLink";
import { AboutPhotos } from "../AboutPhotos";

export const metadata: Metadata = {
  title: "O mnie | SolidnaWitryna",
  description: "Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji.",
};

/* Тексти дослівно з docs/about.md. */
export default function About() {
  return (
    <>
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

      <section
        id="about-experience"
        aria-labelledby="about-experience-title"
        className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
      >
        <h2 id="about-experience-title" className="text-heading">
          Z kim pracowałem
        </h2>
        <div className="flex max-w-reading flex-col items-start gap-6">
          <p>
            Na Upwork zrealizowałem 39 projektów i mam tam 100% Job Success. Współpracowałem między
            innymi ze szkołą sztuk walki z Kalifornii, izraelską firmą od monitoringu wideo i
            amerykańską platformą druku na żądanie. Teraz pracuję z firmami w Polsce.
          </p>
          <TextLink href="/#cases">Zobacz realizacje</TextLink>
        </div>
      </section>

      <section
        id="about-work"
        aria-labelledby="about-work-title"
        className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
      >
        <h2 id="about-work-title" className="text-heading">
          Jak wygląda współpraca
        </h2>
        <div className="flex max-w-reading flex-col gap-6">
          <p>
            Pracuję sam, dlatego od pierwszej wiadomości po opiekę nad stroną masz kontakt z jedną
            osobą. Najpierw pytam o twoją firmę i klientów, a dopiero potem projektuję.
          </p>
          <p>
            Korzystam przy tym z AI. Przyspiesza pracę, ale o tym, co trafia na stronę, decydujemy
            my: ty i ja.
          </p>
        </div>
      </section>

      {/* 375: кнопка на всю ширину. 768: за шириною напису. Від 1024: праворуч від тексту. */}
      <section
        id="about-cta"
        aria-labelledby="about-cta-title"
        className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section md:items-start lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex flex-col gap-4">
          <h2 id="about-cta-title" className="text-heading">
            Opowiedz mi o swojej firmie
          </h2>
          <p className="text-lead text-text-muted">
            Wystarczy kilka zdań. Odezwę się w ciągu doby.
          </p>
        </div>
        <Button size="lg" href="/contact">
          Napisz do mnie
        </Button>
      </section>
    </>
  );
}
