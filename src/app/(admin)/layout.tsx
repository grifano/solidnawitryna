import type { Metadata } from "next";
import { Suspense } from "react";
import KeystaticApp from "./keystatic/KeystaticApp";

export const metadata: Metadata = {
  title: "Адмінка | SolidnaWitryna",
  robots: { index: false, follow: false },
};

/* Власний кореневий layout: шапки, футера, сітки, курсора, анімацій і стилів сайту тут немає. */
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk">
      <body>
        <Suspense>
          <KeystaticApp />
          {children}
        </Suspense>
      </body>
    </html>
  );
}
