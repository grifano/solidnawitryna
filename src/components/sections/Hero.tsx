import { Button } from "@/components/Button";
import { RotatingWord } from "@/components/RotatingWord";
import { HeroStage } from "./HeroStage";
import { CASES_HREF, FORM_HREF } from "./links";

/*
 * Для кого сайти (родовий відмінок після «dla»). Транспортних компаній тут немає свідомо:
 * конкуренція з роботодавцем.
 */
const AUDIENCES = [
  "twórców",
  "lektorów",
  "szkół",
  "warsztatów",
  "gabinetów",
  "salonów",
];

export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto grid max-w-page items-center gap-8 py-section lg:grid-cols-2"
    >
      <div className="flex flex-col items-start gap-6">
        {/* Тексти — docs/teksty-glowna.md, розділ 2. Eyebrow немає (рішення 6.12.2026).
            Слово, що змінюється, стоїть у кінці окремого рядка: запас під найдовше слово
            лишається порожнім місцем праворуч, і текст не стрибає. */}
        <h1 className="text-heading uppercase md:text-display">
          <span className="block">
            Strona dla{" "}
            <span className="whitespace-nowrap">
              <RotatingWord
                words={AUDIENCES}
                suffix=","
                waitFor='[data-sc="splash"]:not([hidden])'
                className="text-accent"
              />
            </span>
          </span>
          o którą nie musisz się martwić
        </h1>
        <p data-intro="reveal" className="max-w-reading text-lead text-text-muted">
          Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji, a ty
          możesz skupić się na klientach.
        </p>
        {/* 375: кнопки на всю ширину, одна під одною. Від 768: за шириною тексту, в ряд. */}
        <div
          data-intro="reveal"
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
