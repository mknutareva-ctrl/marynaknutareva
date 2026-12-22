"use client";

import { usePathname } from "next/navigation";
import { ViewTransition, type ReactNode } from "react";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { Header } from "@/components/Header";
import { content, type Locale } from "@/lib/content";
import { Footer } from "./Footer";

// Сторінки, які є обома мовами (шлях без `/en`). З інших адрес (наприклад, 404) перемикач веде на головну.
const translatedPages = ["/", "/work", "/about", "/contact"];

/**
 * Спільна оболонка всіх сторінок: шапка, `<main>` зі сторінкою й футер.
 * Підключається лише в `src/app/RootDocument.tsx`. Мову (UA / EN) бере зі шляху: `/en` і `/en/...` це EN.
 * `display: contents` не створює рамки, тож шапка лишається липкою відносно всієї сторінки.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "uk";
  const path = locale === "en" ? pathname.slice("/en".length) || "/" : pathname;
  const page = translatedPages.includes(path) || path.startsWith("/work/") ? path : "/";
  const languageHrefs = { UA: page, EN: page === "/" ? "/en" : `/en${page}` };

  return (
    <div lang={locale === "en" ? "en" : undefined} className="contents">
      <Header
        name="Maryna Knutareva"
        items={content[locale].navItems}
        language={locale === "en" ? "EN" : "UA"}
        languageHrefs={languageHrefs}
      />
      <main className="flex flex-col gap-section bg-canvas font-sans text-ink">
        <ViewTransition default="page-fade">{children}</ViewTransition>
      </main>
      <ScrollReveal>
        <Footer locale={locale} />
      </ScrollReveal>
    </div>
  );
}
