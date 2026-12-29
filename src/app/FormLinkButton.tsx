"use client";

import { usePathname } from "next/navigation";
import { Button } from "@/components/Button";

/**
 * Кнопка до форми у футері й унизу мобільного меню. На /contact форма є на самій сторінці, тож
 * кнопка веде до неї. З решти сторінок веде до форми на головній.
 */
export function FormLinkButton() {
  const href = usePathname() === "/contact" ? "/contact#contact-form" : "/#form";

  // Якщо якір уже в адресі, next/link повторно до нього не докручує: докручуємо самі.
  function handleClick() {
    const { pathname, hash } = window.location;
    if (pathname + hash === href) document.getElementById(hash.slice(1))?.scrollIntoView();
  }

  return (
    <Button size="lg" href={href} onClick={handleClick}>
      Napisz, czego potrzebujesz
    </Button>
  );
}
