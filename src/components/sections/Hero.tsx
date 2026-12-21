import Image from "next/image";
import portrait from "@/assets/hero-portrait.jpg";
import { Button } from "@/components/Button";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { RoleChip } from "@/components/RoleChip";
import { content, type Locale } from "@/lib/content";

/**
 * Перший екран (`#hero`): чіп ролі, заголовок, підзаголовок, дві кнопки й портрет.
 * До 1024 портрет під текстом, від 1024 текст ліворуч, портрет праворуч.
 */
export function Hero({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].hero;
  return (
    <IntroAnimation>
      <section id="hero" className="relative overflow-hidden px-4 md:px-8 lg:px-page-x bg-canvas font-sans text-ink">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-20 size-glow rounded-full bg-glow blur-glow" />
          <div className="absolute bottom-16 left-1/3 size-glow rounded-full bg-glow blur-glow" />
          <div className="absolute top-16 right-0 size-glow rounded-full bg-glow blur-glow" />
        </div>
        <div className="relative mx-auto flex max-w-page flex-col gap-8 py-8 lg:flex-row lg:gap-6 lg:py-page-x">
          <div className="flex flex-1 flex-col gap-16">
            <div className="flex flex-col items-start gap-6">
              <div data-intro="eyebrow">
                <RoleChip>{text.role}</RoleChip>
              </div>
              <h1 data-intro="title" className="text-heading lg:text-display-sm xl:text-display">{text.title}</h1>
            </div>
            <p data-intro="item" className="text-lead">{text.lead}</p>
            <div data-intro="item" className="grid grid-cols-1 gap-4 md:flex md:flex-wrap">
              <Button href="#works" size="lg" className="w-full md:w-auto">
                {text.primaryAction}
              </Button>
              <Button href="#contact" variant="secondary" size="lg" className="w-full md:w-auto">
                {text.secondaryAction}
              </Button>
            </div>
          </div>
          <div data-intro="media" data-parallax className="relative aspect-portrait w-full overflow-hidden rounded-card bg-surface shadow-card lg:w-5/12 lg:shrink-0 lg:self-start">
            <Image
              src={portrait}
              alt={text.portraitAlt}
              fill
              priority
              sizes="(min-width: 1024px) 526px, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>
    </IntroAnimation>
  );
}
