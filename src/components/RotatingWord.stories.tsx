import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { RotatingWord } from "./RotatingWord";

const meta = {
  title: "Components/RotatingWord",
  component: RotatingWord,
  tags: ["autodocs"],
  // Так само, як на першому екрані сайту: заголовок капслоком, слово в дужках кольору accent.
  // Фон полотна Storybook білий, а токени за замовчуванням темні, тому ставимо фон canvas.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <p className="text-heading text-text uppercase md:text-display">
          Strona dla{" "}
          <span className="whitespace-nowrap">
            <span className="text-accent">
              <span aria-hidden="true">[</span>
              <Story />
              <span aria-hidden="true">]</span>
            </span>
            ,
          </span>
          <span className="block">o którą nie trzeba się martwić</span>
        </p>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Слово в реченні змінюється на наступне один раз по списку й зупиняється на останньому: показує, для кого послуга, не розтягуючи текст. На сайті це заголовок першого екрана: «STRONA DLA [MECHANIKÓW], O KTÓRĄ NIE TRZEBA SIĘ MARTWIĆ…» — у дужках по черзі mechaników, fryzjerów, dentystów і далі. Історія показує саме так._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`words\` | слова по черзі (у потрібному відмінку); перше видно без JS і при \`motion-reduce\` | немає |
| \`interval\` | пауза між змінами, мс | \`2500\` |
| \`suffix\` | текст одразу після слова, наприклад крапка | \`""\` |
| \`startDelay\` | додаткова пауза перед першою зміною, мс (на сайті — поки йде заставка) | \`0\` |
| \`fitWidth\` | ширина йде за поточним словом і плавно змінюється (300 мс); текст після компонента їде слідом | \`false\` |
| \`className\` | клас для обгортки (колір, жирність) | немає |

## Варіанти й стани

- Одне слово видно, нове заїжджає знизу, старе йде вгору з проявленням (300 мс).
- Один прохід: на останньому слові рух зупиняється (WCAG 2.2.2). Щоб побачити знову, онови історію.
- Ширина дорівнює найдовшому слову, тому текст навколо не зсувається.
- З \`fitWidth\` ширина йде за поточним словом: закривна дужка чи кома після компонента плавно їде слідом (на сайті — \`[MECHANIKÓW]\` у заголовку). При \`motion-reduce\` без переходу.
- Наведення курсора ставить зміну на паузу; у прихованій вкладці слова не змінюються.
- \`motion-reduce\` і без JS: стоїть перше слово, анімації немає.
- Не інтерактивний: hover лише ставить паузу, focus і disabled немає.
- Скрінрідер читає всі слова одним переліком («mechaników, fryzjerów, …»), дужки приховані (\`aria-hidden\`), анімовані копії приховані.

## Токени

- Колір і текст бере від батька або з \`className\`. На сайті батько — \`h1\` (\`text-heading md:text-display uppercase\`), а слово й дужки в обгортці \`text-accent\`.
- Інших токенів немає.

## Коли використовувати

- Для переліку аудиторій у заголовку першого екрана, у квадратних дужках з \`fitWidth\`: закривна дужка плавно їде за довжиною слова.
- Без \`fitWidth\` став у кінець рядка (\`block\` для речення): запас ширини тоді — порожнє місце праворуч.
- Не став посеред довгого абзацу: під довге слово залишиться проміжок.
- Не більше 8–10 слів: прохід має бути коротким. Останнім став слово, на якому не соромно зупинитися.

## Як брати в код

\`\`\`tsx
import { RotatingWord } from "@/components/RotatingWord";

<h1 className="text-heading uppercase md:text-display">
  Strona dla{" "}
  <span className="whitespace-nowrap">
    <span className="text-accent">
      <span aria-hidden="true">[</span>
      <RotatingWord words={["mechaników", "fryzjerów", "dentystów"]} interval={2000} fitWidth />
      <span aria-hidden="true">]</span>
    </span>
    ,
  </span>
</h1>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    words: { control: "object", description: "Слова по черзі" },
    interval: { control: { type: "number", min: 1000, step: 500 }, description: "Пауза між змінами, мс" },
    suffix: { control: "text", description: "Текст після слова" },
    fitWidth: { control: "boolean", description: "Ширина за поточним словом" },
    startDelay: { control: { type: "number", min: 0, step: 500 }, description: "Пауза перед першою зміною, мс" },
  },
  args: {
    words: [
      "mechaników",
      "fryzjerów",
      "dentystów",
      "szkół tańca",
      "tatuatorów",
      "lektorów",
      "szkół jazdy",
    ],
    interval: 2000,
    suffix: "",
    startDelay: 0,
    fitWidth: true,
  },
} satisfies Meta<typeof RotatingWord>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    interval: 1500
  }
};
