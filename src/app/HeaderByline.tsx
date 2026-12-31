import type { ReactNode } from "react";

/** Підпис «by Serhii Orlenko» у шапці. */
export function HeaderByline({ children }: { children: ReactNode }) {
  return (
    <div className="relative z-0 hidden items-center gap-3 border-l border-line pl-4 md:flex">
      {children}
    </div>
  );
}
