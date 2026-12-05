export type Locale = "uk" | "en";

type Service = { title: string; description: string };

export type Content = {
  navItems: { label: string; href: string }[];
  hero: {
    role: string;
    title: string;
    lead: string;
    primaryAction: string;
    secondaryAction: string;
    portraitAlt: string;
  };
  works: { title: string };
  services: { subtitle: string; title: string; items: [Service, Service, Service, Service] };
  about: { subtitle: string; title: string; text: string; link: string };
  contact: { subtitle: string; title: string; intro: string };
  footer: { contactsLabel: string };
};

/** Тексти сторінки за мовою. UA дослівно з `docs/homepage.md`; EN: Послуги й «Про мене» з опису, решта за чернеткою, яку Марина погодила. */
export const content: Record<Locale, Content> = {
  uk: {
    // Окремих сторінок ще немає, тому пункти ведуть на якорі секцій головної; початковий / робить їх робочими з будь-якої сторінки.
    navItems: [
      { label: "Роботи", href: "/#works" },
      { label: "Послуги", href: "/#services" },
      { label: "Про мене", href: "/#about" },
      { label: "Контакти", href: "/#contact" },
    ],
    hero: {
      role: "UX/UI-дизайнерка",
      title: "Проєктую структуру та дизайн сайтів для експертів і нішевих брендів",
      lead: "Від дослідження конкурентів і вайєрфреймів до UI і передачі в розробку",
      primaryAction: "Дивитись роботи",
      secondaryAction: "Написати",
      portraitAlt: "Акварельний портрет Марини Кнутарєвої",
    },
    works: { title: "Роботи" },
    services: {
      subtitle: "Як я працюю",
      title: "Послуги",
      items: [
        {
          title: "Дослідження",
          description:
            "Аналізую конкурентів, якщо вони є і це потрібно для проєкту. CJM складаю за потреби, не в кожному проєкті.",
        },
        {
          title: "Структура та вайрфрейми",
          description:
            "Розробляю структуру сайту у вигляді вайрфреймів і узгоджую їх із вами до початку роботи над дизайном.",
        },
        {
          title: "Дизайн",
          description: "Створюю UI-макети у Figma. За потреби роблю прототип у Figma.",
        },
        {
          title: "Адаптація",
          description: "Адаптую макети під мобільні телефони та планшети.",
        },
      ],
    },
    about: {
      subtitle: "Знайомство",
      title: "Про мене",
      text: "Я Марина, UX/UI-дизайнерка. Проєктую структуру й дизайн сайтів для експертів і нішевих брендів: від дослідження конкурентів і вайєрфреймів до UI та передачі в розробку. До дизайну працювала в маркетингу й тестуванні, тому дивлюся на сайт і з боку бізнесу, і з боку того, як ним користуються.",
      link: "Детальніше про мене →",
    },
    contact: {
      subtitle: "Зв'язок",
      title: "Напишіть мені",
      intro: "Відкрита до нових проєктів. Напишіть про вашу задачу",
    },
    footer: { contactsLabel: "Контакти" },
  },
  en: {
    navItems: [
      { label: "Work", href: "/en#works" },
      { label: "Services", href: "/en#services" },
      { label: "About", href: "/en#about" },
      { label: "Contact", href: "/en#contact" },
    ],
    hero: {
      role: "UX/UI designer",
      title: "I design the structure and look of websites for experts and niche brands",
      lead: "From competitor research and wireframes to UI and developer handoff",
      primaryAction: "View work",
      secondaryAction: "Get in touch",
      portraitAlt: "Watercolour portrait of Maryna Knutareva",
    },
    works: { title: "Work" },
    services: {
      subtitle: "How I work",
      title: "Services",
      items: [
        {
          title: "Research",
          description:
            "I analyse competitors if there are any and the project needs it. I build a CJM when needed, not on every project.",
        },
        {
          title: "Structure and wireframes",
          description:
            "I design the site structure as wireframes and agree them with you before moving to the visual design.",
        },
        {
          title: "Design",
          description: "I create UI layouts in Figma. When needed, I also build a prototype in Figma.",
        },
        {
          title: "Adaptation",
          description: "I adapt the layouts for mobile phones and tablets.",
        },
      ],
    },
    about: {
      subtitle: "Introduction",
      title: "About me",
      text: "I'm Maryna, a UX/UI designer. I design the structure and look of websites for experts and niche brands, from competitor research and wireframes to UI and developer handoff. Before design, I worked in marketing and testing, so I look at a website both from the business side and from the side of how people use it.",
      link: "More about me →",
    },
    contact: {
      subtitle: "Contact",
      title: "Write to me",
      intro: "Open to new projects. Tell me about your task",
    },
    footer: { contactsLabel: "Contacts" },
  },
};
