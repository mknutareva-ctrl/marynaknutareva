import Image from "next/image";
import drawing from "@/assets/contact.webp";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { content, type Locale } from "@/lib/content";

/**
 * Вступ сторінки «Контакти» (`#contact-intro`): підзаголовок, `h1`, текст і квадратний малюнок.
 * До 1024 малюнок над текстом (на 768 половина ширини, по центру), від 1024 текст ліворуч, малюнок праворуч.
 * У коді текст стоїть першим, щоб скрінрідер починав із заголовка.
 */
export function ContactIntro({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contactPage.intro;
  return (
    <IntroAnimation>
      <section id="contact-intro" className="scroll-mt-section px-4 pt-8 md:px-8 lg:px-page-x lg:pt-page-x">
        <div className="mx-auto flex max-w-page flex-col-reverse gap-8 lg:flex-row lg:gap-6">
          <div className="flex flex-1 flex-col items-start gap-6">
            <p data-intro="eyebrow" className="text-caption text-accent uppercase">{text.subtitle}</p>
            <h1 data-intro="title" className="text-heading lg:text-display-sm xl:text-display">{text.title}</h1>
            <p data-intro="item" className="text-lead">{text.text}</p>
          </div>
          <div data-intro="media" data-parallax className="relative aspect-square w-full overflow-hidden rounded-card bg-surface shadow-card md:w-1/2 md:self-center lg:w-1/3 lg:shrink-0 lg:self-start">
            <Image
              src={drawing}
              alt={text.imageAlt}
              fill
              preload
              sizes="(min-width: 1024px) 432px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </IntroAnimation>
  );
}
