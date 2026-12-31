import { Button } from "@/components/Button";
import { Glow } from "@/components/Glow";
import { ServiceRow } from "@/components/ServiceRow";
import { FORM_HREF } from "./links";
import { CareIllustration, LogoIllustration, SiteIllustration } from "./ServiceIllustrations";
import { getProjects } from "./works";

export async function Services() {
  const { fresno, cOctopus, simplePrint } = await getProjects();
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

  return (
    <section
      id="services"
      aria-labelledby="services-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <div data-reveal-children className="relative flex flex-col items-start gap-4">
        <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
        <h2 id="services-title" className="text-heading">
          Strona internetowa dla firmy wraz ze stałą opieką
        </h2>
        <p className="max-w-reading text-lead text-text-muted">
          Prosta strona jest zwykle gotowa w jeden dzień, większy projekt zajmuje tydzień
          lub dwa.
        </p>
      </div>

      <ul data-reveal-children className="flex flex-col gap-6">
        {services.map((service) => (
          <li key={service.title}>
            <ServiceRow {...service} />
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
