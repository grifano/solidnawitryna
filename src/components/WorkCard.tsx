import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { useId } from "react";
import { Chip } from "./Chip";
import { Spotlight } from "./Spotlight";

export interface WorkCardProps {
  /** Назва роботи. Показується під обкладинкою як заголовок `h3`. */
  title: string;
  /** Короткий опис роботи: одне-два речення. */
  description: string;
  /** Роль у проєкті («Projekt i wdrożenie strony»). Стоїть під назвою, разом із роком. */
  role?: string;
  /** Рік або період: «2024», «2023–2025». */
  year?: string;
  /** Короткі теги під описом, кожен у `Chip`. */
  tags?: string[];
  /** Обкладинка. Картинку імпортуй з теки `src/assets`: `import cover from "@/assets/cover.jpeg"`. */
  image: StaticImageData;
  /**
   * Опис картинки для скрінрідера. Лиши порожнім, якщо картинка лише прикрашає
   * і не додає змісту до назви: тоді скрінрідер її пропустить.
   */
  imageAlt?: string;
  /** Адреса, куди веде вся картка. */
  href: string;
  /**
   * Напис зі стрілкою внизу картки («Zobacz projekt»): показує, що картку можна натиснути.
   * Це не друге посилання, натискається вся картка. На вимкненій картці його немає.
   */
  linkLabel?: string;
  /**
   * Ширина картинки на різних екранах, для вибору розміру файлу (атрибут `sizes`).
   * Підлаштуй під сітку, де стоїть картка.
   */
  sizes?: string;
  /**
   * Вимкнена картка (наприклад, кейс ще не готовий). Робиться через `aria-disabled`, без адреси:
   * картка лишається у фокусі, але ніде не веде. Hover-ефекту немає, обкладинка стає сірою.
   */
  disabled?: boolean;
  /**
   * Пояснення, чому картка вимкнена, і що зробити. Показується під описом
   * й зв'язується з карткою через `aria-describedby`. Працює лише при `disabled`.
   */
  disabledReason?: string;
  /**
   * Обкладинка стоїть у легкому 3D-нахилі, а на hover і у фокусі «оживає»: вирівнюється й трохи збільшується.
   * Для великої картки. На вимкненій картці й при «зменшити рух» обкладинка рівна.
   */
  tilt?: boolean;
  /** Клас для зовнішнього посилання (ширина картки в сітці тощо). */
  className?: string;
}

const base =
  "group relative isolate flex flex-col overflow-hidden rounded-card border border-line bg-surface font-sans " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition-lift not-aria-disabled:hover:border-accent not-aria-disabled:hover:shadow-lift " +
  "motion-safe:not-aria-disabled:hover:-translate-y-1 aria-disabled:cursor-not-allowed";

/* Нахилена обкладинка (tilt): перспективу дає картка, на hover і у фокусі нахил зникає. */
const tilted =
  "rounded-card transition-lift motion-safe:scale-95 motion-safe:rotate-x-12 motion-safe:-rotate-y-6 " +
  "motion-safe:group-hover:scale-100 motion-safe:group-hover:rotate-x-0 motion-safe:group-hover:rotate-y-0 " +
  "motion-safe:group-focus-visible:scale-100 motion-safe:group-focus-visible:rotate-x-0 motion-safe:group-focus-visible:rotate-y-0";

/**
 * Картка роботи: обкладинка, назва й короткий опис. Уся картка — одне посилання.
 */
export function WorkCard({
  title,
  description,
  role,
  year,
  tags = [],
  image,
  imageAlt = "",
  href,
  linkLabel,
  sizes = "(min-width: 64rem) 33vw, 100vw",
  disabled = false,
  disabledReason,
  tilt = false,
  className,
}: WorkCardProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const details = [role, year].filter(Boolean).join(" · ");
  const isTilted = tilt && !disabled;

  const content = (
    <>
      {!disabled && <Spotlight />}
      {/* overflow-hidden саме тут: збільшене фото не виходить за обкладинку. */}
      <span className={`relative block aspect-cover w-full overflow-hidden ${isTilted ? tilted : ""}`}>
        <Image
          src={image}
          alt={imageAlt}
          fill
          sizes={sizes}
          className={
            "object-cover transition-transform duration-300 ease-soft motion-reduce:transition-none " +
            "group-aria-disabled:grayscale motion-safe:group-not-aria-disabled:group-hover:scale-104"
          }
        />
      </span>
      <span className="flex flex-1 flex-col gap-2 p-6">
        <h3
          className={
            "text-lead-strong text-text transition-colors duration-150 ease-out " +
            "motion-reduce:transition-none group-aria-disabled:text-text-muted " +
            "group-not-aria-disabled:group-hover:text-accent"
          }
        >
          {title}
        </h3>
        {details && <span className="text-caption text-text-muted">{details}</span>}
        <span className="text-body text-text-muted">{description}</span>
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-3 pt-2">
            {tags.map((tag) => (
              <li key={tag} className="flex">
                <Chip>{tag}</Chip>
              </li>
            ))}
          </ul>
        )}
        {showReason && (
          <span id={reasonId} className="text-caption text-text-muted">
            {disabledReason}
          </span>
        )}
        {linkLabel && !disabled && (
          /* mt-auto: у ряду карток однакової висоти написи стоять на одній лінії. */
          <span className="mt-auto inline-flex items-center gap-2 self-start pt-2 text-body-strong text-accent">
            <span className="relative">
              {linkLabel}
              <span
                aria-hidden="true"
                className={
                  "absolute inset-x-0 top-full h-px origin-left scale-x-0 bg-current " +
                  "transition-transform duration-300 ease-in-out motion-reduce:transition-none " +
                  "group-hover:scale-x-100 group-focus-visible:scale-x-100"
                }
              />
            </span>
            <svg
              viewBox="0 0 24 24"
              aria-hidden="true"
              fill="none"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={
                "size-4 stroke-current transition-transform duration-150 ease-out motion-reduce:transition-none " +
                "motion-safe:group-hover:translate-x-0.5 motion-safe:group-focus-visible:translate-x-0.5"
              }
            >
              <path d="M4 12h16M13 5l7 7-7 7" />
            </svg>
          </span>
        )}
      </span>
    </>
  );

  const classes = [base, isTilted && "perspective-distant", className].filter(Boolean).join(" ");

  if (disabled) {
    // Без href: картка ніде не веде, але лишається у фокусі (tabIndex), як вимкнена Button.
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
