"use client";

import { useRef, ViewTransition, type ReactNode } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

/* Що рухається: сам елемент або його діти (декор на зразок Glow з aria-hidden стоїть на місці). */
const TITLE = '[data-enter="title"]';
const ENTER = `[data-enter]:not(${TITLE}), [data-enter-children] > :not([aria-hidden], ${TITLE})`;
const REVEAL = "[data-reveal], [data-reveal-children] > :not([aria-hidden])";

const DURATION = 0.7; // один елемент, с
const STEP = 0.12; // пауза між сусідніми елементами, с
const SPREAD = 0.65; // від початку першого до початку останнього, с: разом із DURATION не довше 1,5 с
const RISE = 24; // px, те саме число в globals.css (data-motion)

/* Перша сторінка приходить готовою з сервера: видиме на ній уже намальоване, ховати його не можна. */
let isFirstPage = true;

/** Видно повністю й на своєму місці. */
function isInPlace(el: Element) {
  const { opacity, transform } = getComputedStyle(el);
  return opacity === "1" && transform === "none";
}

/**
 * Рух сторінки на GSAP: вихід першого екрана, поява при скролі й перехід між сторінками.
 * Кожна сторінка обгортає ним свої секції.
 *
 * - `data-enter`: елемент першого екрана. До запуску JS його ховає globals.css, тож він не блимає.
 *   `data-enter="move"`: лише рух, без проявлення. Для обкладинки кейсу: вона намальована одразу,
 *   і LCP не чекає на JS.
 *   `data-enter="title"`: заголовок. Рух той самий, що в решти секцій, але на CSS (globals.css): він
 *   стартує з першим кадром і не чекає на JS. Решта виходить за ним (рішення 31.12.2026).
 * - `data-reveal`: елемент нижче. Ховаємо його тут, поки його не видно.
 * - `data-enter-children`, `data-reveal-children`: те саме для кожної дитини (списки, блоки тексту).
 *
 * Те, що заїхало в екран разом, виходить по черзі в порядку розмітки. Перший екран грає при кожному
 * відкритті сторінки, елементи нижче — один раз.
 * Рухає обгортку, а не саму кнопку чи картку: у них свої переходи на hover.
 *
 * Next не видаляє попередню сторінку, а ховає її (Activity): під час переходу useGSAP прибирає всі
 * зміни, після повернення запускається знову. Показане при скролі (`seen`) одразу стоїть на місці.
 * IntersectionObserver, а не ScrollTrigger: він сам враховує розгорнуті питання, відгуки й форму,
 * які змінюють висоту сторінки.
 */
export function PageMotion({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const seenRef = useRef(new Set<Element>());

  useGSAP(
    (_, contextSafe) => {
      const root = rootRef.current;
      if (!root || !contextSafe) return;
      const seen = seenRef.current;
      const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const isServerPage = isFirstPage;
      isFirstPage = false;

      const pending = new Set<Element>();
      const title = root.querySelector(TITLE);
      if (!isServerPage) root.querySelectorAll(ENTER).forEach((el) => seen.delete(el));
      let isFirstBatch = true;
      root.querySelectorAll(`${ENTER}, ${REVEAL}`).forEach((el) => {
        if (seen.has(el)) return;
        const isPainted =
          isServerPage && el.getBoundingClientRect().top < window.innerHeight && isInPlace(el);
        if (isPainted) seen.add(el);
        else pending.add(el);
      });

      const items = [...pending];
      const isMoveOnly = (el: Element) => el.getAttribute("data-enter") === "move";
      if (items.length > 0) {
        gsap.set(items, {
          opacity: (_i: number, el: Element) => (isMoveOnly(el) ? 1 : 0),
          y: calm ? 0 : RISE,
        });
      }
      // Далі початковий стан тримає GSAP, правило в globals.css більше не потрібне.
      root.removeAttribute("data-motion");

      const observer = new IntersectionObserver(
        contextSafe((entries: IntersectionObserverEntry[]) => {
          const visible = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
          // Ряд, що гортається вбік: картки за правим краєм виходять разом із видимими.
          const beside = items.filter(
            (el) =>
              pending.has(el) &&
              el.getBoundingClientRect().left >= window.innerWidth &&
              visible.some((shown) => shown.parentElement === el.parentElement),
          );
          const batch = [...visible, ...beside];
          if (batch.length === 0) return;
          // Перший екран: заголовок уже рушив, решта йде за ним.
          const delay = title && isFirstBatch ? STEP : 0;
          isFirstBatch = false;
          batch.forEach((el) => {
            observer.unobserve(el);
            pending.delete(el);
            seen.add(el);
          });
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: DURATION,
            ease: "power3.out",
            delay,
            stagger: Math.min(STEP, (SPREAD - delay) / Math.max(batch.length - 1, 1)),
            clearProps: "opacity,transform",
          });
        }) as IntersectionObserverCallback,
        { rootMargin: "0px 0px -10% 0px" },
      );
      items.forEach((el) => observer.observe(el));

      /** Tab: елемент у фокусі видно одразу, навіть якщо його черга ще не настала. */
      const onFocus = contextSafe((event: FocusEvent) => {
        const el = items.find((item) => item.contains(event.target as Node));
        if (!el) return;
        observer.unobserve(el);
        pending.delete(el);
        seen.add(el);
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "opacity,transform" });
      }) as (event: FocusEvent) => void;
      root.addEventListener("focusin", onFocus);

      return () => {
        observer.disconnect();
        root.removeEventListener("focusin", onFocus);
      };
    },
    { scope: rootRef },
  );

  return (
    // Перехід між сторінками: стара гасне, нова проявляється (page-fade у globals.css).
    <ViewTransition enter="page-fade" exit="page-fade" default="none">
      <div ref={rootRef} data-motion="idle">
        {children}
      </div>
    </ViewTransition>
  );
}
