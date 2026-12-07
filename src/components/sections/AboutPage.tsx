import type { Locale } from "@/lib/content";
import { AboutBackground } from "./AboutBackground";
import { AboutCta } from "./AboutCta";
import { AboutFacts } from "./AboutFacts";
import { AboutHelp } from "./AboutHelp";
import { AboutIntro } from "./AboutIntro";
import { AboutPrinciples } from "./AboutPrinciples";

// Місця кіл світіння: розкидані по висоті сторінки, але сталі (однакові на сервері й у браузері).
const glows = [
  "-top-16 -left-20",
  "top-16 right-0",
  "top-1/4 left-1/3",
  "top-1/3 -left-20",
  "top-1/2 right-0",
  "top-2/3 left-1/3",
  "top-3/4 -left-20",
  "bottom-16 right-0",
  // До 1024 сторінка значно довша, тому там ще шість кіл між основними.
  "top-1/12 right-0 lg:hidden",
  "top-1/6 -left-20 lg:hidden",
  "top-5/12 -left-20 lg:hidden",
  "top-7/12 right-0 lg:hidden",
  "top-5/6 right-0 lg:hidden",
  "top-11/12 -left-20 lg:hidden",
];

/**
 * Сторінка «Про мене» однією мовою: `/about` (UA) і `/en/about` (EN) збираються з тих самих секцій.
 * На фоні декоративні кола світіння, як у hero на головній; секції лежать поверх них.
 * Опис: `docs/about.md`. Шапка, `<main>` і футер живуть у `src/app/layout.tsx`.
 */
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {glows.map((position) => (
          <div key={position} className={`absolute aspect-square w-3/4 rounded-full bg-glow blur-glow-wide md:w-1/2 lg:size-glow lg:blur-glow ${position}`} />
        ))}
      </div>
      <div className="relative flex flex-col gap-section">
        <AboutIntro locale={locale} />
        <AboutBackground locale={locale} />
        <AboutPrinciples locale={locale} />
        <AboutHelp locale={locale} />
        <AboutFacts locale={locale} />
        <AboutCta locale={locale} />
      </div>
    </div>
  );
}
