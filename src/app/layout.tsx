import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { CursorDot } from "@/components/CursorDot";
import { dmSans } from "./fonts";
import "./globals.css";

export const metadata: Metadata = {
  title: "SolidnaWitryna",
  description: "Strona, o którą nie trzeba się martwić.",
  // Поки сайт без свого домену, у Google його не показуємо (рішення 27.12.2026).
  // Прибрати, коли підключимо solidnawitryna.pl, інакше Google сайт не знайде.
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pl" className={dmSans.variable} suppressHydrationWarning>
      {/* overflow-x-clip: портрет відкочується вправо з поворотом, його блок не має давати горизонтальний скрол. */}
      <body className="overflow-x-clip bg-canvas font-sans text-body text-text">
        {/* Без JS інтро не грає: ховаємо заставку й портрет, показуємо готову сцену. Шапка тоді не їде за екраном. */}
        <noscript>
          <style>
            {`[data-sc="splash"],[data-sc="photo"],[data-sc="rings"],[data-sc="ctrls"]{display:none}[data-sc="scene"],[data-intro="by"]{opacity:1}[data-site-header]{position:static}[data-site-header-space]{display:none}`}
          </style>
        </noscript>
        {/* Заставку показуємо раз за сесію: на повторних відкриттях ховаємо її до гідратації. */}
        <Script id="splash-seen" strategy="beforeInteractive">
          {`try{if(sessionStorage.getItem('sw-splash-seen')==='1')document.documentElement.classList.add('no-splash')}catch(e){}`}
        </Script>
        {/* Фонова сітка на весь сайт: лінії text-muted на 10 %, слід миші світлішає до 50 % (рішення 26.12.2026). */}
        <BackgroundGrid />
        {children}
        {/* Курсор-крапка: останньою, щоб лежала поверх усього (рішення 26.12.2026). */}
        <CursorDot />
        {/* Статистика відвідувань без cookies (рішення 27.12.2026). У розробці нічого не надсилає. */}
        <Analytics />
      </body>
    </html>
  );
}
