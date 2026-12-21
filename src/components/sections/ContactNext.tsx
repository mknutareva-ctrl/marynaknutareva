import { content, type Locale } from "@/lib/content";

/**
 * Секція «Що буде далі» (`#contact-next`): заголовок і текст, від 1024 у дві колонки.
 * Не використовує `Section`, бо заголовок тут стоїть у колонці.
 */
export function ContactNext({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contactPage.next;
  return (
    <section id="contact-next" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto flex max-w-page flex-col gap-8 lg:flex-row">
        <h2 data-reveal="title" className="text-heading lg:w-1/3 lg:shrink-0">{text.title}</h2>
        <p data-reveal="item" className="flex-1 text-body">{text.text}</p>
      </div>
    </section>
  );
}
