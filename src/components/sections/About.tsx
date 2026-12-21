import { Button } from "@/components/Button";
import { content, type Locale } from "@/lib/content";

/**
 * Секція «Про мене» (`#about`): підзаголовок із заголовком і текст без картки, прямо на фоні сторінки.
 * Від 1024 заголовок зліва, текст справа; нижче заголовок, під ним текст.
 * Не використовує `Section`, бо той ставить заголовок над вмістом, а тут він у колонці.
 */
export function About({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].about;
  return (
    <section id="about" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:gap-8">
          <div className="flex flex-col items-start gap-2 lg:w-1/3 lg:shrink-0">
            <p data-reveal="item" className="text-caption text-accent uppercase">{text.subtitle}</p>
            <h2 data-reveal="title" className="text-heading">{text.title}</h2>
          </div>
          <div className="flex flex-col items-start gap-6 lg:flex-1">
            <p data-reveal="item" className="text-body">{text.text}</p>
            <div data-reveal="item">
              <Button href={locale === "en" ? "/en/about" : "/about"} variant="link">
                {text.link}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
