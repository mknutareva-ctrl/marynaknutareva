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
          <div key={position} className={`absolute size-glow rounded-full bg-glow blur-glow ${position}`} />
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
