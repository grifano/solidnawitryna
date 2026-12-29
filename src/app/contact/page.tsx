import type { Metadata } from "next";
import { ContactFormSection } from "@/components/sections/ContactFormSection";
import { ContactIntro } from "@/components/sections/ContactIntro";

export const metadata: Metadata = {
  title: "Kontakt | SolidnaWitryna",
  description: "Napisz e-mail albo wypełnij formularz. Odpowiadam w ciągu doby, także w weekendy.",
};

export default function Contact() {
  return (
    <>
      <ContactIntro />
      <ContactFormSection />
    </>
  );
}
