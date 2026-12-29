"use client";

import { Button } from "@/components/Button";

/* Вихід із прев'ю: звичайна форма, працює і без JS. Клієнтський, бо кнопка-дія (Button без href) має onClick. */
export function PreviewExit() {
  return (
    <form action="/preview/end" method="post">
      <Button type="submit">Zakończ podgląd</Button>
    </form>
  );
}
