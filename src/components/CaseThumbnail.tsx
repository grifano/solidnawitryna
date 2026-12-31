import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";

export interface CaseThumbnailProps {
  /** Назва проєкту. Показується під обкладинкою і є текстом посилання для скрінрідера. */
  title: string;
  /**
   * Обкладинка. Картинку імпортуй з теки `src/assets`: `import cover from "@/assets/cover.jpeg"`.
   * Без неї стоїть порожній прямокутник тієї самої пропорції.
   */
  image?: StaticImageData;
  /** Адреса кейсу. */
  href: string;
  /** Ширина картинки на різних екранах, для вибору розміру файлу (атрибут `sizes`). */
  sizes?: string;
  /**
   * Вимкнена мініатюра (наприклад, кейс ще не готовий). Робиться через `aria-disabled`, без адреси:
   * лишається у фокусі, але ніде не веде. Hover-ефекту немає, обкладинка стає сірою.
   */
  disabled?: boolean;
  /** Пояснення під назвою, чому мініатюра вимкнена. Працює лише при `disabled`. */
  disabledReason?: string;
  /** Клас для зовнішнього посилання. */
  className?: string;
}

const base =
  "group flex flex-col gap-2 rounded-card font-sans " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition-lift motion-safe:not-aria-disabled:active:scale-press " +
  "motion-safe:not-aria-disabled:hover:-translate-y-1 aria-disabled:cursor-not-allowed";

/**
 * Мініатюра кейсу: мала обкладинка й назва проєкту під нею. Уся мініатюра — одне посилання.
 */
export function CaseThumbnail({
  title,
  image,
  href,
  sizes = "10rem",
  disabled = false,
  disabledReason,
  className,
}: CaseThumbnailProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);

  const content = (
    <>
      <span
        className={
          "relative block aspect-cover w-full overflow-hidden rounded-card border border-line bg-canvas " +
          "transition-lift group-not-aria-disabled:group-hover:border-accent " +
          "group-not-aria-disabled:group-active:border-accent group-not-aria-disabled:group-hover:shadow-lift"
        }
      >
        {image && (
          <Image
            src={image}
            alt=""
            fill
            sizes={sizes}
            className={
              "object-cover transition-transform duration-300 ease-soft motion-reduce:transition-none " +
              "group-aria-disabled:grayscale motion-safe:group-not-aria-disabled:group-hover:scale-104"
            }
          />
        )}
      </span>
      <span
        className={
          "text-caption-small text-text transition-colors duration-150 ease-out " +
          "group-aria-disabled:text-text-muted " +
          "group-not-aria-disabled:group-hover:text-accent"
        }
      >
        {title}
      </span>
      {showReason && (
        <span id={reasonId} className="text-caption-small text-text-muted">
          {disabledReason}
        </span>
      )}
    </>
  );

  const classes = [base, className].filter(Boolean).join(" ");

  if (disabled) {
    // Без href: ніде не веде, але лишається у фокусі (tabIndex), як вимкнена WorkCard.
    return (
      <div
        role="link"
        tabIndex={0}
        aria-disabled="true"
        aria-describedby={showReason ? reasonId : undefined}
        className={classes}
      >
        {content}
      </div>
    );
  }

  return (
    <Link href={href} data-cursor="view" className={classes}>
      {content}
    </Link>
  );
}
