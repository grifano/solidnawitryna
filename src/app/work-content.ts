import { createReader } from "@keystatic/core/reader";
import { cacheLife } from "next/cache";
import { draftMode } from "next/headers";
import type { StaticImageData } from "next/image";
import keystaticConfig, { WORK_IMAGES } from "@/keystatic.config";
import { renderBody, type Work, type WorkImage } from "./work-body";

/*
 * Опубліковані кейси з теки src/content/work. Чернетки звідси не виходять ніколи: ні в список,
 * ні в «Inne realizacje», ні на головну. Їх читає лише прев'ю (work-preview.ts).
 */
const reader = createReader(process.cwd(), keystaticConfig);

/** Файл із src/assets/work як звичайний імпорт: з розмірами й хешем в адресі. */
async function importImage(path: string): Promise<WorkImage> {
  const file = path.slice(WORK_IMAGES.length + 1);
  // turbopackOptional: поки тека порожня, збірка не має падати на import, якому нема що знайти.
  const { default: image }: { default: StaticImageData } = await import(
    /* turbopackOptional: true */ `@/assets/work/${file}`
  );
  return { src: image.src, width: image.width, height: image.height, blurDataURL: image.blurDataURL };
}

/** Опубліковані кейси за порядком з адмінки. */
async function readPublishedWorks(): Promise<Work[]> {
  const entries = await reader.collections.work.all();
  const published = entries
    .filter(({ entry }) => entry.status === "published")
    .sort((a, b) => a.entry.order - b.entry.order || a.slug.localeCompare(b.slug));

  return Promise.all(
    published.map(async ({ slug, entry }) => ({
      slug,
      title: entry.title,
      description: entry.description,
      role: entry.role,
      year: entry.year,
      tags: entry.tags.filter(Boolean),
      cover: await importImage(entry.cover),
      coverAlt: entry.coverAlt,
      shareImage: await importImage(entry.shareImage),
      body: await renderBody((await entry.content()).node, importImage),
    })),
  );
}

/** Те саме з кешу. Окремо потрібне лише для generateStaticParams: там запиту ще немає. */
export async function getCachedWorks(): Promise<Work[]> {
  "use cache";
  cacheLife("max");
  return readPublishedWorks();
}

/** У прев'ю кеш не зберігається, і Next пише в журнал помилку, тож там читаємо без нього. */
export async function getPublishedWorks(): Promise<Work[]> {
  return (await draftMode()).isEnabled ? readPublishedWorks() : getCachedWorks();
}

export async function getPublishedWork(slug: string): Promise<Work | undefined> {
  return (await getPublishedWorks()).find((work) => work.slug === slug);
}
