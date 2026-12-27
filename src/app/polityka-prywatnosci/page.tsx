import type { Metadata } from "next";
import { Logo } from "@/components/Logo";
import { Navigation } from "@/components/Navigation";
import { SiteHeader } from "@/components/SiteHeader";
import { TextLink } from "@/components/TextLink";
import { COMPANY_ADDRESS, COMPANY_NAME, COMPANY_NIP } from "../company";
import { sections, UPDATED_AT } from "./content";
import { PrivacyIllustration } from "./PrivacyIllustration";

export const metadata: Metadata = {
  title: "Polityka prywatności | SolidnaWitryna",
  description: "Zasady przetwarzania danych osobowych w serwisie solidnawitryna.pl.",
};

/* Ті самі пункти, що на головній: секції лежать там, тому адреси починаються з «/». */
const menu = [
  { label: "Usługi", href: "/#services" },
  { label: "Realizacje", href: "/#cases" },
  { label: "Cennik", href: "/#pricing" },
  { label: "O mnie", href: "/#about" },
  { label: "Kontakt", href: "/#form" },
];

export default function PrivacyPolicy() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-control bg-accent px-4 py-2 text-body-strong text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 outline-accent focus-visible:outline-2 focus-visible:outline-offset-3"
      >
        Przejdź do treści
      </a>

      <SiteHeader start={<Logo href="/" label="solidnawitryna.pl, strona główna" />}>
        <Navigation
          items={menu}
          label="Menu główne"
          menuLabel="Menu"
          panelClassName="max-lg:px-4 md:max-lg:px-16"
        />
      </SiteHeader>

      <main id="main" className="px-4 md:px-16">
        {/* Від 1024 px заголовок ліворуч і стоїть (sticky), поки їде текст, як фото в O mnie. */}
        <div className="mx-auto grid max-w-page gap-8 py-section lg:grid-cols-2">
          <div className="flex flex-col gap-8 self-start lg:sticky lg:top-section">
            <div className="flex flex-col items-start gap-4">
              <h1 className="text-heading md:text-display">Polityka prywatności</h1>
              <p className="text-lead text-text-muted">Data ostatniej aktualizacji: {UPDATED_AT}</p>
            </div>
            {/* Лише від 1024 px, як у FAQ і Formularz: на вужчих екранах відсувала б текст вниз. */}
            <div className="hidden w-3/4 lg:block">
              <PrivacyIllustration />
            </div>
          </div>

          <div className="flex max-w-reading flex-col gap-8">
            {sections.map((section, index) => (
              <section key={section.title} className="flex flex-col gap-4">
                <h2 className="text-heading">
                  {index + 1}. {section.title}
                </h2>
                {section.blocks.map((block, blockIndex) =>
                  typeof block === "string" ? (
                    <p key={blockIndex}>{block}</p>
                  ) : (
                    <ol key={blockIndex} className="flex list-decimal flex-col gap-3 pl-6">
                      {block.map((point) => (
                        <li key={point.text}>
                          {point.text}
                          {point.items && (
                            <ul className="flex list-disc flex-col gap-2 pt-2 pl-6">
                              {point.items.map((item) => (
                                <li key={item}>{item}</li>
                              ))}
                            </ul>
                          )}
                        </li>
                      ))}
                    </ol>
                  ),
                )}
              </section>
            ))}
          </div>
        </div>
      </main>

      {/* Окремо від main: відкрите меню робить футер недоступним (Navigation шукає body > footer). */}
      <footer className="px-4 md:px-16">
        <div className="mx-auto flex max-w-page flex-col items-start gap-3 border-t border-line py-8 text-caption text-text-muted lg:flex-row lg:justify-between lg:gap-6">
          <p>© 2026 SolidnaWitryna</p>
          <p>
            {COMPANY_NAME} · NIP {COMPANY_NIP} · {COMPANY_ADDRESS}
          </p>
          <p>
            <TextLink size="sm" href="/">
              Strona główna
            </TextLink>
          </p>
        </div>
      </footer>
    </>
  );
}
