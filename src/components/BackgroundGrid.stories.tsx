import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BackgroundGrid } from "./BackgroundGrid";

const meta = {
  title: "Components/BackgroundGrid",
  component: BackgroundGrid,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="relative isolate min-h-screen bg-canvas p-8 text-text">
        <Story />
        <p className="text-lead">Поводь мишкою: лінії світлішають і поволі гаснуть.</p>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Фонова сітка на весь сайт. Лінії стоять на 20 %, а там, де пройшла миша, світлішають до 100 % і за ~1,2 с гаснуть назад._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`className\` | додаткові класи шару | немає |

## Поведінка

- Шар \`fixed inset-0 -z-10\`, не ловить кліків, \`aria-hidden\`. Ставиться один раз у \`layout.tsx\`.
- Крок 120 px від центру екрана, лінії 2 px з округлими кінцями, колір \`text-muted\` на 20 % (близько до \`line\`; береться з теми, перемальовується при зміні теми).
- Слід лише для миші (\`hover: hover\` і \`pointer: fine\`). На дотикових екранах, при \`motion-reduce\` сітка стоїть рівно на 20 %. Без JS сітки немає: це декор.
- Кадри малюються, лише поки рухається миша або слід ще не згас.
- Секції з власною заливкою (наприклад, O mnie на \`surface\`) сітку перекривають.

## Токени

- Колір: \`text-muted\`. Товщина 2 px — виняток із правила «1 px декор» (рішення 26.12.2026).

## Як брати в код

\`\`\`tsx
import { BackgroundGrid } from "@/components/BackgroundGrid";

<body className="bg-canvas">
  <BackgroundGrid />
  {children}
</body>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof BackgroundGrid>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
