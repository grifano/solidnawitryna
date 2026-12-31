import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

let observer: ResizeObserver | null = null;
let users = 0;

/**
 * Перераховує місця ScrollTrigger, коли змінюється висота сторінки: розгорнули питання чи оригінал
 * відгуку, відправили форму, завантажився шрифт. Зміну вікна ScrollTrigger відстежує сам.
 * Один спостерігач на всіх; повертає функцію, яка його відпускає.
 */
export function refreshOnPageResize() {
  users += 1;
  if (!observer) {
    let height = document.body.offsetHeight;
    const refresh = gsap.delayedCall(0.2, () => ScrollTrigger.refresh()).pause();
    observer = new ResizeObserver(() => {
      if (document.body.offsetHeight === height) return;
      height = document.body.offsetHeight;
      refresh.restart(true);
    });
    observer.observe(document.body);
  }
  return () => {
    users -= 1;
    if (users > 0) return;
    observer?.disconnect();
    observer = null;
  };
}

export { gsap, ScrollTrigger, useGSAP };
