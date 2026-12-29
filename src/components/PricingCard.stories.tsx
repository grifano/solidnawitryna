import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EditIllustration, StatsIllustration } from "@/components/sections/PricingIllustrations";
import { PricingCard } from "./PricingCard";

const meta = {
  title: "Components/PricingCard",
  component: PricingCard,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas md:w-2/3 lg:w-1/2 p-4 md:p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Картка пакета в Cennik: назва, ціна за старт і місячна ціна, під кожною список того, що в неї входить, унизу netto й brutto. Сама картка не натискається, кнопки в ній немає._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`title\` | назва пакета, \`h3\` (обов'язковий) | немає |
| \`illustration\` | SVG, \`aspect-cover\`, \`aria-hidden\`: до 1024 над назвою, далі праворуч від неї | немає |
| \`prices\` | ціни: \`amount\` (сума), \`unit\` (за що), \`features\` (що входить, список із галочками), \`missing\` (чого немає, хоча є в іншому пакеті: хрестик і приглушений текст, необов'язковий) (обов'язковий) | немає |
| \`priceNote\` | netto й brutto, рядок із зірочкою внизу картки (обов'язковий) | немає |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка

- Сума не переноситься посередині. У тексті між числом і «zł» став нерозривний пробіл.
- Зірочки біля цін і в нижньому рядку картка ставить сама.
- Картка заповнює висоту батька: в одному ряді сітки картки однаково високі, рядок netto й brutto притиснутий донизу.
- Станів немає: картка не інтерактивна. На hover лише м'яке світло \`accent\` під курсором (\`Spotlight\`), лише для миші. При \`motion-reduce\` його немає. Галочки й зірочки скрінрідер пропускає, а перед пунктом із хрестиком читає «Nie obejmuje».

## Токени

- Кольори: \`surface\`, \`line\` (рамка й лінії над цінами), \`text\`, \`text-muted\`, \`accent\` (галочки); хрестик і його текст \`text-muted\`.
- Текст: \`text-heading\` (назва й сума), \`text-lead\` (за що), \`text-caption\` (netto й brutto), \`text-body\` (список).
- Радіус: \`rounded-card\`.
- Відступи: \`p-4\`, від 768 \`p-6\`, від 1024 \`p-8\`; між частинами \`gap-6\`, під ціною \`gap-4\`, у списку \`gap-3\`.

## Коли використовувати

- Лише для пакетів у Cennik. Картки став у списку \`ul\` > \`li\` із сіткою: одна колонка, від 768 дві.
- Не для послуг (\`ServiceRow\`) і не для кейсів (\`WorkCard\`).
- Ціни бери тільки з \`docs/monetyzacja.md\`.

## Як брати в код

\`\`\`tsx
import { PricingCard } from "@/components/PricingCard";

<PricingCard
  title="Pakiet Podstawowy"
  illustration={<EditIllustration />}
  prices={[
    { amount: "300\\u00a0zł", unit: "na start", features: ["Projekt i wdrożenie strony"] },
    { amount: "+\\u00a0150\\u00a0zł", unit: "miesięcznie", features: ["1 większa zmiana w miesiącu"], missing: ["Statystyki odwiedzin strony"] },
  ]}
  priceNote="Ceny netto. Brutto: …"
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    title: { control: "text", description: "Назва пакета (заголовок h3)" },
    illustration: {
      control: "select",
      options: ["Rozszerzony", "Podstawowy", "—"],
      mapping: {
        Rozszerzony: <StatsIllustration />,
        Podstawowy: <EditIllustration />,
        "—": undefined,
      },
      description: "Ілюстрація (SVG)",
    },
    prices: { control: "object", description: "Ціни: сума, за що вона, що в неї входить (features) і чого немає (missing)" },
    priceNote: { control: "text", description: "Netto й brutto, рядок унизу картки" },
    className: { control: false },
  },
  args: {
    title: "Pakiet Rozszerzony",
    illustration: "Rozszerzony",
    prices: [
      {
        amount: "500\u00a0zł",
        unit: "na start",
        features: [
          "Projekt i wdrożenie strony",
          "Domena na pierwszy rok",
          "Proste logo dla firm, które go nie mają",
        ],
      },
      {
        amount: "+\u00a0300\u00a0zł",
        unit: "miesięcznie",
        features: [
          "Aktualizacja tekstów bez limitu",
          "3 większe zmiany w miesiącu",
          "Kopie zapasowe i monitoring strony",
          "Usuwanie błędów bez dodatkowych opłat",
          "Statystyki odwiedzin strony",
        ],
      },
    ],
    priceNote: "Ceny netto. Brutto: 615\u00a0zł na start i 369\u00a0zł miesięcznie.",
  },
} satisfies Meta<typeof PricingCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
