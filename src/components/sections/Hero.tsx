import { Button } from "@/components/Button";
import { HeroStage } from "./HeroStage";
import { CASES_HREF, FORM_HREF } from "./links";

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-page items-center gap-8 py-section lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-6">
        {/* Тексти — docs/teksty-glowna.md, розділ 2. Eyebrow немає (рішення 6.12.2026).
            Слово, що друкувалося (RotatingWord), прибрано 31.12.2026.
            Рух виходу (data-enter) дає PageMotion. */}
        <h1 data-enter="title" className="text-heading uppercase md:text-display">
          <span className="block">
            Strona dla{" "}
            <span className="whitespace-nowrap">
              <span className="text-accent">twórców</span>,
            </span>
          </span>
          o którą nie musisz się martwić
        </h1>
        <p data-enter className="max-w-reading text-lead text-text-muted">
          Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji, a ty
          możesz skupić się na klientach.
        </p>
        {/* 375: кнопки на всю ширину, одна під одною. Від 768: за шириною тексту, в ряд. */}
        <div
          data-enter
          className="flex w-full flex-col gap-4 md:w-auto md:flex-row md:flex-wrap"
        >
          <Button size="lg" href={FORM_HREF}>
            Napisz, czego potrzebujesz
          </Button>
          {/* Поруч лише текстове посилання, не друга кнопка (docs/plan.md). */}
          <a
            href={CASES_HREF}
            className="self-start rounded-control py-3 text-body-strong text-accent underline-offset-4 outline-accent hover:underline md:self-center focus-visible:outline-2 focus-visible:outline-offset-3"
          >
            Zobacz realizacje
          </a>
        </div>
      </div>

      <HeroStage />
    </section>
  );
}
