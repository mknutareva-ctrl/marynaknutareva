import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import figma from "@/assets/icon-figma.svg";
import affinity from "@/assets/icon-affinity.svg";
import claudeCode from "@/assets/icon-claude-code.svg";
import { ToolChip } from "./ToolChip";

const meta = {
  title: "Components/ToolChip",
  component: ToolChip,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Чип інструмента в секції «Мої інструменти» на сторінці «Про мене»: іконка й назва («Figma», «Affinity», «Claude Code»). Лише підпис, не клікається.

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`icon\` | імпортований SVG із \`src/assets\` | обов'язковий |
| \`children\` | назва інструмента | обов'язковий |

**Вигляд:** заливка \`surface\`, іконка 16 px (декоративна, \`alt=""\`), текст \`ink\`. Назву видно поруч, тож іконка не потребує опису.

**Токени:** кольори \`surface\`, \`ink\`; радіус \`rounded-control\`; текст \`text-caption\`; тінь \`shadow-chip\`; відступи 8 і 16 px (\`px-4 py-2\`, \`gap-2\`).

**Коли використовувати.** Перелік інструментів списком (\`<ul>\` із \`<li>\`), кілька чипів у рядок із відступом 8 px.

**Як брати в код**

\`\`\`tsx
import figma from "@/assets/icon-figma.svg";
import { ToolChip } from "@/components/ToolChip";

<ToolChip icon={figma}>Figma</ToolChip>
\`\`\`
`,
      },
    },
  },
  args: { icon: figma, children: "Figma" },
  argTypes: { children: { control: "text" }, icon: { control: false } },
} satisfies Meta<typeof ToolChip>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

export const AllTools: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <ToolChip icon={figma}>Figma</ToolChip>
      <ToolChip icon={affinity}>Affinity</ToolChip>
      <ToolChip icon={claudeCode}>Claude Code</ToolChip>
    </div>
  ),
};
