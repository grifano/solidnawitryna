import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Glow } from "./Glow";

const meta = {
  title: "Components/Glow",
  component: Glow,
  tags: ["autodocs"],
  // isolate: пляма лежить на -z-10 і без нього сховалася б за фоном полотна.
  decorators: [
    (Story) => (
      <div className="isolate flex min-h-80 flex-col justify-center overflow-clip bg-canvas p-8">
        <div className="relative flex flex-col items-start gap-4">
          <Story />
          <h2 className="text-heading text-text">Ile kosztuje strona internetowa dla firmy?</h2>
          <p className="max-w-144 text-lead text-text-muted">
            Płacisz jednorazową opłatę startową, a następnie miesięczny abonament za opiekę.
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
_Пляма світла: велике розмите коло за заголовком секції чи ілюстрацією, ніби вони світяться з-під екрана._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`color\` | \`accent\` (16 %) або \`warm\` (\`scene-warm\`, 12 %) | \`accent\` |
| \`size\` | \`md\` (576 px, за заголовком) або \`lg\` (1024 px, за сценою першого екрана) | \`md\` |
| \`className\` | місце відносно батька | немає |

## Поведінка

- Статична, станів немає: не ловить кліків (\`pointer-events-none\`), \`aria-hidden\`.
- Лежить позаду вмісту (\`-z-10\`), над фоновою сіткою. Батько повинен мати \`relative\`.
- Виходить за край батька. На предку потрібен \`overflow-x-clip\`, щоб не з'явилася прокрутка вбік (на сторінці він є в \`main\`).

## Токени

- \`bg-glow-accent\`, \`bg-glow-warm\`, \`w-glow\`, \`w-glow-stage\`, \`aspect-portrait\`, \`rounded-control\`.

## Коли використовувати

- Одна пляма на заголовок секції, кольори чергуй. Не став на картки: там світить \`Spotlight\`.

## Як брати в код

\`\`\`tsx
import { Glow } from "@/components/Glow";

<div className="relative">
  <Glow color="warm" className="top-1/2 left-0 -translate-x-1/4 -translate-y-1/2" />
  <h2 className="text-heading">…</h2>
</div>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    color: { control: "select", options: ["accent", "warm"], description: "Колір світла" },
    size: { control: "select", options: ["md", "lg"], description: "Діаметр: 576 або 1024 px" },
    className: { control: "text", description: "Місце відносно батька" },
  },
  args: {
    color: "accent",
    size: "md",
    className: "top-1/2 left-0 -translate-x-1/4 -translate-y-1/2",
  },
} satisfies Meta<typeof Glow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
