import { ScrollReveal } from "@/components/motion/ScrollReveal";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { content, type Locale } from "@/lib/content";
import { getCase, isPreviewImage } from "@/lib/preview";
import { getWorks } from "@/lib/work";
import { CaseBody } from "./CaseBody";
import { Section } from "./Section";
import { WorkGrid } from "./WorkGrid";

/**
 * Сторінка одного кейсу: `/work/[slug]` і `/en/work/[slug]`. Назва з описом, обкладинка на всю
 * ширину, далі текст із картинками й праворуч картка з роллю, роком, тегами й посиланням на проєкт (до 1024 картка перед текстом, від 1024 вона «липне» під шапкою, поки гортається текст) й унизу «Інші роботи». Чернетка чи неіснуюча адреса — 404 (чернетку видно лише в превʼю).
 */
export async function CasePage({ slug, locale }: { slug: string; locale: Locale }) {
  const work = await getCase(slug, locale);
  if (!work) notFound();

  const text = content[locale].work;
  const others = (await getWorks(locale)).filter((item) => item.slug !== slug).slice(0, 3);
  const facts = [
    { label: text.role, value: work.role },
    { label: text.year, value: String(work.year) },
    { label: text.duration, value: work.duration },
  ].filter((fact) => fact.value);

  return (
    <ScrollReveal key={slug}>
      <IntroAnimation key={slug}>
        <article className="px-4 pt-8 md:px-8 lg:px-page-x lg:pt-page-x">
          <div className="mx-auto flex max-w-page flex-col gap-8">
            <header className="flex flex-col items-start gap-4 lg:w-2/3">
              <div data-intro="eyebrow" className="flex flex-col items-start gap-4">
                <Button href={locale === "en" ? "/en/work" : "/work"} variant="link">
                  {text.back}
                </Button>
                <span className="rounded-full bg-line px-3 py-2 text-caption">{work.status}</span>
              </div>
              <h1 data-intro="title" className="text-heading wrap-break-word lg:text-display-sm">{work.title}</h1>
              <p data-intro="item" className="text-lead">{work.summary}</p>
            </header>
            <div data-intro="media" data-parallax className="overflow-hidden rounded-card">
              <Image
                src={work.cover.src}
                width={work.cover.width}
                height={work.cover.height}
                alt={work.coverAlt}
                priority
                unoptimized={isPreviewImage(work.cover.src)}
                sizes="(min-width: 1440px) 1296px, 100vw"
                className="h-auto w-full"
              />
            </div>
            {/* До 1024 картка стоїть перед текстом, від 1024 праворуч від нього. */}
            <div className="flex flex-col gap-8 lg:flex-row lg:items-start">
              <div data-reveal="item" className="flex flex-col gap-4 rounded-card border border-line bg-surface p-6 lg:sticky lg:top-section lg:w-1/3 lg:shrink-0">
              <dl className="flex flex-col gap-4">
                {facts.map((fact, index) => (
                  <div key={fact.label} data-reveal="item" className="flex flex-col gap-2">
                    {index > 0 && <span aria-hidden="true" data-reveal="line" className="mb-2 h-px bg-line" />}
                    <dt className="text-caption text-ink-muted uppercase">{fact.label}</dt>
                    <dd className="text-body">{fact.value}</dd>
                  </div>
                ))}
                {work.tags.length > 0 && (
                  <div data-reveal="item" className="flex flex-col gap-2">
                    {facts.length > 0 && <span aria-hidden="true" data-reveal="line" className="mb-2 h-px bg-line" />}
                    <dt className="text-caption text-ink-muted uppercase">{text.tags}</dt>
                    <dd>
                      <ul className="flex flex-wrap gap-2">
                        {work.tags.map((tag) => (
                          <li key={tag} className="rounded-full border border-line px-3 py-2 text-caption text-ink-muted">
                            {tag}
                          </li>
                        ))}
                      </ul>
                    </dd>
                  </div>
                )}
              </dl>
                {work.link && (
                  <div data-reveal="item" className="flex flex-col gap-4">
                    {(facts.length > 0 || work.tags.length > 0) && <span aria-hidden="true" data-reveal="line" className="h-px bg-line" />}
                    <Button href={work.link} variant="secondary" newTab>
                      {text.liveLink}
                    </Button>
                  </div>
                )}
              </div>
              <div className="min-w-0 lg:order-first lg:flex-1">
                <CaseBody body={work.body} imageLabels={{ zoom: text.zoomImage, close: text.closeImage }} />
              </div>
            </div>
          </div>
        </article>
      </IntroAnimation>
      {others.length > 0 && (
        <Section id="other-works" title={text.other}>
          <WorkGrid works={others} locale={locale} />
        </Section>
      )}
    </ScrollReveal>
  );
}
