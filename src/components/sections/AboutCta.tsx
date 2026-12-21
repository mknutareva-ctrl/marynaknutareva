import { Button } from "@/components/Button";
import { content, type Locale } from "@/lib/content";

/**
 * Секція «Заклик» (`#about-cta`): картка з кольоровими плямами, як форма на головній, з кнопкою на сторінку «Контакти».
 * Від 1024 заголовок і текст ліворуч, кнопка праворуч; нижче кнопка під текстом (на 375 на всю ширину).
 * Не використовує `Section`, бо той ставить заголовок над вмістом, а тут він у колонці.
 */
export function AboutCta({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.cta;
  return (
    <section id="about-cta" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div data-reveal="item" className="relative overflow-hidden rounded-card border border-line bg-surface p-6 md:p-8">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-8 -right-8 size-glow-sm rounded-full bg-glow blur-glow" />
            <div className="absolute -top-8 right-8 size-glow-sm rounded-full bg-glow opacity-50 blur-glow" />
            <div className="absolute -bottom-8 -left-8 size-glow-sm rounded-full bg-glow blur-glow" />
          </div>
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col items-start gap-2">
              <h2 data-reveal="title" className="text-heading">{text.title}</h2>
              <p data-reveal="item" className="text-body text-ink-muted">{text.text}</p>
            </div>
            <div data-reveal="item" className="grid md:self-start lg:shrink-0 lg:self-center">
              <Button href={text.href} size="lg" className="w-full md:w-auto">
                {text.action}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
