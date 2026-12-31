"use client";

import { Children, useRef, type ReactNode } from "react";
import { gsap, refreshOnPageResize, useGSAP, type ScrollTrigger } from "./scroll-trigger";

export interface PinnedRowProps {
  /** Заголовок і лід, стоять над рядом. */
  intro: ReactNode;
  /** Картки. Кожна дитина стає пунктом списку, ширину їй задає ряд. */
  children: ReactNode;
  /** Клас для зовнішнього елемента. */
  className?: string;
}

const CARD_SHARE = 0.5; // найбільша ширина картки: половина ряду
const CARD_SHARE_ALONE = 0.6; // те саме, коли заголовок поїхав угору й місця більше
const CARD_SHARE_WITH_INTRO = 0.36; // вужча, і картки дрібні, а ряду майже нікуди їхати: заголовок їде вгору
const CARD_MIN = 320; // вужчу картку не робимо: тоді ряд не закріплюється

const clamp = (value: number, max: number) => Math.min(Math.max(value, 0), max);

/**
 * Ряд карток, що їде вбік (рішення 26.12.2026).
 *
 * До 1024 px ряд гортають пальцем: звичайна прокрутка вбік, вертикальної не чіпаємо.
 * Від 1024 px ряд закріплюється на екрані й їде вбік разом зі скролом сторінки, піксель у піксель.
 * Заголовок стоїть над картками, картка звужується, доки все не вміститься у висоту екрана.
 * На низькому екрані заголовок спершу їде вгору, а закріплюються самі картки. Якщо не вміщається
 * й найвужча картка, при `motion-reduce` і без JS лишається звичайна прокрутка вбік.
 *
 * Рух дає GSAP: ScrollTrigger зі scrub. Закріплює ряд CSS sticky, а не pin: pin загортає елемент
 * у власний блок, а React і прихована сторінка (Activity) чекають на свою розмітку.
 *
 * Стан лежить в атрибуті `data-pinned` (`group/row`). На предках не можна ставити overflow
 * hidden чи auto: sticky перестане працювати. Зайве праворуч обрізає сторінка (`overflow-x-clip`).
 */
