import { content, type Locale } from "@/lib/content";

/**
 * Секція «Що написати в першому повідомленні» (`#contact-guide`): заголовок, вступ і маркований список.
 * Від 1024 заголовок ліворуч, вступ і список праворуч.
 * Не використовує `Section`, бо заголовок тут стоїть у колонці.
 */
export function ContactGuide({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contactPage.guide;
  return (
    <section id="contact-guide" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8 lg:flex-row">
        <h2 data-reveal="title" className="text-heading lg:w-1/3 lg:shrink-0">{text.title}</h2>
        <div className="flex flex-1 flex-col gap-4">
          <p data-reveal="item" className="text-body">{text.intro}</p>
          <ul className="flex flex-col gap-4">
            {text.items.map((item) => (
              <li key={item} data-reveal="item" className="flex items-start gap-3 text-body">
                <span aria-hidden="true" className="mt-2 size-2 shrink-0 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
