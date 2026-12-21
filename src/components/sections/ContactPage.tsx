import { ScrollReveal } from "@/components/motion/ScrollReveal";
import type { Locale } from "@/lib/content";
import { ContactChannels } from "./ContactChannels";
import { ContactFormSection } from "./ContactFormSection";
import { ContactGuide } from "./ContactGuide";
import { ContactIntro } from "./ContactIntro";
import { ContactNext } from "./ContactNext";
import { GlowBackground } from "./GlowBackground";

/**
 * Сторінка «Контакти» однією мовою: `/contact` (UA) і `/en/contact` (EN) збираються з тих самих секцій.
 * На фоні декоративні кола світіння (`GlowBackground`).
 * Опис: `docs/contact.md`. Шапка, `<main>` і футер живуть у `src/app/RootDocument.tsx`.
 */
export function ContactPage({ locale }: { locale: Locale }) {
  return (
    <ScrollReveal>
      <GlowBackground>
        <ContactIntro locale={locale} />
        <ContactChannels locale={locale} />
        <ContactGuide locale={locale} />
        <ContactFormSection locale={locale} />
        <ContactNext locale={locale} />
      </GlowBackground>
    </ScrollReveal>
  );
}
