import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { TestimonialCard } from "@/components/TestimonialCard";
import { FORM_CTA, FORM_HREF } from "./links";

/*
 * Відгуки з Upwork (листопад 2026). Посилання на Upwork дозволені на картках відгуків і у футері
 * (docs/plan.md): людина може перевірити, що відгуки справжні. Окремої сторінки для одного
 * відгуку Upwork не має: навіть посилання з кнопки «Share on LinkedIn» (/ab/g/pub/wom/prx/…) лише
 * перенаправляє на профіль. Тому ведемо прямо на профіль, на блок «Client feedback» (якір). Без
 * входу Upwork показує лише початок відгуку, тому оригінал англійською (дослівно, з помилками
 * автора) розгортається просто на картці. Пропуски (…) однакові в перекладі й оригіналі.
 * Randy G. = Randy W. George, sensei Fresno Samurai Arts (є на сторінці школи).
 * Ryan K. = Ryan Kelley, контракт «Webflow Expert for Website Portfolio» (травень 2023):
 * кілька власних сайтів, тож одного «сайту клієнта» для посилання немає.
 */
const UPWORK_PROFILE =
  "https://www.upwork.com/freelancers/~018d80f89cc75022e7#portal-feedbacks-section";

const testimonials = [
  {
    name: "Randy G.",
    role: "Sensei, Fresno Samurai Arts (USA)",
    quote:
      "Serhii jest życzliwy, profesjonalny i bardzo łatwo się z nim współpracuje! Przyszedł z pomocą, gdy mój webdeveloper miał problemy zdrowotne, i płynnie przejął jego pracę. Dalej będziemy razem dbać o stronę i ją ulepszać, i cieszę się na kolejne wspólne projekty.",
    original:
      "Serhii is friendly, professional, and so easy to work with! He came to the rescue after my web developer had health issues and picked up the slack seamlessly. We'll continue to work together on website maintenance and improvements and I'm looking forward to working with Serhii on future projects.",
    siteHref: "https://www.fresnosamuraiarts.com/",
  },
  {
    name: "Ryan K.",
    role: "Przedsiębiorca, zleca projekty na Upwork od ponad 10 lat",
    quote:
      "Od ponad 10 lat zatrudniam freelancerów na Upwork i uważam, że Serhii jest jednym z najlepszych na świecie! To ekspert od Webflow, a komunikacja z nim jest na najwyższym poziomie. Doceniam jego uczciwość i gotowość, by »dać z siebie więcej«, żeby projekt się udał. Serhii ma moją najwyższą rekomendację. Zatrudnij go, a nie będziesz rozczarowany!",
    original:
      'In over 10 years of hiring freelancers on Upwork, I think Serhii is one of the very best in the world! He is an expert Webflow developer with top notch communication. I appreciated his honesty and willingness to "go the extra mile" to make sure the project was a success. Sehii gets my highest recommendation. Hire him and you won\'t be disappointed!',
  },
  {
    name: "Alexey K.",
    role: "C-Octopus, monitoring wideo dla produkcji (Izrael)",
    quote:
      "(…) Zatrudniliśmy Serhiiego do nowej strony i odświeżenia marki. Przyniósł bardzo ciekawe pomysły, wybraliśmy jeden i na nim zbudowaliśmy stronę. Uczciwość, profesjonalizm i łatwa komunikacja. Na pewno będziemy dalej współpracować.",
    original:
      "(…) We hired Serhii yo develop new website + rebranding. He brought us very interesting ideas, so we choose one and continue in developing the website. Integrity, professional and easy communication. Definitely will work with him in future.",
    siteHref: "https://www.c-octopus.co.il/",
  },
];

/* Відгуки (docs/homepage.md, id: reviews). Тексти поки лише тут, у docs/teksty-glowna.md їх немає. */
export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <div className="flex flex-col items-start gap-4">
        <p className="text-label text-accent uppercase">Opinie klientów</p>
        <h2 id="reviews-title" className="text-heading">
          Co mówią ci, którzy już ze mną pracowali
        </h2>
        <p className="max-w-reading text-lead text-text-muted">
          Opinie z platformy Upwork, przetłumaczone na polski. Oryginał każdej
          opinii można rozwinąć pod tłumaczeniem.
        </p>
        <ul className="flex flex-wrap gap-3">
          <li>
            <Chip>100% Job Success na Upwork</Chip>
          </li>
          <li>
            <Chip>39 zrealizowanych projektów</Chip>
          </li>
        </ul>
      </div>

      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          /* 768–1023: дві колонки, третя картка займає весь ряд, щоб не лишати дірки. */
          <li key={t.name} className="flex md:last:col-span-2 lg:last:col-span-1">
            <TestimonialCard
              {...t}
              translated
              sourceHref={UPWORK_PROFILE}
              revealDelay={i * 120}
              className="w-full"
            />
          </li>
        ))}
      </ul>

      <div className="flex w-full flex-col md:w-auto md:flex-row">
        <Button size="lg" href={FORM_HREF}>
          {FORM_CTA}
        </Button>
      </div>
    </section>  );
}
