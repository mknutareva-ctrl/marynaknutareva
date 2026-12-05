import Image from "next/image";
import emailIcon from "@/assets/icon-email.svg";
import emailIconInk from "@/assets/icon-email-ink.svg";
import linkedinIcon from "@/assets/icon-linkedin.svg";
import linkedinIconInk from "@/assets/icon-linkedin-ink.svg";
import logo from "@/assets/logo.svg";
import telegramIcon from "@/assets/icon-telegram.svg";
import telegramIconInk from "@/assets/icon-telegram-ink.svg";
import { Button } from "@/components/Button";
import { content, type Locale } from "@/lib/content";

// `icon` — колір accent, `iconHover` — той самий файл кольору ink: SVG через `next/image` не змінює колір класом.
const contacts = [
  { label: "Telegram", href: "https://t.me/m_knutareva", newTab: true, icon: telegramIcon, iconHover: telegramIconInk },
  { label: "email", href: "mailto:m.knutareva@gmail.com", icon: emailIcon, iconHover: emailIconInk },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/maryna-knutareva/", newTab: true, icon: linkedinIcon, iconHover: linkedinIconInk },
];

/**
 * Футер (`#footer`): зліва логотип, справа три контакти-іконки. Без заголовка й перемикача мови.
 * Контакти — `Button` з варіантом `link` і іконкою (Telegram і LinkedIn з `newTab`); назва лишається в `aria-label`.
 * Іконка на hover міняє колір з accent на ink.
 * На 375 логотип і контакти по центру один під одним, від 768 в один рядок.
 */
export function Footer({ locale = "uk" }: { locale?: Locale }) {
  return (
    <footer
      id="footer"
      className="scroll-mt-section bg-canvas px-4 pt-section font-sans text-ink md:px-8 lg:px-page-x"
    >
      <div className="mx-auto max-w-page border-t border-line py-8">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-center md:justify-between">
          <Image src={logo} alt="Maryna Knutareva" className="h-8 w-auto" />
          <nav aria-label={content[locale].footer.contactsLabel}>
            <ul className="flex items-center gap-2">
              {contacts.map((contact) => (
                <li key={contact.label}>
                  <Button href={contact.href} variant="link" aria-label={contact.label} className="group p-2" newTab={contact.newTab}>
                    <Image src={contact.icon} alt="" className="size-6 group-hover:hidden" />
                    <Image src={contact.iconHover} alt="" className="hidden size-6 group-hover:block" />
                  </Button>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
