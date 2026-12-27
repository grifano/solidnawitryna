import Image from "next/image";
import { Accordion } from "@/components/Accordion";
import { BackdropSection } from "@/components/BackdropSection";
import { Button } from "@/components/Button";
import { CaptionedPhoto } from "@/components/CaptionedPhoto";
import { Chip } from "@/components/Chip";
import { Glow } from "@/components/Glow";
import { Logo } from "@/components/Logo";
import { Navigation } from "@/components/Navigation";
import { PinnedRow } from "@/components/PinnedRow";
import { PosterText } from "@/components/PosterText";
import { PricingCard } from "@/components/PricingCard";
import { RotatingWord } from "@/components/RotatingWord";
import { ServiceRow } from "@/components/ServiceRow";
import { SiteHeader } from "@/components/SiteHeader";
import { StatementText } from "@/components/StatementText";
import { TestimonialCard } from "@/components/TestimonialCard";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";
import aboutApron from "@/assets/about-apron.jpg";
import aboutBike from "@/assets/about-bike.jpg";
import aboutPortrait from "@/assets/about-portrait.jpg";
import cOctopusCover from "@/assets/c-octopus-cover.jpeg";
import fresnoCover from "@/assets/fresno-samurai-arts-cover.jpeg";
import portrait from "@/assets/serhii.jpg";
import simpleprintCover from "@/assets/simpleprint-cover.jpeg";
import { COMPANY_ADDRESS, COMPANY_NAME, COMPANY_NIP, EMAIL, EMAIL_LABEL, PRIVACY_HREF } from "./company";
import { ContactForm } from "./ContactForm";
import { FaqIllustration } from "./FaqIllustration";
import { FormIllustration } from "./FormIllustration";
import { HeroStage } from "./HeroStage";
import { EditIllustration, StatsIllustration } from "./PricingIllustrations";
import { ReviewsIllustration } from "./ReviewsIllustration";
import {
  CareIllustration,
  LogoIllustration,
  SiteIllustration,
} from "./ServiceIllustrations";

const menu = [
  { label: "Usługi", href: "#services" },
  { label: "Realizacje", href: "#cases" },
  { label: "Cennik", href: "#pricing" },
  { label: "O mnie", href: "#about" },
  { label: "Kontakt", href: "#form" },
];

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

/* Одна дія на сторінці — форма (docs/plan.md). Calendly поки немає. */
const FORM_HREF = "#form";
const CASES_HREF = "#cases";

/*
 * Проєкти для мініатюр у Usługi. Сторінок кейсів ще немає, тому ведемо на секцію Realizacje.
 */
const fresno = { title: "Fresno Samurai Arts", href: CASES_HREF, image: fresnoCover };
const cOctopus = { title: "C-Octopus", href: CASES_HREF, image: cOctopusCover };
const simplePrint = { title: "SimplePrint", href: CASES_HREF, image: simpleprintCover };

/* Тексти дослівно з docs/homepage.md, розділ 3. */
const services = [
  {
    title: "Strona firmy",
    description:
      "Przedstawiam twoją ofertę tak, aby klient szybko zrozumiał, czym się zajmujesz i jak się z tobą skontaktować.",
    illustration: <SiteIllustration />,
    works: [fresno, cOctopus, simplePrint],
  },
  {
    title: "Logo na start",
    description:
      "Firmie bez logo projektuję prosty znak i dobieram do niego kolory oraz krój pisma. Jest to wliczone w opłatę startową.",
    illustration: <LogoIllustration />,
    works: [cOctopus, simplePrint],
  },
  {
    title: "Opieka po starcie",
    description:
      "Po publikacji aktualizuję stronę, wykonuję kopie zapasowe i monitoruję jej działanie. Nie zajmuję się pozycjonowaniem, ale pomogę ci znaleźć agencję.",
    illustration: <CareIllustration />,
  },
];

/* Тексти дослівно з docs/homepage.md, розділ 4. */
const cases = [
  {
    ...fresno,
    description:
      "Strona szkoły sztuk walki z Kalifornii. Na podstawie logo i tekstów klienta zaprojektowałem i wdrożyłem całość w 2–3 tygodnie.",
  },
  {
    ...cOctopus,
    description:
      "Izraelska firma dostarczająca monitoring wideo dla zakładów produkcyjnych. Opracowałem kilka propozycji nowej identyfikacji, a na podstawie wybranej zaprojektowałem i wdrożyłem stronę.",
  },
  {
    ...simplePrint,
    description:
      "Amerykańska platforma druku na żądanie. Zaprojektowałem logo z identyfikacją wizualną oraz stronę z katalogiem produktów.",
  },
];

