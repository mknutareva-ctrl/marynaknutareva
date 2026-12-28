import Image from "next/image";
import luna from "@/assets/facts-luna.webp";
import { Button } from "@/components/Button";
import { IntroAnimation } from "@/components/motion/IntroAnimation";
import { content, type Locale } from "@/lib/content";

/**
 * Вміст сторінки 404: велике «404», де замість нуля круглий малюнок Луни, під ним речення,
 * що сторінки немає, і посилання на головну та список робіт. Усе по центру.
 * Спільний для `global-not-found.tsx`, `(uk)/not-found.tsx` і `en/not-found.tsx`.
 */
export function NotFoundMessage({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].notFound;
  const prefix = locale === "en" ? "/en" : "";
  return (
    <IntroAnimation>
      <section className="relative overflow-hidden px-4 md:px-8 lg:px-page-x">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-16 -left-20 size-glow rounded-full bg-glow blur-glow" />
          <div className="absolute top-16 right-0 size-glow rounded-full bg-glow blur-glow" />
        </div>
        <div className="relative mx-auto flex max-w-page flex-col items-center gap-8 py-section text-center">
          <div data-intro="eyebrow" className="flex items-center justify-center gap-2 md:gap-4">
            <span className="sr-only">404</span>
            <span aria-hidden="true" className="text-giant text-accent">4</span>
            <div className="relative size-digit shrink-0 overflow-hidden rounded-full bg-surface shadow-card">
              <Image
                src={luna}
                alt={text.imageAlt}
                fill
                priority
                sizes="(min-width: 768px) 208px, 30vw"
                className="scale-150 object-cover"
              />
            </div>
            <span aria-hidden="true" className="text-giant text-accent">4</span>
          </div>
          <h1 data-intro="title" className="text-lead">{text.title}</h1>
          <div data-intro="item" className="grid w-full grid-cols-1 gap-4 md:flex md:flex-wrap md:justify-center">
            <Button href={prefix || "/"} size="lg" className="w-full md:w-auto">
              {text.home}
            </Button>
            <Button href={`${prefix}/work`} variant="secondary" size="lg" className="w-full md:w-auto">
              {text.works}
            </Button>
          </div>
        </div>
      </section>
    </IntroAnimation>
  );
}
