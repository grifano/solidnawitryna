"use client";

import { useEffect, useRef, useState } from "react";

export type RotatingWordProps = {
  /** Слова по черзі; перше видно без JS і при motion-reduce. */
  words: string[];
  /** Пауза між змінами, мс. */
  interval?: number;
  /** Текст одразу після слова (наприклад крапка), щоб між ними не було проміжку. */
  suffix?: string;
  /** Додаткова пауза перед першою зміною, мс (наприклад, поки йде заставка). */
  startDelay?: number;
  /**
   * Ширина йде за поточним словом і плавно змінюється (300 мс), тож текст одразу після
   * компонента (наприклад «]») їде слідом. Без нього ширина дорівнює найдовшому слову.
   */
  fitWidth?: boolean;
  className?: string;
};

/**
 * RotatingWord: слово в реченні змінюється на наступне (знизу вгору) один раз по списку
 * і зупиняється на останньому.
 * Ширина дорівнює найдовшому слову, тож текст навколо не стрибає. Став його в кінець рядка:
 * тоді запас ширини — це просто порожнє місце праворуч. З fitWidth ширина йде за поточним
 * словом: інші копії лежать поза потоком (absolute), а ширину обгортки веде ResizeObserver.
 * Скрінрідер читає всі слова одним переліком; анімовані копії приховані (aria-hidden).
 * Без JS і при prefers-reduced-motion стоїть перше слово. Наведення курсора ставить на паузу.
 */
export function RotatingWord({
  words,
  interval = 2500,
  suffix = "",
  startDelay = 0,
  fitWidth = false,
  className,
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  /* Пауза startDelay лише перед першою зміною, а не після кожної паузи наведенням. */
  const startedRef = useRef(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const count = words.length;
  const current = Math.min(index, Math.max(count - 1, 0));
  const previous = (current - 1 + count) % count;
  /* Один прохід: на останньому слові зупиняємось (WCAG 2.2.2 — рух не має тривати без кінця). */
  const atEnd = current >= count - 1;

  useEffect(() => {
    if (atEnd || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id: number | undefined;
    const wait = window.setTimeout(
      () => {
        startedRef.current = true;
        id = window.setInterval(() => {
          if (!document.hidden) setIndex((n) => n + 1);
        }, interval);
      },
      startedRef.current ? 0 : startDelay,
    );
    return () => {
      window.clearTimeout(wait);
      window.clearInterval(id);
    };
  }, [atEnd, interval, paused, startDelay]);

  /* fitWidth: обгортка бере ширину поточного слова. Перший замір без переходу, далі 300 мс. */
  useEffect(() => {
    const wrap = wrapRef.current;
    const word = wrap?.querySelector<HTMLElement>(`[data-word="${current}"]`);
    if (!fitWidth || !wrap || !word) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ro = new ResizeObserver(() => {
      if (wrap.style.width && !reduce) wrap.style.transition = "width 300ms ease-out";
      /* Округлюємо вгору: offsetWidth зрізав би дробову частину, і край останньої літери обрізався б. */
      wrap.style.width = `${Math.ceil(word.getBoundingClientRect().width)}px`;
    });
    ro.observe(word);
    return () => ro.disconnect();
  }, [current, fitWidth]);

  return (
    <span
      ref={wrapRef}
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
          data-word={n}
          aria-hidden="true"
          className={[
            "whitespace-nowrap transition duration-300 ease-out motion-reduce:transition-none",
            fitWidth && n !== current
              ? "absolute top-0 left-0"
              : "col-start-1 row-start-1 justify-self-start",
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
