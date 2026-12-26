export interface PricingCardProps {
  /** Назва пакета. Заголовок `h3`. */
  title: string;
  /**
   * Ціна великими рядками, кожна частина з нового рядка: сума (`500 zł`, `+ 300 zł`) і за що вона
   * (`na start`, `miesięcznie`). Сума ніколи не переноситься посередині.
   */
  prices: { amount: string; unit: string }[];
  /** Зірочка після останньої ціни: веде очима до примітки під картками. Скрінрідер її пропускає. */
  footnote?: boolean;
  /** Дрібний рядок під ціною: netto й brutto. */
  priceNote: string;
  /** Що входить у пакет: список із галочками. */
  features: string[];
  /** Клас для зовнішнього елемента. */
  className?: string;
}

/**
 * Картка пакета: назва, ціна, netto й brutto, список того, що входить. Сама картка не натискається.
 * Заповнює висоту батька, тому картки в одному ряді сітки однаково високі.
 */
export function PricingCard({
  title,
  prices,
  footnote = false,
  priceNote,
  features,
  className,
}: PricingCardProps) {
  return (
    <div
      className={[
        "flex h-full flex-col gap-6 rounded-card border border-line bg-surface p-4 font-sans md:p-6 lg:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <h3 className="text-lead-strong text-text">{title}</h3>
      <div className="flex flex-col gap-2">
        <p className="text-text">
          {prices.map(({ amount, unit }, i) => (
            <span key={unit} className="block">
              <span className="text-heading whitespace-nowrap">{amount}</span>{" "}
              <span className="text-lead whitespace-nowrap">
                {unit}
                {footnote && i === prices.length - 1 && <span aria-hidden="true">*</span>}
              </span>
            </span>
          ))}
        </p>
        <p className="text-caption text-text-muted">{priceNote}</p>
      </div>
      <ul className="flex flex-col gap-3">
        {features.map((feature) => (
          <li key={feature} className="flex gap-3 text-body text-text">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="size-6 shrink-0 stroke-accent"
            >
              <path d="M5 13l5 5L19 7" />
            </svg>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
}
