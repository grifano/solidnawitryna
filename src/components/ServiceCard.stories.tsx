import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ServiceCard } from "./ServiceCard";

const meta = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  tags: ["autodocs"],
  // Фон полотна Storybook білий, а токени за замовчуванням темні: ставимо під картку фон canvas.
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <div className="max-w-reading">
          <Story />
        </div>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Картка послуги: назва й короткий опис у рамці. Пояснює, що клієнт отримає. Не натискається: дія секції — окрема кнопка під картками._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва послуги, заголовок \`h3\` | немає (обов'язковий) |
| \`description\` | одне-три речення: що отримує клієнт | немає (обов'язковий) |
| \`className\` | клас для зовнішнього елемента (ширина в сітці тощо) | немає |
| решта атрибутів \`<article>\` | як у звичайного \`article\` | немає |

## Варіанти й стани

- Один вигляд, станів немає: картка не інтерактивна, тому в неї немає hover, focus чи disabled.
- Вигляд: заливка \`surface\`, рамка \`line\` 1 px, назва \`text\`, опис \`text-muted\`.
- У сітці картки однакової висоти, якщо \`li\` має \`flex\`, а картка — \`w-full\`.

## Токени

- Кольори: \`surface\` (заливка), \`line\` (рамка), \`text\` (назва), \`text-muted\` (опис).
- Текст: \`text-lead-strong\` (назва), \`text-body\` (опис).
- Радіус: \`rounded-card\`.
- Відступи: \`p-6\` усередині, \`gap-2\` між назвою й описом.
- Шрифт: \`font-sans\`.

## Коли використовувати

- Для переліку послуг чи кроків: 2–4 картки поруч.
- Не для робіт з обкладинкою, що ведуть на кейс: для цього \`WorkCard\`.
- Не роби картку посиланням: дію постав окремою \`Button\` під картками.
- Не для коротких тез в одне-три слова: для цього \`Chip\`.

## Як брати в код

\`\`\`tsx
import { ServiceCard } from "@/components/ServiceCard";

<ul className="grid gap-6 lg:grid-cols-3">
  <li className="flex">
    <ServiceCard
      className="w-full"
      title="Strona firmy"
      description="Klient od razu widzi, czym się zajmujesz i jak się z tobą skontaktować."
    />
  </li>
</ul>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва послуги (h3)" },
    description: { control: "text", description: "Опис послуги" },
  },
  args: {
    title: "Strona firmy",
    description: "Klient od razu widzi, czym się zajmujesz i jak się z tobą skontaktować.",
  },
} satisfies Meta<typeof ServiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
