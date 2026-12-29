import { Button } from "@/components/Button";

/* Повідомлення 404: неіснуюча адреса, кейс, якого немає, або чернетка без прев'ю. */
export function NotFoundMessage() {
  return (
    <section
      aria-labelledby="not-found-title"
      className="mx-auto flex max-w-page flex-col gap-6 py-section md:items-start"
    >
      <h1 id="not-found-title" className="text-heading md:text-display">
        Nie ma takiej strony
      </h1>
      <p className="max-w-reading text-lead text-text-muted">
        Adres mógł się zmienić albo wkradła się w nim literówka.
      </p>
      <Button size="lg" href="/">
        Przejdź na stronę główną
      </Button>
    </section>
  );
}
