import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { content, type Locale } from "@/lib/content";
import { getWorks } from "@/lib/work";
import { WorkGrid } from "./WorkGrid";

/** Сторінка списку робіт: `/work` (UA) і `/en/work` (EN). Лише опубліковані кейси за порядком. */
export async function WorkPage({ locale }: { locale: Locale }) {
  const works = await getWorks(locale);
  return (
    <ScrollReveal>
      <IntroAnimation>
        <section className="px-4 pt-8 md:px-8 lg:px-page-x lg:pt-page-x">
          <div className="mx-auto flex max-w-page flex-col gap-8">
            <h1 data-intro="title" className="text-heading lg:text-display-sm xl:text-display">{content[locale].works.title}</h1>
            {works.length > 0 ? (
              <WorkGrid works={works} locale={locale} headingLevel="h2" />
            ) : (
              <p data-intro="item" className="text-body text-ink-muted">{content[locale].work.empty}</p>
            )}
          </div>
        </section>
      </IntroAnimation>
    </ScrollReveal>
  );
}
