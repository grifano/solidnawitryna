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
   * Вміст унизу відкритого меню на вузькому екрані (до 1024 px), наприклад фото й підпис
   * «by …». Виринає разом із пунктами. Від 1024 px не показується. Якщо на частині вузьких
   * екранів він уже стоїть у шапці, сховай його класом сторінки (`md:hidden`).
   */
  panelFooter?: ReactNode;
}

const itemBase =
  "block rounded-control border-2 px-4 py-3 text-heading font-sans lg:py-2 lg:text-body-strong " +
  "outline-accent focus-visible:outline-2 focus-visible:outline-offset-3 " +
  "transition duration-150 ease-out motion-reduce:transition-none " +
  "not-aria-disabled:hover:bg-surface not-aria-disabled:hover:text-text";

const itemDefault = "border-transparent text-text-muted";
const itemActive = "border-accent text-text";
const itemDisabled =
  "cursor-not-allowed border-line border-dashed text-text-muted";

/*
 * Один список для обох екранів. На широкому (від 1024 px) це звичайний ряд (обгортка лише
 * `contents`). На вузькому відкрите меню лягає поверх сторінки від нижнього краю шапки до низу екрана.
 * Обгортка (fixed, overflow-hidden) обрізає панель по цій межі: панель виїжджає з-під шапки й ніколи
 * не заїжджає на лого та підпис «by …». Верхній край обгортки рахуємо при відкритті за нижнім
 * краєм шапки, тому відступ зверху в панелі — звичайний pt-8.
 */
const wrapperBase =
  "max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:overflow-hidden lg:contents";
const panelBase =
  "max-lg:flex max-lg:h-full max-lg:flex-col max-lg:overflow-y-auto " +
  "max-lg:bg-canvas max-lg:pt-8 max-lg:pb-8 lg:contents";
const listBase = "flex gap-2 max-lg:flex-col";
// Пункти й нижній вміст панелі, які виринають і зникають по черзі.
const STAGGER = "li, [data-nav-footer]";
// Поля панелі, якщо сторінка не передала свої (panelClassName).
const panelDefault = "max-lg:px-4";

/*
 * Таймлайн анімації меню той самий, що в заставки першого екрана (src/app/Intro.tsx):
 * панель опускається/піднімається за 600 мс з кривою заставки, а пункти виринають
 * (прозорість і зсув 18 px) за 450 мс із кроком 70 мс.
 */
const LIFT = "cubic-bezier(.7,0,.2,1)";
const EASE = "cubic-bezier(.22,.8,.3,1)";
const PANEL_MS = 600;
const ITEM_MS = 450;
const ITEM_STEP_MS = 70;
const ITEMS_DELAY_MS = 300;

const isNarrow = () => window.matchMedia("(width < 64rem)").matches;
const isReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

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
 * «Menu», відкрите меню опускається на весь екран і закривається клавішею Escape.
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
  // Де на вузькому екрані лежить нижній край шапки (px у вікні): звідти починається панель,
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
    if (!panel || !isNarrow() || isReduced()) {
      setShown(false);
      return;
    }
    cancelAll(animations);
    panel.querySelectorAll(STAGGER).forEach((item) =>
      play(animations, item, [{ opacity: 1 }, { opacity: 0 }], {
        duration: 200,
        easing: "ease-out",
        fill: "forwards",
      }),
    );
    play(
      animations,
      panel,
      [{ transform: "none" }, { transform: "translateY(-100%)" }],
      { duration: PANEL_MS, delay: 100, easing: LIFT, fill: "forwards" },
    ).onfinish = () => setShown(false);
    // Підкреслення стягується справа наліво.
    if (lineRef.current)
      play(
        animations,
        lineRef.current,
        [{ transform: "none" }, { transform: "scaleX(0)" }],
        { duration: PANEL_MS, delay: 100, easing: LIFT, fill: "forwards" },
      );
  }, []);

  function toggle() {
    if (open) {
      close();
    } else {
      const box = navRef.current?.closest("header")?.getBoundingClientRect();
      if (box)
        setEdge({
          top: Math.max(0, box.bottom),
          left: box.left,
          width: box.width,
        });
      setOpen(true);
      setShown(true);
    }
  }

  // Анімація відкриття. Layout-ефект, щоб перший кадр уже був із панеллю сховану під шапкою.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    if (!open || !panel || !isNarrow() || isReduced()) return;
    cancelAll(animations);
    play(
      animations,
      panel,
      [{ transform: "translateY(-100%)" }, { transform: "none" }],
      { duration: PANEL_MS, easing: LIFT, fill: "backwards" },
    );
    // Підкреслення малюється зліва направо, поки панель виїжджає.
    if (lineRef.current)
      play(
        animations,
        lineRef.current,
        [{ transform: "scaleX(0)" }, { transform: "none" }],
        { duration: PANEL_MS, easing: LIFT, fill: "backwards" },
      );
    panel.querySelectorAll(STAGGER).forEach((item, index) =>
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
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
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
        className="relative z-10 lg:hidden"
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
        style={{ top: edge.top }}
        className={[wrapperBase, shown ? "" : "max-lg:hidden"].join(" ")}
      >
        <div ref={panelRef} className={`${panelBase} ${panelClassName}`}>
          <ul id={listId} className={listBase}>
            {items.map((item, index) => {
              const active = !item.disabled && item.href === activeHref;
              if (item.disabled) {
                const reasonId = `${listId}-reason-${index}`;
                return (
                  <li key={item.href}>
                    <span
                      role="link"
                      tabIndex={0}
                      aria-disabled="true"
                      aria-describedby={
                        item.disabledReason ? reasonId : undefined
                      }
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
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={active ? "page" : undefined}
                    onClick={close}
                    className={[
                      itemBase,
                      active ? itemActive : itemDefault,
                    ].join(" ")}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
          {/* Нижній вміст панелі (фото й підпис): притиснутий до низу екрана, від 1024 px схований. */}
          {panelFooter && (
            <div data-nav-footer className="mt-auto pt-8 lg:hidden">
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
