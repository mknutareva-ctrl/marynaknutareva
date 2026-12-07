import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/logo.svg";
import { Navigation, type NavigationItem } from "./Navigation";

export type HeaderLanguage = "UA" | "EN";

export type HeaderProps = {
  /** Назва сайту для скрінрідерів: це опис логотипа, посилання на головну. */
  name: string;
  /** Пункти меню. */
  items: NavigationItem[];
  /** `href` активного пункту меню. */
  active?: string;
  /** Поточна мова сайту. */
  language?: HeaderLanguage;
  /** Куди ведуть UA і EN: адреси поточної сторінки обома мовами. Без нього — головні `/` і `/en`. */
  languageHrefs?: Record<HeaderLanguage, string>;
};

const languages: { code: HeaderLanguage; lang: string }[] = [
  { code: "UA", lang: "uk" },
  { code: "EN", lang: "en" },
];

const homeHrefs: Record<HeaderLanguage, string> = { UA: "/", EN: "/en" };

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

/**
 * Шапка сайту: логотип, навігація і перемикач мови.
 * Прилипає до верху сторінки, фон напівпрозорий із розмиттям.
 * На вузькому екрані навігація згортається в кнопку, а меню відкривається на всю ширину шапки.
 * З `language="EN"` службові тексти (меню, мова) англійською, а логотип веде на `/en`.
 */
export function Header({
  name,
  items,
  active,
  language = "UA",
  languageHrefs = homeHrefs,
}: HeaderProps) {
  const english = language === "EN";
  return (
    <header id="header" className="sticky top-0 z-20 border-b border-line bg-surface-header/80 font-sans backdrop-blur-header">
      <div className="flex items-center gap-2 px-4 py-3 md:px-8 lg:px-page-x md:py-4">
        <div className="flex flex-1 justify-start">
          <Link href={english ? "/en" : "/"} className={`block rounded-control ${focus}`}>
            <Image src={logo} alt={name} priority className="h-8 w-auto md:h-10 lg:h-8 xl:h-10" />
          </Link>
        </div>
        <Navigation
          items={items}
          active={active}
          label={english ? "Main menu" : undefined}
          menuLabel={english ? "Menu" : undefined}
          closeLabel={english ? "Close" : undefined}
        />
        <div className="flex lg:flex-1 lg:justify-end">
          <ul aria-label={english ? "Language" : "Мова"} className="flex items-center gap-2">
            {languages.map((item) => {
              const current = item.code === language;
              return (
                <li key={item.code}>
                  <Link
                    href={languageHrefs[item.code]}
                    lang={item.lang}
                    aria-current={current ? "true" : undefined}
                    className={
                      `flex size-8 items-center justify-center rounded-full text-caption transition-colors ${focus} ` +
                      (current ? "bg-accent text-surface" : "text-ink hover:bg-line")
                    }
                  >
                    {item.code}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </header>
  );
}
