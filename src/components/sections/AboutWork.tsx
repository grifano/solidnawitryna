import { WorkIllustration } from "./AboutIllustrations";

/* Тексти дослівно з docs/about.md. */
export function AboutWork() {
  return (
    <section
      id="about-work"
      aria-labelledby="about-work-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      {/* Від 1024 px колонка закріплена (sticky), поки їде текст, як у FAQ. */}
      <div className="flex max-w-reading flex-col gap-8 lg:sticky lg:top-section lg:self-start">
        <h2 data-reveal id="about-work-title" className="text-heading">
          Jak wygląda współpraca
        </h2>
        <div className="lg:w-3/4">
          <WorkIllustration />
        </div>
      </div>
      <div data-reveal-children className="flex max-w-reading flex-col gap-6">
        <p>
          Pracuję sam, więc od pierwszej wiadomości po opiekę nad stroną rozmawiasz bezpośrednio ze
          mną. Najpierw pytam, po co ci strona, kim są twoi klienci i jak dziś do ciebie trafiają:
          dzwonią, piszą czy rezerwują przez aplikację.
        </p>
        <p>
          Jeśli w jakiejś sprawie mam inne zdanie, najpierw cię wysłucham, a potem wyjaśnię swoje.
          Gdy klienci oglądają twoją stronę głównie na telefonie, od telefonu zaczniemy. A jeśli
          tekst będzie za długi, zaproponuję, co skrócić.
        </p>
        <p>
          Korzystam też z AI. Przyspiesza pracę, ale o tym, co trafia na stronę, decydujemy
          my: ty i ja.
        </p>
      </div>
    </section>
  );
}
