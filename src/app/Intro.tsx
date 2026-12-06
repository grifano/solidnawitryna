"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { Logo } from "@/components/Logo";
import portrait from "@/assets/serhii.jpg";
import { SPLASH_KEY, SPLASH_MS } from "./introTiming";

/*
 * Інтро першого екрана: заставка (splash) на весь екран раз за сесію.
 *
 * Порядок: знак і напис solidnawitryna.pl → фото виїжджає з-під знака → заставка піднімається.
 * Коли вона зникає, рядки заголовка h1 по черзі виринають знизу зі своєї смуги (overflow),
 * фото й підпис «by Serhii Orlenko» в шапці виїжджають з-під лого, а дрібні тексти й кнопки
 * проявляються. Елементи сторінки знаходимо за атрибутами data-intro (див. page.tsx):
 * "line" (рядок h1, усередині один span), "by", "by-text", "reveal".
 *
 * Базові стилі — ГОТОВИЙ стан, анімації (Web Animations API, fill: backwards) лише ведуть до нього.
 * Рядки h1 рухаються тільки під заставкою: на повторних відкриттях заголовок стоїть одразу
 * (він LCP, тож не ховаємо його після першого малювання).
 * При prefers-reduced-motion анімації й заставки немає. Без JS заставка схована (noscript у layout.tsx).
 */

const K = SPLASH_MS / 900; // кроки заставки написані під 900 мс і множаться на K
const SPRING = "cubic-bezier(.34,1.56,.64,1)";
const EASE = "cubic-bezier(.22,.8,.3,1)";
const LIFT = "cubic-bezier(.7,0,.2,1)";

/* Рядки заголовка: 150 мс на рядок, наступний стартує через 60 мс. Починають, коли заставка майже зникла. */
const LINE_MS = 150;
const LINE_STEP_MS = 60;
const LINES_AT = SPLASH_MS - LINE_MS;
/* Фото в шапці, підпис і дрібні тексти: до 300 мс (правило руху дизайн-системи). */
const BY_MS = 300;
const REVEAL_MS = 300;
const REVEAL_STEP_MS = 60;

const WORD: [string, string][] = [
  ["solidna", "text-text"],
  ["witryna", "text-accent"],
  [".pl", "text-text-muted"],
];

