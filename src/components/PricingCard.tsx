import type { ReactNode } from "react";
import { Spotlight } from "./Spotlight";

export interface PricingCardPrice {
  /** Сума: `500 zł`, `+ 300 zł`. Не переноситься посередині. */
  amount: string;
  /** За що ця сума: `na start`, `miesięcznie`. */
  unit: string;
  /** Що входить у цю суму: список із галочками під нею. */
  features: string[];
  /** Чого тут немає, хоча є в іншому пакеті: хрестик і приглушений текст, у кінці списку. */
  missing?: string[];
}

export interface PricingCardProps {
  /** Назва пакета. Заголовок `h3`. */
  title: string;
  /** Ілюстрація (SVG, `aspect-cover`, `aria-hidden`): до 1024 над назвою, далі праворуч від неї. */
  illustration?: ReactNode;
  /** Ціни пакета. Під кожною свій список, між ними лінія. */
  prices: PricingCardPrice[];
  /**
   * Netto й brutto: дрібний рядок у самому низу картки із зірочкою. Така сама зірочка
   * стоїть біля кожної ціни (скрінрідер їх пропускає).
   */
  priceNote: string;
  /** Клас для зовнішнього елемента. */
  className?: string;
}

/** Пункт списку: галочка, якщо входить, або хрестик, якщо ні. */
function Feature({ missing = false, children }: { missing?: boolean; children: string }) {
  return (
    <li className={`flex gap-3 text-body ${missing ? "text-text-muted" : "text-text"}`}>
      <svg
        viewBox="0 0 24 24"
        fill="none"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className={`size-6 shrink-0 ${missing ? "stroke-text-muted" : "stroke-accent"}`}
      >
        <path d={missing ? "M7 7l10 10M17 7L7 17" : "M5 13l5 5L19 7"} />
      </svg>
      <span>
        {missing && <span className="sr-only">Nie obejmuje: </span>}
        {children}
      </span>
    </li>
  );
}

/**
 * Картка пакета: назва, ціни, під кожною список того, що в неї входить, унизу netto й brutto.
 * Сама картка не натискається. Заповнює висоту батька, тому картки в одному ряді сітки однаково
 * високі, а рядок netto й brutto стоїть на одній лінії.
 */
export function PricingCard({
  title,
  illustration,
  prices,
  priceNote,
  className,
}: PricingCardProps) {
  return (
    <div
      className={[
        "relative isolate flex h-full flex-col gap-6 rounded-card border border-line bg-surface p-4 font-sans md:p-6 lg:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <Spotlight />
      {/* У коді назва перша, ілюстрація друга: на вузьких екранах вона стає над назвою. */}
      <div className="flex flex-col-reverse gap-6 lg:flex-row lg:items-center lg:justify-between">
        <h3 className="text-heading text-text">{title}</h3>
        {illustration && <div className="w-full lg:w-2/5 lg:shrink-0">{illustration}</div>}
      </div>
      {prices.map(({ amount, unit, features, missing = [] }) => (
        <div key={unit} className="flex flex-col gap-4 border-t border-line pt-6">
          <p className="text-text">
            <span className="text-heading whitespace-nowrap">{amount}</span>{" "}
            <span className="text-lead whitespace-nowrap">
              {unit}
              <span aria-hidden="true">*</span>
            </span>
          </p>
          <ul className="flex flex-col gap-3">
            {features.map((feature) => (
              <Feature key={feature}>{feature}</Feature>
            ))}
            {missing.map((feature) => (
              <Feature key={feature} missing>
                {feature}
              </Feature>
            ))}
          </ul>
        </div>
      ))}
      <p className="mt-auto flex gap-2 text-caption text-text-muted">
        <span aria-hidden="true">*</span>
        {priceNote}
      </p>
    </div>
  );
}
