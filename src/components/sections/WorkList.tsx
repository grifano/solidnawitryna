import { getPublishedWorks } from "@/app/work-content";
import { Glow } from "@/components/Glow";
import { TextLink } from "@/components/TextLink";
import { WorkCard } from "@/components/WorkCard";

/* Тексти дослівно з docs/work.md. 375: одна колонка. Від 768: дві. */
export async function WorkList() {
  const works = await getPublishedWorks();

  return (
    <section
      id="work-list"
      aria-labelledby="work-list-title"
      className="mx-auto flex max-w-page flex-col gap-8 py-section"
    >
      <div className="relative flex flex-col items-start gap-6">
        <Glow className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
        <h1 data-enter="title" id="work-list-title" className="text-heading md:text-display">
          Realizacje
        </h1>
        <p data-enter className="max-w-reading text-lead text-text-muted">
          Przy każdym projekcie opisuję zadanie, swoje decyzje i to, co dziś zrobiłbym inaczej.
        </p>
      </div>

      {works.length > 0 ? (
        <>
          <h2 className="sr-only">Lista projektów</h2>
          <ul data-enter-children className="grid gap-6 md:grid-cols-2">
            {works.map((work) => (
              <li key={work.slug} className="flex">
                <WorkCard
                  title={work.title}
                  description={work.description}
                  role={work.role}
                  year={work.year}
                  tags={work.tags}
                  image={work.cover}
                  imageAlt={work.coverAlt}
                  href={`/work/${work.slug}`}
                  linkLabel="Zobacz projekt"
                  sizes="(min-width: 90rem) 41rem, (min-width: 48rem) 50vw, 100vw"
                  className="w-full"
                />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div data-enter-children className="flex flex-col items-start gap-4">
          <p>Pełne opisy projektów są w przygotowaniu.</p>
          <TextLink href="/#cases">Zobacz skrót na stronie głównej</TextLink>
        </div>
      )}
    </section>
  );
}
