import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import cOctopusCover from "@/assets/c-octopus-cover.jpeg";
import fresnoCover from "@/assets/fresno-samurai-arts-cover.jpeg";
import simpleprintCover from "@/assets/simpleprint-cover.jpeg";
import { PinnedRow } from "./PinnedRow";
import { WorkCard } from "./WorkCard";

const card = { href: "#", linkLabel: "Zobacz projekt", className: "w-full" };

const meta = {
  title: "Components/PinnedRow",
  component: PinnedRow,
  tags: ["autodocs"],
  // Поля й обрізання праворуч дає сторінка; порожні смуги показують, як ряд закріплюється й відпускає.
  decorators: [
    (Story) => (
      <div className="overflow-x-clip bg-canvas px-4 text-text md:px-16">
        <p className="py-8 text-body text-text-muted">Прокрути вниз</p>
        <Story />
        <div className="h-svh py-8 text-body text-text-muted">Сторінка їде далі</div>
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      story: { inline: false, height: "720px" },
      description: {
        component: `
_Ряд карток, що їде вбік. На широкому екрані закріплюється й рухається разом зі скролом сторінки, на вузькому його гортають пальцем. Знизу смужка прогресу._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`intro\` | заголовок і лід (обов'язковий) | немає |
| \`children\` | картки, кожна стає пунктом списку (обов'язковий) | немає |
| \`className\` | клас для зовнішнього елемента | немає |

## Поведінка

- **375:** \`intro\` зверху, під ним ряд із прокруткою вбік. Картка майже на всю ширину, видно край наступної. Вертикальний скрол не перехоплюємо.
- **768:** так само, видно півтори-дві картки.
- **Від 1024:** ряд закріплюється на екрані й під час скролу вниз їде вбік, піксель у піксель. \`intro\` стоїть над картками. Після останньої картки сторінка їде далі.
- **Розмір картки від 1024:** до половини ширини ряду, але не більше, ніж уміщається разом з \`intro\` у висоту екрана. На низькому екрані \`intro\` спершу їде вгору, а закріплюються самі картки. Якщо не вміщається й картка 320 px, ряд не закріплюється.
- **Рух:** GSAP ScrollTrigger зі \`scrub\`, закріплення — CSS \`sticky\`. Коли висота сторінки змінюється, місця перераховуються самі.
- **Поява карток:** на сторінці картки проявляються через \`PageMotion\` (атрибут \`data-reveal-children\` на ряду), у Storybook вони стоять одразу.
- **Клавіатура:** Tab веде по картках, картка у фокусі сама заїжджає в екран.
- **Без JS і при \`motion-reduce\`:** не закріплюється, гортається вбік звичайною прокруткою. Без JS смужки немає.
- Сам ряд не натискається; стани hover, focus і disabled мають картки.

## Токени

- Кольори смужки: \`line\` (тло), \`accent\` (заповнення), \`rounded-control\`, висота 4 px.
- Відступи: \`gap-4\` між картками на 375, далі \`gap-6\`; \`gap-6\` до смужки.

## Коли використовувати

- Для трьох-п'яти великих карток. Один раз на сторінці: два закріплені ряди втомлюють.
- На предках не став \`overflow-hidden\` чи \`overflow-auto\`: закріплення перестане працювати. Сторінка обрізає зайве через \`overflow-x-clip\`.
- Поля сторінки мають бути \`px-4 md:px-16\`: на них розраховано вихід ряду за край.

## Як брати в код

\`\`\`tsx
<PinnedRow intro={<h2 className="text-heading">Projekty</h2>}>
  <WorkCard {...fresno} className="w-full" />
  <WorkCard {...cOctopus} className="w-full" />
</PinnedRow>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    intro: { control: false, description: "Заголовок і лід" },
    children: { control: false, description: "Картки" },
    className: { control: false },
  },
  args: {
    intro: (
      <div className="flex flex-col gap-4">
        <h2 className="text-heading">Projekty dla firm z USA i Izraela</h2>
        <p className="text-lead text-text-muted">
          Doświadczenie zdobyte przy tych projektach wykorzystuję teraz we współpracy z firmami w
          Polsce.
        </p>
      </div>
    ),
    children: [
      <WorkCard
        key="fresno"
        {...card}
        title="Fresno Samurai Arts"
        description="Strona szkoły sztuk walki z Kalifornii."
        image={fresnoCover}
      />,
      <WorkCard
        key="c-octopus"
        {...card}
        title="C-Octopus"
        description="Izraelska firma dostarczająca monitoring wideo dla zakładów produkcyjnych."
        image={cOctopusCover}
      />,
      <WorkCard
        key="simpleprint"
        {...card}
        title="SimplePrint"
        description="Amerykańska platforma druku na żądanie."
        image={simpleprintCover}
      />,
    ],
  },
} satisfies Meta<typeof PinnedRow>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
