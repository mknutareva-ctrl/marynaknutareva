import Image from "next/image";
import luna from "@/assets/facts-luna.webp";
import { content, type Locale } from "@/lib/content";

/**
 * Секція «Трохи про мене» (`#about-facts`): малюнок і список фактів.
 * До 1024 фото над текстом (на 768 половина ширини, по центру), від 1024 фото ліворуч, заголовок і факти праворуч.
 * Не використовує `Section`, бо заголовок тут стоїть у колонці.
 */
export function AboutFacts({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.facts;
  return (
    <section id="about-facts" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8 lg:flex-row">
        <div data-reveal="media" data-parallax className="relative aspect-square w-full overflow-hidden rounded-card bg-surface shadow-card md:w-1/2 md:self-center lg:w-5/12 lg:shrink-0 lg:self-start">
          <Image
            src={luna}
            alt={text.imageAlt}
            fill
            sizes="(min-width: 1024px) 540px, (min-width: 768px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-1 flex-col gap-8">
          <div className="flex flex-col items-start gap-2">
            <p data-reveal="item" className="text-caption text-accent uppercase">{text.subtitle}</p>
            <h2 data-reveal="title" className="text-heading">{text.title}</h2>
          </div>
          <ul className="flex flex-col gap-4">
            {text.items.map((fact) => (
              <li key={fact} data-reveal="item" className="flex items-start gap-3 text-body">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
