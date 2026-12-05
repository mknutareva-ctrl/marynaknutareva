import { Header } from "@/components/Header";
import { content, type Locale } from "@/lib/content";
import { About } from "./About";
import { Contact } from "./Contact";
import { Footer } from "./Footer";
import { Hero } from "./Hero";
import { Services } from "./Services";
import { Works } from "./Works";

/** Головна сторінка однією мовою: `/` (UA) і `/en` (EN) збираються з тих самих секцій. */
export function HomePage({ locale }: { locale: Locale }) {
  return (
    <div lang={locale === "en" ? "en" : undefined}>
      <Header
        name="Maryna Knutareva"
        items={content[locale].navItems}
        language={locale === "en" ? "EN" : "UA"}
      />
      <main className="flex flex-col gap-section bg-canvas font-sans text-ink">
        <Hero locale={locale} />
        <Works locale={locale} />
        <Services locale={locale} />
        <About locale={locale} />
        <Contact locale={locale} />
      </main>
      <Footer locale={locale} />
    </div>
  );
}
