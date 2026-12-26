"use client";

import { useEffect, useState } from "react";

export type RotatingWordProps = {
  /** Слова по черзі; перше видно без JS і при motion-reduce. */
  words: string[];
  /** Скільки готове слово стоїть перед стиранням, мс. */
  interval?: number;
  /** Текст одразу після слова (кома, крапка). Колір бере від батька, а не з className. */
  suffix?: string;
  /** CSS-селектор: поки на сторінці є такий елемент (наприклад заставка), друкування чекає. */
  waitFor?: string;
  /** Клас для слова й каретки (колір, жирність). */
  className?: string;
};

/* Середній темп друку, мс на літеру: стирання швидше за набір. */
const TYPE_MS = 90;
const ERASE_MS = 45;

/* Ease in-out: перші й останні літери слова йдуть повільніше, середні швидше. */
const timeAt = (p: number) =>
  p < 0.5 ? Math.sqrt(p / 2) : 1 - Math.sqrt((1 - p) / 2);
const easedDelay = (step: number, count: number, perLetter: number) =>
  count * perLetter * (timeAt((step + 1) / count) - timeAt(step / count));

/**
 * RotatingWord: слово в реченні друкується по літері (темп ease in-out), стоїть, стирається,
 * і друкується наступне. Один прохід по списку, на останньому слові рух зупиняється й каретка зникає.
 * Місце під найдовше слово зарезервоване, тож текст навколо не стрибає. Став його в кінець
 * рядка: тоді запас ширини — це просто порожнє місце праворуч.
 * Скрінрідер читає всі слова одним переліком; анімована копія прихована (aria-hidden).
 * Без JS і при prefers-reduced-motion стоїть перше слово. Наведення курсора ставить на паузу.
 */
export function RotatingWord({
  words,
  interval = 1000,
  suffix = "",
  waitFor,
  className,
}: RotatingWordProps) {
  const [index, setIndex] = useState(0);
  const [length, setLength] = useState(words[0]?.length ?? 0);
  const [erasing, setErasing] = useState(false);
  const [paused, setPaused] = useState(false);
  const [ready, setReady] = useState(!waitFor);

  const word = words[index] ?? "";
  /* Один прохід: на останньому слові зупиняємось (WCAG 2.2.2 — рух не має тривати без кінця). */
  const done = index >= words.length - 1 && !erasing && length >= word.length;

  useEffect(() => {
    if (ready || !waitFor) return;
    const id = window.setInterval(() => {
      if (!document.querySelector(waitFor)) setReady(true);
    }, 200);
    return () => window.clearInterval(id);
  }, [ready, waitFor]);

  useEffect(() => {
    if (!ready || done || paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const typed = length >= word.length;
    const step = () => {
      if (erasing && length === 0) {
        setErasing(false);
        setIndex(index + 1);
      } else if (erasing) {
        setLength(length - 1);
      } else if (typed) {
        setErasing(true);
      } else {
        setLength(length + 1);
      }
    };
    const count = word.length;
    const delay = erasing
      ? length > 0
        ? easedDelay(count - length, count, ERASE_MS)
        : ERASE_MS
      : typed
        ? interval
        : easedDelay(length, count, TYPE_MS);
    /* setInterval, а не setTimeout: у прихованій вкладці крок пропускаємо й пробуємо знову. */
    const id = window.setInterval(() => {
      if (!document.hidden) step();
    }, delay);
    return () => window.clearInterval(id);
  }, [done, erasing, index, interval, length, paused, ready, word]);

  return (
    <span
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative inline-grid"
    >
      <span className="sr-only">
        {words.join(", ")}
        {suffix}
      </span>
      {/* Невидимі копії тримають ширину найдовшого слова. */}
      {words.map((w) => (
        <span
          key={w}
          aria-hidden="true"
          className="invisible col-start-1 row-start-1 whitespace-nowrap"
        >
          <span className={className}>{w}</span>
          {suffix}
        </span>
      ))}
      <span aria-hidden="true" className="col-start-1 row-start-1 whitespace-nowrap">
        <span className={className}>
          {word.slice(0, length)}
          {!done && <span className="border-r-2 border-current motion-reduce:hidden" />}
        </span>
        {suffix}
      </span>
    </span>
  );
}
