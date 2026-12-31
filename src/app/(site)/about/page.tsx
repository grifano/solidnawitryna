import { pageMetadata } from "@/app/page-metadata";
import { AboutCta } from "@/components/sections/AboutCta";
import { AboutExperience } from "@/components/sections/AboutExperience";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { AboutWork } from "@/components/sections/AboutWork";
import { PageMotion } from "@/components/sections/PageMotion";

export const metadata = pageMetadata({
  title: "O mnie | SolidnaWitryna",
  description: "Projektuję strony internetowe dla firm i opiekuję się nimi po publikacji.",
  url: "/about",
});

export default function About() {
  return (
    <PageMotion>
      <AboutIntro />
      <AboutExperience />
      <AboutWork />
      <AboutCta />
    </PageMotion>
  );
}
