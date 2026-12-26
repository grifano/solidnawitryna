"use client";

import { useEffect, useRef } from "react";

/**
 * Курсор-крапка на весь сайт (рішення 26.12.2026): 10 px замість стрілки.
 *
 * Крапка біла (`scene-paper`), на білому стає `accent`, на `accent` знову біла. Щоб це працювало
 * на будь-якому тлі (текст, кнопка, ілюстрація, фото, Light), вибираємо з двох кольорів той, що
 * контрастніший до всього під крапкою. Якщо обидва видно погано (текст `accent` на світлому
 * фоні), крапка біла з обідком `accent`.
 *
 * Лише для миші. Над посиланнями й кнопками замість крапки системна рука з пальчиком, над полями
 * форми й вимкненими елементами теж системний курсор: він показує, що можна натиснути, де писати
 * і що недоступне. Без JS і на дотикових екранах усе як звичайно.
 */

type Rgb = [number, number, number];
type Tone = "white" | "accent" | "ring";

/** Над цими елементами показуємо системний курсор (той самий перелік у globals.css). */
const NATIVE =
  "a, button, summary, label, [role='button'], input, textarea, select, [aria-disabled='true']";
const MIN_CONTRAST = 2; // менше — додаємо обідок
const RECHECK_MS = 250; // тло могло змінитись під нерухомою мишею (анімація сцени)

const luminance = (rgb: Rgb) => {
  const [r, g, b] = rgb.map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

const contrast = (a: Rgb, b: Rgb) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};

/** Колір літери просто під точкою або null, якщо там немає тексту. */
function textColorAt(el: Element, x: number, y: number): string | null {
  for (const node of el.childNodes) {
    if (node.nodeType !== Node.TEXT_NODE || !node.nodeValue?.trim()) continue;
    const range = document.createRange();
    range.selectNodeContents(node);
    for (const r of range.getClientRects()) {
      if (x >= r.left && x <= r.right && y >= r.top && y <= r.bottom) return getComputedStyle(el).color;
    }
  }
  return null;
}

export function CursorDot() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = ref.current;
    const probe = document.createElement("canvas");
    probe.width = 1;
    probe.height = 1;
    const ctx = probe.getContext("2d", { willReadFrequently: true });
    if (!dot || !ctx) return;

    const root = document.documentElement;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const parsed = new Map<string, Rgb | null>();
    let x = 0;
    let y = 0;
    let raf = 0;
    let timer = 0;

    /** Будь-який CSS-колір у RGB; null — прозорий. */
    const toRgb = (css: string): Rgb | null => {
      const known = parsed.get(css);
      if (known !== undefined) return known;
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = css;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      const rgb: Rgb | null = a < 128 ? null : [r, g, b];
      parsed.set(css, rgb);
      return rgb;
    };

    /** Піксель картинки під точкою (з урахуванням object-cover). */
    const imagePixel = (img: HTMLImageElement): Rgb | null => {
      const box = img.getBoundingClientRect();
      if (!img.complete || !img.naturalWidth || !box.width || !box.height) return null;
      const scale = Math.max(box.width / img.naturalWidth, box.height / img.naturalHeight);
      const sx = img.naturalWidth / 2 + (x - box.left - box.width / 2) / scale;
      const sy = img.naturalHeight / 2 + (y - box.top - box.height / 2) / scale;
      try {
        ctx.clearRect(0, 0, 1, 1);
        ctx.drawImage(img, sx, sy, 1, 1, 0, 0, 1, 1);
        const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
        return a < 128 ? null : [r, g, b];
      } catch {
        return null; // картинка з чужого сайту: піксель прочитати не можна
      }
    };

    /** Кольори під крапкою: літера (якщо є) і перша непрозора заливка. */
    const colorsBelow = (stack: Element[]): Rgb[] => {
      const found: Rgb[] = [];
      for (const el of stack) {
        if (!el.checkVisibility({ opacityProperty: true })) continue;
        const style = getComputedStyle(el);
        let fill: Rgb | null = null;
        if (el instanceof HTMLImageElement) fill = imagePixel(el);
        else if (el instanceof SVGTextContentElement || (el instanceof SVGGeometryElement && style.fill === "none")) {
          // Літера чи тонка лінія не закриває тла: дивимось і на те, що за нею.
          const rgb = toRgb(style.fill === "none" ? style.stroke : style.fill);
          if (rgb) found.push(rgb);
        } else if (el instanceof SVGGeometryElement) fill = toRgb(style.fill);
        else {
          const text = found.length ? null : textColorAt(el, x, y);
          const rgb = text && toRgb(text);
          if (rgb) found.push(rgb);
          fill = toRgb(style.backgroundColor);
        }
        if (fill) return [...found, fill];
      }
      return found;
    };

    const update = () => {
      raf = 0;
      const stack = document.elementsFromPoint(x, y);
      const native = !stack.length || stack[0].closest(NATIVE) !== null;
      dot.style.opacity = native ? "0" : "1";
      if (native) return;

      const theme = getComputedStyle(dot);
      const white = toRgb(theme.getPropertyValue("--color-scene-paper"));
      const accent = toRgb(theme.getPropertyValue("--color-accent"));
      const below = colorsBelow(stack);
      if (!white || !accent || !below.length) return;

      const onWhite = Math.min(...below.map((c) => contrast(white, c)));
      const onAccent = Math.min(...below.map((c) => contrast(accent, c)));
      let tone: Tone = onWhite >= onAccent ? "white" : "accent";
      if (Math.max(onWhite, onAccent) < MIN_CONTRAST) tone = "ring";
      dot.dataset.tone = tone;
    };

    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    const hide = () => {
      root.classList.remove("has-cursor-dot");
      dot.style.opacity = "0";
      window.clearInterval(timer);
      timer = 0;
      cancelAnimationFrame(raf);
      raf = 0;
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !fine.matches) return hide();
      x = e.clientX;
      y = e.clientY;
      dot.style.transform = `translate(${x}px, ${y}px) translate(-50%, -50%)`;
      if (!timer) {
        root.classList.add("has-cursor-dot");
        timer = window.setInterval(schedule, RECHECK_MS);
      }
      schedule();
    };
    const onScroll = () => {
      if (timer) schedule();
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    root.addEventListener("pointerleave", hide);
    return () => {
      hide();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      root.removeEventListener("pointerleave", hide);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-tone="white"
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-50 size-2.5 rounded-control bg-scene-paper opacity-0 outline-accent transition-colors duration-150 data-[tone=accent]:bg-accent data-[tone=ring]:outline-2 motion-reduce:transition-none forced-colors:hidden"
    />
  );
}
