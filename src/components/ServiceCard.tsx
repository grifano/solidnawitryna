import type { ComponentPropsWithoutRef } from "react";

export interface ServiceCardProps extends Omit<ComponentPropsWithoutRef<"article">, "title"> {
  /** Назва послуги. Показується як заголовок `h3`. */
  title: string;
  /** Що отримує клієнт: одне-три речення. */
  description: string;
}

/**
 * Картка послуги: назва й короткий опис у рамці. Не інтерактивна: не посилання й не кнопка,
 * тому станів hover, focus і disabled не має. Кілька карток став у список `ul` > `li`.
 */
export function ServiceCard({ title, description, className, ...rest }: ServiceCardProps) {
  return (
    <article
      {...rest}
      className={[
        "flex flex-col gap-2 rounded-card border border-line bg-surface p-6 font-sans",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <h3 className="text-lead-strong text-text">{title}</h3>
      <p className="text-body text-text-muted">{description}</p>
    </article>
  );
}
