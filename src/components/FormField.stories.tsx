import type { ComponentProps, ComponentType } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

// У Controls поле одне, `multiline` лише перемикає його вигляд, тому беремо пропси `<input>`.
type StoryArgs = Omit<ComponentProps<"input">, "id" | "ref"> & {
  label: string;
  id?: string;
  multiline: boolean;
  hasError: boolean;
  errorText: string;
};

const meta = {
  title: "Components/FormField",
  component: FormField as ComponentType<StoryArgs>,
  tags: ["autodocs"],
  parameters: {
    controls: { exclude: ["error"] },
    docs: {
      description: {
        component: `
Текстове поле з підписом для форм: ім'я, пошта, повідомлення. Підпис завжди над полем.

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | підпис над полем (обов'язковий) | немає |
| \`defaultValue\` | початкове значення, стан «заповнене» | порожньо |
| \`error\` | текст помилки; якщо він є, поле в стані помилки | немає |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`multiline\` | \`true\`: багаторядкове поле (\`<textarea>\`) для повідомлення | \`false\` |
| \`rows\` | висота багаторядкового поля в рядках | \`4\` |
| \`id\` | власний id поля, наприклад для посилань зі зведення помилок; id помилки \`<id>-error\` | генерується |
| \`autoComplete\` | підказка браузеру: \`name\`, \`email\`, \`off\` | немає |
| \`placeholder\`, \`type\`, \`name\` | як у \`<input>\` | \`type="text"\` |

Решта атрибутів \`<input>\` (з \`multiline\` це \`<textarea>\`) проходять як є.

**Стани**

- Default: заливка \`surface\`, межа \`border-field\` (3,5:1 на білому), текст \`ink\`, підказка в полі \`ink-muted\`.
- Hover: межа стає \`ink\`.
- Focus (Tab або клік): контур 2 px кольору \`ink\` з відступом 2 px, контраст понад 3:1.
- Заповнене: те саме, що default, але з текстом. Перемикається значенням у Controls.
- Помилка: межа \`danger\`, під полем іконка й текст кольором \`danger\`. Поле позначене \`aria-invalid\`, текст помилки зв'язаний через \`aria-describedby\`. Помилка не передається лише кольором: перед текстом є візуально прихований префікс (за замовчуванням «Помилка:», інша мова задається пропом \`errorPrefix\`), його читає скрінрідер.
- Disabled: напівпрозоре, курсор \`not-allowed\`, hover не діє.

**Токени:** кольори \`surface\`, \`border-field\`, \`ink\`, \`ink-muted\`, \`danger\`; радіус \`rounded-control\`; текст \`text-body\` (підпис і значення), \`text-caption\` (помилка); відступи 8, 12, 16 px (\`px-4 py-3\`, \`gap-2\`).

**Коли використовувати.** Для імені, пошти, теми (однорядкове поле) і повідомлення (\`multiline\`). Підпис завжди видимий, підказкою в полі його не замінюй. Помилку пиши по суті: що не так і як виправити. У формі заявки став \`autoComplete\` (\`name\`, \`email\`) і власний \`id\`, якщо на поле посилається зведення помилок.

**Як брати в код**

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ім'я" name="name" placeholder="Як до вас звертатись" />
<FormField label="Пошта" type="email" id="email" autoComplete="email" error="Введіть пошту у форматі name@example.com" />
<FormField label="Повідомлення" name="message" multiline rows={6} />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля: заповнене або порожнє" },
    hasError: { control: "boolean", description: "Показати стан помилки" },
    errorText: { control: "text", description: "Текст помилки" },
    disabled: { control: "boolean" },
    multiline: { control: "boolean", description: "Багаторядкове поле для повідомлення" },
    autoComplete: { control: "text", description: "Підказка браузеру, наприклад email" },
    placeholder: { control: "text" },
  },
  args: {
    label: "Пошта",
    defaultValue: "",
    placeholder: "name@example.com",
    hasError: false,
    errorText: "Введіть пошту у форматі name@example.com",
    disabled: false,
    multiline: false,
  },
  // key перемальовує поле, коли значення змінюється в Controls.
  render: ({ hasError, errorText, ...args }) => (
    <FormField
      key={`${args.defaultValue}-${args.multiline}`}
      {...(args as ComponentProps<typeof FormField>)}
      error={hasError ? errorText : undefined}
    />
  ),
} satisfies Meta<StoryArgs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
