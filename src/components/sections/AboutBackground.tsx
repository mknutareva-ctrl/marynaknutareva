import { content, type Locale } from "@/lib/content";
import { Section } from "./Section";

/** Секція «Досвід» (`#about-background`): речення й три картки (одна колонка, від 1024 в ряд). */
export function AboutBackground({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.background;
  return (
    <Section id="about-background" title={text.title} subtitle={text.subtitle}>
      <p data-reveal="item" className="text-body">{text.intro}</p>
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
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
