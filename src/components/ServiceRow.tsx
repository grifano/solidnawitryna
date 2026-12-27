import type { ReactNode } from "react";
import { CaseThumbnail, type CaseThumbnailProps } from "./CaseThumbnail";
import { Spotlight } from "./Spotlight";

export interface ServiceRowProps {
  /** Назва послуги. Заголовок `h3`. */
  title: string;
  /** Опис послуги: одне-три речення. */
  description: string;
  /** Ілюстрація на всю ширину своєї колонки, пропорція `aspect-cover`. Декоративна (`aria-hidden`). */
  illustration: ReactNode;
  /** Мініатюри проєктів, до трьох. Без них текст займає все місце праворуч. */
  works?: Pick<
    CaseThumbnailProps,
    "title" | "image" | "href" | "disabled" | "disabledReason"
  >[];
  /** Клас для зовнішнього елемента. */
  className?: string;
}

const base =
  "relative isolate grid gap-4 rounded-card border border-line bg-surface p-4 font-sans " +
  "md:grid-cols-3 md:gap-6 md:p-6 lg:grid-cols-12 lg:items-center xl:gap-8";

/**
 * Рядок послуги: ілюстрація, назва з описом і мініатюри проєктів. Сам рядок не натискається.
 * 375: картка в стовпчик; 768: ілюстрація ліворуч, решта праворуч; від 1024: усе в один ряд.
 */
export function ServiceRow({
  title,
  description,
  illustration,
  works = [],
  className,
}: ServiceRowProps) {
  const hasWorks = works.length > 0;

  return (
    <div className={[base, className].filter(Boolean).join(" ")}>
      <Spotlight />
      <div className="lg:col-span-3">{illustration}</div>
      {/* Від 1024 обгортка зникає (contents): текст і мініатюри стають колонками рядка. */}
      <div className="flex flex-col gap-4 md:col-span-2 lg:contents">
        <div
          className={`flex flex-col gap-2 ${hasWorks ? "lg:col-span-4" : "lg:col-span-9 xl:col-span-6"}`}
        >
          <h3 className="text-lead-strong text-text">{title}</h3>
          <p className="text-body text-text-muted">{description}</p>
        </div>
        {hasWorks && (
          <ul className="grid grid-cols-3 gap-3 lg:col-span-5 xl:gap-4">
            {works.map((work) => (
              <li key={work.title}>
                <CaseThumbnail {...work} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
