import { ContactForm } from "./ContactForm";

/**
 * Секція «Форма» (`#contact`): заголовок і форма заявки.
 * Від 1024 заголовок зліва, форма справа; нижче заголовок над формою, на 768 форма вужча.
 * Не використовує `Section`, бо той ставить заголовок над вмістом, а тут він у колонці.
 */
export function Contact() {
  return (
    <section id="contact" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div className="flex flex-col gap-8 lg:flex-row lg:gap-8">
          <h2 className="text-heading lg:w-1/3 lg:shrink-0">Напишіть мені</h2>
          <div className="w-full md:w-2/3 lg:w-auto lg:flex-1">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
