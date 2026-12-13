import Image from "next/image";
import { notFound } from "next/navigation";
import { Button } from "@/components/Button";
import { content, type Locale } from "@/lib/content";
import { getWork, getWorks } from "@/lib/work";
import { CaseBody } from "./CaseBody";
import { Section } from "./Section";
import { WorkGrid } from "./WorkGrid";

/**
 * Сторінка одного кейсу: `/work/[slug]` і `/en/work/[slug]`. Назва, роль, рік, обкладинка,
 * текст із картинками й унизу «Інші роботи». Чернетка чи неіснуюча адреса — 404.
 */
export async function CasePage({ slug, locale }: { slug: string; locale: Locale }) {
  const work = await getWork(slug, locale);
  if (!work) notFound();

  const text = content[locale].work;
  const others = (await getWorks(locale)).filter((item) => item.slug !== slug).slice(0, 3);
  const facts = [
    { label: text.role, value: work.role },
    { label: text.year, value: String(work.year) },
    { label: text.duration, value: work.duration },
  ].filter((fact) => fact.value);

  return (
    <>
      <article className="px-4 pt-8 md:px-8 lg:px-page-x lg:pt-page-x">
        <div className="mx-auto flex max-w-page flex-col gap-8">
          <div className="flex w-full flex-col gap-8 lg:mx-auto lg:w-2/3">
            <header className="flex flex-col items-start gap-4">
              <Button href={locale === "en" ? "/en/work" : "/work"} variant="link">
                {text.back}
              </Button>
              <span className="rounded-full bg-line px-3 py-2 text-caption">{work.status}</span>
              <h1 className="text-heading wrap-break-word lg:text-display-sm">{work.title}</h1>
              <p className="text-lead">{work.summary}</p>
              <dl className="flex flex-wrap gap-6">
                {facts.map((fact) => (
                  <div key={fact.label} className="flex flex-col gap-2">
                    <dt className="text-caption text-ink-muted uppercase">{fact.label}</dt>
                    <dd className="text-body">{fact.value}</dd>
                  </div>
                ))}
              </dl>
              {work.tags.length > 0 && (
                <ul className="flex flex-wrap gap-2">
                  {work.tags.map((tag) => (
                    <li key={tag} className="rounded-full border border-line px-3 py-2 text-caption text-ink-muted">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
              {work.link && (
                <Button href={work.link} variant="secondary" newTab>
                  {text.liveLink}
                </Button>
              )}
            </header>
            <Image
              src={work.cover.src}
              width={work.cover.width}
              height={work.cover.height}
              alt={work.coverAlt}
              priority
              sizes="(min-width: 1024px) 864px, 100vw"
              className="mx-auto h-auto max-w-full rounded-card"
            />
            <CaseBody body={work.body} />
          </div>
        </div>
      </article>
      {others.length > 0 && (
        <Section id="other-works" title={text.other}>
          <WorkGrid works={others} locale={locale} />
        </Section>
      )}
    </>
  );
}
