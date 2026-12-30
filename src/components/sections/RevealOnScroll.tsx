"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Обгортка для ілюстрації, елементи якої з'являються по черзі, коли її видно хоча б наполовину.
 * Один раз. Самі рухи — класи `reveal-*` у globals.css, черга — `animationDelay` на елементі.
 * Без JS і при motion-reduce ілюстрація стоїть готова.
 */
export function RevealOnScroll({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const show = () => el.setAttribute("data-shown", "");
    if (!("IntersectionObserver" in window)) {
      show();
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        show();
      },
      { threshold: 0.5 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal">
      {children}
    </div>
  );
}
