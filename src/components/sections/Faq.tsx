import { Accordion } from "@/components/Accordion";
import { Glow } from "@/components/Glow";
import { TextLink } from "@/components/TextLink";
import { FaqIllustration } from "./FaqIllustration";
import { FORM_HREF } from "./links";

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

/* Залитої кнопки тут немає: до форми веде лише посилання в ліді (docs/homepage.md, розділ 8). */
export function Faq() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      {/* Від 1024 px колонка закріплена (sticky), поки їдуть питання: список набагато довший. */}
      <div className="flex flex-col gap-8 lg:sticky lg:top-section lg:self-start">
        <div data-reveal-children className="relative flex flex-col items-start gap-4">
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
        <div data-reveal className="hidden w-3/4 lg:block">
          <FaqIllustration />
        </div>
      </div>
      <div data-reveal>
        <Accordion items={faq} />
      </div>
    </section>
  );
}
