import type { Metadata } from "next";
import shareImage from "@/assets/share-solidnawitryna.png";

type ShareImage = { url: string; width: number; height: number; alt: string };

interface PageMetadata {
  title: string;
  description: string;
  /** Шлях сторінки: «/about». */
  url: string;
  type?: "website" | "article";
  /** Картинка для шерингу 1200×630. Без неї — спільна для всього сайту. */
  image?: ShareImage;
}

const commonImage: ShareImage = {
  url: shareImage.src,
  width: shareImage.width,
  height: shareImage.height,
  alt: "solidnawitryna.pl. Strona, o którą nie trzeba się martwić.",
};

/**
 * Title, description і прев'ю посилання сторінки. openGraph сторінки повністю замінює той, що в layout,
 * тож кожна сторінка збирає його тут цілим.
 */
export function pageMetadata({
  title,
  description,
  url,
  type = "website",
  image = commonImage,
}: PageMetadata): Metadata {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: "SolidnaWitryna",
      locale: "pl_PL",
      type,
      images: [image],
    },
  };
}
