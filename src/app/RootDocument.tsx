import type { ReactNode } from "react";
import { introGateScript } from "@/components/motion/intro-gate";
import { PreviewBanner } from "@/components/sections/PreviewBanner";
import { SiteShell } from "@/components/sections/SiteShell";
import { manrope } from "./fonts";
import "./globals.css";

/**
 * Спільний документ для кореневих layout: `(uk)/layout.tsx`, `en/layout.tsx` і `global-not-found.tsx`.
 * Layout окремі, щоб `<html lang>` був правильним уже в HTML із сервера.
 */
export function RootDocument({ lang, children }: { lang: "uk" | "en"; children: ReactNode }) {
  return (
    // Атрибути на <html> ставить скрипт до гідратації, тому попередження про різницю тут зайве.
    <html lang={lang} className={manrope.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introGateScript }} />
      </head>
      <body>
        <SiteShell>{children}</SiteShell>
        <PreviewBanner locale={lang} />
      </body>
    </html>
  );
}
