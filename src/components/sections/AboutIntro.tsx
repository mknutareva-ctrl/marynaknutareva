import Image from "next/image";
import portrait from "@/assets/hero-portrait.jpg";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { RoleChip } from "@/components/RoleChip";
import { content, type Locale } from "@/lib/content";

/**
 * Вступ сторінки «Про мене» (`#about-intro`): чіп ролі, `h1`, опис і портрет.
 * До 1024 портрет над текстом (на 768 половина ширини, по центру), від 1024 текст ліворуч, портрет праворуч.
 * У коді текст стоїть першим, щоб скрінрідер починав із заголовка.
 */
export function AboutIntro({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].aboutPage.intro;
  return (
    <IntroAnimation>
      <section id="about-intro" className="scroll-mt-section px-4 pt-8 md:px-8 lg:px-page-x lg:pt-page-x">
        <div className="mx-auto flex max-w-page flex-col-reverse gap-8 lg:flex-row lg:gap-6">
          <div className="flex flex-1 flex-col items-start gap-6">
            <div data-intro="eyebrow">
              <RoleChip>{text.role}</RoleChip>
            </div>
            <h1 data-intro="title" className="text-heading lg:text-display-sm xl:text-display">{text.title}</h1>
            <p data-intro="item" className="text-lead">{text.text}</p>
          </div>
          <div data-intro="media" data-parallax className="relative aspect-portrait w-full overflow-hidden rounded-card bg-surface shadow-card md:w-1/2 md:self-center lg:w-5/12 lg:shrink-0 lg:self-start">
            <Image
              src={portrait}
              alt={content[locale].hero.portraitAlt}
              fill
              priority
              sizes="(min-width: 1024px) 526px, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </IntroAnimation>
  );
}
