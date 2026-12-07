import type { Locale } from "@/lib/content";
import { AboutBackground } from "./AboutBackground";
import { AboutCta } from "./AboutCta";
import { AboutFacts } from "./AboutFacts";
import { AboutHelp } from "./AboutHelp";
import { AboutIntro } from "./AboutIntro";
import { AboutPrinciples } from "./AboutPrinciples";

/**
 * Сторінка «Про мене» однією мовою: `/about` (UA) і `/en/about` (EN) збираються з тих самих секцій.
 * Опис: `docs/about.md`. Шапка, `<main>` і футер живуть у `src/app/layout.tsx`.
 */
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <>
      <AboutIntro locale={locale} />
      <AboutBackground locale={locale} />
      <AboutPrinciples locale={locale} />
      <AboutHelp locale={locale} />
      <AboutFacts locale={locale} />
      <AboutCta locale={locale} />
    </>
  );
}
