import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import research from "@/assets/service-research.webp";
import { ServiceCard } from "./ServiceCard";

const meta = {
  title: "Components/ServiceCard",
  component: ServiceCard,
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component: `
Картка послуги: ілюстрація, назва й короткий опис. Не клікабельна, станів hover і focus немає.

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`image\` | ілюстрація, імпортована з \`src/assets\` | немає |
| \`imageAlt\` | опис ілюстрації для скрінрідерів | порожній (декоративна) |
| \`title\` | назва послуги | немає |
| \`description\` | що входить у послугу, одне-два речення | немає |

**Вигляд:** заливка \`surface\`, межа \`line\`, відступ усередині 24 px, від 768 32 px. Ілюстрація: квадрат (\`aspect-square\`) на фоні \`canvas\` із радіусом \`rounded-control\` і тінню \`shadow-card\`, поля навколо малюнка обрізано. До 768 картка вертикальна: малюнок завширшки в пів картки угорі, під ним назва \`ink\` й опис \`ink-muted\`. Від 768 малюнок завширшки в третину картки стоїть ліворуч, а текст праворуч. Картка розтягується на всю висоту клітинки сітки. У верхньому правому куті два розмиті кольорові кола \`glow\` (друге напівпрозоре), обрізані краєм картки, суто декоративні.

**Токени:** кольори \`surface\`, \`line\`, \`canvas\` (фон ілюстрації), \`ink\`, \`ink-muted\`, \`glow\` (плями); радіуси \`rounded-card\`, \`rounded-control\`; тінь \`shadow-card\` (як у портрета в hero); пропорція \`aspect-square\` (стандартна Tailwind, не з \`@theme\`); текст \`text-title\`, \`text-body\`; \`size-glow-sm\`, \`blur-glow\`; відступи 12, 16, 24, 32 px (\`p-6\`, \`md:p-8\`, \`gap-4\`, \`gap-3\`).

**Як брати в код.** Ілюстрацію клади в \`src/assets\` і імпортуй, не з \`public\`.

**Коли використовувати.** Для списку послуг, по одній картці на послугу. Для переходу на іншу сторінку бери \`WorkCard\` чи \`Button\`, а не цю картку.

\`\`\`tsx
import design from "@/assets/service-design.webp";
import { ServiceCard } from "@/components/ServiceCard";

<ServiceCard image={design} title="Дизайн" description="Створюю UI-макети у Figma." />
\`\`\`
`,
      },
    },
  },
  argTypes: {
    image: { control: false },
    imageAlt: { control: "text" },
    title: { control: "text" },
    description: { control: "text" },
  },
  args: {
    image: research,
    imageAlt: "",
    title: "Дослідження",
    description:
      "Аналізую конкурентів, якщо вони є і це потрібно для проєкту. CJM складаю за потреби, не в кожному проєкті.",
  },
} satisfies Meta<typeof ServiceCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
