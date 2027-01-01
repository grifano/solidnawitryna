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
  "flex cursor-pointer list-none items-start justify-between gap-4 rounded-card py-4 md:py-6 " +
  "text-lead-strong text-text marker:hidden hover:text-accent " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition-colors duration-150 ease-out";

/**
 * Картка з питаннями, що розгортаються: відкрите лише одне. Рідний `<details name>`, тому працює без JS,
 * а згорнуті відповіді лишаються в HTML: їх знаходять пошук на сторінці й Google.
 * Плавна висота — клас `accordion-item` у globals.css.
 */
export function Accordion({ items, defaultOpen = 0, className }: AccordionProps) {
  const name = useId();

  return (
    /* Поля разом із відступом рядка дають ті самі 16, 24 і 32 px, що в PricingCard. */
    <div
      className={[
        "rounded-card border border-line bg-surface px-4 font-sans md:px-6 lg:px-8 lg:py-2",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {items.map(({ question, answer }, i) => (
        <details
          key={question}
          name={name}
          open={i === defaultOpen}
          className="accordion-item group/item border-b border-line last:border-b-0"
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
                className="size-6 stroke-accent transition-transform duration-400 ease-in-out group-open/item:rotate-45 motion-reduce:transition-none"
              >
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          {/* Обгортка без відступів: інакше рядок сітки не стиснеться до нуля. */}
          <div className="min-h-0 overflow-hidden">
            <div className="pb-4 text-body text-text md:pr-8 md:pb-6">{answer}</div>
          </div>
        </details>
      ))}
    </div>
  );
}
