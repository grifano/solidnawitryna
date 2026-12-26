import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { PricingCard } from "./PricingCard";

const meta = {
  title: "Components/PricingCard",
  component: PricingCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="max-w-reading bg-canvas p-4 md:p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Картка пакета в Cennik: назва, ціна великими рядками, під нею netto й brutto, далі список того, що входить. Сама картка не натискається, кнопки в ній немає._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва пакета, \`h3\` (обов'язковий) | немає |
| \`prices\` | рядки ціни: \`amount\` (сума) і \`unit\` (за що) (обов'язковий) | немає |
| \`footnote\` | зірочка після останньої ціни, веде до примітки під картками | \`false\` |
| \`priceNote\` | дрібний рядок із netto й brutto (обов'язковий) | немає |
| \`features\` | що входить, список із галочками (обов'язковий) | немає |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка

- Сума не переноситься посередині. У тексті між числом і «zł» став нерозривний пробіл.
- Картка заповнює висоту батька: в одному ряді сітки картки однаково високі.
- Станів немає: картка не інтерактивна. Галочки й зірочку скрінрідер пропускає.

## Токени

- Кольори: \`surface\`, \`line\`, \`text\`, \`text-muted\`, \`accent\` (галочки).
- Текст: \`text-lead-strong\` (назва), \`text-heading\` (сума), \`text-lead\` (за що), \`text-caption\` (netto й brutto), \`text-body\` (список).
- Радіус: \`rounded-card\`.
- Відступи: \`p-4\`, від 768 \`p-6\`, від 1024 \`p-8\`; між частинами \`gap-6\`, у списку \`gap-3\`.

## Коли використовувати

- Лише для пакетів у Cennik. Картки став у списку \`ul\` > \`li\` із сіткою: одна колонка, від 768 дві.
- Не для послуг (\`ServiceRow\`) і не для кейсів (\`WorkCard\`).
- Ціни бери тільки з \`docs/monetyzacja.md\`.

## Як брати в код

\`\`\`tsx
import { PricingCard } from "@/components/PricingCard";

<PricingCard
  title="Pakiet Podstawowy"
  prices={[
    { amount: "300\\u00a0zł", unit: "na start" },
    { amount: "+\\u00a0150\\u00a0zł", unit: "miesięcznie" },
  ]}
  footnote
  priceNote="Ceny netto. Brutto: …"
  features={["Aktualizacja tekstów bez limitu", "1 większa zmiana w miesiącu"]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва пакета (заголовок h3)" },
    prices: { control: "object", description: "Рядки ціни: сума й за що вона" },
    footnote: { control: "boolean", description: "Зірочка після останньої ціни" },
    priceNote: { control: "text", description: "Рядок із netto й brutto" },
    features: { control: "object", description: "Що входить у пакет" },
    className: { control: false },
  },
  args: {
    title: "Pakiet Rozszerzony",
    prices: [
      { amount: "500\u00a0zł", unit: "na start" },
      { amount: "+\u00a0300\u00a0zł", unit: "miesięcznie" },
    ],
    footnote: true,
    priceNote: "Ceny netto. Brutto: 615\u00a0zł na start i 369\u00a0zł miesięcznie.",
    features: [
      "Aktualizacja tekstów bez limitu",
      "3 większe zmiany w miesiącu",
      "Statystyki odwiedzin strony",
    ],
  },
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
