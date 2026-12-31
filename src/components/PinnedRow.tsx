"use client";

import { Children, useEffect, useRef, type ReactNode } from "react";

export interface PinnedRowProps {
  /** Заголовок і лід, стоять над рядом. */
  intro: ReactNode;
  /** Картки. Кожна дитина стає пунктом списку, ширину їй задає ряд. */
  children: ReactNode;
  /** Клас для зовнішнього елемента. */
  className?: string;
}

/**
 * Ряд карток, що їде вбік (рішення 26.12.2026).
 *
 * До 1024 px ряд гортають пальцем: звичайна прокрутка вбік, вертикальної не чіпаємо.
 * Від 1024 px ряд закріплюється на екрані й їде вбік разом зі скролом сторінки, піксель у піксель.
 * Заголовок стоїть над картками, картка звужується, доки все не вміститься у висоту екрана.
 * На низькому екрані заголовок спершу їде вгору, а закріплюються самі картки. Якщо не вміщається
 * й найвужча картка, при `motion-reduce` і без JS лишається звичайна прокрутка вбік.
 *
 * Стан лежить в атрибуті `data-pinned` (`group/row`). На предках не можна ставити overflow
 * hidden чи auto: sticky перестане працювати. Зайве праворуч обрізає сторінка (`overflow-x-clip`).
 */
export function PinnedRow({ intro, children, className }: PinnedRowProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const bar = barRef.current;
    const fill = fillRef.current;
    if (!list || !bar || !fill) return;

    /** Смужка: яку частину ряду вже видно. */
    const update = () => {
      const shown = (list.scrollLeft + list.clientWidth) / list.scrollWidth;
      fill.style.transform = `translateX(${(Math.min(shown, 1) - 1) * 100}%)`;
    };

    /** Tab: картка у фокусі стає на початок ряду. */
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      const item = Array.from(list.children).find((el) => el.contains(target));
      if (!item || !target.matches(":focus-visible")) return;
      // Наступний кадр: спершу браузер сам прокрутить сторінку до елемента.
      requestAnimationFrame(() =>
        item.scrollIntoView({ inline: "start", block: "nearest", behavior: "instant" }),
      );
    };

    update();
    bar.removeAttribute("data-idle");
    window.addEventListener("resize", update);
    list.addEventListener("scroll", update, { passive: true });
    list.addEventListener("focusin", onFocus);
    return () => {
      window.removeEventListener("resize", update);
      list.removeEventListener("scroll", update);
      list.removeEventListener("focusin", onFocus);
    };
  }, [children]);

  return (
    <div className={["group/row", className].filter(Boolean).join(" ")}>
      <div
        className={
          "flex flex-col gap-6 group-data-pinned/row:sticky group-data-pinned/row:top-0 group-data-pinned/row:h-svh " +
          "group-data-pinned/row:justify-center group-data-pinned/row:gap-0 group-data-pinned/row:pb-4"
        }
      >
        {/* Місце під шапку сайту: вона лежить поверх закріпленого ряду. */}
        <div aria-hidden="true" className="hidden h-19 shrink-0 group-data-pinned/row:block" />
        <div className="shrink-0 group-data-pinned/row:pt-4 group-data-pinned/row:pb-6">
          {intro}
        </div>
        {/* Ряд виходить за поля сторінки: видно край наступної картки. pt-2 — місце під
            фокус-кільце й підняту картку, pb-8 — ще й під її тінь: інакше їх обрізає прокрутка.
            -mb-6 повертає зайвий відступ знизу. */}
        <ul
          ref={listRef}
          className={
            "-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pt-2 pb-8 -mb-6 " +
            "md:-mx-16 md:scroll-px-16 md:gap-6 md:px-16 " +
            "group-data-pinned/row:mx-0 group-data-pinned/row:mb-0 group-data-pinned/row:w-max group-data-pinned/row:shrink-0 " +
            "group-data-pinned/row:snap-none group-data-pinned/row:overflow-visible group-data-pinned/row:p-0"
          }
        >
          {Children.map(children, (child) => (
            <li className="flex w-11/12 shrink-0 snap-start md:w-3/5 lg:w-1/2">{child}</li>
          ))}
        </ul>
        {/* Смужка прогресу. Без JS її не видно. */}
        <div
          ref={barRef}
          data-idle=""
          aria-hidden="true"
          className="h-1 shrink-0 overflow-hidden rounded-control bg-line group-data-pinned/row:mt-4 data-idle:invisible"
        >
          <div ref={fillRef} className="h-full rounded-control bg-accent" />
        </div>
      </div>
    </div>
  );
}
