import type { Metadata } from "next";
import { TextLink } from "@/components/TextLink";
import {
  BEHANCE_PROFILE,
  EMAIL,
  LINKEDIN_PROFILE,
  PRIVACY_HREF,
  UPWORK_PROFILE,
} from "../company";
import { ContactForm } from "../ContactForm";
import { CopyEmailButton } from "./CopyEmailButton";

export const metadata: Metadata = {
  title: "Kontakt | SolidnaWitryna",
  description: "Napisz e-mail albo wypełnij formularz. Odpowiadam w ciągu doby, także w weekendy.",
};

const PROFILES = [
  { name: "LinkedIn", href: LINKEDIN_PROFILE },
  { name: "Behance", href: BEHANCE_PROFILE },
  { name: "Upwork", href: UPWORK_PROFILE },
];

/* Тексти дослівно з docs/contact.md; тексти самої форми — contact-form.ts. */
export default function Contact() {
  return (
    <>
      {/* 1024: заголовку три п'ятих ширини, інакше «Porozmawiajmy» виходить за свою колонку. */}
      <section
        id="contact-intro"
        aria-labelledby="contact-intro-title"
        className="mx-auto grid max-w-page gap-8 py-section lg:grid-cols-5 lg:items-center xl:grid-cols-2"
      >
        <div className="flex flex-col gap-6 lg:col-span-3 xl:col-span-1">
          <h1 id="contact-intro-title" className="text-heading md:text-display">
            Porozmawiajmy o twojej stronie
          </h1>
          <p className="max-w-reading text-lead text-text-muted">
            Wybierz wygodny sposób. Na wiadomości odpowiadam w ciągu doby, także w weekendy.
          </p>
        </div>
        <div className="flex flex-col gap-6 md:items-start lg:col-span-2 xl:col-span-1">
          {/* 375: кнопка на всю ширину під адресою. Від 768: у ряд, а де не вміщається — нижче. */}
          <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:items-center md:gap-6">
            <TextLink size="lg" href={`mailto:${EMAIL}`} className="self-start md:self-auto">
              {EMAIL}
            </TextLink>
            <CopyEmailButton email={EMAIL} />
          </div>
          <ul className="flex flex-col items-start gap-3">
            {PROFILES.map((profile) => (
              <li key={profile.name}>
                <TextLink href={profile.href}>Zobacz mój profil na {profile.name}</TextLink>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section
        id="contact-form"
        aria-labelledby="contact-form-title"
        className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2 lg:items-start"
      >
        <div className="flex flex-col gap-4">
          <h2 id="contact-form-title" className="text-heading">
            Napisz przez formularz
          </h2>
          <p className="max-w-reading text-lead text-text-muted">
            Napisz, czym zajmuje się twoja firma i co ma się znaleźć na stronie.
          </p>
        </div>
        <ContactForm email={EMAIL} privacyHref={PRIVACY_HREF} />
      </section>
    </>
  );
}
