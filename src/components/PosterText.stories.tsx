import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PosterText } from "./PosterText";

const meta = {
  title: "Components/PosterText",
  component: PosterText,
  tags: ["autodocs"],
  // Запас зверху більший за екран: напис грає лише тоді, коли до нього докручують.
  decorators: [
    (Story, { viewMode }) => (
      <div className="bg-canvas p-8 text-text">
        {viewMode === "story" && (
          <p className="flex h-screen items-center text-body text-text-muted italic">
            Прокрути вниз: літери виринуть, коли напис заїде в екран. Щоб побачити ще раз, онови історію.
          </p>
        )}
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Великий напис капсом на всю ширину блока. Літери по черзі виринають знизу, коли людина докручує до нього, один раз._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`text\` | одне-два короткі слова, звичайними літерами | немає |
| \`as\` | тег: \`h2\` або \`p\` | \`h2\` |
| \`id\` | \`id\` заголовка для \`aria-labelledby\` | немає |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка

- Розмір росте з шириною блока, у якому стоїть напис, до межі в токені \`text-poster\`. Токен розраховано на «Zaczynamy?»: це слово займає всю ширину. Довше слово вийде за край.
- Рух (GSAP): літера 300 мс, усе слово 900 мс, один раз, коли видно половину напису.
- Скрінрідер читає напис одним словом: літери сховані через \`aria-hidden\`.
- Без JS, при \`motion-reduce\` і якщо напис уже на екрані під час завантаження, він просто стоїть.
- Не інтерактивний, тому hover, focus і disabled немає.

## Токени

- Текст: \`text-poster\`, регістр додає \`uppercase\`. Колір бере від батька.
- Шрифт: \`font-sans\`.

## Коли використовувати

- Один раз на сторінці, у футері.
- Не для звичайних заголовків секцій: для них \`text-heading\`.

## Як брати в код

\`\`\`tsx
import { PosterText } from "@/components/PosterText";

<PosterText text="Zaczynamy?" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    text: { control: "text", description: "Напис" },
    as: { control: "select", options: ["h2", "p"], description: "Тег" },
    id: { control: false },
    className: { control: false },
  },
  args: { text: "Zaczynamy?", as: "h2" },
} satisfies Meta<typeof PosterText>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
