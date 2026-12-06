import { Button } from "@/components/Button";
import { RotatingWord } from "@/components/RotatingWord";
import { SPLASH_MS } from "@/app/introTiming";
import { CASES_HREF, FORM_CTA, FORM_HREF } from "./links";

/*
 * Для кого сайти (родовий відмінок після «dla»). Транспортних компаній тут немає свідомо:
 * конкуренція з роботодавцем. Слова стоять у заголовку h1 капслоком у рядку «Strona dla […],»:
 * щоб від 1024 px він лишався одним рядком (896 px), слово має бути не довшим за «MECHANIKÓW».
 */
const AUDIENCES = [
  "mechaników",
  "fryzjerów",
  "dentystów",
  "szkół tańca",
  "tatuatorów",
  "lektorów",
  "szkół jazdy",
];

/* Перший екран (docs/homepage.md, id: top). Тексти з docs/teksty-glowna.md. */
export function Hero() {
  return (
    <section id="top" className="mx-auto flex max-w-page flex-col items-start gap-6 py-section">
      {/* Заголовок на всю ширину. Кожен рядок (data-intro="line") після заставки виринає
          знизу зі своєї смуги (див. Intro). Слово, що змінюється, стоїть в окремому рядку:
          дужки стоять на місці, а ширина між ними плавно йде за словом (fitWidth).
          Дужки й слово в кольорі бренду (accent); скрінрідер дужок не читає.
          Слова починають мінятися, коли заставка зникла. */}
      <h1 className="text-heading uppercase md:text-display">
        {/* Від 1024 px «Strona dla [słowo],» стоїть в одному рядку (найдовше 867 px з 896).
            Вужче рядок переноситься лише перед дужкою: «[słowo],» не розривається. */}
        <span data-intro="line" className="block">
          <span className="block">
            Strona dla{" "}
            <span className="whitespace-nowrap">
              <span className="text-accent">
                <span aria-hidden="true">[</span>
                <RotatingWord words={AUDIENCES} interval={2000} startDelay={SPLASH_MS} fitWidth />
                <span aria-hidden="true">]</span>
              </span>
              ,
            </span>
          </span>
        </span>
        <span data-intro="line" className="block">
          <span className="block">o którą nie musisz się martwić</span>
        </span>
      </h1>
      <p data-intro="reveal" className="max-w-reading text-lead text-text-muted">
        Ty zajmujesz się klientami, a ja stroną, także po jej uruchomieniu. Na wiadomości
        odpisuję w ciągu doby.
      </p>
      {/* Головна дія — кнопка до форми; поруч не друга кнопка, а посилання на роботи.
          375: кнопка на всю ширину, посилання під нею. Від 768: в ряд. */}
      <div
        data-intro="reveal"
        className="flex w-full flex-col items-center gap-4 md:w-auto md:flex-row md:gap-6"
      >
        <Button size="lg" href={FORM_HREF} className="w-full md:w-auto">
          {FORM_CTA}
        </Button>
        <Button size="lg" variant="link" href={CASES_HREF}>
          Zobacz realizacje
        </Button>
      </div>
    </section>
  );
}
