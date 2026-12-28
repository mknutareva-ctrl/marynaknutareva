import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Кнопка для головних дій на сайті: «Написати мені», надсилання форми, перехід до проєкту.

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\`, \`link\` | \`primary\` |
| \`size\` | \`md\`, \`lg\` | \`md\` |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення | немає |
| \`href\` | адреса сторінки чи якоря (\`#cases\`) | немає: тоді це \`<button>\` |
| \`newTab\` | \`true\`, \`false\` (лише з \`href\`) | \`false\` |

З \`href\` кнопка стає посиланням з тим самим виглядом. Посилання на якір прокручує до розділу й повторно, коли адреса вже закінчується на той самий \`#…\`. З \`newTab\` посилання відкривається в новій вкладці (\`target="_blank"\`, \`rel="noopener noreferrer"\`): для зовнішніх адрес, як Telegram чи LinkedIn. Для посилання \`disabled\`, \`disabledReason\`, \`onClick\` і \`type\` не приймаються: TypeScript покаже помилку.

Решта атрибутів \`<button>\` (\`type\`, \`onClick\`, \`aria-*\`) проходять як є.

**Варіанти і стани**

- \`primary\`: заливка \`accent\`, текст \`surface\` (контраст 9,5:1). Hover: заливка \`ink\`.
- \`secondary\`: заливка \`surface\`, межа \`line\`, текст \`ink\` (понад 15:1). Hover: заливка \`line\`. Межа \`line\` декоративна: кнопку виділяють заливка й підпис.
- \`link\`: текст \`accent\` без заливки, межі, тіні й внутрішніх відступів, виглядає як посилання (стрілку \`→\` додають у текст). Hover: підкреслення.
- Active (натискання): кнопка зсувається на 1 px вниз, тінь зникає; \`primary\` і \`secondary\` лишаються в кольорі hover.
- Перехід: усі зміни стану плавні, 200 мс \`ease-out\`, лише Tailwind (\`transition\`), без GSAP; за \`prefers-reduced-motion\` перехід вимкнено.
- Focus (Tab): контур 2 px кольору \`ink\` з відступом 2 px, контраст з фоном понад 3:1.
- Disabled: напівпрозора, hover не діє. Робиться через \`aria-disabled\`, тож кнопка лишається у фокусі. З \`disabledReason\` під нею з'являється пояснення, зв'язане через \`aria-describedby\`.

**Токени:** кольори \`accent\`, \`ink\`, \`ink-muted\`, \`surface\`, \`line\`; радіус \`rounded-control\`; тінь \`shadow-control\`; текст \`text-nav\` (md) і \`text-button\` (lg), \`text-caption\` для пояснення; відступи 8, 12, 16, 24, 32 px (\`px-6 py-3\`, \`px-8 py-4\`, \`gap-2\`).

**Коли використовувати.** \`primary\` — одна головна дія на екран. \`secondary\` — додаткова дія поруч із головною. \`link\` — легкий перехід усередині блоку, наприклад «Детальніше про мене →». Якщо дія веде на іншу сторінку чи розділ, передай \`href\`, і кнопка стане посиланням. Вимикай кнопку лише з поясненням, чому вона недоступна.

**Як брати в код**

\`\`\`tsx
import { Button } from "@/components/Button";

<Button variant="secondary" size="lg">Дивитись роботи</Button>
<Button href="#cases" size="lg">Дивитись роботи</Button>
<Button href="#about" variant="link">Детальніше про мене →</Button>
<Button href="https://t.me/name" variant="link" newTab>Telegram</Button>
<Button disabled disabledReason="Заповніть усі поля форми">Надіслати</Button>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "link"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
  },
  args: {
    children: "Написати мені",
    variant: "primary",
    size: "md",
    disabled: false,
    disabledReason: "Заповніть усі поля форми",
  },
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
