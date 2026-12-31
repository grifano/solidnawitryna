import { getPublishedWorks } from "@/app/work-content";
import { WorkCard } from "@/components/WorkCard";

/* Блок «Інші роботи» внизу кейсу: решта опублікованих, до трьох. Якщо інших немає, блока теж немає. */
export async function OtherWorks({ slug }: { slug: string }) {
  const works = (await getPublishedWorks()).filter((work) => work.slug !== slug).slice(0, 3);
  if (works.length === 0) return null;

  return (
    <section
      id="other-works"
      aria-labelledby="other-works-title"
      className="mx-auto flex max-w-page flex-col gap-8 border-t border-line py-section"
    >
      <h2 data-reveal id="other-works-title" className="text-heading">
        Inne realizacje
      </h2>
      <ul data-reveal-children className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {works.map((work) => (
          <li key={work.slug} className="flex">
            <WorkCard
              title={work.title}
              description={work.description}
              image={work.cover}
              imageAlt={work.coverAlt}
              href={`/work/${work.slug}`}
              linkLabel="Zobacz projekt"
              sizes="(min-width: 90rem) 27rem, (min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
              className="w-full"
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
