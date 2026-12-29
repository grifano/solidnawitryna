import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getCachedWorks, getPublishedWork } from "@/app/work-content";
import { shareImages } from "@/app/work-metadata";
import { getPreviewWork } from "@/app/work-preview";
import { CaseArticle } from "@/components/sections/CaseArticle";
import { OtherWorks } from "@/components/sections/OtherWorks";

/* Next чекає на готову сторінку, перш ніж відповісти: інакше неіснуючий кейс і чернетка мали б статус 200, а не 404. */
export const ensureStatic = "navigation";

/* З cacheComponents список не може бути порожнім: поки кейсів немає, збираємо адресу, що дає 404. */
export async function generateStaticParams() {
  const works = await getCachedWorks();
  return works.length > 0 ? works.map(({ slug }) => ({ slug })) : [{ slug: "_" }];
}

/** У прев'ю — версія з GitHub, для всіх інших — лише опубліковане. */
async function findWork(slug: string) {
  const draft = await getPreviewWork(slug);
  if (draft) return { work: draft, preview: true };
  const work = await getPublishedWork(slug);
  return work ? { work, preview: false } : null;
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const found = await findWork(slug);
  if (!found) return { title: "Nie ma takiej strony | SolidnaWitryna" };

  const { work } = found;
  const title = `${work.title} | SolidnaWitryna`;
  return {
    title,
    description: work.description,
    openGraph: {
      title,
      description: work.description,
      url: `/work/${slug}`,
      siteName: "SolidnaWitryna",
      locale: "pl_PL",
      type: "article",
      images: shareImages(work),
    },
  };
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const found = await findWork(slug);
  if (!found) notFound();

  return (
    <>
      <CaseArticle {...found} />
      <OtherWorks slug={slug} />
    </>
  );
}
