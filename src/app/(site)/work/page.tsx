import { pageMetadata } from "@/app/page-metadata";
import { WorkList } from "@/components/sections/WorkList";

export const metadata = pageMetadata({
  title: "Realizacje | SolidnaWitryna",
  description: "Strony, które zaprojektowałem i wdrożyłem: zadanie, decyzje i efekt każdego projektu.",
  url: "/work",
});

export default function WorkPage() {
  return <WorkList />;
}
