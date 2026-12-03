import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ProcessNote } from "./ProcessNote";

const meta = {
  title: "Components/ProcessNote",
  component: ProcessNote,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Акцентна картка під блоком послуг: короткий текст про початок роботи й терміни відповіді. Не інтерактивна.

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`children\` | текст, одне-два речення | немає |

**Вигляд:** заливка \`surface\`, межа \`line\`, відступ усередині 24 px, від 768 32 px. У верхньому правому куті два розмиті кола \`glow\`, як у картці послуги. Текст \`text-body\`, колір \`ink\`. Ширину задає контейнер.

**Токени:** кольори \`surface\`, \`line\`, \`ink\`, \`glow\`; радіус \`rounded-card\`; текст \`text-body\`; \`size-glow-sm\`, \`blur-glow\`; відступи 24 і 32 px (\`p-6\`, \`md:p-8\`).

**Коли використовувати.** Для короткого пояснення під блоком карток. Довгі тексти з кількома абзацами чи списками сюди не клади.

\`\`\`tsx
import { ProcessNote } from "@/components/ProcessNote";

<ProcessNote>Починаємо з короткої онлайн-зустрічі, після неї ви заповнюєте бриф.</ProcessNote>
\`\`\`
`,
      },
    },
  },
  argTypes: { children: { control: "text" } },
  args: {
    children:
      "Починаємо з короткої онлайн-зустрічі, після неї ви заповнюєте бриф. На заявку відповідаю впродовж одного робочого дня.",
  },
} satisfies Meta<typeof ProcessNote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
