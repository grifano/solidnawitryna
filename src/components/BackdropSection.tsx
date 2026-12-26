"use client";

import { useEffect, useRef, type ComponentPropsWithoutRef } from "react";

export type BackdropSectionProps = ComponentPropsWithoutRef<"section">;

/**
 * Секція, що змінює фон усієї сторінки (рішення 26.12.2026).
 *
 * Коли секція перетинає середину екрана, `<html>` отримує `data-backdrop="on"`: фон сторінки плавно
 * стає темно-синім (`surface` з Dark), а разом із ним кольори тексту всієї сторінки. Коли секція
 * виходить із середини, вгору чи вниз, усе повертається. Самі кольори й час — у globals.css.
 *
 * Без JS секція просто має свій темно-синій фон і тему Dark. З JS вона прозора: видно фон сторінки
 * й сітку. При `motion-reduce` колір змінюється без переходу. На сторінці така секція одна.
 */
export function BackdropSection({ className, children, ...rest }: BackdropSectionProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = ref.current;
    if (!section) return;
    const root = document.documentElement;

    // Далі секція бере кольори сторінки, інакше на світлому фоні її світлий текст не прочитати.
    section.removeAttribute("data-theme");
    section.setAttribute("data-live", "");

    // Відступи по −50 % лишають від екрана одну лінію посередині.
    const observer = new IntersectionObserver(
      ([entry]) => root.setAttribute("data-backdrop", entry.isIntersecting ? "on" : "off"),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      root.removeAttribute("data-backdrop");
      section.removeAttribute("data-live");
      section.setAttribute("data-theme", "dark");
    };
  }, []);

  return (
    <section
      {...rest}
      ref={ref}
      data-theme="dark"
      className={["text-text not-data-live:bg-surface", className].filter(Boolean).join(" ")}
    >
      {children}
    </section>
  );
}
