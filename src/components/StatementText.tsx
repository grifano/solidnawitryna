"use client";

import { useRef } from "react";
import { gsap, refreshOnPageResize, useGSAP } from "./scroll-trigger";

export interface StatementTextProps {
  /** Перший рядок, він заливається кольором `accent`. Має бути найдовшим: за ним розраховано розмір. */
  highlight: string;
  /** Решта рядків, кольором батька. Капсом їх робить стиль, пиши звичайними літерами. */
  lines?: string[];
  /** Клас для зовнішнього елемента (положення). */
  className?: string;
}

/* Де на екрані верх рядка, коли заливка починається й закінчується (ScrollTrigger). */
const START = "top 85%";
const END = "top 35%";

/**
 * StatementText: велика фраза капсом (`text-statement`) на всю ширину блока. Поки людина
 * прокручує сторінку, перший рядок заливається зліва направо з `text` у `accent`; вгору — назад.
 * Без JS і при prefers-reduced-motion він одразу `accent`.
 */
export function StatementText({ highlight, lines = [], className }: StatementTextProps) {
  const fillRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    () => {
      const fill = fillRef.current;
      if (!fill) return;

      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        // Текст прозорий, колір дає фон, обрізаний по літерах: у розмітці рядок лишається один.
        gsap.set(fill, {
          "--fill": "0%",
          backgroundImage:
            "linear-gradient(to right, var(--color-accent) var(--fill), var(--color-text) var(--fill))",
          backgroundClip: "text",
          color: "transparent",
        });
        gsap.to(fill, {
          "--fill": "100%",
          ease: "none",
          scrollTrigger: { trigger: fill, start: START, end: END, scrub: true },
        });
        return refreshOnPageResize();
      });
    },
    { scope: fillRef },
  );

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
