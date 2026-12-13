import type { Metadata } from "next";
import KeystaticApp from "./keystatic/KeystaticApp";

export const metadata: Metadata = {
  title: "Admin",
  robots: { index: false, follow: false },
};

/**
 * Кореневий layout адмінки: без `globals.css`, шапки, футера й фону сайту.
 * Keystatic малює весь інтерфейс сам і займає весь екран. `children` порожні,
 * але мають рендеритися, інакше Next у dev скаржиться на пропущений сегмент.
 */
export default function AdminLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <KeystaticApp />
        {children}
      </body>
    </html>
  );
}
