"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";


export interface PosterTextProps {
  /** Напис: одне-два короткі слова, в один рядок. Капсом його робить стиль, пиши звичайними літерами. */
  text: string;
  /** Тег: `h2` для заголовка секції, `p` для напису, який не є заголовком. */
  as?: "h2" | "p";
  /** `id` заголовка, щоб секція могла послатися на нього через `aria-labelledby`. */
  id?: string;
  /** Клас для зовнішнього елемента (положення). */
  className?: string;
}

const LETTER = 0.3; // одна літера, с
const WORD = 0.9; // усе слово, від першої літери до останньої, с

/**
 * PosterText: великий напис капсом (`text-poster`). Коли людина докручує до нього, літери
 * по черзі виринають знизу, один раз. Скрінрідер читає напис цілим, літери від нього сховані.
 * Без JS і при prefers-reduced-motion напис просто стоїть.
 */
export function PosterText({ text, as: Tag = "h2", id, className }: PosterTextProps) {
  const wordRef = useRef<HTMLSpanElement>(null);

  useGSAP(
    (_, contextSafe) => {
      const word = wordRef.current;
      if (!word || !contextSafe) return;

      // Напис уже на екрані при завантаженні: не ховаємо його, щоб не блимав.
      const box = word.getBoundingClientRect();
      if (box.top < window.innerHeight && box.bottom > 0) return;

      // Після зміни «зменшити рух» matchMedia сам повертає літери на місце.
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const letters = Array.from(word.children);
        // Літера під нижнім краєм рядка схована (overflow-y-clip). Без JS напис видно одразу.
        gsap.set(letters, { yPercent: 100 });
        const observer = new IntersectionObserver(
          contextSafe((entries: IntersectionObserverEntry[]) => {
            if (!entries.some((entry) => entry.isIntersecting)) return;
            observer.disconnect();
            gsap.to(letters, {
              yPercent: 0,
              duration: LETTER,
              ease: "power3.out",
              stagger: { amount: WORD - LETTER },
              clearProps: "transform",
            });
          }) as IntersectionObserverCallback,
          { threshold: 0.5 },
        );
        observer.observe(word);
        return () => observer.disconnect();
      });
    },
    { scope: wordRef, dependencies: [text], revertOnUpdate: true },
  );

  return (
    // @container: розмір text-poster рахується від ширини цього блока, а не екрана.
    <Tag id={id} className={["@container w-full font-sans", className].filter(Boolean).join(" ")}>
      <span className="sr-only">{text}</span>
      {/* overflow-y-clip: літера, що ще не виринула, схована під нижнім краєм рядка. */}
      <span
        ref={wordRef}
        aria-hidden="true"
        className="block overflow-y-clip text-poster whitespace-nowrap uppercase"
      >
        {Array.from(text).map((letter, i) => (
          <span key={i} className="inline-block whitespace-pre">
            {letter}
          </span>
        ))}
      </span>
    </Tag>
  );
}
