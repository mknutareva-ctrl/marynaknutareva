import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Locale } from "@/lib/content";
import { AboutBackground } from "./AboutBackground";
import { AboutCta } from "./AboutCta";
import { AboutFacts } from "./AboutFacts";
import { AboutIntro } from "./AboutIntro";
import { AboutPrinciples } from "./AboutPrinciples";
import { AboutTools } from "./AboutTools";
import { GlowBackground } from "./GlowBackground";

/**
 * Сторінка «Про мене» однією мовою: `/about` (UA) і `/en/about` (EN) збираються з тих самих секцій.
 * На фоні декоративні кола світіння, як у hero на головній; секції лежать поверх них.
 * Опис: `docs/about.md`. Шапка, `<main>` і футер живуть у `src/app/RootDocument.tsx`.
 */
export function AboutPage({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <GlowBackground>
        <AboutIntro locale={locale} />
        <AboutBackground locale={locale} />
        <AboutTools locale={locale} />
        <AboutPrinciples locale={locale} />
        <AboutFacts locale={locale} />
        <AboutCta locale={locale} />
      </GlowBackground>
    </ScrollReveal>
  );
}
