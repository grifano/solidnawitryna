import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField, type FormFieldProps } from "./FormField";

// Аргументи історії: пропси поля плюс перемикач hasError (у самого компонента його немає:
// стан помилки там задається наявністю тексту в error).
// multiline тут звичайний перемикач, а rows, limit і limitLabel діють лише разом із ним.
// limit 0 у Controls означає «без лічильника».
type StoryArgs = Pick<
  FormFieldProps,
  "label" | "error" | "hint" | "filled" | "disabled" | "id" | "autoComplete" | "placeholder"
> & { defaultValue: string; hasError: boolean; multiline: boolean; rows: number; limit: number; limitLabel: string };

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  // Фон полотна Storybook білий, а токени за замовчуванням темні: ставимо під поле фон canvas,
  // а під поле із заливкою (filled) — surface, як на картці.
  decorators: [
    (Story, { args }) => (
      <div className={args.filled ? "bg-surface p-8" : "bg-canvas p-8"}>
        <Story />
      </div>
    ),
  ],
  parameters: {
    layout: "fullscreen",
    docs: {
      description: {
        component: `
_Текстове поле з підписом для форм: контактна форма, підписка, пошук. Однорядкове або багаторядкове (\`multiline\`). Підпис завжди стоїть над полем і прив'язаний до нього, тож клік по підпису ставить курсор у поле, а скрінрідер читає підпис разом із полем. Помилка показується під полем і не лише кольором: є іконка й текст._

## Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем (обов'язковий) | немає |
| \`error\` | текст помилки; порожній або без значення — помилки немає | немає |
| \`hint\` | підказка під полем; поки є помилка, замість неї стоїть текст помилки | немає |
| \`filled\` | \`true\` — заливка \`canvas\`, для поля на картці \`surface\` | \`false\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`multiline\` | \`true\` — багаторядкове поле (\`<textarea>\`), \`false\` — однорядкове | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках, лише з \`multiline\` | \`5\` |
| \`limit\` | ліміт знаків, лише з \`multiline\`: під полем з'являється лічильник, скільки лишилося | немає |
| \`limitLabel\` | напис перед числом лічильника, разом із двокрапкою | немає |
| \`autoComplete\` | що браузер може підставити сам: \`name\`, \`email\`, \`tel\`, \`off\` | немає |
| \`defaultValue\` / \`value\` | значення поля (звичайне або кероване) | порожнє |
| \`placeholder\` | підказка всередині порожнього поля | немає |
| \`type\` | \`text\`, \`email\`, \`tel\` та інші типи \`<input>\`; з \`multiline\` не діє | \`text\` |
| \`id\` | власний ідентифікатор, щоб на поле вело посилання зі зведення помилок (\`href="#email"\`); якщо не передати, створюється сам | авто |
| \`className\` | клас для зовнішньої обгортки | немає |
| \`name\`, \`onChange\`, \`required\` та решта атрибутів \`<input>\` чи \`<textarea>\` | як у звичайного поля | немає |

## Варіанти й стани

Варіантів два, стани в них однакові.

- Однорядкове (за замовчуванням): \`rounded-control\`.
- Багаторядкове (\`multiline\`): \`rounded-card\`, бо \`rounded-control\` на високому полі зрізав би кути тексту. Висоту задає \`rows\`, людина може розтягнути поле вниз за куток. Вимкнене поле не розтягується.

Стани:

- Default: межа \`text-muted\` (контраст до фону не менше 3:1), текст \`text\`, підказка \`text-muted\`.
- Hover: поле в будь-якому стані (порожнє, заповнене, у фокусі, з помилкою) отримує легку заливку \`surface\`. Звичайна межа ще й стає кольору \`text\`, межа з помилкою лишається \`danger\`. Вимкнене поле на hover не змінюється.
- Натиск: заливка \`surface\`, звичайна межа на мить стає \`accent\`, межа з помилкою лишається \`danger\`. Поле не стискається, щоб текст не рухався.
- Focus: контур 2 px кольору \`accent\` з відступом 3 px, контраст до фону не менше 3:1. Межа не змінюється, тож у стані помилки видно і контур, і межу \`danger\`.
- Заповнене: у полі є значення, воно набране кольором \`text\`, а не кольором підказки. Перемикається в Controls через \`defaultValue\`.
- Помилка: межа \`danger\`, під полем іконка й текст кольору \`danger\`. Поле отримує \`aria-invalid\`, а текст помилки зв'язується з ним через \`aria-describedby\`: скрінрідер читає його разом із полем. Перед текстом стоїть візуально приховане «Błąd: », його компонент додає сам, тож у \`error\` це слово не пиши.
- З підказкою (\`hint\`): текст \`text-caption\` кольору \`text-muted\` під полем, зв'язаний із ним через \`aria-describedby\`. У стані помилки його місце займає текст помилки.
- З лічильником (\`limit\`): під полем ліворуч, нижче за підказку чи помилку, \`text-caption\` кольору \`text-muted\`, цифри однакової ширини. Число зменшується під час друку; емодзі й новий рядок — по одному знаку. Понад ліміт друкувати можна: число стає від'ємним, а помилку показує форма через \`error\`. Лічильник видно й у стані помилки. Він зв'язаний із полем через \`aria-describedby\`, а зміни скрінрідер чує через секунду після останнього натискання.
- Із заливкою (\`filled\`): поле кольору \`canvas\` на картці \`surface\`. На hover заливка стає \`surface\`, тобто зливається з карткою, а межа стає \`text\`.
- Disabled: заливка \`surface\`, межа \`line\`, текст і підпис \`text-muted\`, курсор «заборонено». Це справжній атрибут \`disabled\`: поле не змінюється й пропускається клавішею Tab.
- Перехід: колір межі й заливки змінюється плавно за 150 мс (\`transition-lift\`), також при «зменшити рух»: це колір, а не рух. Контур фокуса з'являється одразу, без переходу.

## Токени

- Кольори: \`canvas\` (заливка \`filled\`), \`text\`, \`text-muted\`, \`accent\`, \`danger\`, \`surface\`, \`line\`.
- Текст: \`text-caption-strong\` (підпис), \`text-body\` (значення й підказка), \`text-caption\` (помилка й підказка).
- Радіус: \`rounded-control\`, у багаторядкового поля \`rounded-card\`.
- Відступи: \`px-6 py-3\` (всередині поля), \`gap-2\` (між підписом, полем і помилкою та між іконкою й текстом), \`size-4\` (іконка).
- Шрифт: \`font-sans\`.

## Коли використовувати

- Для короткого тексту (ім'я, e-mail, телефон, тема) — однорядкове, для повідомлення — з \`multiline\`.
- Для даних про саму людину додавай \`autoComplete\` (\`name\`, \`email\`, \`tel\`): браузер підставить їх сам.
- Якщо у формі є зведення помилок, дай полю власний \`id\`: посилання \`href="#email"\` поставить фокус одразу в поле. На сторінці \`id\` не повторюється.
- Підпис пиши завжди й не заміняй його підказкою всередині поля: підказка зникає, коли користувач починає писати.
- Текст помилки пиши конкретно: що не так і що зробити («Wpisz adres e-mail w formacie imie@domena.pl»), а не просто «Błąd».
- Помилку всієї форми (не вдалося надіслати) показуй через \`ErrorText\` із цього ж файлу: той самий вигляд, іконка й приховане «Błąd: ».
- Вимкнене поле лишай, лише коли значення справді не можна змінити.

## Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Imię" name="name" autoComplete="name" />
<FormField
  id="email"
  label="E-mail"
  type="email"
  name="email"
  autoComplete="email"
  defaultValue="jan@"
  error="Wpisz adres e-mail w formacie imie@domena.pl"
/>
<FormField
  multiline
  label="Wiadomość"
  name="message"
  rows={6}
  limit={1000}
  limitLabel="Pozostało znaków:"
/>
<FormField label="Temat" disabled defaultValue="Wycena strony" />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text", description: "Підпис над полем" },
    defaultValue: {
      control: "text",
      description: "Значення поля. Порожнє — поле порожнє, з текстом — заповнене",
    },
    placeholder: {
      control: "text",
      description: "Підказка всередині порожнього поля",
    },
    hasError: {
      control: "boolean",
      description: "Показати стан помилки (у коді це наявність тексту в error)",
    },
    error: { control: "text", description: "Текст помилки під полем" },
    hint: { control: "text", description: "Підказка під полем, поки немає помилки" },
    filled: {
      type: "boolean",
      table: { type: { summary: "boolean" } },
      control: "boolean",
      description: "Заливка canvas, для поля на картці surface",
    },
    // type вказуємо самі: FormFieldProps — об'єднання двох наборів, і Storybook типу не виводить.
    disabled: {
      type: "boolean",
      table: { type: { summary: "boolean" } },
      control: "boolean",
      description: "Вимкнене поле",
    },
    multiline: {
      type: "boolean",
      table: { type: { summary: "boolean" } },
      control: "boolean",
      description: "Багаторядкове поле для довгого тексту",
    },
    rows: {
      type: "number",
      table: { type: { summary: "number" } },
      control: { type: "number", min: 2, max: 12 },
      description: "Висота багаторядкового поля в рядках",
      if: { arg: "multiline" },
    },
    limit: {
      type: "number",
      table: { type: { summary: "number" } },
      control: { type: "number", min: 0 },
      description: "Ліміт знаків для лічильника (0 — без лічильника)",
      if: { arg: "multiline" },
    },
    limitLabel: {
      control: "text",
      description: "Напис перед числом лічильника",
      if: { arg: "multiline" },
    },
    autoComplete: {
      control: "select",
      options: ["name", "email", "tel", "off"],
      description: "Що браузер може підставити сам",
    },
    id: {
      control: "text",
      description: "Власний ідентифікатор для посилань на поле",
    },
  },
  args: {
    label: "E-mail",
    placeholder: "jan@domena.pl",
    defaultValue: "",
    hasError: false,
    error: "Wpisz adres e-mail w formacie imie@domena.pl",
    hint: "",
    filled: false,
    disabled: false,
    multiline: false,
    rows: 5,
    limit: 1000,
    limitLabel: "Pozostało znaków:",
    autoComplete: "email",
    id: "email",
  },
  // key змушує поле перемальовуватись, коли в Controls змінюється значення:
  // саме по собі defaultValue поле, що вже показане, не оновлює.
  render: ({ hasError, error, multiline, rows, limit, limitLabel, ...args }) => {
    const props = { ...args, error: hasError ? error : undefined };
    return multiline ? (
      <FormField
        key={args.defaultValue}
        {...props}
        multiline
        rows={rows}
        limit={limit || undefined}
        limitLabel={limitLabel}
      />
    ) : (
      <FormField key={args.defaultValue} {...props} />
    );
  },
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
