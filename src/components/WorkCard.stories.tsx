import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/simpleprint-cover.jpeg";
import { WorkCard } from "./WorkCard";

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  // Фон полотна Storybook білий, а токени за замовчуванням темні: ставимо під картку фон canvas.
  // Ширину картки задає сітка, а не сама картка: ставимо її в першу з трьох колонок, як на сторінці.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <div className="grid grid-cols-3 gap-6">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Картка однієї реалізації: обкладинка, назва й короткий опис. Вся картка — одне посилання на сторінку або кейс роботи. Картки ставимо в сітку, ширину кожної задає сітка._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва роботи (обов'язковий) | немає |
| \`description\` | короткий опис, одне-два речення (обов'язковий) | немає |
| \`role\` | роль у проєкті, під назвою разом із роком | немає |
| \`year\` | рік або період | немає |
| \`tags\` | короткі теги під описом, кожен у \`Chip\` | порожній список |
| \`image\` | обкладинка, імпортована з \`src/assets\` (обов'язковий) | немає |
| \`imageAlt\` | опис картинки для скрінрідера | порожній рядок (картинка декоративна) |
| \`href\` | адреса, куди веде картка (обов'язковий) | немає |
| \`linkLabel\` | напис зі стрілкою внизу картки; на вимкненій картці його немає | немає |
| \`sizes\` | ширина картинки на екранах, для вибору розміру файлу | \`(min-width: 64rem) 33vw, 100vw\` |
| \`disabled\` | вимкнена картка (кейс ще не готовий) | \`false\` |
| \`disabledReason\` | пояснення, чому картка вимкнена; показується під описом | немає |
| \`tilt\` | обкладинка в легкому 3D-нахилі, на hover і у фокусі вирівнюється | \`false\` |
| \`className\` | клас для зовнішнього посилання (ширина в сітці тощо) | немає |

## Варіанти й стани

Варіантів і розмірів немає: картка одна. Стани показані справжні, наведи мишу й пройди клавішею Tab.

- Default: заливка \`surface\`, рамка \`line\` 1 px, назва \`text\`, опис \`text-muted\`.
- Hover: рамка стає \`accent\`, назва теж \`accent\`. Колір змінюється плавно за 150 мс. Під \`linkLabel\` лінія малюється зліва направо (300 мс), стрілка зсувається на 2 px; у фокусі так само.
- Левітація (рішення 27.12.2026): на hover картка піднімається на 4 px із тінню \`shadow-lift\` (250 мс, \`ease-soft\`), фото збільшується до 1,04 (300 мс), рамка обкладинки обрізає зайве.
- Натиск: картка трохи стискається (\`scale-press\`, 0,985), рамка \`accent\`, тож натиск видно й на дотику. При \`motion-reduce\` картка й фото не рухаються і не змінюють масштаб, лишається зміна кольору. Контур фокуса з'являється одразу, без переходу.
- Підсвітка: м'яке світло \`accent\` під курсором (\`Spotlight\`), лише для миші. При \`motion-reduce\` його немає. На вимкненій картці теж немає.
- \`tilt\`: обкладинка трохи менша й нахилена (12° і 6°), на hover і у фокусі вирівнюється й збільшується до повної. На сторінці поки не використовуємо.
- Курсор: на сайті над активною карткою \`CursorDot\` виростає в коло «Zobacz» (атрибут \`data-cursor="view"\`).
- Focus (Tab на клавіатурі): контур 2 px кольору \`accent\` з відступом 3 px навколо всієї картки. Контраст контуру до фону сторінки не менше 3:1 (у Dark 6,32:1, у Light 6,36:1). Показується лише при навігації з клавіатури.
- Disabled: робиться через \`aria-disabled\`, без адреси (\`role="link"\`, \`tabIndex=0\`). Картка лишається у фокусі й нікуди не веде. Hover-ефекту немає: рамка лишається \`line\`. Обкладинка сіра (\`grayscale\`), назва \`text-muted\`, курсор \`not-allowed\`. Під описом \`disabledReason\` (\`text-caption\`, \`text-muted\`), його читає скрінрідер через \`aria-describedby\`.
- Анімація: якщо в системі ввімкнено «зменшити рух», картка не піднімається, фото не збільшується, нахилу немає, колір і тінь змінюються без переходу.
- Обкладинка: завжди пропорції \`aspect-cover\` (4 / 3), картинка заповнює її без розтягування (\`object-cover\`). Будь-яке співвідношення сторін файлу обрізається до 4 / 3.

## Токени

- Кольори: \`surface\`, \`line\`, \`accent\`, \`text\`, \`text-muted\`.
- Текст: \`text-lead-strong\` (назва), \`text-body\` (опис), \`text-body-strong\` (напис зі стрілкою), \`text-caption\` (роль і рік, теги, пояснення в disabled).
- Радіус: \`rounded-card\`.
- Тінь: \`shadow-lift\` (hover).
- Рух: \`transition-lift\`, \`ease-soft\`.
- Пропорція: \`aspect-cover\`.
- Відступи: \`p-6\` (всередині під обкладинкою), \`gap-2\` (між назвою й описом), \`gap-3\` (між тегами).
- Шрифт: \`font-sans\`.

## Коли використовувати

- Для переліку реалізацій на сторінці: кілька карток у сітці, однакової висоти обкладинки.
- Заголовок картки — \`h3\`, тож став картки під заголовком секції \`h2\`.
- Картинку клади в \`src/assets\` і імпортуй у код, а не бери з \`public\`.
- Якщо обкладинка лише прикрашає, лиши \`imageAlt\` порожнім. Якщо на ній є зміст, якого немає в назві, опиши його.
- Не став у картку інші посилання чи кнопки: вся картка вже посилання.

## Як брати в код

\`\`\`tsx
import cover from "@/assets/simpleprint-cover.jpeg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  title="SimplePrint"
  description="Marka i strona dla amerykańskiej platformy print-on-demand: logo, katalog produktów i układ na każdy ekran."
  image={cover}
  imageAlt="Logo SimplePrint i kolaż zdjęć produktów z nadrukiem"
  href="/prace/simpleprint"
  linkLabel="Zobacz projekt"
/>

<WorkCard
  title="SimplePrint"
  description="…"
  image={cover}
  href="/prace/simpleprint"
  disabled
  disabledReason="Studium przypadku w przygotowaniu"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва роботи (заголовок h3)" },
    description: { control: "text", description: "Короткий опис роботи" },
    role: { control: "text", description: "Роль у проєкті (під назвою, разом із роком)" },
    year: { control: "text", description: "Рік або період" },
    tags: { control: "object", description: "Короткі теги під описом (Chip)" },
    image: {
      control: false,
      description: "Обкладинка, імпортована з src/assets (у Controls не змінюється)",
    },
    imageAlt: {
      control: "text",
      description: "Опис картинки для скрінрідера; порожній — картинка декоративна",
    },
    href: { control: "text", description: "Адреса, куди веде вся картка" },
    linkLabel: {
      control: "text",
      description: "Напис зі стрілкою внизу картки (на вимкненій не показується)",
    },
    sizes: {
      control: "text",
      description: "Ширина картинки на екранах, для вибору розміру файлу",
    },
    disabled: {
      control: "boolean",
      description: "Вимкнена картка: нікуди не веде, лишається у фокусі",
    },
    disabledReason: {
      control: "text",
      description: "Пояснення, чому картка вимкнена (показується під описом)",
    },
    tilt: {
      control: "boolean",
      description: "Обкладинка в 3D-нахилі, на hover і у фокусі вирівнюється",
    },
    className: { control: false },
  },
  args: {
    title: "SimplePrint",
    description:
      "Marka i strona dla amerykańskiej platformy print-on-demand: logo, katalog produktów i układ na każdy ekran.",
    role: "Logo, projekt i wdrożenie strony",
    year: "2023–2025",
    tags: ["Logo", "Webflow", "Katalog"],
    image: cover,
    imageAlt: "Logo SimplePrint i kolaż zdjęć produktów z nadrukiem",
    href: "#",
    linkLabel: "Zobacz projekt",
    disabled: false,
    tilt: false,
    disabledReason: "Studium przypadku w przygotowaniu",
  },
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

/** Нахилена обкладинка: наведи мишу або стань на картку клавішею Tab, і вона вирівняється. */
export const Tilted: Story = { args: { tilt: true } };
