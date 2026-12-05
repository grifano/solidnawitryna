import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RotatingWord } from "./RotatingWord";

const meta = {
  title: "Components/RotatingWord",
  component: RotatingWord,
  tags: ["autodocs"],
  // Фон полотна Storybook білий, а токени за замовчуванням темні: показуємо слово в реченні на canvas.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <p className="max-w-reading text-lead text-text-muted">
          Tworzę strony od A do Z dla <Story />
        </p>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Слово в реченні змінюється на наступне один раз по списку й зупиняється на останньому: показує, для кого послуга, не розтягуючи текст._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`words\` | слова по черзі (у потрібному відмінку); перше видно без JS і при \`motion-reduce\` | немає |
| \`interval\` | пауза між змінами, мс | \`2500\` |
| \`suffix\` | текст одразу після слова, наприклад крапка | \`""\` |
| \`className\` | клас для обгортки (колір, жирність) | немає |

## Варіанти й стани

- Одне слово видно, нове заїжджає знизу, старе йде вгору з проявленням (300 мс).
- Один прохід: на останньому слові рух зупиняється (WCAG 2.2.2). Щоб побачити знову, онови історію.
- Ширина дорівнює найдовшому слову, тому текст навколо не зсувається.
- Наведення курсора ставить зміну на паузу; у прихованій вкладці слова не змінюються.
- \`motion-reduce\` і без JS: стоїть перше слово, анімації немає.
- Не інтерактивний: hover лише ставить паузу, focus і disabled немає.
- Скрінрідер читає всі слова одним переліком («fryzjerów, mechaników, …»), анімовані копії приховані.

## Токени

- Колір і текст бере від батька або з \`className\` (на сайті \`text-lead-strong text-text\`).
- Інших токенів немає.

## Коли використовувати

- Для переліку аудиторій чи прикладів у ліді першого екрана.
- Став у кінець рядка (\`block\` для речення): запас ширини тоді — порожнє місце праворуч.
- Не став посеред довгого абзацу: під довге слово залишиться проміжок.
- Не більше 8–10 слів: прохід має бути коротким. Останнім став слово, на якому не соромно зупинитися.

## Як брати в код

\`\`\`tsx
import { RotatingWord } from "@/components/RotatingWord";

<p className="text-lead text-text-muted">
  Tworzę strony od A do Z dla{" "}
  <RotatingWord
    words={["fryzjerów", "mechaników", "dentystów"]}
    suffix="."
    className="text-lead-strong text-text"
  />
</p>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    words: { control: "object", description: "Слова по черзі" },
    interval: { control: { type: "number", min: 1000, step: 500 }, description: "Пауза між змінами, мс" },
    suffix: { control: "text", description: "Текст після слова" },
  },
  args: {
    words: ["fryzjerów", "mechaników", "dentystów", "kawiarni", "salonów kosmetycznych"],
    interval: 2500,
    suffix: ".",
    className: "text-lead-strong text-text",
  },
} satisfies Meta<typeof RotatingWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
