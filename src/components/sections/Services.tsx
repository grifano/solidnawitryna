import { Button } from "@/components/Button";
import { ServiceCard } from "@/components/ServiceCard";
import { FORM_CTA, FORM_HREF } from "./links";

/*
 * Технічне (безпека, оновлення, бекапи, SEO) живе в картці «Opieka po starcie»,
 * окремого рядка під картками немає (docs/homepage.md).
 */
const services = [
  {
    title: "Strona firmy",
    description:
      "Klient od razu widzi, czym się zajmujesz i jak się z tobą skontaktować.",
  },
  {
    title: "Marka dla nowej firmy",
    description:
      "Jeśli firma dopiero rusza, zacznę od identyfikacji wizualnej.",
  },
  {
    title: "Opieka po starcie",
    description:
      "Przejmuję aktualizacje i kopie zapasowe, pilnuję też bezpieczeństwa. Dbam, żeby Google poprawnie odczytywał stronę. Pozycjonowanie to osobna usługa.",
  },
];

/* Секція «Usługi» головної (docs/homepage.md, id: services). Розкладка як у Reviews. */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <div className="flex flex-col items-start gap-4">
        <h2 id="services-title" className="text-heading">
          Projektuję i wdrażam stronę twojej firmy, a potem się nią opiekuję
        </h2>
        <p className="max-w-reading text-lead text-text-muted">
          Prosta strona jest zwykle gotowa w jeden dzień, większy projekt
          zajmuje tydzień lub dwa.
        </p>
      </div>

      {/* 375 і 768: одна під одною; від 1024 — три в ряд, однакової висоти. */}
      <ul className="grid gap-6 lg:grid-cols-3">
        {services.map((s) => (
          <li key={s.title} className="flex">
            <ServiceCard {...s} className="w-full" />
          </li>
        ))}
      </ul>

      <div className="flex w-full flex-col md:w-auto md:flex-row">
        <Button size="lg" href={FORM_HREF}>
          {FORM_CTA}
        </Button>
      </div>
    </section>
  );
}
