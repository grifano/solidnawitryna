"use client";

import { useEffect, useState } from "react";

export type RotatingWordProps = {
  /** Слова по черзі; перше видно без JS і при motion-reduce. */
  words: string[];
  /** Пауза між змінами, мс. */
  interval?: number;
  /** Текст одразу після слова (наприклад крапка), щоб між ними не було проміжку. */
  suffix?: string;
  className?: string;
};

/**
 * RotatingWord: слово в реченні змінюється на наступне (знизу вгору) один раз по списку
 * і зупиняється на останньому.
 * Ширина дорівнює найдовшому слову, тож текст навколо не стрибає. Став його в кінець рядка:
 * тоді запас ширини — це просто порожнє місце праворуч.
 * Скрінрідер читає всі слова одним переліком; анімовані копії приховані (aria-hidden).
 * Без JS і при prefers-reduced-motion стоїть перше слово. Наведення курсора ставить на паузу.
 */
export function RotatingWord({
  words,
  interval = 2500,
  suffix = "",
  className,
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = words.length;
  const current = Math.min(index, Math.max(count - 1, 0));
  const previous = (current - 1 + count) % count;
  /* Один прохід: на останньому слові зупиняємось (WCAG 2.2.2 — рух не має тривати без кінця). */
  const atEnd = current >= count - 1;

  useEffect(() => {
    if (atEnd || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) setIndex((n) => n + 1);
    }, interval);
    return () => window.clearInterval(id);
  }, [atEnd, interval, paused]);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className={["relative inline-grid overflow-hidden", className].filter(Boolean).join(" ")}
    >
      <span className="sr-only">
        {words.join(", ")}
        {suffix}
      </span>
      {words.map((word, n) => (
        <span
          key={word}
          aria-hidden="true"
          className={[
            "col-start-1 row-start-1 whitespace-nowrap transition duration-300 ease-out motion-reduce:transition-none",
            n === current
              ? "translate-y-0 opacity-100"
              : n === previous
                ? "-translate-y-full opacity-0"
                : "translate-y-full opacity-0",
          ].join(" ")}
        >
          {word}
          {suffix}
        </span>
      ))}
    </span>
  );
}
