import { pageMetadata } from "@/app/page-metadata";
import { ContactIntro } from "@/components/sections/ContactIntro";
import { FormSection } from "@/components/sections/FormSection";
import { PageMotion } from "@/components/sections/PageMotion";

export const metadata = pageMetadata({
  title: "Kontakt | SolidnaWitryna",
  description: "Napisz e-mail albo wypełnij formularz. Odpowiadam w ciągu doby, także w weekendy.",
  url: "/contact",
});

export default function Contact() {
  return (
    <PageMotion>
      <ContactIntro />
      <FormSection id="contact-form" contactLink={false} />
    </PageMotion>
  );
}
