import Link from "next/link";
import { useId, type ComponentPropsWithoutRef } from "react";

export type TextLinkSize = "sm" | "md" | "lg";

export interface TextLinkProps extends Omit<ComponentPropsWithoutRef<"a">, "href"> {
  /**
   * Адреса: сторінка, якір (`#cases`), пошта (`mailto:…`) або зовнішня (`https://…`).
   * Зовнішня відкривається в новій вкладці, якщо не передати свої `target` і `rel`.
   */
  href: string;
  /**
   * Розмір: `lg` — великі контакти у футері (колір `text`), `md` — посилання поруч із кнопкою
   * (колір `accent`), `sm` — дрібне службове, підкреслене завжди (колір `text-muted`).
   */
  size?: TextLinkSize;
  /**
   * Стрілка ↗ після тексту, видно лише на hover і у фокусі. Для списку зовнішніх профілів.
   * Місце під неї зайняте завжди, тож текст не зсувається. На вимкненому посиланні її немає.
   */
  arrow?: boolean;
  /**
   * Вимкнене посилання (сторінки чи адреси ще немає). Рендериться `<span role="link">` з
   * `aria-disabled`, без адреси: лишається у фокусі, але нікуди не веде.
   */
  disabled?: boolean;
  /** Пояснення під вимкненим посиланням. Зв'язується з ним через `aria-describedby`. */
  disabledReason?: string;
}

const base =
  "group/text-link inline-block rounded-control font-sans " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition-colors duration-150 ease-out motion-reduce:transition-none " +
  "aria-disabled:cursor-not-allowed aria-disabled:text-text-muted";

const sizes: Record<TextLinkSize, string> = {
  sm: "text-caption text-text-muted underline underline-offset-4 not-aria-disabled:hover:text-text aria-disabled:no-underline",
  md: "text-body-strong text-accent",
  lg: "text-heading text-text not-aria-disabled:hover:text-accent",
};

/** Лінія, що малюється під текстом зліва направо, як у WorkCard і TestimonialCard. */
const line =
  "absolute inset-x-0 top-full origin-left scale-x-0 bg-current " +
  "transition-transform duration-300 ease-in-out motion-reduce:transition-none " +
  "group-hover/text-link:scale-x-100 group-focus-visible/text-link:scale-x-100";

/** Стрілка проявляється, під'їжджаючи вгору вправо. При motion-reduce з'являється одразу на місці. */
const arrowClasses =
  "ml-2 inline size-4 stroke-current align-middle opacity-0 " +
  "transition duration-150 ease-out motion-reduce:transition-none " +
  "motion-safe:-translate-x-1 motion-safe:translate-y-1 " +
  "group-hover/text-link:translate-0 group-hover/text-link:opacity-100 " +
  "group-focus-visible/text-link:translate-0 group-focus-visible/text-link:opacity-100";

/**
 * Текстове посилання: контакт у футері, перехід поруч із кнопкою, посилання на документ.
 */
export function TextLink({
  href,
  size = "md",
  arrow = false,
  disabled = false,
  disabledReason,
  target,
  rel,
  className,
  children,
  "aria-describedby": describedBy,
  ...rest
}: TextLinkProps) {
  const reasonId = useId();
  const classes = [base, sizes[size], className].filter(Boolean).join(" ");

  if (disabled) {
    const showReason = Boolean(disabledReason);
    const describedByIds =
      [describedBy, showReason ? reasonId : undefined].filter(Boolean).join(" ") || undefined;
    const link = (
      <span
        id={rest.id}
        role="link"
        tabIndex={0}
        aria-disabled="true"
        aria-label={rest["aria-label"]}
        aria-describedby={describedByIds}
        className={classes}
      >
        {children}
      </span>
    );
    if (!showReason) return link;
    return (
      <span className="inline-flex flex-col items-start gap-2">
        {link}
        <span id={reasonId} className="text-caption text-text-muted">
          {disabledReason}
        </span>
      </span>
    );
  }

  const external = /^https?:\/\//.test(href);
  return (
    <Link
      {...rest}
      href={href}
      target={target ?? (external ? "_blank" : undefined)}
      rel={rel ?? (external ? "noopener noreferrer" : undefined)}
      aria-describedby={describedBy}
      className={classes}
    >
      {size === "sm" ? (
        children
      ) : (
        <span className="relative">
          {children}
          <span aria-hidden="true" className={`${line} ${size === "lg" ? "h-0.5" : "h-px"}`} />
        </span>
      )}
      {arrow && (
        <svg
          viewBox="0 0 24 24"
          aria-hidden="true"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={arrowClasses}
        >
          <path d="M6 18 18 6M8 6h10v10" />
        </svg>
      )}
      {external && <span className="sr-only"> (otwiera się w nowej karcie)</span>}
    </Link>
  );
}
