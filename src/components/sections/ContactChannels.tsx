import { Button } from "@/components/Button";
import { content, contactLinks, type Locale } from "@/lib/content";
import { Section } from "./Section";

/** Секція «Канали» (`#contact-channels`): три кнопки з поясненнями (одна колонка, від 1024 в ряд). */
export function ContactChannels({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].contactPage.channels;
  const channels = [
    { label: "Telegram", href: contactLinks.telegram, variant: "primary", newTab: true, description: text.telegram },
    { label: "Email", href: contactLinks.email, variant: "secondary", newTab: false, description: text.email },
    { label: "LinkedIn", href: contactLinks.linkedin, variant: "secondary", newTab: true, description: text.linkedin },
  ] as const;

  return (
    <Section id="contact-channels" title={text.title}>
      <ul className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
        {channels.map((channel) => (
          <li key={channel.label} className="flex flex-col items-start gap-3">
            <Button
              href={channel.href}
              variant={channel.variant}
              size="lg"
              newTab={channel.newTab}
              className="w-full md:w-auto"
            >
              {channel.label}
            </Button>
            <p className="text-body text-ink-muted">{channel.description}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
