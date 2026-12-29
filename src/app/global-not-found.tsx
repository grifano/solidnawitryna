import type { Metadata } from "next";
import { NotFoundMessage } from "@/components/sections/NotFoundMessage";
import SiteLayout from "./(site)/layout";

export const metadata: Metadata = { title: "Nie ma takiej strony | SolidnaWitryna" };

/* 404 для адрес, яких немає. Кореневих layout два (сайт і адмінка), тож шапку й футер беремо із сайту. */
export default function GlobalNotFound() {
  return (
    <SiteLayout params={Promise.resolve({})}>
      <NotFoundMessage />
    </SiteLayout>
  );
}
