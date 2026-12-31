import { StatementText } from "@/components/StatementText";

/* Тексти дослівно з docs/homepage.md, розділ 5a. Не заголовок: це думка між секціями. */
export function Statement() {
  return (
    <section
      id="statement"
      className="mx-auto flex max-w-page flex-col gap-6 border-t border-line py-section"
    >
      <StatementText highlight="Dobrą firmę widać" lines={["od pierwszego", "kliknięcia"]} />
      <p data-reveal className="text-heading text-text-muted">
        Zanim klient zadzwoni, zagląda na twoją stronę.
      </p>
    </section>
  );
}
