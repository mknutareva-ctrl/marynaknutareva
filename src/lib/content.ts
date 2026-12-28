export type Locale = "uk" | "en";

type Service = { title: string; description: string };

type Card = { title: string; text: string };

type CardsBlock = { subtitle: string; title: string; intro: string; items: Card[] };

/** Тексти сторінки «Про мене», дослівно з `docs/about.md`. */
type AboutPageContent = {
  intro: { role: string; title: string; text: string };
  background: CardsBlock;
  tools: { subtitle: string; title: string };
  principles: CardsBlock;
  facts: { subtitle: string; title: string; items: string[]; imageAlt: string };
  cta: { title: string; text: string; action: string; href: string };
};

/** Тексти сторінки «Контакти», дослівно з `docs/contact.md`. Тексти над формою беруться з `contact`, як на головній. */
type ContactPageContent = {
  intro: { subtitle: string; title: string; text: string; imageAlt: string };
  channels: { title: string; telegram: string; linkedin: string; copyEmail: string; copied: string; copyFailed: string };
  guide: { title: string; intro: string; items: string[] };
  next: { title: string; text: string };
};

/** Адреси каналів зв'язку: спільні для футера і сторінки «Контакти». */
export const contactLinks = {
  telegram: "https://t.me/m_knutareva",
  email: "mailto:m.knutareva@gmail.com",
  linkedin: "https://www.linkedin.com/in/maryna-knutareva/",
};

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
  /** Тексти списку робіт і сторінки кейсу. Самі кейси лежать у Keystatic (`src/lib/work.ts`). */
  work: {
    all: string;
    empty: string;
    back: string;
    other: string;
    role: string;
    year: string;
    duration: string;
    tags: string;
    liveLink: string;
    zoomImage: string;
    closeImage: string;
    metaTitleSuffix: string;
    statuses: Record<"design-in-progress" | "design-ready" | "in-development" | "launched", string>;
  };
  services: { subtitle: string; title: string; items: [Service, Service, Service, Service] };
  about: { subtitle: string; title: string; text: string; link: string };
  contact: {
    subtitle: string;
    title: string;
    intro: string;
    /** Рядок під формою на головній: `prefix`, посилання й `suffix` не розриваються між рядками. */
    more: { before: string; prefix: string; link: string; suffix: string; href: string };
  };
  footer: { contactsLabel: string; pagesLabel: string };
  /** Сторінка 404. */
  notFound: { title: string; home: string; works: string; imageAlt: string };
  aboutPage: AboutPageContent;
  contactPage: ContactPageContent;
};