/*
 * Відгуки з Upwork (листопад 2026). Окремої сторінки для одного відгуку Upwork не має:
 * навіть посилання з кнопки «Share on LinkedIn» (/ab/g/pub/wom/prx/…) лише перенаправляє
 * на профіль. Тому ведемо прямо на профіль, на блок «Client feedback» (якір). Без входу
 * Upwork показує лише початок відгуку, тому оригінал англійською (дослівно, з помилками
 * автора) розгортається просто на картці. Пропуски (…) однакові в перекладі й оригіналі.
 * Randy G. = Randy W. George, sensei Fresno Samurai Arts (є на сторінці школи).
 * Ryan K. = Ryan Kelley, контракт «Webflow Expert for Website Portfolio» (травень 2023):
 * кілька власних сайтів, тож одного «сайту клієнта» для посилання немає.
 */
const UPWORK_PROFILE =
  "https://www.upwork.com/freelancers/~018d80f89cc75022e7#portal-feedbacks-section";

/*
 * Футер. Тексти дослівно з docs/homepage.md, розділ 10. Пошта й дані фірми — у company.ts.
 * Адреси профілів має дати Сергій. Поки адреси немає, посилання вимкнене (без href).
 */
const PROFILES = [
  { label: "LinkedIn", href: "" },
  { label: "Behance", href: "" },
  { label: "Upwork", href: UPWORK_PROFILE },
];
const COMPANY = [COMPANY_NAME, `NIP ${COMPANY_NIP}`, COMPANY_ADDRESS];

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

/*
 * Тексти дослівно з docs/teksty-glowna.md, розділ 6; цифри лише з docs/monetyzacja.md.
 * \u00a0 — нерозривний пробіл: сума не розривається між рядками.
 */
const START_FEATURES = [
  "Projekt i wdrożenie strony",
  "Domena na pierwszy rok",
  "Proste logo dla firm, które go nie mają",
];

const plans = [
  {
    title: "Pakiet Rozszerzony",
    illustration: <StatsIllustration />,
    prices: [
      { amount: "500\u00a0zł", unit: "na start", features: START_FEATURES },
      {
        amount: "+\u00a0300\u00a0zł",
        unit: "miesięcznie",
        features: [
          "Aktualizacja tekstów bez limitu",
          "3 większe zmiany w miesiącu",
          "Kopie zapasowe i monitoring strony",
          "Usuwanie błędów bez dodatkowych opłat",
          "Statystyki odwiedzin strony",
        ],
      },
    ],
    priceNote: "Ceny netto. Brutto: 615\u00a0zł na start i 369\u00a0zł miesięcznie.",
  },
  {
    title: "Pakiet Podstawowy",
    illustration: <EditIllustration />,
    prices: [
      { amount: "300\u00a0zł", unit: "na start", features: START_FEATURES },
      {
        amount: "+\u00a0150\u00a0zł",
        unit: "miesięcznie",
        features: [
          "Aktualizacja tekstów bez limitu",
          "1 większa zmiana w miesiącu",
          "Kopie zapasowe i monitoring strony",
          "Usuwanie błędów bez dodatkowych opłat",
        ],
        missing: ["Statystyki odwiedzin strony"],
      },
    ],
    priceNote: "Ceny netto. Brutto: 369\u00a0zł na start i 184,50\u00a0zł miesięcznie.",
  },
];

/*
 * Тексти дослівно з docs/teksty-glowna.md, розділ 8; факти лише з docs/monetyzacja.md.
 * Ціна зміни понад ліміт стоїть на сайті тільки тут.
 * \u00a0 і \u2060 — щоб сума, «w Google» і «12-miesięcznej» не розривалися між рядками.
 */
