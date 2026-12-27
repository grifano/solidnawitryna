"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";
import { Button } from "./Button";

export interface NavigationItem {
  /** Текст пункту меню. */
  label: string;
  /** Адреса, куди веде пункт. */
  href: string;
  /**
   * Вимкнений пункт. Робиться через `aria-disabled`, без адреси: пункт лишається у фокусі,
   * але ніде не веде й не закриває меню. Hover-ефекту немає.
   */
  disabled?: boolean;
  /**
   * Пояснення для скрінрідера, чому пункт вимкнений. Зв'язується з пунктом через
   * `aria-describedby`, на екрані не показується. Працює лише при `disabled`.
   */
  disabledReason?: string;
}

export interface NavigationProps {
  /** Пункти меню в порядку показу. */
  items: NavigationItem[];
  /**
   * Адреса активного пункту (поточна сторінка). Пункт з такою `href` отримує
   * вигляд активного й `aria-current="page"`. Порожнє значення: активного пункту немає.
   * На сайті передай `usePathname()`.
   */
  activeHref?: string;
  /** Назва навігації для скрінрідера (атрибут `aria-label`). */
  label?: string;
  /** Текст кнопки, яка відкриває меню на вузькому екрані. */
  menuLabel?: string;
  /** Текст тієї самої кнопки, коли меню відкрите на весь екран (закриває його). */
  closeLabel?: string;
  /** Клас для зовнішнього `nav` (положення в шапці тощо). */
  className?: string;
  /**
   * Бокові поля панелі меню на вузькому екрані, щоб пункти стояли на одній лінії з контентом
   * сторінки. Задає сторінка, бо поля належать її розкладці. Кожен клас пиши з префіксом `max-lg:`
   * (на широкому екрані цей самий список стоїть у ряд у шапці й полів не має):
   * `"max-lg:px-4 md:max-lg:px-16"`.
   */
  panelClassName?: string;
  /**
   * Низ відкритого меню на вузькому екрані: кнопка до форми, пошта, підпис. На широкому екрані
   * не показується. Клік по посиланню тут закриває меню.
   */
  panelFooter?: ReactNode;
}

/*
 * До 1024 px текст пункту стоїть на одній лінії з вмістом сторінки, а заливка й межа виходять
 * ліворуч у її поле: -ml-4 гасить pl-3.5 (14 px) і межу 2 px. На 375 px пункт починається від краю
 * екрана, тож фокус-кільце там малюємо всередині, інакше його обрізало б.
 */
const itemBase =
  "max-lg:-ml-4 max-lg:pl-3.5 max-md:focus-visible:-outline-offset-2 " +
  "block rounded-control border-2 px-4 py-3 text-heading font-sans md:max-lg:text-display lg:px-3 lg:py-2 lg:text-body-strong lg:whitespace-nowrap xl:px-4 " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition duration-150 ease-out motion-reduce:transition-none " +
  "not-aria-disabled:hover:bg-surface not-aria-disabled:hover:text-text " +
  // Шапка-пігулка сама має заливку surface, тож на ній hover — canvas.
  "lg:group-data-scrolled/header:not-aria-disabled:hover:bg-canvas";

const itemDefault = "border-transparent text-text-muted";
const itemActive = "border-accent text-text";
const itemDisabled =
  "cursor-not-allowed border-line border-dashed text-text-muted";

/*
 * Один список для обох екранів. На широкому (від 1024 px) це звичайний ряд (обгортки лише
 * `contents`). На вузькому відкрите меню лежить поверх усієї сторінки й розкривається колом
 * від кнопки (clip-path). Лого й кнопка стоять над панеллю, тому вміст панелі починається під
 * шапкою: її нижній край рахуємо при відкритті.
 */
const panelBase =
  "max-lg:fixed max-lg:inset-0 max-lg:flex max-lg:flex-col max-lg:bg-canvas lg:contents";
const scrollerBase =
  "max-lg:flex max-lg:min-h-0 max-lg:flex-1 max-lg:flex-col max-lg:gap-8 " +
  "max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:pt-6 max-lg:pb-8 lg:contents";
// Поля панелі, якщо сторінка не передала свої (panelClassName).
const panelDefault = "max-lg:px-4";

/*
 * Коло розкривається за 700 мс із кривою заставки (HeroStage), пункти виринають
 * (прозорість і зсув 18 px) за 450 мс із кроком 70 мс.
 */
