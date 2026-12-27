import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Spotlight } from "./Spotlight";

const meta = {
  title: "Components/Spotlight",
  component: Spotlight,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <div className="relative isolate flex max-w-reading flex-col gap-2 rounded-card border border-line bg-surface p-8">
          <Story />
          <h3 className="text-lead-strong text-text">Strona firmy</h3>
          <p className="text-body text-text-muted">
            Przedstawiam twoją ofertę tak, aby klient szybko zrozumiał, czym się zajmujesz i jak
            się z tobą skontaktować.
          </p>
        </div>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_М'яке світло \`accent\`, що їде за мишею всередині картки. Наведи мишу на картку нижче._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`className\` | клас для шару (наприклад, інший радіус) | немає |

## Поведінка

- Стоїть першою дитиною картки. Картка повинна мати \`relative isolate\`: світло лежить над її заливкою, але під текстом і картинками.
- Коло 280 px, \`accent\` 13 %. З'являється й гасне за 300 мс (\`ease-soft\`).
- Лише для миші. На дотику, при \`motion-reduce\` і без JS світла немає.
- Не інтерактивний, \`pointer-events-none\`, \`aria-hidden\`.

## Де стоїть

\`WorkCard\`, \`ServiceRow\`, \`PricingCard\`, \`TestimonialCard\`: у них він уже вбудований.

## Токени

- \`bg-spotlight\`, \`ease-soft\`, \`rounded-card\`.

## Як брати в код

\`\`\`tsx
import { Spotlight } from "@/components/Spotlight";

<div className="relative isolate rounded-card border border-line bg-surface p-6">
  <Spotlight />
  …
</div>
\`\`\`
`,
      },
    },
  },
  argTypes: { className: { control: "text", description: "Клас для шару" } },
} satisfies Meta<typeof Spotlight>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
