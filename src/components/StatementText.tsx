"use client";

import { useEffect, useRef } from "react";

export interface StatementTextProps {
  /** Перший рядок, він заливається кольором `accent`. Має бути найдовшим: за ним розраховано розмір. */
  highlight: string;
  /** Решта рядків, кольором батька. Капсом їх робить стиль, пиши звичайними літерами. */
  lines?: string[];
  /** Клас для зовнішнього елемента (положення). */
  className?: string;
}

/* Де на екрані верх рядка, коли заливка починається й закінчується (частка висоти екрана). */
const START = 0.85;
const END = 0.35;

/**
 * StatementText: велика фраза капсом (`text-statement`) на всю ширину блока. Поки людина
 * прокручує сторінку, перший рядок заливається зліва направо з `text` у `accent`; вгору — назад.
 * Без JS і при prefers-reduced-motion він одразу `accent`.
 */
export function StatementText({ highlight, lines = [], className }: StatementTextProps) {
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fill = fillRef.current;
    if (!fill) return;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      if (calm.matches) {
        fill.removeAttribute("style");
        return;
      }
      // clientHeight, а не innerHeight: на телефоні він не стрибає, коли ховається адресний рядок.
      const screen = document.documentElement.clientHeight;
      const top = fill.getBoundingClientRect().top / screen;
      const done = Math.min(Math.max((START - top) / (START - END), 0), 1) * 100;
      // Текст прозорий, колір дає фон, обрізаний по літерах: у розмітці рядок лишається один.
      fill.style.backgroundImage = `linear-gradient(to right, var(--color-accent) ${done}%, var(--color-text) ${done}%)`;
      fill.style.backgroundClip = "text";
      fill.style.color = "transparent";
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    calm.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      calm.removeEventListener("change", update);
      fill.removeAttribute("style");
    };
  }, []);

  return (
    // @container: розмір text-statement рахується від ширини цього блока, а не екрана.
    <div className={["@container w-full font-sans", className].filter(Boolean).join(" ")}>
      <p className="text-statement whitespace-nowrap uppercase">
        <span ref={fillRef} className="text-accent">
          {highlight}
        </span>
        {/* Пробіл між рядками: скрінрідер читає фразу одним реченням. */}
        {lines.map((line) => (
          <span key={line}>
            {" "}
            <br />
            {line}
          </span>
        ))}
      </p>
    </div>
  );
}
