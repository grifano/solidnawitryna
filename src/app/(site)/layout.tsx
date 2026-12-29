import type { Metadata } from "next";
import Image from "next/image";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import { BackgroundGrid } from "@/components/BackgroundGrid";
import { CursorDot } from "@/components/CursorDot";
import { Logo } from "@/components/Logo";
import { PosterText } from "@/components/PosterText";
import { PreviewBar } from "@/components/sections/PreviewBar";
import { SiteHeader } from "@/components/SiteHeader";
import { TextLink } from "@/components/TextLink";
import portrait from "@/assets/serhii.jpg";
import {
  BEHANCE_PROFILE,
  EMAIL,
  LINKEDIN_PROFILE,
  PRIVACY_HREF,
  UPWORK_PROFILE,
} from "@/app/company";
import { AnchorScroll } from "@/app/AnchorScroll";
import { dmSans } from "@/app/fonts";
import { FormLinkButton } from "@/app/FormLinkButton";
import { HeaderByline } from "@/app/HeaderByline";
import { SiteNavigation } from "@/app/SiteNavigation";
import "@/app/globals.css";

/* Повні адреси в openGraph. На Vercel це головний домен проєкту: після підключення свого домену зміниться сам. */
const productionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const metadata: Metadata = {
  metadataBase: new URL(productionHost ? `https://${productionHost}` : "http://localhost:3000"),
  title: "SolidnaWitryna",
  description: "Strona, o którą nie trzeba się martwić.",
};

/* Шапка і футер спільні для всіх сторінок (docs/layout.md). Секції лежать на головній, тому якорі з «/». */
const ABOUT = { label: "O mnie", href: "/about" };
const CONTACT = { label: "Kontakt", href: "/contact" };

const menu = [
  { label: "Usługi", href: "/#services" },
  { label: "Realizacje", href: "/work" },
  { label: "Cennik", href: "/#pricing" },
  ABOUT,
  CONTACT,
];

/*
 * Футер. Тексти дослівно з docs/layout.md. Пошта й профілі — у company.ts.
 */
const PROFILES = [
  { label: "LinkedIn", href: LINKEDIN_PROFILE },
  { label: "Behance", href: BEHANCE_PROFILE },
  { label: "Upwork", href: UPWORK_PROFILE },
];
const FOOTER_LINKS = [ABOUT, CONTACT, { label: "Polityka prywatności", href: PRIVACY_HREF }];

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
        <a
          href="#main"
          className="sr-only rounded-control bg-accent px-4 py-2 text-body-strong text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 outline-accent focus-visible:outline-2 focus-visible:outline-offset-3"
        >
          Przejdź do treści
        </a>

        <SiteHeader
          rowClassName="max-w-page"
          start={
            <>
              {/* Лого лежить зверху й має фон: підпис виїжджає з-під нього (див. HeroStage). */}
              <Logo
                href="/#top"
                label="solidnawitryna.pl, strona główna"
                className="relative z-10 bg-canvas pr-2 group-data-scrolled/header:bg-transparent"
              />
              <HeaderByline>
                <Image
                  src={portrait}
                  alt=""
                  sizes="2rem"
                  className="aspect-portrait size-8 rounded-control object-cover"
                />
                <span data-intro="by-text" className="text-caption whitespace-nowrap text-text-muted">
                  by{" "}
                  <span className="text-body-strong block text-text md:inline">
                    Serhii Orlenko
                  </span>
                </span>
              </HeaderByline>
            </>
          }
        >
          {/* Поля панелі меню такі самі, як поля сторінки: пункти стоять на одній лінії з контентом. */}
          <SiteNavigation
            items={menu}
            label="Menu główne"
            menuLabel="Menu"
            panelClassName="max-lg:px-4 md:max-lg:px-16"
            panelFooter={
              <div className="flex flex-col gap-6">
                <div className="flex flex-col md:flex-row">
                  <FormLinkButton />
                </div>
                <p>
                  <TextLink href={`mailto:${EMAIL}`}>{EMAIL}</TextLink>
                </p>
                {/* Від 768 px фото й підпис стоять у шапці. */}
                <p className="flex items-center gap-3 text-caption text-text-muted md:hidden">
                  <Image
                    src={portrait}
                    alt=""
                    sizes="2rem"
                    className="aspect-portrait size-8 rounded-control object-cover"
                  />
                  <span>
                    by <span className="text-body-strong text-text">Serhii Orlenko</span>
                  </span>
                </p>
              </div>
            }
          />
        </SiteHeader>

        {/* overflow-x-clip: портрет у HeroStage відкочується за правий край. На телефоні clip на body
            цього не стримує (сторінка ширшала до 426 px), тому обрізаємо ще й тут. */}
        <main id="main" className="overflow-x-clip px-4 md:px-16">
          {children}
        </main>

        {/* Окремо від main: відкрите меню робить футер недоступним (Navigation шукає body > footer). */}
        <footer id="footer" className="px-4 md:px-16">
          <div className="mx-auto flex max-w-page flex-col gap-8 border-t border-line pt-section pb-8">
            <div className="flex flex-col gap-4">
              <PosterText text="Zaczynamy?" />
              <p className="text-heading text-text-muted">Dobra strona zaczyna się od rozmowy.</p>
            </div>

            {/* Контакт у коді перший: на 375 він стоїть над профілями. Від 768 px він праворуч. */}
            <div className="flex flex-col gap-8 md:flex-row-reverse md:justify-between">
              <div className="flex flex-col gap-4 md:items-start">
                <div className="flex flex-col items-start gap-2">
                  <p className="text-lead text-text-muted">Wolisz napisać bezpośrednio?</p>
                  <TextLink size="lg" href={`mailto:${EMAIL}`}>
                    {EMAIL}
                  </TextLink>
                </div>
                <FormLinkButton />
              </div>
              <div className="flex flex-col gap-2">
                <p className="text-lead text-text-muted">Znajdziesz mnie też na</p>
                <ul className="flex flex-col items-start gap-2 lg:flex-row lg:gap-8">
                  {PROFILES.map((profile) => (
                    <li key={profile.label}>
                      <TextLink size="lg" href={profile.href}>
                        {profile.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* 375: одне під одним. 768: два рядки. Від 1024: один рядок, порядок як в описі. */}
            <div className="flex flex-col items-start gap-3 border-t border-line pt-6 text-caption text-text-muted md:items-stretch lg:flex-row lg:items-center lg:justify-between lg:gap-6">
              <div className="contents md:flex md:items-center md:justify-between md:gap-6 lg:contents">
                <p>© 2026 SolidnaWitryna</p>
                {/* py-2: висота посилання 37 px, пальцем легше влучити (не менше 24 px). */}
                <ul className="flex flex-wrap gap-x-4 max-md:order-1 lg:order-1">
                  {FOOTER_LINKS.map((link) => (
                    <li key={link.href}>
                      <TextLink size="sm" href={link.href} className="py-2">
                        {link.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              </div>
              <p>Projektuję i prowadzę strony firm z całej Polski.</p>
            </div>
          </div>
        </footer>
        <PreviewBar />
        {/* Курсор-крапка: останньою, щоб лежала поверх усього (рішення 26.12.2026). */}
        <CursorDot />
        {/* Клік по якорю на поточній сторінці завжди докручує до секції, повторний теж. */}
        <AnchorScroll />
        {/* Статистика відвідувань без cookies (рішення 27.12.2026). У розробці нічого не надсилає. */}
        <Analytics />
      </body>
    </html>
  );
}
