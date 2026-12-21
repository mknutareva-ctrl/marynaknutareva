import { Button } from "@/components/Button";
import { content, type Locale } from "@/lib/content";
import { ContactForm } from "./ContactForm";

/**
 * Секція «Форма» (`#contact`): картка з кольоровими плямами, у ній заголовок і форма заявки,
 * під формою рядок із посиланням на сторінку «Контакти».
 * Від 1024 заголовок зліва, форма справа; нижче заголовок над формою, на 768 картка вужча.
 * Не використовує `Section`, бо той ставить заголовок над вмістом, а тут він у колонці.
 */
export function Contact({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contact;
  return (
    <section id="contact" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div data-reveal="item" className="relative w-full overflow-hidden rounded-card border border-line bg-surface p-6 md:w-2/3 md:p-8 lg:w-full">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-8 -right-8 size-glow-sm rounded-full bg-glow blur-glow" />
            <div className="absolute -top-8 right-8 size-glow-sm rounded-full bg-glow opacity-50 blur-glow" />
            <div className="absolute -bottom-8 -left-8 size-glow-sm rounded-full bg-glow blur-glow" />
          </div>
          <div className="relative flex flex-col gap-8 lg:flex-row">
            <div className="flex flex-col items-start gap-2 lg:w-1/3 lg:shrink-0">
              <p data-reveal="item" className="text-caption text-accent uppercase">{text.subtitle}</p>
              <h2 data-reveal="title" className="text-heading">{text.title}</h2>
              <p data-reveal="item" className="text-body text-ink-muted">{text.intro}</p>
            </div>
            <div data-reveal="item" className="flex w-full flex-col gap-6 lg:flex-1">
              <ContactForm locale={locale} />
              <p data-reveal="item" className="text-body text-ink-muted">
                {text.more.before}
                <span className="whitespace-nowrap">
                  {text.more.prefix}
                  <Button href={text.more.href} variant="link">
                    {text.more.link}
                  </Button>
                  {text.more.suffix}
                </span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
