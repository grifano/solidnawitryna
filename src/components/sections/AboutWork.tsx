import { WorkIllustration } from "./AboutIllustrations";

/* Тексти дослівно з docs/about.md. */
export function AboutWork() {
  return (
    <section
      id="about-work"
      aria-labelledby="about-work-title"
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2"
    >
      <div className="flex max-w-reading flex-col gap-8">
        <h2 id="about-work-title" className="text-heading">
          Jak wygląda współpraca
        </h2>
        <div className="lg:w-3/4">
          <WorkIllustration />
        </div>
      </div>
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
  );
}
