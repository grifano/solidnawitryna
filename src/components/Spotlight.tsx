"use client";

import { useEffect, useRef } from "react";

export interface SpotlightProps {
  /** Клас для шару. Радіус має збігатися з радіусом картки, за замовчуванням `rounded-card`. */
  className?: string;
}

/**
 * Підсвітка картки під мишею (рішення 27.12.2026): м'яке світло `accent` їде за курсором.
 *
 * Стоїть першою дитиною всередині картки. Картка повинна мати `relative isolate`: тоді світло
 * лежить над її заливкою, але під текстом, і не виходить за неї. Слухає батьківський елемент,
 * тому сама картка лишається серверною.
 *
 * Лише для миші. На дотику, при `motion-reduce` і без JS світла немає. Прихована від скрінрідерів.
 */
export function Spotlight({ className = "" }: SpotlightProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const light = ref.current;
    const card = light?.parentElement;
    if (!light || !card) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

    const hide = () => light.removeAttribute("data-on");
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches || calm.matches) return hide();
      const box = light.getBoundingClientRect();
      light.style.setProperty("--mx", `${e.clientX - box.left}px`);
      light.style.setProperty("--my", `${e.clientY - box.top}px`);
      light.setAttribute("data-on", "");
    };

    card.addEventListener("pointermove", onMove, { passive: true });
    card.addEventListener("pointerleave", hide);
    return () => {
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <span
      ref={ref}
      aria-hidden="true"
      className={
        "pointer-events-none absolute inset-0 -z-10 rounded-card bg-spotlight opacity-0 " +
        `transition-opacity duration-300 ease-soft data-on:opacity-100 motion-reduce:transition-none ${className}`
      }
    />
  );
}
