import { Glow } from "@/components/Glow";
import { PinnedRow } from "@/components/PinnedRow";
import { WorkCard } from "@/components/WorkCard";
import { CASES_HREF } from "./links";
import { getProjects } from "./works";

/* Тексти дослівно з docs/homepage.md, розділ 4. */
const descriptions = {
  fresno:
    "Strona szkoły sztuk walki z Kalifornii. Na podstawie logo i tekstów klienta zaprojektowałem i wdrożyłem całość w 2–3 tygodnie.",
  cOctopus:
    "Izraelska firma dostarczająca monitoring wideo dla zakładów produkcyjnych. Opracowałem kilka propozycji nowej identyfikacji, a na podstawie wybranej zaprojektowałem i wdrożyłem stronę.",
  simplePrint:
    "Amerykańska platforma druku na żądanie. Na bazie symbolu klienta dopracowałem logo, dobrałem krój pisma i kolory, a potem zaprojektowałem i wdrożyłem stronę z katalogiem produktów.",
};

export async function Cases() {
  const { fresno, cOctopus, simplePrint } = await getProjects();
  const cases = [
    { ...fresno, description: descriptions.fresno },
    { ...cOctopus, description: descriptions.cOctopus },
    { ...simplePrint, description: descriptions.simplePrint },
  ];

  return (
    <section
      id="cases"
      aria-labelledby="cases-title"
      className="mx-auto max-w-page border-t border-line py-section has-data-pinned:py-0"
    >
      <PinnedRow
        intro={
          <div data-reveal-children className="relative flex flex-col items-start gap-4">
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
            /* Поки кейсу немає, картка лишається в цій секції: обіцяти перехід не можна. */
            linkLabel={item.href === CASES_HREF ? undefined : "Zobacz projekt"}
            sizes="(min-width: 90rem) 41rem, (min-width: 64rem) 50vw, (min-width: 48rem) 60vw, 92vw"
            className="w-full"
          />
        ))}
      </PinnedRow>
    </section>
  );
}
