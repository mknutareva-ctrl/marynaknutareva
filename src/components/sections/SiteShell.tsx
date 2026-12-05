"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { Header } from "@/components/Header";
import { content, type Locale } from "@/lib/content";
import { Footer } from "./Footer";

/**
 * Спільна оболонка всіх сторінок: шапка, `<main>` зі сторінкою й футер.
 * Підключається лише в `src/app/layout.tsx`. Мову (UA / EN) бере зі шляху: `/en` і `/en/...` це EN.
 * `display: contents` не створює рамки, тож шапка лишається липкою відносно всієї сторінки.
 */
export function SiteShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const locale: Locale = pathname === "/en" || pathname.startsWith("/en/") ? "en" : "uk";

  return (
    <div lang={locale === "en" ? "en" : undefined} className="contents">
      <Header
        name="Maryna Knutareva"
        items={content[locale].navItems}
        language={locale === "en" ? "EN" : "UA"}
      />
      <main className="flex flex-col gap-section bg-canvas font-sans text-ink">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
