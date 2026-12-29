"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type MouseEvent,
} from "react";
import { Button } from "@/components/Button";
import { ErrorText, FormField } from "@/components/FormField";
import { TextLink } from "@/components/TextLink";
import { submitContactForm } from "@/app/actions";
import { PlaneFlyby } from "./FormIllustration";
import {
  FIELDS,
  INITIAL_STATE,
  MESSAGE_LIMIT,
  readValues,
  TEXT,
  TRAP_NAME,
  validate,
  validateField,
  type Errors,
  type Field,
  type FormState,
} from "@/app/contact-form";

interface ContactFormProps {
  /** Адреса для листа, якщо форма не спрацювала. */
  email: string;
  /** Адреса політики приватності. Порожня — посилання вимкнене. */
  privacyHref: string;
}

/**
 * Форма заявки на картці, одна на дві сторінки: головна (секція `form`) і /contact (`contact-form`).
 * Заголовок і id секції задає сторінка. Перевірка — після натискання кнопки,
 * у браузері й ще раз на сервері. Після успіху форму замінює картка з галочкою.
 */
export function ContactForm({ email, privacyHref }: ContactFormProps) {
  /* Next тримає попередню сторінку прихованою в DOM (cacheComponents), тож на екрані може бути дві
     форми. Id у кожної свої, інакше мітка чи помилка вели б у приховане поле. */
  const formId = useId();
  const fieldId = (field: Field) => `${formId}-${field}`;
  const summaryTitleId = `${formId}-summary-title`;

  const summaryRef = useRef<HTMLDivElement>(null);
  /** Замок від повторного надсилання: діє одразу, ще до того, як pending вимкне кнопку. */
  const sending = useRef(false);
  const successRef = useRef<HTMLDivElement>(null);

  const [state, formAction, pending] = useActionState(
    async (_previous: FormState, data: FormData): Promise<FormState> => {
      try {
        return await submitContactForm(data);
      } catch {
        // Немає зв'язку або сервер не відповів: без цього впала б уся сторінка разом із введеним.
        return { status: "failed", values: readValues(data), errors: {} };
      } finally {
        sending.current = false;
      }
    },
    INITIAL_STATE,
  );

  /* Помилки останнього надсилання й поля, які людина відтоді вже виправила. */
  const [report, setReport] = useState<Errors>(state.errors);
  const [fixed, setFixed] = useState<Field[]>([]);
  const [seenState, setSeenState] = useState(state);
  if (state !== seenState) {
    setSeenState(state);
    setReport(state.errors);
    setFixed([]);
  }

  const invalid = FIELDS.filter((field) => report[field] && !fixed.includes(field));
  const errorOf = (field: Field) => (invalid.includes(field) ? report[field] : undefined);

  // Новий об'єкт report — нове надсилання, тож фокус іде на зведення щоразу, навіть з тими самими помилками.
  useEffect(() => {
    if (Object.keys(report).length > 0) summaryRef.current?.focus();
  }, [report]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (pending || sending.current) {
      event.preventDefault();
      return;
    }
    const errors = validate(readValues(new FormData(event.currentTarget)));
    if (Object.keys(errors).length > 0) {
      event.preventDefault();
      setReport(errors);
      setFixed([]);
      return;
    }
    sending.current = true;
  }

  /* Під час друкування нових помилок не показуємо, лише прибираємо виправлену. */
  function handleChange(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const field = event.target.name as Field;
    if (errorOf(field) && !validateField(field, event.target.value)) {
      setFixed((fields) => [...fields, field]);
    }
  }

  /* next/link лише прокручує до якоря, а курсор має стати в поле. */
  function goToField(event: MouseEvent<HTMLAnchorElement>, field: Field) {
    event.preventDefault();
    const control = document.getElementById(fieldId(field));
    control?.focus({ preventScroll: true });
    control?.scrollIntoView({ block: "center" });
  }

  const fieldProps = (field: Field) => ({
    id: fieldId(field),
    name: field,
    label: TEXT.labels[field],
    defaultValue: state.values[field],
    error: errorOf(field),
    readOnly: pending,
    filled: true,
    onChange: handleChange,
  });

  const succeeded = state.status === "success";

  /* Картка успіху нижча за форму, а людина щойно була біля кнопки, унизу форми: сторінка
     коротшає, і картка може лишитися за екраном або під шапкою. Тоді прокручуємо до неї.
     Від 1024 px на головній ліворуч ще й ілюстрація, з якої відлітає літачок: у екрані мають бути обидві. */
  useEffect(() => {
    const card = successRef.current;
    if (!succeeded || !card) return;
    const wide = window.matchMedia("(min-width: 64rem)").matches;
    const illustration = wide && card.closest("section")?.querySelector(".form-plane")?.closest("svg");
    const { top } = card.getBoundingClientRect();
    const { bottom } = (illustration || card).getBoundingClientRect();
    const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
    if (top >= Math.max(headerBottom, 0) && bottom <= window.innerHeight) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    card.scrollIntoView({ block: wide ? "start" : "center", behavior: reduced ? "instant" : "smooth" });
  }, [succeeded]);

  return (
    <div className="w-full max-w-reading lg:max-w-none">
      {!succeeded && (
        <div className="flex flex-col gap-6 rounded-card border border-line bg-surface p-4 md:p-6 lg:p-8">
          {invalid.length > 0 && (
            <div
              ref={summaryRef}
              tabIndex={-1}
              role="group"
              aria-labelledby={summaryTitleId}
              className="flex flex-col gap-2 rounded-card border-2 border-danger p-4 outline-accent focus:outline-2 focus:outline-offset-3"
            >
              <h3 id={summaryTitleId} className="text-lead-strong">
                {TEXT.summaryTitle}
              </h3>
              <ul className="flex flex-col items-start gap-2">
                {invalid.map((field) => (
                  <li key={field}>
                    <TextLink
                      href={`#${fieldId(field)}`}
                      onClick={(event) => goToField(event, field)}
                    >
                      {report[field]}
                    </TextLink>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <form
            action={formAction}
            onSubmit={handleSubmit}
            noValidate
            className="relative flex flex-col gap-6"
          >
            {/* Поруч на 768 і від 1440; на 1024 картка вузька, тож одне під одним, як на 375.
                items-start: помилка під одним полем не зсуває друге. */}
            <div className="grid items-start gap-6 md:max-lg:grid-cols-2 md:max-lg:gap-4 xl:grid-cols-2 xl:gap-4">
              <FormField {...fieldProps("name")} autoComplete="name" />
              <FormField {...fieldProps("email")} type="email" autoComplete="email" />
            </div>
            <FormField
              {...fieldProps("message")}
              multiline
              limit={MESSAGE_LIMIT}
              limitLabel={TEXT.messageCounter}
            />

            {/* Пастка для ботів: людина її не бачить, Tab і скрінрідер пропускають. */}
            <div aria-hidden="true" className="sr-only">
              <FormField
                id={`${formId}-${TRAP_NAME}`}
                name={TRAP_NAME}
                label={TEXT.trap}
                autoComplete="off"
                tabIndex={-1}
              />
            </div>

            <div className="flex flex-col gap-4">
              <Button type="submit" disabled={pending} className="w-full">
                {pending ? TEXT.submitting : TEXT.submit}
              </Button>
              <div>
                <div role="alert">
                  {state.status === "failed" && !pending && invalid.length === 0 && (
                    <div className="pb-4">
                      <ErrorText>
                        Nie udało się wysłać wiadomości. Twój tekst został w formularzu: spróbuj
                        jeszcze raz albo napisz bezpośrednio na {email}.
                      </ErrorText>
                    </div>
                  )}
                </div>
                <p className="text-body">{TEXT.underSubmit}</p>
              </div>
              <p className="text-caption text-text-muted">
                Administratorem twoich danych jest Serhii Orlenko. Wykorzystuję je wyłącznie do
                odpowiedzi na twoją wiadomość. Więcej w{" "}
                <span className="whitespace-nowrap">
                  <TextLink size="sm" href={privacyHref} disabled={!privacyHref}>
                    polityce prywatności
                  </TextLink>
                  .
                </span>
              </p>
            </div>
          </form>
        </div>
      )}

      {/* Стоїть на сторінці завжди: скрінрідер читає лише те, що з'явилося в наявному контейнері. */}
      <div role="status">
        {succeeded && (
          <div
            ref={successRef}
            data-form-sent
            className="relative flex scroll-mt-section flex-col items-center justify-center gap-6 overflow-hidden rounded-card border border-line bg-surface px-4 py-8 text-center transition-opacity duration-300 ease-out motion-reduce:transition-none md:px-6 lg:px-8 starting:opacity-0"
          >
            <PlaneFlyby />
            <svg
              viewBox="0 0 120 120"
              fill="none"
              strokeWidth="11"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="relative size-16 stroke-accent"
            >
              <path d="M22 64l26 26 50-56" pathLength="1" className="success-check" />
            </svg>
            <p className="relative max-w-reading text-lead-strong text-balance">{TEXT.success}</p>
          </div>
        )}
      </div>
    </div>
  );
}
