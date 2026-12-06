import Image from "next/image";
import { Logo } from "@/components/Logo";
import { Navigation } from "@/components/Navigation";
import { About } from "@/components/sections/About";
import { Cases } from "@/components/sections/Cases";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { MENU } from "@/components/sections/links";
import { Reviews } from "@/components/sections/Reviews";
import { Services } from "@/components/sections/Services";
import portrait from "@/assets/serhii.jpg";
import { Intro } from "./Intro";

/*
 * Головна за docs/homepage.md: секції по порядку, кожна — компонент у src/components/sections.
 * Поля сторінки px-4 (375) і px-16 (від 768), ширина вмісту max-w-page, між секціями py-section.
 */
export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only rounded-control bg-accent px-4 py-2 text-body-strong text-canvas focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-10 outline-accent focus-visible:outline-2 focus-visible:outline-offset-3"
      >
        Przejdź do treści
      </a>

      <div className="px-4 md:px-16">
        <header className="relative z-40 mx-auto flex max-w-page items-center justify-between gap-4 border-b border-line py-4">
          <div className="flex min-w-0 items-center gap-4">
            {/* Лого лежить зверху й має фон: підпис виїжджає з-під нього (див. Intro). */}
            <Logo
              href="#top"
              label="solidnawitryna.pl, strona główna"
              className="relative z-10 bg-canvas pr-2"
            />
            <div
              data-intro="by"
              className="relative z-0 hidden items-center gap-3 border-l border-line pl-4 opacity-0 md:flex"
            >
              <Image
                src={portrait}
                alt=""
                sizes="2rem"
                className="aspect-portrait size-8 rounded-control object-cover"
              />
              <span data-intro="by-text" className="text-caption text-text-muted">
                by{" "}
                <span className="text-body-strong block text-text md:inline">
                  Serhii Orlenko
                </span>
              </span>
            </div>
          </div>
          {/* Поля панелі меню такі самі, як поля сторінки: пункти стоять на одній лінії з контентом. */}
          <Navigation
            items={MENU}
            label="Menu główne"
            menuLabel="Menu"
            panelClassName="max-lg:px-4 md:max-lg:px-16"
            panelFooter={
              /* До 768 px фото й підпис стоять унизу відкритого меню; від 768 вони в шапці.
                 px-4 — той самий відступ, що й у пунктів меню: текст на одній лінії. */
              <div className="flex items-center gap-3 border-t border-line px-4 pt-6 md:hidden">
                <Image
                  src={portrait}
                  alt=""
                  sizes="3rem"
                  className="aspect-portrait size-12 rounded-control object-cover"
                />
                <span className="text-caption text-text-muted">
                  by <span className="text-body-strong text-text">Serhii Orlenko</span>
                </span>
              </div>
            }
          />
        </header>
      </div>

      <main id="main" className="overflow-x-clip px-4 md:px-16">
        <Intro />
        <Hero />
        <Services />
        <Cases />
        <Reviews />
        <About />
        <ContactForm />
      </main>

      <div className="px-4 md:px-16">
        <Footer />
      </div>
    </>
  );
}