const LIFT = "cubic-bezier(.7,0,.2,1)";
const EASE = "cubic-bezier(.22,.8,.3,1)";
const PANEL_MS = 700;
const ITEM_MS = 450;
const ITEM_STEP_MS = 70;
const ITEMS_DELAY_MS = 300;

const isNarrow = () => window.matchMedia("(width < 64rem)").matches;
const isReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Коло з центром у кнопці: закрите (радіус 0) і відкрите (до найдальшого кута екрана). */
function circles(button: Element) {
  const box = button.getBoundingClientRect();
  const x = box.left + box.width / 2;
  const y = box.top + box.height / 2;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  return {
    closed: { clipPath: `circle(0px at ${x}px ${y}px)` },
    opened: { clipPath: `circle(${Math.ceil(radius)}px at ${x}px ${y}px)` },
  };
}

function play(
  store: RefObject<Animation[]>,
  el: Element,
  keyframes: Keyframe[],
  options: KeyframeAnimationOptions,
) {
  const animation = el.animate(keyframes, options);
  store.current.push(animation);
  return animation;
}

function cancelAll(store: RefObject<Animation[]>) {
  store.current.forEach((animation) => animation.cancel());
  store.current = [];
}

/**
 * Навігація сайту: пункти меню. На вузькому екрані згортається в кнопку
 * «Menu», відкрите меню розкривається колом на весь екран і закривається клавішею Escape.
 */
