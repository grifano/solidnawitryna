import { pageMetadata } from "@/app/page-metadata";
import { PageMotion } from "@/components/sections/PageMotion";
import { sections, UPDATED_AT } from "./content";
import { PrivacyIllustration } from "./PrivacyIllustration";

export const metadata = pageMetadata({
  title: "Polityka prywatności | SolidnaWitryna",
  description: "Zasady przetwarzania danych osobowych w serwisie solidnawitryna.pl.",
  url: "/polityka-prywatnosci",
});

export default function PrivacyPolicy() {
  /* Від 1024 px заголовок ліворуч і стоїть (sticky), поки їде текст, як у FAQ. */
  return (
    <PageMotion>
      <div className="mx-auto grid max-w-page gap-8 py-section lg:grid-cols-2">
        <div className="flex flex-col gap-8 self-start lg:sticky lg:top-section">
          <div className="flex flex-col items-start gap-4">
            <h1 data-enter="title" className="text-heading md:text-display">Polityka prywatności</h1>
            <p data-enter className="text-lead text-text-muted">Data ostatniej aktualizacji: {UPDATED_AT}</p>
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
    </PageMotion>
  );
}