export function Intro() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const splash = rootRef.current;
    if (!splash) return;

    const one = (sel: string) => splash.querySelector<HTMLElement>(sel)!;
    const page = (sel: string) => document.querySelector<HTMLElement>(sel);
    const pageAll = (sel: string) =>
      Array.from(document.querySelectorAll<HTMLElement>(sel));

    const by = page('[data-intro="by"]');
    const byText = page('[data-intro="by-text"]');

    let anims: Animation[] = [];
    let timers: ReturnType<typeof setTimeout>[] = [];
    const A = (el: Element, kf: Keyframe[], o: KeyframeAnimationOptions) => {
      const a = el.animate(kf, { fill: "backwards", easing: EASE, ...o });
      anims.push(a);
      return a;
    };

    const splashSeen = () => {
      try {
        return sessionStorage.getItem(SPLASH_KEY) === "1";
      } catch {
        return false; // сховище може бути заблоковане
      }
    };
    const markSplashSeen = () => {
      try {
        sessionStorage.setItem(SPLASH_KEY, "1");
      } catch {
        /* ignore */
      }
    };

    /* Фото й підпис у шапці виїжджають з-під лого (лого має фон і лежить зверху). */
    const showBy = (delay: number) => {
      if (!by) return;
      by.style.opacity = "1";
      A(
        by,
        [
          { opacity: 0, transform: "translateX(-64px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: BY_MS, delay },
      );
      if (byText)
        A(byText, [{ opacity: 0 }, { opacity: 1 }], {
          duration: BY_MS,
          delay: delay + 100,
          easing: "ease-out",
        });
    };

    /* Рядок виринає знизу: смуга рядка обрізає його лише на час руху, щоб не різати Ą і Ó. */
    const riseLines = () => {
      pageAll('[data-intro="line"]').forEach((line, i) => {
        const inner = line.firstElementChild;
        if (!inner) return;
        line.style.overflow = "hidden";
        A(inner, [{ transform: "translateY(100%)" }, { transform: "none" }], {
          duration: LINE_MS,
          delay: LINES_AT + i * LINE_STEP_MS,
          easing: "ease-out",
        }).onfinish = () => {
          line.style.overflow = "";
        };
      });
    };

    const playSplash = () => {
      const mark = one('[data-sc="sp-mark"]');
      const spPhoto = one('[data-sc="sp-photo"]');
      splash.hidden = false;
      one('[data-sc="sp-in"]').style.opacity = "1";
      A(
        mark,
        [
          { opacity: 0, transform: "scale(.4)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 240 * K, easing: SPRING, fill: "both" },
      );
      Array.from(splash.querySelectorAll('[data-sc="ch"]')).forEach((c, i) =>
        A(c, [{ transform: "translateY(110%)" }, { transform: "none" }], {
          duration: 220 * K,
          delay: (110 + i * 11) * K,
        }),
      );
      A(mark, [{ transform: "none" }, { transform: "translateX(-82px)" }], {
        duration: 260 * K,
        delay: 300 * K,
        easing: "cubic-bezier(.65,0,.25,1)",
        fill: "both",
      });
      A(
        spPhoto,
        [
          { opacity: 0, transform: "scale(.7)" },
          { opacity: 1, transform: "translateX(82px)" },
        ],
        {
          duration: 260 * K,
          delay: 300 * K,
          easing: "cubic-bezier(.65,0,.25,1)",
          fill: "both",
        },
      );
      A(
        one('[data-sc="sp-by"]'),
        [
          { opacity: 0, transform: "translateY(8px)" },
          { opacity: 1, transform: "none" },
        ],
        { duration: 200 * K, delay: 380 * K },
      );
      A(splash, [{ transform: "none" }, { transform: "translateY(-100%)" }], {
        duration: SPLASH_MS - 600 * K,
        delay: 600 * K,
        easing: LIFT,
        fill: "both",
      }).onfinish = () => {
        splash.hidden = true;
      };

      riseLines();
      showBy(SPLASH_MS);
      pageAll('[data-intro="reveal"]').forEach((e, i) =>
        A(
          e,
          [
            { opacity: 0, transform: "translateY(16px)" },
            { opacity: 1, transform: "none" },
          ],
          { duration: REVEAL_MS, delay: SPLASH_MS + i * REVEAL_STEP_MS },
        ),
      );
      /* Позначаємо «побачено» лише в кінці: у dev React запускає ефект двічі, і ранній запис вимкнув би заставку в другому запуску. */
      timers.push(setTimeout(markSplashSeen, SPLASH_MS));
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      splash.hidden = true;
      if (by) by.style.opacity = "1";
    } else if (splashSeen()) {
      splash.hidden = true;
      showBy(0);
    } else {
      document.documentElement.classList.remove("no-splash");
      playSplash();
    }

    return () => {
      anims.forEach((a) => a.cancel());
      anims = [];
      timers.forEach(clearTimeout);
      timers = [];
      pageAll('[data-intro="line"]').forEach((line) => {
        line.style.overflow = "";
      });
    };
  }, []);

  return (
    <div
      ref={rootRef}
      data-sc="splash"
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 grid place-items-center bg-canvas px-4 motion-reduce:hidden"
    >
      <div data-sc="sp-in" className="flex flex-col items-center gap-6 opacity-0">
        {/* Знак і фото лежать в одній клітинці сітки й центруються по ній; розбігаються вони анімацією. */}
        <div className="grid place-items-center">
          <div
            data-sc="sp-mark"
            className="col-start-1 row-start-1 aspect-portrait w-splash-mark"
          >
            <Logo
              variant="mark"
              label="Logo"
              className="size-full"
              markClassName="size-full"
            />
          </div>
          <Image
            data-sc="sp-photo"
            src={portrait}
            alt=""
            sizes="8rem"
            className="col-start-1 row-start-1 aspect-portrait w-splash-mark rounded-control border-2 border-accent object-cover"
          />
        </div>
        <div className="flex overflow-hidden pb-2 text-heading font-sans md:text-display">
          {WORD.map(([text, color]) =>
            text.split("").map((ch, i) => (
              <span key={`${text}${i}`} data-sc="ch" className={`inline-block ${color}`}>
                {ch}
              </span>
            )),
          )}
        </div>
        <p data-sc="sp-by" className="text-body text-text-muted">
          by <span className="text-body-strong text-text">Serhii Orlenko</span>
        </p>
      </div>
    </div>
  );
}
