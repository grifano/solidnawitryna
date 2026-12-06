import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import Image from "next/image";
import portrait from "@/assets/serhii.jpg";
import { Logo } from "./Logo";
import { Navigation, type NavigationProps } from "./Navigation";

// Керувальні аргументи лише для історії: disabledHref вимикає один пункт (у самого компонента такого пропса немає, disabled стоїть на пункті),
// withFooter показує фото й підпис унизу відкритого меню (проп panelFooter).
type StoryArgs = NavigationProps & { disabledHref: string; withFooter: boolean };

const footer = (
  <div className="flex items-center gap-3 border-t border-line px-4 pt-6">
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
);

const items = [
  { label: "Prace", href: "/prace" },
  { label: "O mnie", href: "/o-mnie" },
  { label: "Kontakt", href: "/kontakt" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  render: ({ disabledHref, withFooter, ...args }) => (
    <Navigation
      {...args}
      panelFooter={withFooter ? footer : undefined}
      items={args.items.map((item) =>
        item.href === disabledHref
          ? { ...item, disabled: true, disabledReason: "Sekcja jest w przygotowaniu" }
          : item,
      )}
    />
  ),
  // Фон полотна Storybook білий, а токени за замовчуванням темні: ставимо фон canvas.
  // Навігація стоїть у шапці над текстом, щоб було видно: відкрите меню на вузькому екрані займає весь екран.
  decorators: [
    (Story) => (
      <div className="min-h-screen bg-canvas font-sans text-text">
        <header className="border-b border-line px-4 py-4 md:px-16">
          <div className="flex items-center justify-between gap-4">
            <Logo href="/" />
            <div className="flex-1">
              <Story />
            </div>
          </div>
        </header>
        <main className="px-4 py-8 md:px-16">
          <h1 className="text-heading">Solidna strona dla małej firmy</h1>
          <p className="mt-4 text-lead text-text-muted">
            Ten tekst leży pod nawigacją. Na wąskim ekranie otwarte menu zasłania go,
            ale nie przesuwa strony w dół.
          </p>
        </main>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Меню сайту: пункти, за якими користувач переходить між розділами. На широкому екрані пункти стоять у ряд, на вузькому меню згортається в кнопку «Menu». Відкрите меню лягає поверх контенту й не зсуває сторінку._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список пунктів \`{ label, href, disabled?, disabledReason? }\` | обов'язковий |
| \`activeHref\` | \`href\` активного пункту; порожнє значення: активного немає | немає |
| \`label\` | назва навігації для скрінрідера (\`aria-label\`) | \`Menu główne\` |
| \`menuLabel\` | текст кнопки на вузькому екрані | \`Menu\` |
| \`closeLabel\` | текст тієї ж кнопки, коли меню відкрите | \`Zamknij\` |
| \`className\` | клас для зовнішнього \`nav\` | немає |
| \`panelClassName\` | бокові поля панелі меню на вузькому екрані; кожен клас з префіксом \`max-lg:\` | \`max-lg:px-4\` |
| \`panelFooter\` | вміст унизу відкритого меню на вузькому екрані (фото й підпис «by …»); від 1024 px схований | немає |

Нижній вміст меню в Controls вмикає параметр «withFooter» (лише в історії; у коді це \`panelFooter\`). Активний пункт у Controls перемикається параметром \`activeHref\`. Вимкнений пункт перемикається параметром «disabledHref» (він є лише в історії; у коді \`disabled\` і \`disabledReason\` ставляться на самому пункті в \`items\`).

## Варіанти й стани

- Default: текст \`text-muted\`, межа прозора (місце під межу зарезервоване, пункт не стрибає при зміні стану).
- Hover: заливка \`surface\`, текст \`text\`.
- Focus (Tab на клавіатурі): контур 2 px кольору \`accent\` з відступом 3 px, контраст до фону не менше 3:1 (і на \`canvas\`, і на \`surface\` в обох темах). Показується лише при навігації з клавіатури.
- Активний пункт: межа 2 px \`accent\` і текст \`text\`. Пункт відрізняється від інших не лише кольором, а й межею. Для скрінрідера він має \`aria-current="page"\`.
- Вузький екран (менше 1024 px, тобто 375 і 768): пункти сховані, видно кнопку «Menu» (вторинна \`Button\`). Кнопка має \`aria-expanded\` і \`aria-controls\`. Відкрите меню лягає поверх сторінки (\`fixed\`, фон \`canvas\`) від нижнього краю шапки до низу екрана і виїжджає з-під шапки: обгортка з \`overflow-hidden\` обрізає панель по цій межі, тож вона не заходить на лого й підпис «by …». Верхній край обгортки рахується при відкритті. Нижню межу шапки підкреслює лінія \`accent\` 1 px: при відкритті вона малюється зліва направо, при закритті стягується справа наліво, пункти йдуть стовпчиком великим текстом (\`text-heading\`), сторінка під меню не прокручується. Шапка (лого й кнопка) лишається над меню на тому самому місці: кнопка не рухається й не міняє ширину, підпис «Menu» плавно (150 мс) змінюється на «Zamknij» в одній клітинці. Для цього шапка сторінки має \`relative z-40\`, а лого й кнопка вищі за список.
- Анімація меню (та сама, що в заставки першого екрана): відкриття — панель виїжджає з-під шапки за 600 мс (\`cubic-bezier(.7,0,.2,1)\`), пункти виринають (прозорість і зсув 18 px) за 450 мс із кроком 70 мс, починаючи з 300 мс. Закриття — пункти гаснуть за 200 мс, панель піднімається за 600 мс. При «зменшити рух» меню відкривається й закривається миттєво.
- Нижній вміст (\`panelFooter\`): притиснутий до низу відкритого меню (\`mt-auto pt-8\`), виринає й гасне разом із пунктами, останнім у черзі. Від 1024 px не показується. На сайті це фото й «by Serhii Orlenko» до 768 px; від 768 вони стоять у шапці, тому сторінка ховає їх у меню класом \`md:hidden\`.
- Закриття меню: клавіша Escape (фокус повертається на кнопку «Menu»), повторний клік по кнопці або вибір пункту.
- Disabled: пункт з \`disabled\` робиться через \`aria-disabled\`, без адреси (\`role="link"\`, \`tabIndex=0\`). Він лишається у фокусі, нікуди не веде й не закриває меню. Межа 2 px \`line\` пунктиром, текст \`text-muted\`, курсор \`not-allowed\`, hover-ефекту немає. Вимкнений пункт не буває активним. Пояснення \`disabledReason\` читає скрінрідер через \`aria-describedby\`, на екрані його не видно.
- Перехід: колір заливки, межі й тексту змінюється за 150 мс. При «зменшити рух» у системі анімація вимкнена (\`motion-reduce:transition-none\`).

Вузький екран дивись через Viewport у тулбарі Storybook (іконка з прямокутником зверху, вибери мобільний розмір).

## Токени

- Кольори: \`text\`, \`text-muted\`, \`surface\`, \`canvas\` (фон меню на весь екран), \`accent\`, \`line\` (межа вимкненого пункту).
- Текст: \`text-body-strong\` (пункти на широкому екрані), \`text-heading\` (пункти у відкритому меню на вузькому).
- Радіуси: \`rounded-control\` (пункт).
- Анімація: тривалості 600, 450, 200 і 150 мс, криві як у заставки першого екрана.
- Відступи: \`px-4 py-3\` (пункт на вузькому екрані), \`lg:py-2\` (пункт на широкому, від 1024 px), \`gap-2\` (між пунктами), \`pt-8 pb-8\` (верх і низ панелі меню), \`pt-8\` (над нижнім вмістом), \`px-4\` (бокові поля панелі за замовчуванням; інші задає сторінка через \`panelClassName\`).
- Шрифт: \`font-sans\`.

## Коли використовувати

- Одна навігація в шапці сайту, вона веде між головними розділами.
- Пунктів небагато (до п'яти-шести): довше меню не вміститься в ряд на планшеті.
- Для окремої дії на сторінці бери \`Button\`, а не пункт меню.
- Ширину й положення в шапці задає розкладка сторінки (клас \`className\`), сам компонент займає ширину батька. Меню на весь екран лежить поверх сторінки, тому шапці, де стоїть навігація, дай \`relative z-40\` (вище за контент) і піднімай лого вище за список (\`relative z-10\`): так лого й кнопка лишаються видимими над меню.
- Бокові поля відкритого меню належать розкладці сторінки, тому їх передає сторінка через \`panelClassName\`, такі самі, як поля сторінки: \`panelClassName="max-lg:px-4 md:max-lg:px-16"\`. Префікс \`max-lg:\` обов'язковий: на широкому екрані той самий список стоїть у ряд у шапці й полів не має.

## Як брати в код

\`\`\`tsx
"use client";

import { usePathname } from "next/navigation";
import { Navigation } from "@/components/Navigation";

const items = [
  { label: "Prace", href: "/prace" },
  { label: "O mnie", href: "/o-mnie" },
  { label: "Kontakt", href: "/kontakt" },
];

export function SiteNavigation() {
  const pathname = usePathname();
  return (
    <Navigation
      items={items}
      activeHref={pathname}
      panelClassName="max-lg:px-4 md:max-lg:px-16"
    />
  );
}
\`\`\`
`,
      },
    },
  },
  argTypes: {
    activeHref: {
      control: {
        type: "select",
        labels: {
          "": "Немає активного",
          "/prace": "Prace",
          "/o-mnie": "O mnie",
          "/kontakt": "Kontakt",
        },
      },
      options: ["", "/prace", "/o-mnie", "/kontakt"],
      description: "Активний пункт (href поточної сторінки)",
    },
    disabledHref: {
      control: {
        type: "select",
        labels: {
          "": "Немає вимкненого",
          "/prace": "Prace",
          "/o-mnie": "O mnie",
          "/kontakt": "Kontakt",
        },
      },
      options: ["", "/prace", "/o-mnie", "/kontakt"],
      description: "Вимкнений пункт (лише для історії; у коді disabled стоїть на пункті в items)",
    },
    items: {
      control: "object",
      description: "Пункти меню: label, href, disabled, disabledReason",
    },
    label: {
      control: "text",
      description: "Назва навігації для скрінрідера",
    },
    menuLabel: {
      control: "text",
      description: "Текст кнопки меню на вузькому екрані",
    },
    closeLabel: {
      control: "text",
      description: "Текст кнопки, коли меню відкрите на весь екран",
    },
    withFooter: {
      control: "boolean",
      description: "Фото й підпис унизу відкритого меню (лише для історії; у коді проп panelFooter)",
    },
    panelFooter: { control: false },
    panelClassName: {
      control: {
        type: "select",
        labels: {
          "max-lg:px-4": "16 px (за замовчуванням)",
          "max-lg:px-4 md:max-lg:px-16": "Як поля сторінки: 16 px, від 768 px 64 px",
        },
      },
      options: ["max-lg:px-4", "max-lg:px-4 md:max-lg:px-16"],
      description: "Бокові поля панелі меню на вузькому екрані (задає сторінка)",
    },
  },
  args: {
    items,
    activeHref: "/prace",
    disabledHref: "",
    withFooter: true,
    label: "Menu główne",
    menuLabel: "Menu",
    closeLabel: "Zamknij",
    // Шапка історії має поля сторінки (px-4 md:px-16), тож і панель меню з такими самими.
    panelClassName: "max-lg:px-4 md:max-lg:px-16",
  },
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
