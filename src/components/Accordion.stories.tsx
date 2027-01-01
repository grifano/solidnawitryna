import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "./Accordion";

const meta = {
  title: "Components/Accordion",
  component: Accordion,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-4 md:p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Картка з питаннями, що розгортаються. Відкрите лише одне: нове відкривається, попереднє згортається._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | питання по порядку: \`question\` (текст, \`h3\`) і \`answer\` (текст або розмітка) (обов'язковий) | немає |
| \`defaultOpen\` | номер питання, відкритого одразу, від 0; \`null\` — усі згорнуті | \`0\` |
| \`className\` | клас для зовнішнього елемента | немає |

## Стани

- **default:** питання \`text\`, плюс \`accent\` праворуч.
- **hover:** питання \`accent\`, 150 мс. Натискається весь рядок.
- **focus:** контур 2 px \`accent\`, відступ 3 px. Enter або пробіл відкриває й згортає.
- **відкрите:** плюс повертається на 45° і стає хрестиком, відповідь розкривається по висоті (400 мс, ease in-out); згортається так само.
- **disabled немає:** питання доступні завжди (як кнопка «Pokaż oryginał» у \`TestimonialCard\`).

## Поведінка

- Рідний \`<details name>\`: працює без JS. Відкрите питання можна згорнути, тоді закриті всі.
- Згорнуті відповіді лишаються в HTML, тож Google і скрінрідер їх знаходять.
- Довге питання переноситься, плюс стоїть праворуч на рівні першого рядка.
- При \`motion-reduce\` усе змінюється одразу. Так само відповідь відкривається в старих браузерах без \`::details-content\`.

## Токени

- Кольори: \`surface\` (картка), \`line\` (рамка й лінії між питаннями), \`text\` (питання й відповідь), \`accent\` (плюс, hover, фокус).
- Текст: \`text-lead-strong\` (питання), \`text-body\` (відповідь).
- Радіус: \`rounded-card\` (картка й контур фокуса).
- Відступи картки як у \`PricingCard\`: 16 px, від 768 24 px, від 1024 32 px. У рядку й під відповіддю 16 px, від 768 24 px; \`gap-4\` до плюса.

## Коли використовувати

- Для питань і відповідей (FAQ). Заголовок секції \`h2\` стоїть поза компонентом.
- Не ховай сюди те, без чого людина не зрозуміє пропозицію: ціни й головна дія мають бути видимі.

## Як брати в код

\`\`\`tsx
import { Accordion } from "@/components/Accordion";

<Accordion
  items={[
    { question: "Ile trwa przygotowanie strony?", answer: "Zwykle tydzień lub dwa od otrzymania materiałów." },
  ]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: { control: "object", description: "Питання (question) і відповіді (answer)" },
    defaultOpen: {
      control: "select",
      options: [0, 1, 2, null],
      description: "Яке питання відкрите одразу (від 0); null — жодне",
    },
    className: { control: false },
  },
  args: {
    defaultOpen: 0,
    items: [
      {
        question: "Ile trwa przygotowanie strony?",
        answer:
          "Zwykle tydzień lub dwa od otrzymania materiałów. Prosta strona może być gotowa nawet w jeden dzień.",
      },
      {
        question: "Co z domeną, którą już mam?",
        answer:
          "Domena pozostaje na twoim koncie, a ja podłączam ją do nowej strony. Poczta w tej domenie działa bez zmian.",
      },
      {
        question: "Czy strona będzie na pierwszym miejscu w Google?",
        answer:
          "Tego nie mogę zagwarantować, ponieważ o kolejności wyników decyduje Google. Przygotowuję stronę tak, aby wyszukiwarka mogła ją poprawnie odczytać. Nie zajmuję się pozycjonowaniem, ale pomogę ci znaleźć agencję.",
      },
    ],
  },
  /* Відкрите питання живе в DOM, тож при зміні defaultOpen компонент треба створити заново. */
  render: (args) => <Accordion key={String(args.defaultOpen)} {...args} />,
} satisfies Meta<typeof Accordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