const faq = [
  {
    question: "Ile trwa przygotowanie strony?",
    answer:
      "Zwykle tydzień lub dwa od otrzymania materiałów. Prosta strona może być gotowa nawet w jeden dzień.",
  },
  {
    question: "Jakie materiały muszę przygotować?",
    answer:
      "Potrzebuję tekstów o twojej firmie, zdjęć, danych kontaktowych, godzin otwarcia i cennika usług. Jeśli masz logo, prześlij je razem z resztą. Gdy czegoś zabraknie, dam ci znać.",
  },
  {
    question: "Ile kosztuje utrzymanie strony internetowej?",
    answer:
      "Płacisz stały miesięczny abonament, którego cenę znajdziesz w sekcji Cennik. Opieka nad stroną obejmuje hosting, aktualizacje, kopie zapasowe, monitoring i usuwanie błędów. Domenę na pierwszy rok pokrywa opłata startowa, a od drugiego roku opłacasz ją samodzielnie.",
  },
  {
    question: "Czy cena może się zmienić?",
    answer:
      "Umowa obowiązuje 12 miesięcy i w tym czasie cena pozostaje stała. Później o każdej zmianie ceny uprzedzam z miesięcznym wyprzedzeniem.",
  },
  {
    question: "Ile kosztują prace spoza pakietu?",
    answer:
      "Każda większa zmiana ponad limit pakietu kosztuje 100\u00a0zł netto (123\u00a0zł brutto). Sklep internetowy, rezerwacje online i nowe podstrony wyceniam indywidualnie.",
  },
  {
    question: "Czy otrzymam fakturę VAT?",
    answer:
      "Tak, fakturę VAT otrzymasz za opłatę startową i za każdy abonament. Wystawiam ją w KSeF, a kopię w PDF wysyłam e-mailem.",
  },
  {
    question: "Jak zgłosić zmianę na stronie?",
    answer:
      "Napisz do mnie i prześlij nowy tekst lub zdjęcia. Teksty aktualizuję bez limitu, a większe zmiany, takie jak nowa sekcja, w ramach pakietu. Wprowadzam je zwykle w ciągu jednego lub dwóch dni roboczych.",
  },
  {
    question: "Czy mogę samodzielnie edytować stronę?",
    answer:
      "Strona nie ma panelu do edycji, ponieważ zmiany wprowadzam za ciebie. Wystarczy, że prześlesz nowy tekst, a podmienię go bez dodatkowych opłat. Jeśli potrzebujesz własnego panelu, wycenię go osobno.",
  },
  {
    question: "Co z domeną, którą już mam?",
    answer:
      "Domena pozostaje na twoim koncie, a ja podłączam ją do nowej strony. Poczta w tej domenie działa bez zmian.",
  },
  {
    question: "Kto jest właścicielem strony?",
    answer:
      "Po 12 opłaconych miesiącach strona i domena przechodzą na twoją własność. Do tego czasu korzystasz ze strony w ramach abonamentu. Później mogę nadal się nią opiekować.",
  },
  {
    question: "Czy mogę zrezygnować przed upływem roku?",
    answer:
      "Tak, z miesięcznym okresem wypowiedzenia. Po jego zakończeniu strona przestaje działać, a domenę przekazuję tobie. Możesz też zachować stronę, jeśli opłacisz abonament za miesiące pozostałe do końca 12-\u2060miesięcznej umowy.",
  },
  {
    question: "Czy potrzebuję strony, skoro mam profil na Facebooku?",
    answer:
      "Profil w mediach społecznościowych dobrze pokazuje, co dzieje się w firmie na bieżąco. Na stronie klient od razu znajduje ofertę, ceny i kontakt, także wtedy, gdy nie ma konta na Facebooku. Jedno dobrze uzupełnia drugie.",
  },
  {
    question: "Czy strona będzie na pierwszym miejscu w\u00a0Google?",
    answer:
      "Tego nie mogę zagwarantować, ponieważ o kolejności wyników decyduje Google. Przygotowuję stronę tak, aby wyszukiwarka mogła ją poprawnie odczytać. Nie zajmuję się pozycjonowaniem, ale pomogę ci znaleźć agencję.",
  },
];

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-control bg-accent px-4 py-2 text-body-strong text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10 outline-accent focus-visible:outline-2 focus-visible:outline-offset-3"
      >
        Przejdź do treści
      </a>

      <SiteHeader
        start={
          <>
            {/* Лого лежить зверху й має фон: підпис виїжджає з-під нього (див. HeroStage). */}
            <Logo
              href="#top"
              label="solidnawitryna.pl, strona główna"
              className="relative z-10 bg-canvas pr-2 group-data-scrolled/header:bg-transparent"
            />
            <div
              data-intro="by"
              className="relative z-0 hidden items-center gap-3 border-l border-line pl-4 opacity-0 md:flex"
            >
              <Image
                src={portrait}
                alt=""
                sizes="2rem"
                className="aspect-portrait size-8 rounded-control object-cover"
              />
              <span data-intro="by-text" className="text-caption whitespace-nowrap text-text-muted">
                by{" "}
                <span className="text-body-strong block text-text md:inline">
                  Serhii Orlenko
                </span>
              </span>
            </div>
          </>
        }
      >
        {/* Поля панелі меню такі самі, як поля сторінки: пункти стоять на одній лінії з контентом. */}
        <Navigation
          items={menu}
          label="Menu główne"
          menuLabel="Menu"
          panelClassName="max-lg:px-4 md:max-lg:px-16"
          panelFooter={
            <div className="flex flex-col gap-6">
              <div className="flex flex-col md:flex-row">
                <Button size="lg" href={FORM_HREF}>
                  Napisz, czego potrzebujesz
                </Button>
              </div>
              {/* Пошту (mailto:) додати, коли буде справжня адреса: tempmail@mail.com чужа. */}
              {/* Від 768 px фото й підпис стоять у шапці. */}
              <p className="flex items-center gap-3 text-caption text-text-muted md:hidden">
                <Image
                  src={portrait}
                  alt=""
                  sizes="2rem"
                  className="aspect-portrait size-8 rounded-control object-cover"
                />
                <span>
                  by <span className="text-body-strong text-text">Serhii Orlenko</span>
                </span>
              </p>
            </div>
          }
        />
      </SiteHeader>

      {/* overflow-x-clip: портрет у HeroStage відкочується за правий край. На телефоні clip на body
          цього не стримує (сторінка ширшала до 426 px), тому обрізаємо ще й тут. */}
      <main id="main" className="overflow-x-clip px-4 md:px-16">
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

        <section
          id="services"
          aria-labelledby="services-title"
          className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
        >
          <div className="relative flex flex-col items-start gap-4">
            <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
            <h2 id="services-title" className="text-heading">
              Strona internetowa dla firmy wraz ze stałą opieką
            </h2>
            <p className="max-w-reading text-lead text-text-muted">
              Prosta strona jest zwykle gotowa w jeden dzień, większy projekt zajmuje tydzień
              lub dwa.
            </p>
          </div>

          <ul className="flex flex-col gap-6">
            {services.map((service) => (
              <li key={service.title}>
                <ServiceRow {...service} />
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col md:w-auto md:flex-row">
            <Button size="lg" href={FORM_HREF}>
              Napisz, czego potrzebujesz
            </Button>
          </div>
        </section>

        <section
          id="cases"
          aria-labelledby="cases-title"
          className="mx-auto max-w-page border-t border-line py-section has-data-pinned:py-0"
        >
          <PinnedRow
            intro={
              <div className="relative flex flex-col items-start gap-4">
                <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
                <h2 id="cases-title" className="text-heading">
                  Projekty dla firm z USA i Izraela
                </h2>
                <p className="max-w-reading text-lead text-text-muted">
                  Doświadczenie zdobyte przy tych projektach wykorzystuję teraz we współpracy z
                  firmami w Polsce.
                </p>
              </div>
            }
          >
            {cases.map((item) => (
              <WorkCard
                key={item.title}
                {...item}
                linkLabel="Zobacz projekt"
                sizes="(min-width: 90rem) 41rem, (min-width: 64rem) 50vw, (min-width: 48rem) 60vw, 92vw"
                className="w-full"
              />
            ))}
          </PinnedRow>
        </section>

        <section
          id="reviews"
          aria-labelledby="reviews-title"
          className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
        >
          {/* Ілюстрація лише від 1024 px: на вужчих екранах вона відсувала б відгуки вниз. */}
          <div className="flex items-center justify-between gap-8">
            <div className="relative flex flex-col items-start gap-4">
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
            <div className="hidden w-1/4 shrink-0 lg:block">
              <ReviewsIllustration />
            </div>
          </div>

          {/* items-start: кожна картка своєї висоти, розгорнутий оригінал не розтягує сусідні. */}
          <ul className="grid items-start gap-6 md:grid-cols-2 lg:grid-cols-3">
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

          <div className="flex w-full flex-col md:w-auto md:flex-row">
            <Button size="lg" href={FORM_HREF}>
              Napisz, czego potrzebujesz
            </Button>
          </div>
        </section>

        {/* Тексти дослівно з docs/homepage.md, розділ 5a. Не заголовок: це думка між секціями. */}
        <section
          id="statement"
          className="mx-auto flex max-w-page flex-col gap-6 border-t border-line py-section"
        >
          <StatementText highlight="Dobrą firmę widać" lines={["od pierwszego", "kliknięcia"]} />
          <p className="text-heading text-text-muted">
            Zanim klient zadzwoni, zagląda na twoją stronę.
          </p>
        </section>

        <section
          id="pricing"
          aria-labelledby="pricing-title"
          className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
        >
          <div className="relative flex flex-col items-start gap-4">
            <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
            <h2 id="pricing-title" className="text-heading">
              Ile kosztuje strona internetowa dla firmy?
            </h2>
            <p className="max-w-reading text-lead text-text-muted">
              Płacisz jednorazową opłatę startową, a następnie miesięczny abonament za opiekę.
              Po 12 opłaconych miesiącach strona i domena przechodzą na twoją własność.
            </p>
          </div>

          <ul className="grid gap-6 md:grid-cols-2">
            {plans.map((plan) => (
              <li key={plan.title}>
                <PricingCard {...plan} />
              </li>
            ))}
          </ul>

          <div className="flex w-full flex-col md:w-auto md:flex-row">
            <Button size="lg" href={FORM_HREF}>
              Napisz, czego potrzebujesz
            </Button>
          </div>
        </section>

        {/* Тексти дослівно з docs/homepage.md, розділ 7. Фон усієї сторінки тут темно-синій в обох
            темах. Від'ємні поля гасять поля main: без JS свій фон секції йде на всю ширину екрана.
            Весь текст кольором text, без text-muted. */}
        <BackdropSection
          id="about"
          aria-labelledby="about-title"
          className="-mx-4 flex min-h-dvh flex-col justify-center px-4 py-section md:-mx-16 md:px-16"
        >
          <div className="mx-auto grid w-full max-w-page gap-8 lg:grid-cols-2">
            <div className="flex max-w-reading flex-col gap-6">
              <h2 id="about-title" className="text-heading">
                Nazywam się Serhii i projektuję strony dla firm z całej Polski
              </h2>
              <p className="text-lead">
                Prowadziłem kiedyś kawiarnię, dlatego wiem, ile czasu i uwagi wymaga własna
                firma. Strona internetowa często schodzi wtedy na dalszy plan. Projektuję dla
                szkół, studiów, gabinetów i warsztatów, ale chętnie pracuję też z firmami z
                innych branż.
              </p>
              <p className="text-lead">
                Nie jestem agencją, dlatego wszystko ustalasz bezpośrednio ze mną. Poprawki w
                tekście i nowe zdjęcia wprowadzam zwykle w ciągu jednego lub dwóch dni
                roboczych. W pracy korzystam z AI i nie ograniczają mnie szablony kreatorów,
                więc dopasowuję stronę do potrzeb twojej firmy.
              </p>
            </div>

            {/* До 1024 px фото над текстом. Далі праворуч і закріплені (sticky), поки текст їде.
                Усі три квадратні: велике на дві колонки рівне двом малим із проміжком. */}
            <div className="order-first grid max-w-reading grid-cols-3 gap-3 self-start md:gap-4 lg:sticky lg:top-section lg:order-none lg:w-full lg:max-w-none">
              <CaptionedPhoto
                image={aboutPortrait}
                alt="Serhii Orlenko w okularach i niebieskiej bandanie"
                caption="Serhii Orlenko"
                sizes="(min-width: 90rem) 27rem, (min-width: 64rem) 30vw, (min-width: 48rem) 24rem, 64vw"
                className="col-span-2 row-span-2"
              />
              <CaptionedPhoto
                image={aboutApron}
                alt="Serhii w żółtym fartuchu je deser przy drewnianym stoliku"
                caption="W kawiarni"
                sizes="(min-width: 90rem) 13rem, (min-width: 64rem) 15vw, (min-width: 48rem) 12rem, 31vw"
              />
              <CaptionedPhoto
                image={aboutBike}
                alt="Serhii w kasku rowerowym na pomoście nad wodą"
                caption="Na rowerze"
                sizes="(min-width: 90rem) 13rem, (min-width: 64rem) 15vw, (min-width: 48rem) 12rem, 31vw"
              />
            </div>
          </div>
        </BackdropSection>

        {/* Залитої кнопки тут немає: до форми веде лише посилання в ліді (docs/homepage.md, розділ 8). */}
        <section
          id="faq"
          aria-labelledby="faq-title"
          className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
        >
          {/* Від 1024 px колонка закріплена (sticky), поки їдуть питання: список набагато довший. */}
          <div className="flex flex-col gap-8 lg:sticky lg:top-section lg:self-start">
            <div className="relative flex flex-col items-start gap-4">
              <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
              <h2 id="faq-title" className="text-heading">
                Pytania o współpracę
              </h2>
              <p className="max-w-reading text-lead text-text-muted">
                Jeśli nie znajdziesz tu odpowiedzi na swoje pytanie,{" "}
                {/* Крапка не відривається від посилання на новий рядок. */}
                <span className="whitespace-nowrap">
                  <TextLink href={FORM_HREF}>napisz do mnie w formularzu</TextLink>.
                </span>
              </p>
            </div>
            {/* Лише від 1024 px: на вужчих екранах відсувала б питання вниз. */}
            <div className="hidden w-3/4 lg:block">
              <FaqIllustration />
            </div>
          </div>
          <Accordion items={faq} />
        </section>

        {/* Тексти — docs/teksty-glowna.md, розділ 9; тексти самої форми — contact-form.ts. */}
        <section
          id="form"
          aria-labelledby="form-title"
          className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2 lg:items-start"
        >
          <div className="flex flex-col gap-8">
            <div className="relative flex flex-col items-start gap-4">
              <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
              <h2 id="form-title" className="text-heading md:text-display">
                Napisz, czego potrzebujesz
              </h2>
              <p className="max-w-reading text-lead text-text-muted">
                Opisz w kilku zdaniach swoją firmę i to, czego oczekujesz od nowej strony.
                Szczegóły ustalimy wspólnie.
              </p>
            </div>
            {/* Лише від 1024 px, як у FAQ: на вужчих екранах відсувала б форму вниз. */}
            <div className="hidden w-3/4 lg:block">
              <FormIllustration />
            </div>
          </div>
          <ContactForm email={EMAIL} privacyHref={PRIVACY_HREF} />
        </section>
      </main>

      {/* Окремо від main: відкрите меню робить футер недоступним (Navigation шукає body > footer). */}
      <footer id="footer" className="px-4 md:px-16">
        <div className="mx-auto flex max-w-page flex-col gap-8 border-t border-line pt-section pb-8">
          <div className="flex flex-col gap-4">
            <PosterText text="Zaczynamy?" />
            <p className="text-heading text-text-muted">Dobra strona zaczyna się od rozmowy.</p>
          </div>

          {/* Контакт у коді перший: на 375 він стоїть над профілями. Від 768 px він праворуч. */}
          <div className="flex flex-col gap-8 md:flex-row-reverse md:justify-between">
            <div className="flex flex-col gap-4 md:items-start">
              <div className="flex flex-col items-start gap-2">
                <p className="text-lead text-text-muted">Wolisz napisać bezpośrednio?</p>
                <TextLink size="lg" href={`mailto:${EMAIL}`} disabled={!EMAIL}>
                  {EMAIL_LABEL}
                </TextLink>
              </div>
              <Button size="lg" href={FORM_HREF}>
                Napisz, czego potrzebujesz
              </Button>
            </div>
            <div className="flex flex-col gap-2">
              <p className="text-lead text-text-muted">Znajdziesz mnie też na</p>
              <ul className="flex flex-col items-start gap-2 lg:flex-row lg:gap-8">
                {PROFILES.map((profile) => (
                  <li key={profile.label}>
                    <TextLink size="lg" href={profile.href} disabled={!profile.href}>
                      {profile.label}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 375: одне під одним. 768–1439: два рядки. 1440: один рядок, порядок як в описі. */}
          <div className="flex flex-col items-start gap-3 border-t border-line pt-6 text-caption text-text-muted md:items-stretch xl:flex-row xl:justify-between xl:gap-6">
            <div className="contents md:flex md:justify-between md:gap-6 xl:contents">
              <p>© 2026 SolidnaWitryna</p>
              <p className="max-md:order-1 xl:order-1">
                <TextLink size="sm" href={PRIVACY_HREF}>
                  Polityka prywatności
                </TextLink>
              </p>
            </div>
            <div className="contents md:flex md:justify-between md:gap-6 xl:contents">
              <p className="md:shrink-0">Projektuję i prowadzę strony firm z całej Polski.</p>
              <p className="md:text-right">{COMPANY.join(" · ")}</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
