import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Logo } from "./Logo";
import { Navigation } from "./Navigation";
import { SiteHeader } from "./SiteHeader";

const items = [
  { label: "Usługi", href: "#services" },
  { label: "Realizacje", href: "#cases" },
  { label: "Kontakt", href: "#form" },
];

const meta = {
  title: "Components/SiteHeader",
  component: SiteHeader,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas font-sans text-text">
        <Story />
        <main className="flex flex-col gap-8 px-4 py-8 md:px-16">
          {Array.from({ length: 24 }, (_, i) => (
            <p key={i} className="text-lead text-text-muted">
              Przewiń stronę: nagłówek zmienia się w pigułkę.
            </p>
          ))}
        </main>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: { inline: false, height: "400px" },
      description: {
        component: `
_Шапка сайту. Щойно почався скрол, плавно стає пігулкою з м'якою тінню, яка ніби левітує над сторінкою._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`start\` | ліва частина: лого й підпис; лежить над відкритим меню | обов'язковий |
| \`children\` | права частина: \`Navigation\` | обов'язковий |
| \`rowClassName\` | класи рядка з вмістом: ширину вмісту задає сторінка | — |

## Стани

- Угорі сторінки: прозора, знизу лінія \`line\` 1 px.
- Після 4 px скролу: пігулка з відступом 8 px зверху, зліва й справа, заливка \`surface\`, рамка \`line\`, тінь \`shadow-floating\`. Перехід 300 мс, при \`motion-reduce\` одразу.
- Висота шапки не змінюється, тож сторінка не стрибає.
- Без JS шапка стоїть угорі сторінки й не їде за екраном.

Стан лежить в атрибуті \`data-scrolled\`: вміст читає його через \`group-data-scrolled/header:\`.

## Токени

- Кольори: \`surface\`, \`line\`. Радіус: \`rounded-control\`. Тінь: \`shadow-floating\` (лише тут).

## Як брати в код

\`\`\`tsx
<SiteHeader start={<Logo href="#top" />}>
  <Navigation items={items} />
</SiteHeader>
\`\`\`
`,
      },
    },
  },
  argTypes: { start: { control: false }, children: { control: false }, rowClassName: { control: false } },
  args: {
    start: <Logo href="#top" />,
    children: <Navigation items={items} />,
  },
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
