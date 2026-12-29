import { draftMode } from "next/headers";
import { PreviewExit } from "./PreviewExit";

/* Смуга прев'ю внизу екрана з виходом. Бачить лише той, хто ввімкнув прев'ю з адмінки. */
export async function PreviewBar() {
  if (!(await draftMode()).isEnabled) return null;

  return (
    <aside
      aria-label="Podgląd"
      className="fixed inset-x-2 bottom-2 z-40 mx-auto flex max-w-reading flex-wrap items-center justify-between gap-3 rounded-card border border-accent bg-surface p-4"
    >
      <p className="text-body-strong">Oglądasz podgląd wersji roboczej</p>
      <PreviewExit />
    </aside>
  );
}
