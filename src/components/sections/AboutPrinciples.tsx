import { content, type Locale } from "@/lib/content";
import { Section } from "./Section";

/** Секція «Принципи» (`#about-principles`): речення й чотири картки (одна колонка, від 768 сітка 2×2). */
export function AboutPrinciples({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.principles;
  return (
    <Section id="about-principles" title={text.title} subtitle={text.subtitle}>
      <p data-reveal="item" className="text-body">{text.intro}</p>
      <ul className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {text.items.map((item) => (
          <li key={item.title} data-reveal="item" className="flex flex-col gap-3 rounded-card border border-line bg-surface p-6 md:p-8">
            <h3 className="text-title">{item.title}</h3>
            <p className="text-body text-ink-muted">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
