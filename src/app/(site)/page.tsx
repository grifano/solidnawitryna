import { pageMetadata } from "@/app/page-metadata";
import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { Faq } from "@/components/sections/Faq";
import { FormSection } from "@/components/sections/FormSection";
import { Hero } from "@/components/sections/Hero";
import { PageMotion } from "@/components/sections/PageMotion";
import { Pricing } from "@/components/sections/Pricing";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import { Statement } from "@/components/sections/Statement";

export const metadata = pageMetadata({
  title: "SolidnaWitryna",
  description: "Strona, o którą nie trzeba się martwić.",
  url: "/",
});

/* Лише порядок секцій: самі секції в src/components/sections. */
export default function Home() {
  return (
    <PageMotion>
      <Hero />
      <Services />
      <Cases />
      <Reviews />
      <Statement />
      <Pricing />
      <About />
      <Faq />
      <FormSection />
    </PageMotion>
  );
}
