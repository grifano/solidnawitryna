import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { BackdropSection } from "./BackdropSection";

const meta = {
  title: "Components/BackdropSection",
  component: BackdropSection,
  tags: ["autodocs"],
  // Запас зверху і знизу: фон змінюється лише тоді, коли секція доходить до середини екрана.
  decorators: [
    (Story, { viewMode }) =>
      viewMode === "story" ? (
        <div className="bg-canvas text-text">
          <p className="flex h-screen items-center p-8 text-body text-text-muted italic">
            Прокрути вниз: фон зміниться, коли секція дійде до середини екрана.
          </p>
          <Story />
          <p className="flex h-screen items-center p-8 text-body text-text-muted italic">
            Нижче секції фон повертається.
          </p>
        </div>
      ) : (
        <div className="bg-canvas text-text">
          <Story />
        </div>
      ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      // Окремий iframe: інакше секція фарбувала б саму сторінку документації.
      story: { inline: false, height: "400px" },
      description: {
        component: `
_Секція, що плавно змінює фон усієї сторінки на темно-синій, поки стоїть посередині екрана._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`children\` | вміст секції | немає |
| \`className\` | розкладка: поля, висота | немає |
| решта атрибутів \`<section>\` | \`id\`, \`aria-labelledby\` тощо | немає |

## Поведінка

- Секція перетинає середину екрана: \`<html>\` отримує \`data-backdrop="on"\`, фон стає \`surface\` з Dark, кольори всієї сторінки стають темними. Виходить із середини: усе повертається.
- Перехід 700 мс, у \`globals.css\`. При \`motion-reduce\` без переходу.
- З JS сама секція прозора, видно фонову сітку. Без JS має власний фон і тему Dark.
- Не інтерактивна, тому hover, focus і disabled немає.

## Токени

- Кольори: \`surface\` (фон), \`text\` (текст).

## Коли використовувати

- Один раз на сторінці, для O mnie. Дві такі секції заважали б одна одній.
- Секція має бути заввишки щонайменше на весь екран (\`min-h-dvh\`).
- Текст у ній лише \`text\`, без \`text-muted\`.

## Як брати в код

\`\`\`tsx
import { BackdropSection } from "@/components/BackdropSection";

<BackdropSection id="about" aria-labelledby="about-title" className="min-h-dvh py-section">
  <h2 id="about-title" className="text-heading">Nazywam się Serhii</h2>
</BackdropSection>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "Вміст" },
    className: { control: false },
  },
  args: {
    children: "Nazywam się Serhii i projektuję strony dla firm z całej Polski",
    className: "flex min-h-dvh items-center p-8 text-heading",
  },
} satisfies Meta<typeof BackdropSection>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
