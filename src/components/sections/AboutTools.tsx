import affinity from "@/assets/icon-affinity.svg";
import claudeCode from "@/assets/icon-claude-code.svg";
import figma from "@/assets/icon-figma.svg";
import { ToolChip } from "@/components/ToolChip";
import { content, type Locale } from "@/lib/content";
import { Section } from "./Section";

/** Інструменти: назви однакові в обох мовах. */
const tools = [
  { name: "Figma", icon: figma },
  { name: "Affinity", icon: affinity },
  { name: "Claude Code", icon: claudeCode },
];

/** Секція «Мої інструменти» (`#about-tools`): чипи з іконками й назвами в рядок, що переноситься. */
export function AboutTools({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.tools;
  return (
    <Section id="about-tools" title={text.title} subtitle={text.subtitle}>
      <ul className="flex flex-wrap gap-3">
        {tools.map((tool) => (
          <li key={tool.name} data-reveal="item">
            <ToolChip icon={tool.icon}>{tool.name}</ToolChip>
          </li>
        ))}
      </ul>
    </Section>
  );
}
