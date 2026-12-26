"use client";

import { useEffect, useRef } from "react";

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

const EASE = "cubic-bezier(.22,.8,.3,1)";
const LETTER_MS = 300; // одна літера
const WORD_MS = 900; // усе слово, від першої літери до останньої

/**
 * PosterText: великий напис капсом (`text-poster`). Коли людина докручує до нього, літери
 * по черзі виринають знизу, один раз. Скрінрідер читає напис цілим, літери від нього сховані.
 * Без JS і при prefers-reduced-motion напис просто стоїть.
 */
export function PosterText({ text, as: Tag = "h2", id, className }: PosterTextProps) {
  const wordRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const word = wordRef.current;
    if (!word) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    // Напис уже на екрані при завантаженні: не ховаємо його, щоб не блимав.
    const box = word.getBoundingClientRect();
    if (box.top < window.innerHeight && box.bottom > 0) return;

    // Ховаємо лише тоді, коли JS точно програє рух: без JS напис видно одразу.
    word.style.opacity = "0";

    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        io.disconnect();
        word.style.opacity = "";
        const letters = Array.from(word.children);
        const step = (WORD_MS - LETTER_MS) / Math.max(letters.length - 1, 1);
        letters.forEach((letter, i) =>
          letter.animate([{ transform: "translateY(100%)" }, { transform: "none" }], {
            duration: LETTER_MS,
            delay: i * step,
            easing: EASE,
            fill: "backwards",
          }),
        );
      },
      { threshold: 0.5 },
    );
    io.observe(word);
    return () => {
      io.disconnect();
      word.style.opacity = "";
    };
  }, [text]);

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
