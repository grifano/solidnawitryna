import { EMAIL, PRIVACY_HREF } from "@/app/company";
import { ContactForm } from "./ContactForm";

/* Тексти дослівно з docs/contact.md; тексти самої форми — src/app/contact-form.ts. */
export function ContactFormSection() {
  return (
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
  );
}
