import { useId, type ReactNode } from "react";

export interface AccordionItem {
  /** Питання. Заголовок `h3`, натискається весь рядок. */
  question: string;
  /** Відповідь: рядок або розмітка. */
  answer: ReactNode;
}

export interface AccordionProps {
  /** Питання з відповідями, по порядку. */
  items: AccordionItem[];
  /** Номер питання, відкритого одразу (від 0). `null` — усі згорнуті. */
  defaultOpen?: number | null;
  /** Клас для зовнішнього елемента. */
  className?: string;
}

const summary =
  "flex cursor-pointer list-none items-start justify-between gap-4 rounded-card py-6 " +
  "text-lead-strong text-text marker:hidden hover:text-accent " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition-colors duration-150 ease-out motion-reduce:transition-none";

/**
 * Питання, що розгортаються: відкрите лише одне. Рідний `<details name>`, тому працює без JS,
 * а згорнуті відповіді лишаються в HTML: їх знаходять пошук на сторінці й Google.
 * Плавна висота — клас `accordion-item` у globals.css.
 */
export function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const name = useId();

  return (
    <div className={["font-sans", className].filter(Boolean).join(" ")}>
      {items.map(({ question, answer }, i) => (
        <details
          key={question}
          name={name}
          open={i === defaultOpen}
          className="accordion-item group/item border-b border-line first:border-t"
        >
          <summary className={summary}>
            <h3>{question}</h3>
            {/* Рядок тексту 28 px, значок 24 px: h-7 вирівнює його по першому рядку. */}
            <span aria-hidden="true" className="flex h-7 shrink-0 items-center">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                strokeWidth="3"
                strokeLinecap="round"
                className="size-6 stroke-accent transition-transform duration-300 ease-in-out group-open/item:rotate-45 motion-reduce:transition-none"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <div className="pr-8 pb-6 text-body text-text-muted">{answer}</div>
        </details>
      ))}
    </div>
  );
}
