import { WorkCard } from "@/components/WorkCard";
import type { Locale } from "@/lib/content";
import type { Work } from "@/lib/work";

/** Сітка карток робіт: одна колонка, від 1024 три в ряд. Спільна для головної, `/work` і «Інших робіт». */
export function WorkGrid({
  works,
  locale,
  headingLevel,
  reveal = false,
}: {
  works: Work[];
  locale: Locale;
  headingLevel?: "h2" | "h3";
  /** Позначає картки для послідовної появи (`motion/CardsReveal`). */
  reveal?: boolean;
}) {
  const base = locale === "en" ? "/en/work" : "/work";
  return (
    <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {works.map((work) => (
        <li key={work.slug} data-intro={reveal ? "card" : undefined} className="grid">
          <WorkCard
            brand={work.title}
            status={work.status}
            role={work.role}
            year={work.year}
            tags={work.tags}
            description={work.summary}
            href={`${base}/${work.slug}`}
            image={work.cover}
            imageAlt={work.coverAlt}
            headingLevel={headingLevel}
          />
        </li>
      ))}
    </ul>
  );
}
