import { content, type Locale } from "@/lib/content";
import { ContactForm } from "./ContactForm";

/**
 * Секція «Форма» сторінки «Контакти» (`#contact-form`): така ж картка зі світінням, як на головній,
 * але лише із заголовком (без підзаголовка й вступу) і тією самою формою `ContactForm`.
 * Від 1024 заголовок зліва, форма справа; нижче заголовок над формою, на 768 картка вужча.
 */
export function ContactFormSection({ locale = "uk" }: { locale?: Locale }) {
  return (
    <section id="contact-form" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div className="relative w-full overflow-hidden rounded-card border border-line bg-surface p-6 md:w-2/3 md:p-8 lg:w-full">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute -top-8 -right-8 size-glow-sm rounded-full bg-glow blur-glow" />
            <div className="absolute -top-8 right-8 size-glow-sm rounded-full bg-glow opacity-50 blur-glow" />
            <div className="absolute -bottom-8 -left-8 size-glow-sm rounded-full bg-glow blur-glow" />
          </div>
          <div className="relative flex flex-col gap-8 lg:flex-row">
            <h2 className="text-heading lg:w-1/3 lg:shrink-0">{content[locale].contact.title}</h2>
            <div className="w-full lg:flex-1">
              <ContactForm locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
