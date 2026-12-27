import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Globe } from "./Globe";

const meta = {
  title: "Components/Globe",
  component: Globe,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  args: { spin: true, tilt: 23, className: "size-64" },
  argTypes: {
    spin: { control: "boolean", description: "Обертати меридіани" },
    tilt: {
      control: { type: "range", min: -45, max: 45, step: 1 },
      description: "Нахил кулі в градусах за годинниковою стрілкою; 0 — рівно",
    },
    className: { control: "text", description: "Розмір і положення" },
  },
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Декоративний глобус: товсті округлі лінії \`accent\`, як знак логотипу на заставці. Меридіани повільно обертаються._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`className\` | розмір і положення (\`size-32\`, \`w-full\`) | немає |
| \`spin\` | обертати меридіани | \`true\` |
| \`tilt\` | нахил у градусах за годинниковою стрілкою, 0 — рівно | \`23\` (як земна вісь) |

## Поведінка

- Лише CSS-анімація (\`.globe-meridian\` у \`globals.css\`): оберт 12 с, лінійно. При \`motion-reduce\` стоїть.
- Товщина лінії однакова на будь-якому розмірі й не тоншає при обертанні (\`non-scaling-stroke\`), 4 px.
- Не інтерактивний, \`aria-hidden\`.

## Токени

- Колір: \`accent\`.

## Як брати в код

\`\`\`tsx
import { Globe } from "@/components/Globe";

<Globe className="size-64" />
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof Globe>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Static: Story = { args: { spin: false } };
export const Upright: Story = { args: { tilt: 0 } };
