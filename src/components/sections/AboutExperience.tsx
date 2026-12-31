import { LINKEDIN_PROFILE, UPWORK_PROFILE } from "@/app/company";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TextLink } from "@/components/TextLink";
import { ExperienceIllustration } from "./AboutIllustrations";

/* Тексти дослівно з docs/about.md. Відгук з Upwork (грудень 2022), оригінал дослівно, пропуск (…) однаковий. */
export function AboutExperience() {
  return (
    <section
      id="about-experience"
      aria-labelledby="about-experience-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      {/* Від 1024 px колонка закріплена (sticky), поки їде текст, як у FAQ. */}
      <div className="flex max-w-reading flex-col gap-8 lg:sticky lg:top-section lg:self-start">
        <h2 data-reveal id="about-experience-title" className="text-heading">
          Z kim pracowałem
        </h2>
        <div className="lg:w-3/4">
          <ExperienceIllustration />
        </div>
      </div>
      <div data-reveal-children className="flex max-w-reading flex-col items-start gap-6">
        <p>
          Na Upwork zrealizowałem 39 projektów i mam tam 100% Job Success. Projektowałem między
          innymi dla szkoły sztuk walki z Kalifornii i izraelskiej firmy od monitoringu wideo.
        </p>
        <p>
          Dłużej, od 2023 do 2025 roku, pracowałem nad SimplePrint, amerykańską platformą do
          zamawiania nadruków na koszulkach i innych produktach. Założyciel przyszedł z pierwszymi
          pomysłami na logo. Zostawiłem jego symbol listka, dobrałem krój pisma i kolory, a potem
          zaprojektowałem i wdrożyłem stronę z katalogiem. Postępy omawialiśmy co tydzień.
        </p>
        <p>
          Teraz projektuję dla firm w Polsce: szkół, studiów, gabinetów i warsztatów. Jeśli działasz
          w innej branży, też napisz.
        </p>
        <TextLink href="/#cases">Zobacz realizacje</TextLink>
        <TestimonialCard
          name="Elena B."
          role="Klientka z Upwork"
          quote="Serhii ukończył stronę, nad którą długo pracowali inni freelancerzy i którą w zasadzie porzucili. Uratował projekt i doprowadził go do końca. (…) Nadal będę z nim współpracować przy aktualizacjach strony."
          original="Serhii successfully completed a website that was a long time in the making by other freelancers who basically abandoned it. He saved the project, and took it to the finish line. (…) I will continue working with him on website updates."
          translated
          sourceHref={UPWORK_PROFILE}
        />
        <p>
          Ukończyłem półroczny kurs UX/UI w GoIT, a teraz rozwijam też własną aplikację mobilną.
          Więcej o moim doświadczeniu znajdziesz na{" "}
          {/* Крапка не відривається від посилання на новий рядок. */}
          <span className="whitespace-nowrap">
            <TextLink href={LINKEDIN_PROFILE}>LinkedIn</TextLink>.
          </span>
        </p>
      </div>
    </section>
  );
}