export function Navigation({
  items,
  activeHref,
  label = "Menu główne",
  menuLabel = "Menu",
  closeLabel = "Zamknij",
  className,
  panelClassName = panelDefault,
  panelFooter,
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  // Список видно на вузькому екрані, поки меню відкрите або триває анімація закриття.
  const [shown, setShown] = useState(false);
  // Де на вузькому екрані лежить нижній край шапки (px у вікні): звідти починається вміст панелі,
  // а по цій лінії малюється підкреслення.
  const [edge, setEdge] = useState({ top: 0, left: 0, width: 0 });
  const listId = useId();
  const navRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLSpanElement>(null);
  const animations = useRef<Animation[]>([]);

  const close = useCallback(() => {
    setOpen(false);
    const panel = panelRef.current;
    const button = navRef.current?.querySelector("button");
    if (!panel || !button || !isNarrow() || isReduced()) {
      setShown(false);
      return;
    }
    cancelAll(animations);
    panel.querySelectorAll("[data-menu-item]").forEach((item) =>
      play(animations, item, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 200,
        easing: "ease-out",
        fill: "forwards",
      }),
    );
    // Коло стягується назад у кнопку.
    const { closed, opened } = circles(button);
    play(animations, panel, [opened, closed], {
      duration: PANEL_MS,
      easing: LIFT,
      fill: "forwards",
    }).onfinish = () => setShown(false);
    // Підкреслення стягується справа наліво.
    if (lineRef.current)
      play(
        animations,
        lineRef.current,
        [{ transform: "none" }, { transform: "scaleX(0)" }],
        { duration: 300, easing: LIFT, fill: "forwards" },
      );
  }, []);

  function toggle() {
    if (open) {
      close();
    } else {
      const nav = navRef.current;
      const row = nav?.closest("[data-header-row]") ?? nav?.closest("header");
      const box = row?.getBoundingClientRect();
      if (box)
        setEdge({ top: Math.max(0, box.bottom), left: box.left, width: box.width });
      setOpen(true);
      setShown(true);
    }
  }

  // Анімація відкриття. Layout-ефект, щоб перший кадр уже був із закритим колом.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const button = navRef.current?.querySelector("button");
    if (!open || !panel || !button || !isNarrow() || isReduced()) return;
    cancelAll(animations);
    const { closed, opened } = circles(button);
    play(animations, panel, [closed, opened], {
      duration: PANEL_MS,
      easing: LIFT,
      fill: "backwards",
    });
    // Підкреслення малюється зліва направо, коли коло вже дійшло до лого.
    if (lineRef.current)
      play(
        animations,
        lineRef.current,
        [{ transform: "scaleX(0)" }, { transform: "none" }],
        { duration: 600, delay: 200, easing: LIFT, fill: "backwards" },
      );
    panel.querySelectorAll("[data-menu-item]").forEach((item, index) =>
      play(
        animations,
        item,
        [
          { opacity: 0, transform: "translateY(18px)" },
          { opacity: 1, transform: "none" },
        ],
        {
          duration: ITEM_MS,
          delay: ITEMS_DELAY_MS + index * ITEM_STEP_MS,
          easing: EASE,
          fill: "backwards",
        },
      ),
    );
  }, [open]);

  // Коли список сховано, знімаємо залишки анімацій (fill: forwards після закриття).
  useEffect(() => {
    if (!shown) cancelAll(animations);
  }, [shown]);

  useEffect(() => {
    if (!open) return;

    // Меню на весь екран: сторінка під ним не прокручується. Блокуємо на <html>, а не на <body>:
    // overflow на body переходить на вікно перегляду і скасовує overflow-x-clip сторінки (її ширші за екран елементи зсунули б сторінку вбік).
    const previousOverflow = document.documentElement.style.overflow;
    if (isNarrow()) document.documentElement.style.overflow = "hidden";

    // Сторінка повністю закрита меню: Tab не має заходити в те, чого не видно.
    const covered = isNarrow()
      ? document.querySelectorAll<HTMLElement>("main, body > footer")
      : [];
    covered.forEach((el) => (el.inert = true));

    // Екран став широким (поворот планшета): меню-панелі там немає, розблоковуємо сторінку.
    const wide = window.matchMedia("(width >= 64rem)");
    function handleWide() {
      setOpen(false);
      setShown(false);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      close();
      // Фокус повертаємо на кнопку: клавіатурний користувач не губить місце.
      navRef.current?.querySelector("button")?.focus();
    }

    function handlePointerDown(event: PointerEvent) {
      if (!navRef.current?.contains(event.target as Node)) close();
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    wide.addEventListener("change", handleWide);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
      wide.removeEventListener("change", handleWide);
      covered.forEach((el) => (el.inert = false));
      document.documentElement.style.overflow = previousOverflow;
    };
  }, [open, close]);

  const labelStyles =
    "col-start-1 row-start-1 transition-opacity duration-150 ease-out motion-reduce:transition-none";

  return (
    <nav
      ref={navRef}
      aria-label={label}
      className={["relative flex justify-end", className]
        .filter(Boolean)
        .join(" ")}
    >
      {/*
        Кнопка лишається на місці й тієї самої ширини: обидва підписи лежать в одній клітинці,
        а ширину задає довший. Тому при відкритті нічого не зсувається.
      */}
      <Button
        variant="secondary"
        aria-expanded={open}
        aria-controls={listId}
        onClick={toggle}
        className={[
          "relative z-10 lg:hidden",
          open ? "" : "group-data-scrolled/header:not-aria-disabled:hover:bg-canvas",
        ].join(" ")}
      >
        <span className="grid">
          <span
            aria-hidden={open}
            className={`${labelStyles} ${open ? "opacity-0" : "opacity-100"}`}
          >
            {menuLabel}
          </span>
          <span
            aria-hidden={!open}
            className={`${labelStyles} ${open ? "opacity-100" : "opacity-0"}`}
          >
            {closeLabel}
          </span>
        </span>
      </Button>
      <div
        id={listId}
        ref={panelRef}
        style={{ paddingTop: edge.top }}
        className={[panelBase, shown ? "" : "max-lg:hidden"].join(" ")}
      >
        <div className={`${scrollerBase} ${panelClassName}`}>
          <ul className="flex gap-2 max-lg:flex-col lg:gap-0 xl:gap-2">
            {items.map((item, index) => {
              const active = !item.disabled && item.href === activeHref;
              if (item.disabled) {
                const reasonId = `${listId}-reason-${index}`;
                return (
                  <li key={item.href} data-menu-item>
                    <span
                      role="link"
                      tabIndex={0}
                      aria-disabled="true"
                      aria-describedby={item.disabledReason ? reasonId : undefined}
                      className={[itemBase, itemDisabled].join(" ")}
                    >
                      {item.label}
                      {item.disabledReason && (
                        <span id={reasonId} className="sr-only">
                          {item.disabledReason}
                        </span>
                      )}
                    </span>
                  </li>
                );
              }
              return (
                <li key={item.href} data-menu-item>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                    className={[itemBase, active ? itemActive : itemDefault].join(
                      " ",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {panelFooter && (
            <div
              data-menu-item
              onClick={(event) => {
                if ((event.target as Element).closest("a")) close();
              }}
              className="mt-auto lg:hidden"
            >
              {panelFooter}
            </div>
          )}
        </div>
      </div>
      {/* Підкреслення шапки: лежить рівно на її нижній межі й малюється, поки меню відкрите. */}
      {shown && (
        <span
          ref={lineRef}
          aria-hidden="true"
          style={{ top: edge.top - 1, left: edge.left, width: edge.width }}
          className="fixed h-px origin-left bg-accent lg:hidden"
        />
      )}
    </nav>
  );
}
