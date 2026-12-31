import type { Metadata } from "next";
import { draftMode } from "next/headers";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/app/page-metadata";
import { getCachedWorks, getPublishedWork } from "@/app/work-content";
import { getPreviewWork } from "@/app/work-preview";
import { CaseArticle } from "@/components/sections/CaseArticle";
import { OtherWorks } from "@/components/sections/OtherWorks";
import { PageMotion } from "@/components/sections/PageMotion";
import { PreviewFailed } from "@/components/sections/PreviewFailed";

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
  if (!found) {
    const { isEnabled } = await draftMode();
    return { title: `${isEnabled ? "Podgląd" : "Nie ma takiej strony"} | SolidnaWitryna` };
  }

  const { title, description, shareImage, coverAlt } = found.work;
  return pageMetadata({
    title: `${title} | SolidnaWitryna`,
    description,
    url: `/work/${slug}`,
    type: "article",
    image: {
      url: shareImage.src,
      width: shareImage.width,
      height: shareImage.height,
      alt: coverAlt,
    },
  });
}

export default async function CasePage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const found = await findWork(slug);
  if (!found) {
    if ((await draftMode()).isEnabled) return <PreviewFailed />;
    notFound();
  }

  return (
    <PageMotion>
      <CaseArticle {...found} />
      <OtherWorks slug={slug} />
    </PageMotion>
  );
}