export function PinnedRow({ intro, children, className }: PinnedRowProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const introRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);

  useGSAP((_, contextSafe) => {
    const root = rootRef.current;
    const stage = stageRef.current;
    const head = introRef.current;
    const list = listRef.current;
    const bar = barRef.current;
    const fill = fillRef.current;
    if (!root || !stage || !head || !list || !bar || !fill || !contextSafe) return;

    const wide = window.matchMedia("(width >= 64rem)");
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = Array.from(list.children) as HTMLElement[];
    let motion: gsap.core.Timeline | null = null;
    let pinned = false;
    let distance = 0; // скільки px ряд має проїхати вбік
    let lead = 0; // на скільки px заголовок їде вгору, перш ніж ряд закріпиться

    const offset = () => clamp(-root.getBoundingClientRect().top - lead, distance);

    /** Звичайна прокрутка вбік: яку частину ряду вже видно. */
    const update = () => {
      if (pinned) return;
      const shown = (list.scrollLeft + list.clientWidth) / list.scrollWidth;
      gsap.set(fill, { xPercent: (clamp(shown, 1) - 1) * 100 });
    };

    /** Закріплений ряд: картки й смужка їдуть разом зі скролом, піксель у піксель. */
    const animate = () => {
      motion = gsap.timeline({
        defaults: { ease: "none", duration: 1 },
        scrollTrigger: {
          trigger: root,
          start: `top+=${lead} top`,
          end: `+=${distance}`,
          scrub: true,
          // Заголовок уже під шапкою: ховаємо, щоб рядок тексту не визирав над пігулкою.
          onUpdate: hideIntro,
          onRefresh: hideIntro,
        },
      });
      const shown = stage.clientWidth / (stage.clientWidth + distance);
      motion
        .fromTo(list, { x: 0 }, { x: -distance }, 0)
        .fromTo(fill, { xPercent: (shown - 1) * 100 }, { xPercent: 0 }, 0);
    };

    const hideIntro = (self: ScrollTrigger) => {
      gsap.set(head, { opacity: lead && self.scroll() >= self.start ? 0 : 1 });
    };

    const unpin = () => {
      motion?.scrollTrigger?.kill();
      motion?.kill();
      motion = null;
      pinned = false;
      distance = 0;
      lead = 0;
      root.removeAttribute("data-pinned");
      root.style.height = "";
      stage.style.height = "";
      stage.style.top = "";
      stage.style.justifyContent = "";
      gsap.set([list, fill, head], { clearProps: "transform,opacity" });
      items.forEach((item) => (item.style.width = ""));
    };

    /** Найширша картка від low, з якою секція вміщається у висоту room. Повертає false, якщо такої немає. */
    const fit = (low: number, share: number, room: number) => {
      const setWidth = (width: number) => items.forEach((item) => (item.style.width = `${width}px`));
      const fits = (width: number) => {
        setWidth(width);
        return stage.offsetHeight <= room;
      };
      let high = Math.round(stage.clientWidth * share);
      if (fits(high)) return true;
      if (!fits(low)) return false;
      while (high - low > 4) {
        const middle = Math.round((low + high) / 2);
        if (fits(middle)) low = middle;
        else high = middle;
      }
      setWidth(low);
      return true;
    };

    /** Закріпити ряд. Повертає false, якщо картки не вміщаються й без заголовка. */
    const pin = () => {
      root.setAttribute("data-pinned", "");
      const screen = stage.offsetHeight; // h-svh
      stage.style.height = "auto"; // міряємо висоту вмісту
      if (!fit(Math.round(stage.clientWidth * CARD_SHARE_WITH_INTRO), CARD_SHARE, screen)) {
        lead = head.offsetHeight;
        if (!fit(CARD_MIN, CARD_SHARE_ALONE, screen + lead)) return false;
        stage.style.justifyContent = "flex-start"; // картки одразу під шапкою, заголовок схований повністю
      }
      stage.style.height = `${screen + lead}px`;
      stage.style.top = `${-lead}px`;
      distance = Math.max(list.offsetWidth - stage.clientWidth, 0);
      root.style.height = `${screen + lead + distance}px`;
      pinned = true;
      return true;
    };

    const layout = contextSafe(() => {
      const page = document.documentElement;
      const isAbove = root.getBoundingClientRect().bottom < window.innerHeight / 2;
      const heightBefore = page.scrollHeight;
      const scrollBefore = window.scrollY;
      unpin();
      if (wide.matches && !calm.matches && !pin()) unpin();
      // Читач уже нижче ряду (відкрив якір, повернув планшет): лишаємо його на тому самому місці.
      const top = scrollBefore + (isAbove ? page.scrollHeight - heightBefore : 0);
      if (top !== window.scrollY) window.scrollTo({ top, behavior: "instant" });
      if (distance > 0) animate();
      update();
    });

    /** Tab: картка у фокусі заїжджає в екран. */
    const onFocus = (e: FocusEvent) => {
      const target = e.target as HTMLElement;
      const item = items.find((el) => el.contains(target));
      if (!item || !target.matches(":focus-visible")) return;
      // Наступний кадр: спершу браузер сам прокрутить сторінку до елемента.
      requestAnimationFrame(() => {
        const behavior = calm.matches ? "instant" : "smooth";
        if (!pinned) {
          // Сам браузер задовольняється видимим краєм картки, а прилипання повертає ряд назад.
          item.scrollIntoView({ inline: "start", block: "nearest", behavior });
          return;
        }
        const left = item.offsetLeft - items[0].offsetLeft;
        const right = left + item.offsetWidth - stage.clientWidth;
        const x = clamp(Math.min(Math.max(offset(), right), left), distance);
        window.scrollTo({
          top: window.scrollY + root.getBoundingClientRect().top + lead + x,
          behavior,
        });
      });
    };

    let alive = true;
    layout();
    bar.removeAttribute("data-idle");
    document.fonts.ready.then(() => alive && layout()); // інший шрифт — інша висота картки
    window.addEventListener("resize", layout);
    wide.addEventListener("change", layout);
    calm.addEventListener("change", layout);
    const release = refreshOnPageResize();
    list.addEventListener("scroll", update, { passive: true });
    list.addEventListener("focusin", onFocus);
    return () => {
      alive = false;
      window.removeEventListener("resize", layout);
      wide.removeEventListener("change", layout);
      calm.removeEventListener("change", layout);
      release();
      list.removeEventListener("scroll", update);
      list.removeEventListener("focusin", onFocus);
      unpin();
    };
  }, { scope: rootRef, dependencies: [children], revertOnUpdate: true });

  return (
    <div ref={rootRef} className={["group/row", className].filter(Boolean).join(" ")}>
      <div
        ref={stageRef}
        className={
          "flex flex-col gap-6 group-data-pinned/row:sticky group-data-pinned/row:top-0 group-data-pinned/row:h-svh " +
          "group-data-pinned/row:justify-center group-data-pinned/row:gap-0 group-data-pinned/row:pb-4"
        }
      >
        {/* Місце під шапку сайту: вона лежить поверх закріпленого ряду. */}
        <div aria-hidden="true" className="hidden h-19 shrink-0 group-data-pinned/row:block" />
        <div ref={introRef} className="shrink-0 group-data-pinned/row:pt-4 group-data-pinned/row:pb-6">
          {intro}
        </div>
        {/* Ряд виходить за поля сторінки: видно край наступної картки. pt-2 — місце під
            фокус-кільце й підняту картку, pb-8 — ще й під її тінь: інакше їх обрізає прокрутка.
            -mb-6 повертає зайвий відступ знизу. */}
        <ul
          ref={listRef}
          data-reveal-children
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
