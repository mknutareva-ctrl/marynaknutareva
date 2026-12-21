import adaptation from "@/assets/service-adaptation.webp";
import design from "@/assets/service-design.webp";
import research from "@/assets/service-research.webp";
import wireframes from "@/assets/service-wireframes.webp";
import { ServiceCard } from "@/components/ServiceCard";
import { content, type Locale } from "@/lib/content";
import { Section } from "./Section";

// Ілюстрації за порядком карток; назви й описи беруться зі словника за мовою.
const images = [research, wireframes, design, adaptation];

/**
 * Секція «Послуги» (`#services`): чотири картки (одна колонка, від 1024 сітка 2×2).
 * Тексту під картками немає.
 */
export function Services({ locale = "uk" }: { locale?: Locale }) {
  const text = content[locale].services;
  return (
    <Section id="services" title={text.title} subtitle={text.subtitle}>
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {text.items.map((service, index) => (
          <li key={index} data-reveal="item">
            <ServiceCard image={images[index]} {...service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
