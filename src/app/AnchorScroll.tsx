"use client";

import { useEffect } from "react";

/**
 * Клік по якорю на поточній сторінці. next/link не докручує до якоря, який уже в адресі, а інколи й
 * після переходу з іншого якоря, тому докручуємо самі. Один слухач на весь сайт, тож посиланням і
 * кнопкам нічого додавати не треба. Адресу змінює next/link, меню закриває Navigation.
 */
export function AnchorScroll() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      // Cmd, Ctrl, Shift, Alt: нова вкладка, вікно чи завантаження, сторінку не рухаємо.
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = event.target instanceof Element ? event.target.closest("a") : null;
      if (!link?.hash || link.target === "_blank") return;
      const { origin, pathname, search } = window.location;
      if (link.origin !== origin || link.pathname !== pathname || link.search !== search) return;
      document.getElementById(decodeURIComponent(link.hash.slice(1)))?.scrollIntoView();
    }

    // Фаза capture: порівнюємо адресу сторінки до того, як next/link почне перехід.
    document.addEventListener("click", handleClick, true);
    return () => document.removeEventListener("click", handleClick, true);
  }, []);

  return null;
}
