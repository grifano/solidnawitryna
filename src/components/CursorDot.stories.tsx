import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cover from "@/assets/simpleprint-cover.jpeg";
import { Button } from "./Button";
import { CaseThumbnail } from "./CaseThumbnail";
import { CursorDot } from "./CursorDot";

const meta = {
  title: "Components/CursorDot",
  component: CursorDot,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="flex flex-col gap-6 bg-canvas p-8 text-text">
        <Story />
        <p className="text-heading">
          Поводь мишкою по <span className="text-accent">цих словах</span>
        </p>
        <div className="flex flex-wrap gap-6">
          <div className="rounded-card bg-scene-paper p-8 text-body-strong text-scene-ink">Біле</div>
          <div className="rounded-card bg-accent p-8 text-body-strong text-canvas">accent</div>
          <div className="rounded-card bg-surface p-8 text-body-strong text-text">surface</div>
        </div>
        <div>
          <Button>Кнопка: рука з пальчиком</Button>
        </div>
        <div className="grid grid-cols-3 gap-6">
          <CaseThumbnail title="Коло «Zobacz»" image={cover} href="#" />
          <CaseThumbnail title="Вимкнена: системний курсор" image={cover} href="#" disabled />
        </div>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Курсор-крапка 10 px замість стрілки. Біла, на білому стає \`accent\`, на \`accent\` знову біла._

## Поведінка

- Ставиться один раз у \`layout.tsx\`, параметрів немає. Шар \`fixed z-50\`, не ловить кліків, \`aria-hidden\`.
- Колір вибирається з двох: той, що контрастніший до тексту, заливки, ілюстрації чи фото під крапкою. Якщо обидва видно погано (текст \`accent\` на світлому фоні), крапка біла з обідком \`accent\`.
- Лише для миші (\`hover: hover\` і \`pointer: fine\`). На дотикових екранах і без JS курсор звичайний.
- Над посиланнями й кнопками замість крапки з'являється рука з пальчиком (системний \`pointer\`).
- Над активною карткою кейсу й мініатюрою (\`WorkCard\`, \`CaseThumbnail\`, атрибут \`data-cursor="view"\`) крапка виростає в коло «Zobacz» 80 px (300 мс), пульсує тричі й стоїть. Нова картка — пульсація знову. При \`motion-reduce\` без росту й пульсації.
- Над полями форми й вимкненими елементами (\`aria-disabled\`) повертається системний курсор.
- Зміна кольору 150 мс, при \`motion-reduce\` одразу.

## Токени

- Колір: \`scene-paper\` (білий, однаковий у Dark і Light; виняток із правила «лише для ілюстрацій») і \`accent\`.
- Коло «Zobacz»: заливка \`accent\`, текст \`canvas\`, \`text-caption-strong\`.
- Форма: \`rounded-control\`.

## Як брати в код

\`\`\`tsx
import { CursorDot } from "@/components/CursorDot";

<body>
  {children}
  <CursorDot />
</body>
\`\`\`
`,
      },
    },
  },
} satisfies Meta<typeof CursorDot>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
