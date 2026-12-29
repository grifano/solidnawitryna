import { Button } from "@/components/Button";

/* Замість 404, коли прев'ю ввімкнене, а чернетку не прочитано: вхід у GitHub застарів або запис неповний. */
export function PreviewFailed() {
  return (
    <section
      aria-labelledby="preview-failed-title"
      className="mx-auto flex max-w-page flex-col gap-6 py-section md:items-start"
    >
      <h1 id="preview-failed-title" className="text-heading md:text-display">
        Nie udało się wczytać podglądu
      </h1>
      <p className="max-w-reading text-lead text-text-muted">
        Zaloguj się ponownie w /keystatic i otwórz podgląd jeszcze raz.
      </p>
      <Button size="lg" href="/keystatic">
        Przejdź do panelu
      </Button>
    </section>
  );
}
