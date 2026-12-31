import { BEHANCE_PROFILE, EMAIL, LINKEDIN_PROFILE, UPWORK_PROFILE } from "@/app/company";
import { TextLink } from "@/components/TextLink";
import { CopyEmailButton } from "./CopyEmailButton";

const PROFILES = [
  { name: "LinkedIn", href: LINKEDIN_PROFILE },
  { name: "Behance", href: BEHANCE_PROFILE },
  { name: "Upwork", href: UPWORK_PROFILE },
];

/* Тексти дослівно з docs/contact.md. */
/* 1024: заголовку три п'ятих ширини, інакше «Porozmawiajmy» виходить за свою колонку. */
export function ContactIntro() {
  return (
    <section
      id="contact-intro"
      aria-labelledby="contact-intro-title"
      className="mx-auto grid max-w-page gap-8 py-section lg:grid-cols-5 lg:items-center xl:grid-cols-2"
    >
      <div className="flex flex-col gap-6 lg:col-span-3 xl:col-span-1">
        <h1 data-enter="title" id="contact-intro-title" className="text-heading md:text-display">
          Porozmawiajmy o twojej stronie
        </h1>
        <p data-enter className="max-w-reading text-lead text-text-muted">
          Wybierz wygodny sposób. Na wiadomości odpowiadam w ciągu doby, także w weekendy.
        </p>
      </div>
      <div data-enter-children className="flex flex-col gap-6 md:items-start lg:col-span-2 xl:col-span-1">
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
              <TextLink href={profile.href} arrow>
                Zobacz mój profil na {profile.name}
              </TextLink>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
