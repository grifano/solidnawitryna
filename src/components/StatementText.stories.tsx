import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { StatementText } from "./StatementText";

const meta = {
  title: "Components/StatementText",
  component: StatementText,
  tags: ["autodocs"],
  // Запас зверху й знизу: заливка йде за скролом, тож історії треба куди прокручуватися.
  decorators: [
    (Story, { viewMode }) => (
      <div className="bg-canvas p-8 text-text">
        {viewMode === "story" && (
          <p className="flex h-screen items-center text-body text-text-muted italic">
            Прокрути вниз: перший рядок заллється кольором. Прокрути вгору, і заливка піде назад.
          </p>
        )}
        <Story />
        {viewMode === "story" && <div className="h-screen" />}
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Велика фраза капсом на всю ширину блока. Перший рядок під час скролу заливається зліва направо кольором \`accent\`._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`highlight\` | перший рядок, що заливається; має бути найдовшим | немає |
| \`lines\` | решта рядків | немає |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка

- Розмір росте з шириною блока, у якому стоїть фраза, до межі в токені \`text-statement\`. Токен розраховано на «Dobrą firmę widać»: цей рядок займає всю ширину. Довший рядок вийде за край.
- Рух (GSAP ScrollTrigger зі \`scrub\`): заливка починається, коли рядок піднявся на 15 % від низу екрана, і закінчується трохи вище середини. Вона йде за скролом, власної тривалості не має, вгору повертається назад.
- Скрінрідер читає фразу одним реченням.
- Без JS і при \`motion-reduce\` перший рядок одразу \`accent\`.
- Не інтерактивна, тому hover, focus і disabled немає.

## Токени

- Текст: \`text-statement\`, регістр додає \`uppercase\`.
- Колір: перший рядок із \`text\` в \`accent\`, решта бере колір від батька.
- Шрифт: \`font-sans\`.

## Коли використовувати

- Один раз на сторінці, для однієї думки між секціями.
- Не для заголовків секцій: для них \`text-heading\`. Для слова у футері є \`PosterText\`.

## Як брати в код

\`\`\`tsx
import { StatementText } from "@/components/StatementText";

<StatementText highlight="Dobrą firmę widać" lines={["od pierwszego", "kliknięcia"]} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    highlight: { control: "text", description: "Перший рядок, що заливається" },
    lines: { control: "object", description: "Решта рядків" },
    className: { control: false },
  },
  args: { highlight: "Dobrą firmę widać", lines: ["od pierwszego", "kliknięcia"] },
} satisfies Meta<typeof StatementText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
