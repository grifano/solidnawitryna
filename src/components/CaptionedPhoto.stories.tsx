import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import photo from "../assets/about-apron.jpg";
import { CaptionedPhoto } from "./CaptionedPhoto";

const meta = {
  title: "Components/CaptionedPhoto",
  component: CaptionedPhoto,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <div className="mx-auto max-w-reading">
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
_Квадратне фото з коротким підписом на плашці в лівому нижньому куті. Не натискається._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`image\` | фото з \`src/assets\` (імпорт), кадр квадратний | немає |
| \`alt\` | що видно на фото, для скрінрідера | немає |
| \`caption\` | підпис, одне-два слова | немає |
| \`sizes\` | ширина картинки на різних екранах | \`100vw\` |
| \`className\` | клас для зовнішнього елемента (місце в сітці) | немає |

## Варіанти й стани

- Один вигляд. Не інтерактивне, тому hover, focus і disabled немає.
- Фото займає всю ширину батька. Неквадратне обрізається по центру.
- Підпис має вміститися в один рядок: на найменшому фото (106 px) це близько 10 літер.

## Токени

- Кольори: \`surface\` (плашка), \`text\` (підпис).
- Текст: \`text-caption\`.
- Радіуси: \`rounded-card\` (фото), \`rounded-control\` (плашка).
- Пропорція: \`aspect-portrait\`.
- Відступи: плашка за 8 px від краю, всередині \`px-2\`, від 768 px \`px-3\`.

## Коли використовувати

- Для фото людини чи місця, де підпис додає факт, якого на фото не видно.
- Не для обкладинок проєктів: для них \`WorkCard\` і \`CaseThumbnail\`.

## Як брати в код

\`\`\`tsx
import { CaptionedPhoto } from "@/components/CaptionedPhoto";
import photo from "@/assets/about-apron.jpg";

<CaptionedPhoto image={photo} alt="Serhii w żółtym fartuchu" caption="W kawiarni" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    image: { control: false },
    alt: { control: "text", description: "Опис фото для скрінрідера" },
    caption: { control: "text", description: "Підпис на плашці" },
    sizes: { control: false },
    className: { control: false },
  },
  args: {
    image: photo,
    alt: "Serhii w żółtym fartuchu je deser przy drewnianym stoliku",
    caption: "W kawiarni",
    sizes: "36rem",
  },
} satisfies Meta<typeof CaptionedPhoto>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
