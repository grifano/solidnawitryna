"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";

/**
 * Кнопка до форми у футері й унизу мобільного меню. На /contact форма є на самій сторінці, тож
 * кнопка веде до неї. З решти сторінок веде до форми на головній.
 */
export function FormLinkButton() {
  const href = usePathname() === "/contact" ? "/contact#contact-form" : "/#form";

  return (
    <Button size="lg" href={href}>
      Napisz, czego potrzebujesz
    </Button>
  );
}
