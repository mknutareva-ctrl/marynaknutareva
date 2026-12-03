import adaptation from "@/assets/service-adaptation.webp";
import design from "@/assets/service-design.webp";
import research from "@/assets/service-research.webp";
import wireframes from "@/assets/service-wireframes.webp";
import { ServiceCard } from "@/components/ServiceCard";
import { Section } from "./Section";

const services = [
  {
    image: research,
    title: "Дослідження",
    description:
      "Аналізую конкурентів, якщо вони є і це потрібно для проєкту. CJM складаю за потреби, не в кожному проєкті.",
  },
  {
    image: wireframes,
    title: "Структура та вайрфрейми",
    description:
      "Розробляю структуру сайту у вигляді вайрфреймів і узгоджую їх із вами до початку роботи над дизайном.",
  },
  {
    image: design,
    title: "Дизайн",
    description: "Створюю UI-макети у Figma. За потреби роблю прототип у Figma.",
  },
  {
    image: adaptation,
    title: "Адаптація",
    description: "Адаптую макети під мобільні телефони та планшети.",
  },
];

/**
 * Секція «Послуги» (`#services`): чотири картки (одна колонка, від 1024 сітка 2×2).
 * Тексту під картками немає.
 */
export function Services() {
  return (
    <Section id="services" title="Послуги" subtitle="Як я працюю">
      <ul className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {services.map((service) => (
          <li key={service.title}>
            <ServiceCard {...service} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
