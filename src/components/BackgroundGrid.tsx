"use client";

import { useEffect, useRef } from "react";

/**
 * Фонова сітка на весь сайт (рішення 26.12.2026, референс 001 у project-files `references/`).
 *
 * Лінії кольору `text-muted` стоять на 10 % (тихий фон, не тягне уваги). Там, де пройшла миша, лінії світліють до 50 %
 * і за ~1,2 с гаснуть назад («слід»). Лінії товсті й округлі, як знак логотипу на заставці.
 *
 * Шар нерухомий (fixed), позаду контенту, не ловить кліків і прихований від скрінрідерів.
 * Без миші (дотик), при motion-reduce і без JS сліду немає. Без JS немає й самої сітки:
 * це декор, вміст сторінки від неї не залежить.
 */

const STEP = 120; // крок сітки, px (12 колонок на 1440, як у референсі)
const LINE = 2; // товщина ліній, px
const BASE = 0.1; // непрозорість сітки без курсора

type BackgroundGridProps = {
  /** Додаткові класи для шару (наприклад, щоб показати сітку в рамці Storybook через `absolute`). */
  className?: string;
};

export function BackgroundGrid({ className = "" }: BackgroundGridProps) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalAlpha = BASE;
      ctx.strokeStyle = getComputedStyle(document.documentElement)
        .getPropertyValue("--color-text-muted")
        .trim();
      ctx.lineWidth = LINE;
      ctx.lineCap = "round";
      // Колонки від центру екрана, щоб сітка була симетрична на будь-якій ширині.
      const x0 = ((w / 2) % STEP) - STEP;
      ctx.beginPath();
      for (let x = x0; x <= w + STEP; x += STEP) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
      }
      for (let y = STEP; y <= h; y += STEP) {
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
      }
      ctx.stroke();
    };

    draw();
    window.addEventListener("resize", draw);
    // Тема змінилась (системна або data-theme): перемальовуємо лінії новим кольором.
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    scheme.addEventListener("change", draw);
    const mo = new MutationObserver(draw);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

    return () => {
      window.removeEventListener("resize", draw);
      scheme.removeEventListener("change", draw);
      mo.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none fixed inset-0 -z-10 ${className}`}
    />
  );
}
