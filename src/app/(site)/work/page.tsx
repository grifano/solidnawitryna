import type { Metadata } from "next";
import { getPublishedWorks } from "@/app/work-content";
import { shareImages } from "@/app/work-metadata";
import { WorkList } from "@/components/sections/WorkList";

const title = "Realizacje | SolidnaWitryna";
const description = "Strony, które zaprojektowałem i wdrożyłem: zadanie, decyzje i efekt każdego projektu.";

export async function generateMetadata(): Promise<Metadata> {
  const [first] = await getPublishedWorks();
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url: "/work",
      siteName: "SolidnaWitryna",
      locale: "pl_PL",
      type: "website",
      images: first && shareImages(first),
    },
  };
}

export default function WorkPage() {
  return <WorkList />;
}
