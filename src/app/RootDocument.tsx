import type { ReactNode } from "react";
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
    <html lang={lang} className={manrope.variable}>
      <body>
        <SiteShell>{children}</SiteShell>
        <PreviewBanner locale={lang} />
      </body>
    </html>
  );
}
