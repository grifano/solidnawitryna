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
_Слово в реченні друкується по літері, стирається й поступається наступному, один раз по списку: показує, для кого послуга, не розтягуючи текст._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`words\` | слова по черзі (у потрібному відмінку); перше видно без JS і при \`motion-reduce\` | немає |
| \`interval\` | скільки готове слово стоїть перед стиранням, мс | \`1000\` |
| \`suffix\` | текст одразу після слова, наприклад кома; колір бере від батька | \`""\` |
| \`waitFor\` | CSS-селектор: поки такий елемент є на сторінці (заставка), друкування чекає | немає |
| \`className\` | клас для слова й каретки (колір, жирність) | немає |

## Варіанти й стани

- Слово набирається по літері (у середньому 90 мс на літеру) з кареткою, стоїть \`interval\` і стирається (45 мс на літеру). Темп ease in-out: крайні літери повільніше, середні швидше.
- Один прохід: на останньому слові рух зупиняється, каретка зникає (WCAG 2.2.2). Щоб побачити знову, онови історію.
- Ширина дорівнює найдовшому слову, тому текст навколо не зсувається.
- Наведення курсора ставить друкування на паузу; у прихованій вкладці воно теж стоїть.
- \`motion-reduce\` і без JS: стоїть перше слово, анімації немає.
- Не інтерактивний: hover лише ставить паузу, focus і disabled немає.
- Скрінрідер читає всі слова одним переліком («fryzjerów, mechaników, …»), анімована копія прихована.

## Токени

- Колір слова й каретки — з \`className\` (на сайті \`text-accent\`), решта від батька.
- Інших токенів немає.

## Коли використовувати

- Для переліку аудиторій чи прикладів у заголовку чи ліді першого екрана.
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
    className="text-lead-strong text-accent"
  />
</p>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    words: { control: "object", description: "Слова по черзі" },
    interval: { control: { type: "number", min: 500, step: 250 }, description: "Скільки стоїть готове слово, мс" },
    suffix: { control: "text", description: "Текст після слова" },
  },
  args: {
    words: ["fryzjerów", "mechaników", "dentystów", "kawiarni", "salonów kosmetycznych"],
    interval: 1000,
    suffix: ".",
    className: "text-lead-strong text-accent",
  },
} satisfies Meta<typeof RotatingWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
