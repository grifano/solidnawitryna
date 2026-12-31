import { UPWORK_PROFILE } from "@/app/company";
import { Button } from "@/components/Button";
import { Chip } from "@/components/Chip";
import { Glow } from "@/components/Glow";
import { TestimonialCard } from "@/components/TestimonialCard";
import { FORM_HREF } from "./links";
import { ReviewsIllustration } from "./ReviewsIllustration";

/*
 * Відгуки з Upwork (листопад 2026). Окремої сторінки для одного відгуку Upwork не має:
 * навіть посилання з кнопки «Share on LinkedIn» (/ab/g/pub/wom/prx/…) лише перенаправляє
 * на профіль. Тому ведемо прямо на профіль, на блок «Client feedback» (якір). Без входу
 * Upwork показує лише початок відгуку, тому оригінал англійською (дослівно, з помилками
 * автора) розгортається просто на картці. Пропуски (…) однакові в перекладі й оригіналі.
 * Randy G. = Randy W. George, sensei Fresno Samurai Arts (є на сторінці школи).
 * Ryan K. = Ryan Kelley, контракт «Webflow Expert for Website Portfolio» (травень 2023):
 * кілька власних сайтів, тож одного «сайту клієнта» для посилання немає.
 * Сама адреса — UPWORK_PROFILE у company.ts: вона потрібна ще й футеру.
 */
const testimonials = [
  {
    name: "Randy G.",
    role: "Sensei, Fresno Samurai Arts (USA)",
    quote:
      "Serhii jest życzliwy, profesjonalny i bardzo łatwo się z nim współpracuje! Przyszedł z pomocą, gdy mój webdeveloper zmagał się z problemami zdrowotnymi, i płynnie przejął jego pracę. Nadal będziemy wspólnie dbać o stronę i ją rozwijać. Cieszę się na kolejne projekty z Serhiim.",
    original:
      "Serhii is friendly, professional, and so easy to work with! He came to the rescue after my web developer had health issues and picked up the slack seamlessly. We'll continue to work together on website maintenance and improvements and I'm looking forward to working with Serhii on future projects.",
    siteHref: "https://www.fresnosamuraiarts.com/",
  },
  {
    name: "Ryan K.",
    role: "Przedsiębiorca, zleca projekty na Upwork od ponad 10 lat",
    quote:
      "Od ponad 10 lat zatrudniam freelancerów na Upwork i uważam, że Serhii jest jednym z najlepszych na świecie! To ekspert Webflow, a komunikacja z nim stoi na najwyższym poziomie. Doceniam jego uczciwość i gotowość, by »dać z siebie więcej« dla powodzenia projektu. Polecam go z pełnym przekonaniem. Zatrudnij go, a się nie rozczarujesz!",
    original:
      'In over 10 years of hiring freelancers on Upwork, I think Serhii is one of the very best in the world! He is an expert Webflow developer with top notch communication. I appreciated his honesty and willingness to "go the extra mile" to make sure the project was a success. Sehii gets my highest recommendation. Hire him and you won\'t be disappointed!',
  },
  {
    name: "Alexey K.",
    role: "C-Octopus, monitoring wideo dla produkcji (Izrael)",
    quote:
      "(…) Zleciliśmy Serhiiemu nową stronę i odświeżenie marki. Przedstawił nam bardzo ciekawe pomysły, wybraliśmy jeden z nich i na tej podstawie powstała strona. Uczciwość, profesjonalizm i łatwa komunikacja. Na pewno będziemy dalej współpracować.",
    original:
      "(…) We hired Serhii yo develop new website + rebranding. He brought us very interesting ideas, so we choose one and continue in developing the website. Integrity, professional and easy communication. Definitely will work with him in future.",
    siteHref: "https://www.c-octopus.co.il/",
  },
];

export function Reviews() {
  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      {/* Ілюстрація лише від 1024 px: на вужчих екранах вона відсувала б відгуки вниз. */}
      <div className="flex items-center justify-between gap-8">
        <div data-reveal-children className="relative flex flex-col items-start gap-4">
          <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
          <p className="text-label text-accent uppercase">Opinie klientów</p>
          <h2 id="reviews-title" className="text-heading">
            Jak klienci oceniają współpracę ze mną
          </h2>
          <p className="max-w-reading text-lead text-text-muted">
            Opinie pochodzą z platformy Upwork i zostały przetłumaczone na język polski.
            Oryginał możesz rozwinąć pod każdym tłumaczeniem.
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
        <div data-reveal className="hidden w-1/4 shrink-0 lg:block">
          <ReviewsIllustration />
        </div>
      </div>

      {/* items-start: кожна картка своєї висоти, розгорнутий оригінал не розтягує сусідні. */}
      <ul data-reveal-children className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          /* 768–1023: дві колонки, третя картка займає весь ряд, щоб не лишати дірки. */
          <li key={t.name} className="md:last:col-span-2 lg:last:col-span-1">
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

      <div data-reveal className="flex w-full flex-col md:w-auto md:flex-row">
        <Button size="lg" href={FORM_HREF}>
          Napisz, czego potrzebujesz
        </Button>
      </div>
    </section>
  );
}
