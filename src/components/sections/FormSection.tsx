import { EMAIL, PRIVACY_HREF } from "@/app/company";
import { Glow } from "@/components/Glow";
import { TextLink } from "@/components/TextLink";
import { ContactForm } from "./ContactForm";
import { FormIllustration } from "./FormIllustration";

/* Тексти — docs/teksty-glowna.md, розділ 9; тексти самої форми — src/app/contact-form.ts. */
interface FormSectionProps {
  /**
   * Id секції, свій на кожній сторінці: Next тримає попередню сторінку прихованою в DOM,
   * тож однакові id повторилися б.
   */
  id?: string;
  /** Рядок із посиланням на /contact під формою. На самій /contact він зайвий. */
  contactLink?: boolean;
}

/** Секція форми, одна на головну (`form`) і /contact (`contact-form`). */
export function FormSection({ id = "form", contactLink = true }: FormSectionProps) {
  const titleId = `${id}-title`;

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className="mx-auto grid max-w-page gap-8 border-t border-line py-section lg:grid-cols-2 lg:items-start"
    >
      <div className="flex flex-col gap-8">
        <div data-reveal-children className="relative flex flex-col items-start gap-4">
          <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
          <h2 id={titleId} className="text-heading md:text-display">
            Napisz, czego potrzebujesz
          </h2>
          <p className="max-w-reading text-lead text-text-muted">
            Opisz w kilku zdaniach swoją firmę i to, czego oczekujesz od nowej strony.
            Szczegóły ustalimy wspólnie.
          </p>
        </div>
        {/* Лише від 1024 px, як у FAQ: на вужчих екранах відсувала б форму вниз. */}
        <div data-reveal className="hidden w-3/4 lg:block">
          <FormIllustration />
        </div>
      </div>
      <div data-reveal-children className="flex flex-col gap-6">
        <ContactForm email={EMAIL} privacyHref={PRIVACY_HREF} />
        {contactLink && (
          <p>
            Wolisz e-mail?{" "}
            <span className="whitespace-nowrap">
              <TextLink href="/contact">Zobacz inne formy kontaktu</TextLink>
            </span>
          </p>
        )}
      </div>
    </section>
  );
}
