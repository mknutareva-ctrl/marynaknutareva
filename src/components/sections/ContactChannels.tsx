import { Button } from "@/components/Button";
import { content, contactLinks, type Locale } from "@/lib/content";
import { ChannelLabel } from "./ChannelLabel";
import { CopyEmail } from "./CopyEmail";

/**
 * Секція «Канали» (`#contact-channels`): картка, як у форми, але без світіння всередині, а в ній заголовок і три кнопки.
 * Telegram і LinkedIn відкривають посилання, кнопка Email відкриває лист і копіює адресу пошти; під кожною кнопкою підпис.
 * На 375 кнопки на всю ширину, від 768 кожна завширшки з найбільшу (`ChannelLabel`).
 * Одна колонка (на 768 картка вужча), від 1024 канали в ряд.
 */
export function ContactChannels({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contactPage.channels;
  const telegram = { label: "Telegram", href: contactLinks.telegram, variant: "primary", note: text.telegram } as const;
  const linkedin = { label: "LinkedIn", href: contactLinks.linkedin, variant: "secondary", note: text.linkedin } as const;

  // Telegram і LinkedIn це посилання в новій вкладці; Email між ними копіює адресу (`CopyEmail`).
  const linkChannel = (channel: typeof telegram | typeof linkedin) => (
    <li data-reveal="item" className="flex flex-col items-start gap-3">
      <Button href={channel.href} variant={channel.variant} size="lg" newTab className="w-full md:w-auto">
        <ChannelLabel label={channel.label} />
      </Button>
      <p className="text-body text-ink-muted">{channel.note}</p>
    </li>
  );

  return (
    <section id="contact-channels" className="scroll-mt-section px-4 md:px-8 lg:px-page-x">
      <div className="mx-auto max-w-page">
        <div data-reveal="item" className="w-full rounded-card border border-line bg-surface p-6 md:w-2/3 md:p-8 lg:w-full">
          <div className="flex flex-col gap-8">
            <h2 data-reveal="title" className="text-heading">{text.title}</h2>
            <ul className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
              {linkChannel(telegram)}
              <li data-reveal="item" className="flex flex-col items-start">
                <CopyEmail note={text.copyEmail} copied={text.copied} failed={text.copyFailed} />
              </li>
              {linkChannel(linkedin)}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
