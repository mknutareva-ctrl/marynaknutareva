import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { userEvent, within } from "storybook/test";
import { Header } from "./Header";
import { Navigation } from "./Navigation";

const items = [
  { label: "Роботи", href: "/#works" },
  { label: "Послуги", href: "/#services" },
  { label: "Про мене", href: "/about" },
  { label: "Контакти", href: "/contact" },
];

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    // appDirectory потрібен, щоб usePathname працював в історії; pathname задає «поточну сторінку».
    nextjs: { appDirectory: true, navigation: { pathname: "/about" } },
    docs: {
      description: {
        component: `
Навігація сайту: пункти меню. На широкому екрані пункти стоять у ряд, на вузькому меню згортається в кнопку «Меню».

**Параметри**

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | масив \`{ label, href }\` | немає |
| \`label\` | назва навігації для скрінрідерів | «Головне меню» |
| \`menuLabel\` | назва кнопки меню для скрінрідерів | «Меню» |

**Стани пункту**

- Default: текст \`ink\`.
- Hover: підкреслення кольору \`ink\`, заливки немає.
- Focus (Tab): контур 2 px кольору \`ink\` з відступом 2 px, контраст понад 3:1.
- Активний: текст \`accent\` і підкреслення, тож позначка не лише кольором. Пункт має \`aria-current="page"\`.

**Активний пункт** компонент визначає сам: порівнює \`href\` з \`usePathname()\`. Якорі секцій (\`/#works\`) активними не стають, а повторний вибір такого пункту знову прокручує до розділу. Ім'я-логотип у шапці — це \`NavigationHomeLink\` з цього ж файлу: на головній він отримує \`aria-current="page"\` (окремого вигляду в логотипа немає).

**Вузький екран (до 1024 px, у тому числі планшети).** Пункти ховаються за кнопкою з іконкою (патерн disclosure): назва «Меню», \`aria-expanded\`, \`aria-controls\`; іконка (три риски / хрестик) перемикається за \`aria-expanded\`. Закритий список прихований через \`display: none\`, тож Tab у нього не заходить. Enter і пробіл відкривають і закривають меню. Escape закриває й повертає фокус на кнопку. Меню закривається також вибором будь-якого пункту (зокрема поточної сторінки) і зміною адреси. Відкрите меню лежить поверх контенту. Кнопка й пункти мають поле натискання не менше 44×44 px.

**Токени:** кольори \`ink\`, \`accent\`, \`line\`, \`surface-header\` (панель відкритого меню); радіус \`rounded-control\`; текст \`text-nav\`; відступи 8, 12, 16 px (\`px-3 py-3\`, від 1024 \`py-2\`; \`gap-2\`, \`p-4\`). Кнопка меню — компонент Button, варіант \`secondary\`.

**Коли використовувати.** Одна навігація в шапці сайту. Пунктів має бути небагато, щоб вони вміщалися в ряд.

**Як брати в код**

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation
  items={[
    { label: "Роботи", href: "/#works" },
    { label: "Про мене", href: "/about" },
  ]}
/>
\`\`\`
`,
      },
    },
  },
  argTypes: {
    items: { control: false },
    label: { control: "text" },
  },
  args: {
    items,
    label: "Головне меню",
  },
  // Під навігацією лежить контент, щоб було видно, що відкрите меню його перекриває, а не зсуває.
  render: (args) => (
    <div className="flex flex-col gap-4">
      <div className="relative">
        <Navigation {...args} />
      </div>
      <p className="text-body text-ink-muted">
        Контент сторінки під навігацією. Відкрите на вузькому екрані меню накриває його зверху,
        а цей текст лишається на місці.
      </p>
    </div>
  ),
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};

const page = (pathname: string) => ({ nextjs: { appDirectory: true, navigation: { pathname } } });
const narrow = { viewport: { value: "mobile2", isRotated: false } };

/** На `/` активне ім'я-логотип (`aria-current="page"`), у пунктах меню активного немає. Тому тут уся шапка. */
export const ActiveHome: Story = {
  parameters: { ...page("/"), layout: "fullscreen" },
  render: ({ items }) => <Header name="Maryna Knutareva" items={items} />,
};

export const ActiveAbout: Story = { parameters: page("/about") };

export const ActiveContact: Story = { parameters: page("/contact") };

export const MenuClosed: Story = { globals: narrow };

export const MenuOpen: Story = {
  globals: narrow,
  play: async ({ canvasElement }) => {
    // На широкому екрані кнопки немає, тоді відкривати нічого.
    const button = within(canvasElement).queryByRole("button", { name: "Меню" });
    if (button) await userEvent.click(button);
  },
};
