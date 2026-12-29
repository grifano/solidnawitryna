import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  CareIllustration,
  LogoIllustration,
  SiteIllustration,
} from "@/components/sections/ServiceIllustrations";
import cOctopusCover from "@/assets/c-octopus-cover.jpeg";
import fresnoCover from "@/assets/fresno-samurai-arts-cover.jpeg";
import cover from "@/assets/simpleprint-cover.jpeg";
import { ServiceRow } from "./ServiceRow";

const meta = {
  title: "Components/ServiceRow",
  component: ServiceRow,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 md:p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Рядок однієї послуги: ілюстрація, назва з описом і мініатюри проєктів. Сам рядок не натискається, посиланнями є лише мініатюри (\`CaseThumbnail\`)._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва послуги, \`h3\` (обов'язковий) | немає |
| \`description\` | опис, одне-три речення (обов'язковий) | немає |
| \`illustration\` | SVG на всю ширину колонки, \`aspect-cover\`, \`aria-hidden\` (обов'язковий) | немає |
| \`works\` | мініатюри проєктів, до трьох: \`title\`, \`image\`, \`href\`, \`disabled\`, \`disabledReason\` | порожньо |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка на ширинах

Ширину перемикай у Viewport на панелі зверху.

- 375: картка в стовпчик: ілюстрація, назва, опис, мініатюри в ряд.
- 768: ілюстрація ліворуч (третина), праворуч назва, опис і мініатюри під ним.
- 1024 і 1440: усе в один ряд, вирівняно по центру. Мініатюри праворуч.
- Без мініатюр текст займає місце праворуч.

Станів у рядка немає: він не інтерактивний. На hover лише м'яке світло \`accent\` під курсором (\`Spotlight\`), лише для миші. При \`motion-reduce\` його немає. Стани мініатюр описані в \`CaseThumbnail\`.

## Токени

- Кольори: \`surface\`, \`line\`, \`text\`, \`text-muted\`.
- Текст: \`text-lead-strong\` (назва), \`text-body\` (опис).
- Радіус: \`rounded-card\`.
- Відступи: \`p-4\` і \`gap-4\` на 375, від 768 \`p-6\` і \`gap-6\`, на 1440 \`gap-8\`.

## Коли використовувати

- Для переліку послуг під заголовком секції \`h2\`. Рядки став один під одним, у списку \`ul\` > \`li\` з \`gap-6\`.

## Як брати в код

\`\`\`tsx
import { ServiceRow } from "@/components/ServiceRow";

<ServiceRow
  title="Strona firmy"
  description="…"
  illustration={<SiteIllustration />}
  works={[{ title: "SimplePrint", image: cover, href: "#cases" }]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва послуги (заголовок h3)" },
    description: { control: "text", description: "Опис послуги" },
    illustration: {
      control: "select",
      options: ["Strona firmy", "Logo na start", "Opieka po starcie"],
      mapping: {
        "Strona firmy": <SiteIllustration />,
        "Logo na start": <LogoIllustration />,
        "Opieka po starcie": <CareIllustration />,
      },
      description: "Ілюстрація (SVG)",
    },
    works: {
      control: "object",
      description: "Мініатюри проєктів, до трьох; порожній список — без мініатюр",
    },
    className: { control: false },
  },
  args: {
    title: "Strona firmy",
    description:
      "Przedstawiam twoją ofertę tak, aby klient szybko zrozumiał, czym się zajmujesz i jak się z tobą skontaktować.",
    illustration: "Strona firmy",
    works: [
      { title: "Fresno Samurai Arts", image: fresnoCover, href: "#" },
      { title: "C-Octopus", image: cOctopusCover, href: "#" },
      { title: "SimplePrint", image: cover, href: "#" },
    ],
  },
} satisfies Meta<typeof ServiceRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
