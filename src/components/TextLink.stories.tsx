import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const meta = {
  title: "Components/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  decorators: [
    (Story) => (
      <div className="bg-canvas p-8">
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Текстове посилання: контакти у футері, перехід поруч із кнопкою, посилання на документ._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`href\` | сторінка, якір, \`mailto:\` або зовнішня адреса (нова вкладка) | немає |
| \`size\` | \`sm\`, \`md\`, \`lg\` | \`md\` |
| \`disabled\` | вимкнене, без адреси | \`false\` |
| \`disabledReason\` | пояснення під вимкненим посиланням | немає |
| \`className\` та атрибути \`<a>\` | як у звичайного посилання | немає |

## Варіанти й стани

- **lg:** великі контакти, \`text-heading\`, колір \`text\`. Hover: колір \`accent\` і лінія.
- **md:** поруч із кнопкою, \`text-body-strong\`, колір \`accent\`. Hover: лінія.
- **sm:** службове, \`text-caption\`, колір \`text-muted\`, підкреслене завжди, бо стоїть серед тексту такого самого кольору. Hover: колір \`text\`.
- **Hover і focus:** у \`lg\` і \`md\` лінія малюється зліва направо, як у \`WorkCard\`. При \`motion-reduce\` з'являється одразу.
- **Focus:** контур \`accent\` з відступом.
- **Зовнішня адреса:** нова вкладка, скрінрідер чує «(otwiera się w nowej karcie)».
- **Disabled:** \`text-muted\`, без лінії й адреси, лишається у фокусі (\`aria-disabled\`).

## Токени

- Кольори: \`text\`, \`text-muted\`, \`accent\`.
- Текст: \`text-heading\`, \`text-body-strong\`, \`text-caption\`.
- Радіус: \`rounded-control\` (контур фокуса).

## Коли використовувати

- Для другорядного переходу. Головна дія — \`Button\`.
- Текст посилання має пояснювати, куди воно веде: не «tutaj».

## Як брати в код

\`\`\`tsx
import { TextLink } from "@/components/TextLink";

<TextLink size="lg" href="https://www.upwork.com/">Upwork</TextLink>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    children: { control: "text", description: "Текст посилання" },
    href: { control: "text", description: "Адреса" },
    size: { control: "select", options: ["sm", "md", "lg"], description: "Розмір" },
    disabled: { control: "boolean", description: "Вимкнене" },
    disabledReason: { control: "text", description: "Пояснення, видно лише при disabled" },
  },
  args: {
    children: "Zobacz realizacje",
    href: "#cases",
    size: "md",
    disabled: false,
    disabledReason: "",
  },
} satisfies Meta<typeof TextLink>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
