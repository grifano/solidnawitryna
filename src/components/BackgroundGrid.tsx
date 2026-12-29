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
const PEAK = 0.5; // непрозорість ліній під курсором
const RADIUS = 140; // радіус плями біля курсора, px
const FADE_MS = 1200; // за скільки слід гасне повністю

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

    const grid = document.createElement("canvas"); // готова сітка, малюємо раз на розмір
    const trail = document.createElement("canvas"); // маска сліду (біле там, де пройшла миша)
    const lit = document.createElement("canvas"); // яскрава сітка, обрізана маскою
    const gctx = grid.getContext("2d");
    const tctx = trail.getContext("2d");
    const lctx = lit.getContext("2d");
    if (!gctx || !tctx || !lctx) return;

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let last = 0;
    let lastMove = -Infinity;
    let px: number | null = null;
    let py: number | null = null;

    const color = () =>
      getComputedStyle(document.documentElement).getPropertyValue("--color-text-muted").trim();

    const drawGrid = () => {
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.clearRect(0, 0, w, h);
      gctx.strokeStyle = color();
      gctx.lineWidth = LINE;
      gctx.lineCap = "round";
      // Колонки від центру екрана, щоб сітка була симетрична на будь-якій ширині.
      const x0 = ((w / 2) % STEP) - STEP;
      gctx.beginPath();
      for (let x = x0; x <= w + STEP; x += STEP) {
        gctx.moveTo(x, 0);
        gctx.lineTo(x, h);
      }
      for (let y = STEP; y <= h; y += STEP) {
        gctx.moveTo(0, y);
        gctx.lineTo(w, y);
      }
      gctx.stroke();
    };

    const compose = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.globalAlpha = BASE;
      ctx.drawImage(grid, 0, 0);
      ctx.globalAlpha = 1;
      lctx.globalCompositeOperation = "source-over";
      lctx.clearRect(0, 0, lit.width, lit.height);
      lctx.drawImage(grid, 0, 0);
      lctx.globalCompositeOperation = "destination-in";
      lctx.drawImage(trail, 0, 0);
      // Слід лежить поверх тихої сітки: разом вони дають рівно PEAK.
      ctx.globalAlpha = (PEAK - BASE) / (1 - BASE);
      ctx.drawImage(lit, 0, 0);
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      for (const c of [canvas, grid, trail, lit]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      drawGrid();
      compose();
    };

    const frame = (now: number) => {
      const dt = last ? now - last : 16;
      last = now;
      // Гасимо слід: стираємо частку маски пропорційно часу кадру.
      tctx.setTransform(1, 0, 0, 1, 0, 0);
      tctx.globalCompositeOperation = "destination-out";
      // Маска: важить лише непрозорість, тому колір той самий, що в ліній.
      tctx.globalAlpha = Math.min(1, (dt / FADE_MS) * 2.5);
      tctx.fillStyle = gctx.strokeStyle;
      tctx.fillRect(0, 0, trail.width, trail.height);
      // Нова пляма там, де зараз курсор.
      if (px !== null && py !== null) {
        tctx.globalCompositeOperation = "source-over";
        tctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const g = tctx.createRadialGradient(px, py, 0, px, py, RADIUS);
        g.addColorStop(0, gctx.strokeStyle as string);
        g.addColorStop(1, "transparent");
        tctx.globalAlpha = 0.55;
        tctx.fillStyle = g;
        tctx.fillRect(px - RADIUS, py - RADIUS, RADIUS * 2, RADIUS * 2);
      }
      compose();
      // Крутимо кадри, лише поки миша рухається або слід ще не згас.
      if (now - lastMove < FADE_MS) raf = requestAnimationFrame(frame);
      else {
        raf = 0;
        last = 0;
        tctx.clearRect(0, 0, trail.width, trail.height);
        compose();
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || reduce.matches || !fine.matches) return;
      px = e.clientX;
      py = e.clientY;
      lastMove = performance.now();
      if (!raf) raf = requestAnimationFrame(frame);
    };
    const onLeave = () => {
      px = null;
      py = null;
    };
    const onTheme = () => {
      drawGrid();
      compose();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    // Тема змінилась (системна або data-theme): перемальовуємо лінії новим кольором.
    const scheme = window.matchMedia("(prefers-color-scheme: light)");
    scheme.addEventListener("change", onTheme);
    const mo = new MutationObserver(onTheme);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme", "data-backdrop"] });
    // BackdropSection змінює кольори плавно: коли перехід закінчився, беремо остаточний колір ліній.
    const onRootTransition = (e: TransitionEvent) => {
      if (e.target === document.documentElement && e.propertyName === "--color-text-muted") onTheme();
    };
    document.documentElement.addEventListener("transitionend", onRootTransition);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      scheme.removeEventListener("change", onTheme);
      mo.disconnect();
      document.documentElement.removeEventListener("transitionend", onRootTransition);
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
