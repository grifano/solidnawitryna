"use client";

import { usePathname } from "next/navigation";
import { Navigation, type NavigationProps } from "@/components/Navigation";

/** Меню сайту: пункт поточної сторінки позначений (`aria-current="page"`). Пункти задає layout. */
export function SiteNavigation(props: Omit<NavigationProps, "activeHref">) {
  return <Navigation {...props} activeHref={usePathname()} />;
}
