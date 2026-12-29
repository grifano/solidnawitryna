"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

/**
 * Підпис «by Serhii Orlenko» у шапці. На головній він спершу прозорий: його показує інтро першого
 * екрана (HeroStage). На інших сторінках інтро немає, тож підпис видно одразу.
 */
export function HeaderByline({ children }: { children: ReactNode }) {
  const hasIntro = usePathname() === "/";

  return (
    <div
      data-intro="by"
      className={`relative z-0 hidden items-center gap-3 border-l border-line pl-4 md:flex ${hasIntro ? "opacity-0" : ""}`}
    >
      {children}
    </div>
  );
}
