import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/simpleprint-cover.jpeg";
import { CaseThumbnail } from "./CaseThumbnail";

const meta = {
  title: "Components/CaseThumbnail",
  component: CaseThumbnail,
  tags: ["autodocs"],
  // Мініатюри стоять у картці рядка послуги (surface), ширину задає сітка.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <div className="grid grid-cols-6 gap-4 rounded-card bg-surface p-6">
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
_Мала обкладинка проєкту з назвою під нею. Уся мініатюра — одне посилання на кейс. Стоїть у рядку послуги (\`ServiceRow\`), ширину задає сітка._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва проєкту (обов'язковий) | немає |
| \`image\` | обкладинка, імпортована з \`src/assets\` | немає (порожній прямокутник) |
| \`href\` | адреса кейсу (обов'язковий) | немає |
| \`sizes\` | ширина картинки на екранах, для вибору розміру файлу | \`10rem\` |
| \`disabled\` | вимкнена мініатюра (кейс ще не готовий) | \`false\` |
| \`disabledReason\` | пояснення під назвою, чому мініатюра вимкнена | немає |
| \`className\` | клас для зовнішнього посилання | немає |

## Стани

Стани показані справжні, наведи мишу й пройди клавішею Tab.

- Default: рамка \`line\` 1 px, назва \`text\`. Без обкладинки — порожній прямокутник \`canvas\`.
- Hover: рамка й назва стають \`accent\` за 150 мс. Мініатюра піднімається на 4 px, під обкладинкою тінь \`shadow-lift\` (250 мс, \`ease-soft\`), фото збільшується до 1,04 (300 мс).
- Натиск: мініатюра трохи стискається (\`scale-press\`, 0,985), рамка \`accent\`.
- Focus (Tab): контур 2 px кольору \`accent\` з відступом 3 px навколо всієї мініатюри.
- Disabled: \`aria-disabled\`, без адреси, лишається у фокусі. Обкладинка сіра, назва \`text-muted\`, hover-ефекту немає.
- При \`motion-reduce\` руху й збільшення немає, колір змінюється за 150 мс. Контур фокуса завжди з'являється одразу.

## Токени

- Кольори: \`canvas\`, \`line\`, \`accent\`, \`text\`, \`text-muted\`.
- Текст: \`text-caption-small\`.
- Радіус і пропорція: \`rounded-card\`, \`aspect-cover\`.
- Тінь і рух: \`shadow-lift\`, \`transition-lift\`, \`ease-soft\`.
- Відступи: \`gap-2\`.

## Коли використовувати

- Щоб показати, у яких проєктах уже була ця послуга. Для самого переліку реалізацій бери \`WorkCard\`.
- Кілька мініатюр став у список \`ul\` > \`li\`.

## Як брати в код

\`\`\`tsx
import cover from "@/assets/simpleprint-cover.jpeg";
import { CaseThumbnail } from "@/components/CaseThumbnail";

<CaseThumbnail title="SimplePrint" image={cover} href="#cases" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва проєкту" },
    image: {
      control: "select",
      options: ["є", "немає"],
      mapping: { є: cover, немає: undefined },
      description: "Обкладинка, імпортована з src/assets",
    },
    href: { control: "text", description: "Адреса кейсу" },
    sizes: { control: "text", description: "Ширина картинки на екранах" },
    disabled: {
      control: "boolean",
      description: "Вимкнена мініатюра: нікуди не веде, лишається у фокусі",
    },
    disabledReason: {
      control: "text",
      description: "Пояснення, чому мініатюра вимкнена (показується під назвою)",
    },
    className: { control: false },
  },
  args: {
    title: "SimplePrint",
    image: cover,
    href: "#",
    disabled: false,
    disabledReason: "Studium przypadku w przygotowaniu",
  },
} satisfies Meta<typeof CaseThumbnail>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
