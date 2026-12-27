"use client";

import { useEffect, useState, type ReactNode } from "react";

export interface SiteHeaderProps {
  /** Ліва частина: лого й підпис. Лежить над відкритим меню. */
  start: ReactNode;
  /** Права частина: `Navigation`. */
  children: ReactNode;
  /** Класи рядка з вмістом. Ширину вмісту (`max-w-page`) задає сторінка, а не компонент. */
  rowClassName?: string;
}

/** Скільки px треба прокрутити, щоб шапка стала пігулкою. */
const SCROLLED_AT = 4;

/**
 * Шапка сайту. Угорі сторінки прозора, з лінією знизу; щойно почався скрол, плавно стає
 * пігулкою з відступом 8 px і м'якою тінню та їде разом з екраном (рішення 26.12.2026).
 *
 * Висота шапки не змінюється: змінюється лише шар-пігулка під вмістом, тож сторінка не стрибає.
 * Шапка саме fixed, а не sticky: Chrome при фокусі на кнопці в sticky-шапці прокручує сторінку
 * на початок.
 * Стан лежить в атрибуті `data-scrolled` (`group/header`), його читають лого й меню.
 * На предках меню не можна ставити transform: відкрите меню — `fixed` на весь екран.
 */
export function SiteHeader({ start, children, rowClassName = "" }: SiteHeaderProps) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => setScrolled(window.scrollY > SCROLLED_AT);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <header
        id="header"
        data-site-header
        data-scrolled={scrolled || undefined}
        className="group/header fixed inset-x-0 top-0 z-40 px-4 md:px-16"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-control border border-line bg-surface opacity-0 shadow-floating transition-all duration-300 ease-out group-data-scrolled/header:inset-2 group-data-scrolled/header:opacity-100 motion-reduce:transition-none"
        />
        <div
          data-header-row
          className={`relative mx-auto flex items-center justify-between gap-4 border-b border-line py-4 transition-colors duration-300 ease-out group-data-scrolled/header:border-transparent motion-reduce:transition-none ${rowClassName}`}
        >
          {/* 375: заокруглений край пігулки близько до лого, тому воно відступає на 8 px. */}
          <div className="relative z-10 flex min-w-0 items-center gap-4 transition-transform duration-300 ease-out group-data-scrolled/header:max-md:translate-x-2 motion-reduce:transition-none">
            {start}
          </div>
          {children}
        </div>
      </header>
      {/* Місце під шапку в потоці сторінки: її висота з кнопкою меню і, від 1024 px, без неї. */}
      <div data-site-header-space aria-hidden="true" className="h-21 lg:h-19" />
    </>
  );
}
