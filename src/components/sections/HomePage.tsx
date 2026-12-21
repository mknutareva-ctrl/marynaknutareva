import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Locale } from "@/lib/content";
import { About } from "./About";
import { Contact } from "./Contact";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { Works } from "./Works";

/**
 * Головна сторінка однією мовою: `/` (UA) і `/en` (EN) збираються з тих самих секцій.
 * Шапка, `<main>` і футер живуть у `src/app/RootDocument.tsx` (`SiteShell`), тут лише секції.
 */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <Hero locale={locale} />
      <Works locale={locale} />
      <Services locale={locale} />
      <About locale={locale} />
      <Contact locale={locale} />
    </ScrollReveal>
  );
}
