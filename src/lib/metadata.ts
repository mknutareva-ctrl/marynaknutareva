import type { Metadata } from "next";
import { content, type Locale } from "./content";

/** Адреса живого сайту: від неї Next будує повні адреси картинок для шерингу. */
export const siteUrl = "https://marynaknutareva.vercel.app";

const siteName = "Maryna Knutareva";
const siteTitle = `${siteName} — UX/UI designer`;

const siteDescriptions: Record<Locale, string> = {
  uk: "Портфоліо UX/UI-дизайнерки: структура й дизайн сайтів для експертів і нішевих брендів.",
  en: "Portfolio of a UX/UI designer: structure and design of websites for experts and niche brands.",
};

/** Спільна картинка для шерингу. */
const defaultImage = { url: "/og-default.jpg", width: 1200, height: 630 };

type PageMeta = {
  locale: Locale;
  title?: string;
  description?: string;
  /** Заголовок для шерингу, якщо він відрізняється від `title`. */
  ogTitle?: string;
  image?: { url: string; width: number; height: number };
};

/**
 * title, description й Open Graph сторінки. Next замінює `openGraph` із layout цілком,
 * а не доповнює, тому кожна сторінка отримує тут повний набір полів.
 */
export function pageMetadata({
  locale,
  title = siteTitle,
  description = siteDescriptions[locale],
  ogTitle = title,
  image = defaultImage,
}: PageMeta): Metadata {
  return {
    title,
    description,
    openGraph: {
      title: ogTitle,
      description,
      siteName,
      locale: locale === "uk" ? "uk_UA" : "en_US",
      type: "website",
      images: [image],
    },
  };
}

/** Метадані кореневих layout сайту (`(uk)` і `en`); вони ж — метадані головної. */
export function siteMetadata(locale: Locale): Metadata {
  return { metadataBase: new URL(siteUrl), ...pageMetadata({ locale }) };
}

/** Заголовок сторінки «Назва — Maryna Knutareva». */
function withSiteName(title: string) {
  return `${title} — ${content.uk.work.metaTitleSuffix}`;
}

export function aboutMetadata(locale: Locale): Metadata {
  const { about, aboutPage } = content[locale];
  return pageMetadata({ locale, title: withSiteName(about.title), description: aboutPage.intro.text });
}

export function contactMetadata(locale: Locale): Metadata {
  const { footer, contactPage } = content[locale];
  return pageMetadata({ locale, title: withSiteName(footer.contactsLabel), description: contactPage.intro.text });
}

export function worksMetadata(locale: Locale): Metadata {
  return pageMetadata({ locale, title: withSiteName(content[locale].works.title) });
}