/** Тексти сторінки за мовою. UA дослівно з `docs/homepage.md`; EN: Послуги й «Про мене» з опису, решта за чернеткою, яку Марина погодила. */
export const content: Record<Locale, Content> = {
  uk: {
    // «Роботи», «Про мене» й «Контакти» ведуть на свої сторінки; «Послуги» окремої сторінки не мають, тому це якір секції головної (початковий / робить його робочим усюди).
    navItems: [
      { label: "Роботи", href: "/work" },
      { label: "Послуги", href: "/#services" },
      { label: "Про мене", href: "/about" },
      { label: "Контакти", href: "/contact" },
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
    work: {
      all: "Усі роботи →",
      empty: "Кейси готуються. Скоро вони з'являться тут.",
      back: "← Усі роботи",
      other: "Інші роботи",
      role: "Роль",
      year: "Рік",
      duration: "Тривалість",
      tags: "Теги",
      liveLink: "Переглянути проєкт",
      zoomImage: "Відкрити в повному розмірі",
      closeImage: "Закрити",
      metaTitleSuffix: "Maryna Knutareva",
      statuses: {
        "design-in-progress": "Дизайн у процесі",
        "design-ready": "Дизайн готовий",
        "in-development": "У розробці",
        launched: "Запущено",
      },
    },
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
      more: { before: "Інші способи зв'язку - на сторінці ", prefix: "„", link: "Контакти", suffix: "“", href: "/contact" },
    },
    footer: { contactsLabel: "Контакти", pagesLabel: "Сторінки" },
    notFound: { title: "Такої сторінки немає", home: "На головну", works: "Усі роботи", imageAlt: "Акварельний малюнок цвергшнауцера Луни" },
    aboutPage: {
      intro: {
        role: "UX/UI-дизайнерка",
        title: "Привіт, я Марина. Проєктую сайти для експертів і нішевих брендів",
        text: "Мій шлях у дизайн прийшов через маркетинг та QA, тому для мене дизайн – це не просто декоративні макети, а робочий інструмент для вирішення конкретних бізнес-завдань та турботи про користувача.",
      },
      background: {
        subtitle: "Шлях та компетенції",
        title: "Мій досвід та шлях у UX/UI",
        intro: "Маркетинг, тестування й дизайн, які я поєдную в роботі над сайтом.",
        items: [
          {
            title: "Маркетинг",
            text: "Працювала в маркетингу, тому думаю про сайт як про інструмент бізнесу: для кого він, що має зробити відвідувач і як це пов'язано з цілями клієнта.",
          },
          {
            title: "Тестування",
            text: "Працювала в тестуванні, тому звикла помічати, де інтерфейс може підвести, і думати про стани й крайові випадки ще на етапі макетів.",
          },
          {
            title: "UX/UI-дизайн",
            text: "Проєктую структуру й дизайн сайтів. Роблю дослідження конкурентів, вайєрфрейми, UI, прототипи у Figma, дизайн-системи та компоненти, передаю проєкт у розробку.",
          },
        ],
      },
      tools: { subtitle: "Робочий набір", title: "Мої інструменти" },
      principles: {
        subtitle: "Філософія роботи",
        title: "Принципи, якими я керуюся",
        intro: "На що я спираюся, коли проєктую сайт і працюю з клієнтом.",
        items: [
          {
            title: "Структура перед візуалом",
            text: "Спочатку будую структуру сторінок і вайєрфрейми, і лише коли вона працює, переходжу до візуальної частини.",
          },
          {
            title: "Зрозумілість для користувача",
            text: "Чітка ієрархія, достатньо простору й логічні акценти, щоб людина швидко бачила, що їй робити далі.",
          },
          {
            title: "Прозорий процес",
            text: "Показую проміжні результати в ході роботи, тож клієнт бачить, куди рухається проєкт, і може вчасно вплинути на напрям.",
          },
          {
            title: "Готовність до розробки",
            text: "Передаю файл у Figma з автолейаутами, токенами й UI-кітом, тож розробникам зрозуміло, як зібрати сайт.",
          },
        ],
      },
      facts: {
        subtitle: "Факти",
        title: "Трохи про мене",
        items: [
          "Щаслива власниця цвергшнауцера Луни.",
          "Книжки люблю більше, ніж фільми.",
          "Люблю відвідувати нові країни та куштувати незвичну їжу.",
          "Натхнення шукаю в природі та архітектурі.",
          "Розмовляю українською та англійською, вивчала також іспанську, трохи французьку та словацьку.",
          "Мрію побачити північне сяйво.",
        ],
        imageAlt: "Акварельний малюнок цвергшнауцера Луни",
      },
      cta: {
        title: "Відкрита до нових проєктів",
        text: "Якщо вам близький мій підхід, напишіть мені.",
        action: "Написати мені",
        href: "/contact",
      },
    },
    contactPage: {
      intro: {
        subtitle: "Зв'язок",
        title: "Давайте поговоримо про ваш проєкт",
        text: "Я беру проєктну роботу й відповідаю українською та англійською. Напишіть мені зручним для вас способом.",
        imageAlt: "Акварельний малюнок робочого столу з ноутбуком і блокнотом",
      },
      channels: {
        title: "Канали зв'язку",
        telegram: "Швидкий спосіб почати розмову.",
        copyEmail: "Скопіювати адресу пошти.",
        copied: "Адресу скопійовано",
        copyFailed: "Не вдалося скопіювати. Адреса:",
        linkedin: "Для професійного знайомства.",
      },
      guide: {
        title: "Що написати в першому повідомленні",
        intro: "Щоб я швидше зрозуміла вашу задачу, напишіть:",
        items: [
          "що за проєкт і для кого він (експерт, бренд, послуга чи продукт);",
          "чи є вже сайт, і якщо є, надішліть посилання;",
          "що потрібно: структура, дизайн або обидва;",
          "орієнтовні терміни, якщо вони є.",
        ],
      },
      next: {
        title: "Що буде далі",
        text: "Я відповім протягом 1 робочого дня і запропоную коротку розмову або одразу уточню питання. Далі розповім, як ми можемо працювати, і буду показувати проміжні результати в ході проєкту.",
      },
    },
  },
  en: {
    navItems: [
      { label: "Work", href: "/en/work" },
      { label: "Services", href: "/en#services" },
      { label: "About", href: "/en/about" },
      { label: "Contact", href: "/en/contact" },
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
    work: {
      all: "All work →",
      empty: "Case studies are on the way.",
      back: "← All work",
      other: "Other work",
      role: "Role",
      year: "Year",
      duration: "Duration",
      tags: "Tags",
      liveLink: "View the project",
      zoomImage: "Open full size",
      closeImage: "Close",
      metaTitleSuffix: "Maryna Knutareva",
      statuses: {
        "design-in-progress": "Design in progress",
        "design-ready": "Design ready",
        "in-development": "In development",
        launched: "Launched",
      },
    },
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
      more: { before: "Other ways to reach me are on the ", prefix: "", link: "Contact", suffix: " page", href: "/en/contact" },
    },
    footer: { contactsLabel: "Contacts", pagesLabel: "Pages" },
    notFound: { title: "This page doesn’t exist", home: "Home page", works: "All work", imageAlt: "Watercolour drawing of Luna, a miniature schnauzer" },
    aboutPage: {
      intro: {
        role: "UX/UI designer",
        title: "Hi, I'm Maryna. I design websites for experts and niche brands",
        text: "My path to design led through marketing and QA; therefore, for me, design is not merely about decorative layouts, but a functional tool for solving specific business challenges and caring for the user.",
      },
      background: {
        subtitle: "Path and skills",
        title: "My experience and path into UX/UI",
        intro: "Marketing, testing and design, combined in how I work on a website.",
        items: [
          {
            title: "Marketing",
            text: "I worked in marketing, so I think of a website as a business tool: who it's for, what a visitor should do, and how that ties to the client's goals.",
          },
          {
            title: "Testing",
            text: "I worked in testing, so I'm used to spotting where an interface can fail, and I think about states and edge cases while still designing the layouts.",
          },
          {
            title: "UX/UI design",
            text: "I design the structure and look of websites. I do competitor research, wireframes, UI, Figma prototypes, design systems and components, and hand projects over to development.",
          },
        ],
      },
      tools: { subtitle: "Toolkit", title: "My tools" },
      principles: {
        subtitle: "Work philosophy",
        title: "Principles I work by",
        intro: "What I rely on when I design a website and work with a client.",
        items: [
          {
            title: "Structure before visuals",
            text: "I start with page structure and wireframes, and move to the visual layer only once the structure works.",
          },
          {
            title: "Clarity for the user",
            text: "Clear hierarchy, enough space and logical emphasis, so people quickly see what to do next.",
          },
          {
            title: "Transparent process",
            text: "I share interim results as I work, so clients see where the project is heading and can steer it in time.",
          },
          {
            title: "Ready for development",
            text: "I hand over a Figma file with auto layouts, tokens and a UI kit, so developers know how to build the site.",
          },
        ],
      },
      facts: {
        subtitle: "Facts",
        title: "A little about me",
        items: [
          "Happy owner of a miniature schnauzer named Luna.",
          "I like books more than films.",
          "I love visiting new countries and trying unusual food.",
          "I find inspiration in nature and architecture.",
          "I speak Ukrainian and English, and have also studied Spanish, a little French and Slovak.",
          "I dream of seeing the northern lights.",
        ],
        imageAlt: "Watercolour drawing of Luna, a miniature schnauzer",
      },
      cta: {
        title: "Open to new projects",
        text: "If my approach resonates with you, message me.",
        action: "Message me",
        href: "/en/contact",
      },
    },
    contactPage: {
      intro: {
        subtitle: "Contact",
        title: "Let's talk about your project",
        text: "I'm taking on project work and reply in Ukrainian and English. Write to me in the way that suits you best.",
        imageAlt: "Watercolour drawing of a desk with a laptop and a notebook",
      },
      channels: {
        title: "Ways to reach me",
        telegram: "The quickest way to start a conversation.",
        copyEmail: "Copy email address.",
        copied: "Address copied",
        copyFailed: "Couldn't copy. The address:",
        linkedin: "For a professional introduction.",
      },
      guide: {
        title: "What to include in your first message",
        intro: "To help me understand your task faster, tell me:",
        items: [
          "what the project is and who it's for (an expert, a brand, a service or a product);",
          "whether you already have a site, and a link if you do;",
          "what you need: structure, design or both;",
          "rough timing, if you have one.",
        ],
      },
      next: {
        title: "What happens next",
        text: "I'll reply within 1 business day and suggest a short call or ask a few follow-up questions. Then I'll walk you through how we could work together and share interim results as the project moves.",
      },
    },
  },
};
