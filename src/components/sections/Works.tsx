import { Button } from "@/components/Button";
import { CardsReveal } from "@/components/motion/CardsReveal";
import { content, type Locale } from "@/lib/content";
import { getWorks } from "@/lib/work";
import { Section } from "./Section";
import { WorkGrid } from "./WorkGrid";

/**
 * Секція «Роботи» на головній (`#works`): перші три опубліковані кейси за порядком із Keystatic
 * і посилання на всі роботи. Без жодного кейсу показує короткий рядок замість карток.
 */
export async function Works({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].work;
  const works = (await getWorks(locale)).slice(0, 3);
  return (
    <Section id="works" title={content[locale].works.title}>
      {works.length > 0 ? (
        <>
          <CardsReveal>
            <WorkGrid works={works} locale={locale} reveal />
          </CardsReveal>
          <div>
            <Button href={locale === "en" ? "/en/work" : "/work"} variant="link">
              {text.all}
            </Button>
          </div>
        </>
      ) : (
        <p className="text-body text-ink-muted">{text.empty}</p>
      )}
    </Section>
  );
}
