# Сторінка «Про мене»: опис

Адреси: `/about` (UA) і `/en/about` (EN). Тексти з «Тексти сторінки «Про мене».docx» подані дослівно; винятки позначені в секціях.

## Загальне

- Шапка і футер з `docs/layout.md`, сторінка їх не повторює.
- Контрольні ширини й `scroll-margin` під липку шапку як у `docs/homepage.md`.
- Обидві мови збираються з тих самих секцій; поведінка однакова.
- Заголовок вступу це `h1`, решта заголовків секцій `h2` у `text-heading`.
- На фоні сторінки декоративні кола світіння (`size-glow`, `bg-glow`, `blur-glow`), як у hero на головній, розкидані по всій висоті. До 1024 кіл чотирнадцять і вони відносно більші (на 375 три чверті ширини, на 768 половина), від 1024 вісім кіл розміру `size-glow`.
- Частина фраз дослівно повторює головну («UX/UI-дизайнерка», «Проєктую структуру й дизайн сайтів», «Відкрита до нових проєктів»): так лишаємо.

## Зведення

| № | Секція | id |
| --- | --- | --- |
| 1 | Вступ | `about-intro` |
| 2 | Досвід | `about-background` |
| 3 | Принципи | `about-principles` |
| 4 | З чим я допомагаю | `about-help` |
| 5 | Трохи про мене | `about-facts` |
| 6 | Заклик | `about-cta` |

## 1. Вступ (`about-intro`)

**Зміст:** чіп ролі, заголовок, опис, фото.

| | UA | EN |
| --- | --- | --- |
| Чіп | UX/UI-дизайнерка | UX/UI designer |
| Заголовок | Привіт, я Марина. Проєктую сайти для експертів і нішевих брендів | Hi, I'm Maryna. I design websites for experts and niche brands |
| Опис | Мій шлях у дизайн прийшов через маркетинг та QA, тому для мене дизайн – це не просто декоративні макети, а робочий інструмент для вирішення конкретних бізнес-завдань та турботи про користувача. | My path to design led through marketing and QA; therefore, for me, design is not merely about decorative layouts, but a functional tool for solving specific business challenges and caring for the user. |
| alt фото | Акварельний портрет Марини Кнутарєвої | Watercolour portrait of Maryna Knutareva |

**Фото:** портрет із головної (`src/assets/hero-portrait.jpg`), `aspect-portrait`.

**Поведінка:**

- **375:** фото на всю ширину, текст під ним.
- **768:** фото над текстом, по центру, ширина фото половина контенту.
- **1024:** текст ліворуч, фото праворуч.
- **1440:** як 1024.

## 2. Досвід (`about-background`)

**Зміст:** підзаголовок, заголовок, одне речення, три картки (назва й текст).

| | UA | EN |
| --- | --- | --- |
| Підзаголовок | Шлях та компетенції | Path and skills |
| Заголовок | Мій досвід та шлях у UX/UI | My experience and path into UX/UI |
| Речення | Маркетинг, тестування й дизайн, які я поєдную в роботі над сайтом. | Marketing, testing and design, combined in how I work on a website. |

| № | UA | EN |
| --- | --- | --- |
| 1 | **Маркетинг.** Працювала в маркетингу, тому думаю про сайт як про інструмент бізнесу: для кого він, що має зробити відвідувач і як це пов'язано з цілями клієнта. | **Marketing.** I worked in marketing, so I think of a website as a business tool: who it's for, what a visitor should do, and how that ties to the client's goals. |
| 2 | **Тестування.** Працювала в тестуванні, тому звикла помічати, де інтерфейс може підвести, і думати про стани й крайові випадки ще на етапі макетів. | **Testing.** I worked in testing, so I'm used to spotting where an interface can fail, and I think about states and edge cases while still designing the layouts. |
| 3 | **UX/UI-дизайн.** Проєктую структуру й дизайн сайтів. Роблю дослідження конкурентів, вайєрфрейми, UI, прототипи у Figma, дизайн-системи та компоненти, передаю проєкт у розробку. | **UX/UI design.** I design the structure and look of websites. I do competitor research, wireframes, UI, Figma prototypes, design systems and components, and hand projects over to development. |

**Поведінка:**

- **375, 768:** картки одна під одною.
- **1024, 1440:** три картки в ряд.

## 3. Принципи (`about-principles`)

**Зміст:** підзаголовок, заголовок, одне речення, чотири картки (назва й текст).

| | UA | EN |
| --- | --- | --- |
| Підзаголовок | Філософія роботи | Work philosophy |
| Заголовок | Принципи, якими я керуюся | Principles I work by |
| Речення | На що я спираюся, коли проєктую сайт і працюю з клієнтом. | What I rely on when I design a website and work with a client. |

Речення в цій секції у файлі текстів немає: його складено й погоджено окремо.

| № | UA | EN |
| --- | --- | --- |
| 1 | **Структура перед візуалом.** Спочатку будую структуру сторінок і вайєрфрейми, і лише коли вона працює, переходжу до візуальної частини. | **Structure before visuals.** I start with page structure and wireframes, and move to the visual layer only once the structure works. |
| 2 | **Зрозумілість для користувача.** Чітка ієрархія, достатньо простору й логічні акценти, щоб людина швидко бачила, що їй робити далі. | **Clarity for the user.** Clear hierarchy, enough space and logical emphasis, so people quickly see what to do next. |
| 3 | **Прозорий процес.** Показую проміжні результати в ході роботи, тож клієнт бачить, куди рухається проєкт, і може вчасно вплинути на напрям. | **Transparent process.** I share interim results as I work, so clients see where the project is heading and can steer it in time. |
| 4 | **Готовність до розробки.** Передаю файл у Figma з автолейаутами, токенами й UI-кітом, тож розробникам зрозуміло, як зібрати сайт. | **Ready for development.** I hand over a Figma file with auto layouts, tokens and a UI kit, so developers know how to build the site. |

**Поведінка:**

- **375:** картки одна під одною.
- **768, 1024, 1440:** картки 2×2.

## 4. З чим я допомагаю (`about-help`)

**Зміст:** стрічка з шести пунктів, розділених крапкою «·», яка безшовно рухається по колу справа наліво. Заголовок `h2` візуально прихований (`sr-only`). Тло стрічки `accent`, текст і крапки `surface` (білий).

| | UA | EN |
| --- | --- | --- |
| Заголовок | З чим я допомагаю | What I help with |
| Пункти | Структура сайту · Дослідження конкурентів і вайєрфрейми · UI-дизайн · Прототипи у Figma · Дизайн-система й компоненти · Передача в розробку | Website structure · Competitor research and wireframes · UI design · Figma prototypes · Design system and components · Developer handoff |
| Кнопка паузи (лише для скрінрідера) | Зупинити | Pause |

**Доступність:**

- Дотик або клік по стрічці зупиняє рух, повторний відновлює; наведення мишею теж зупиняє. З клавіатури стрічка отримує фокус і перемикається Enter або пробілом. Видимої кнопки паузи немає.
- Якщо в системі ввімкнено «зменшити рух», стрічка стоїть, а пункти переносяться в кілька рядків.

**Поведінка:**

- **375, 768, 1024, 1440:** на всю ширину екрана, в один рядок, `text-title`.

## 5. Трохи про мене (`about-facts`)

**Зміст:** підзаголовок, заголовок, список фактів, фото.

| | UA | EN |
| --- | --- | --- |
| Підзаголовок | Факти | Facts |
| Заголовок | Трохи про мене | A little about me |
| alt фото | Акварельний малюнок цвергшнауцера Луни | Watercolour drawing of Luna, a miniature schnauzer |

| UA | EN |
| --- | --- |
| Щаслива власниця цвергшнауцера Луни. | Happy owner of a miniature schnauzer named Luna. |
| Книжки люблю більше, ніж фільми. | I like books more than films. |
| Захоплююся в'язанням гачком, вишивкою та плетінням з бісеру. | I crochet, embroider and make beadwork. |
| Натхнення шукаю в природі та архітектурі. | I find inspiration in nature and architecture. |
| Розмовляю українською та англійською, вивчала також іспанську, трохи французьку та словацьку. | I speak Ukrainian and English, and have also studied Spanish, a little French and Slovak. |
| Мрію побачити північне сяйво. | I dream of seeing the northern lights. |

**Фото:** акварель із Луною (`src/assets/facts-luna.webp`), квадрат (`aspect-square`), від 1024 ширина 5/12 контенту.

**Поведінка:**

- **375:** фото на всю ширину, під ним заголовок і факти.
- **768:** фото над текстом, по центру, ширина фото половина контенту.
- **1024:** фото ліворуч, заголовок і факти праворуч.
- **1440:** як 1024.

## 6. Заклик (`about-cta`)

**Зміст:** заголовок, текст, кнопка. Секція лежить на картці зі світінням, як форма на головній.

| | UA | EN |
| --- | --- | --- |
| Заголовок | Відкрита до нових проєктів | Open to new projects |
| Текст | Якщо вам близький мій підхід, напишіть мені. | If my approach resonates with you, message me. |
| Кнопка | Написати мені | Message me |
| Посилання | `/#contact` | `/en#contact` |

EN-текст відрізняється від файлу: згадку про Telegram і пошту прибрано, бо кнопка веде на форму.

Коли з'явиться сторінка «Контакти», кнопка веде на `/contact` (в EN `/en/contact`).

**Поведінка:**

- **375:** кнопка під текстом на всю ширину.
- **768:** кнопка під текстом, за шириною тексту.
- **1024, 1440:** заголовок і текст ліворуч, кнопка праворуч, за шириною тексту.

## Система: що використаємо

| Секція | Із системи | Верстається в секції |
| --- | --- | --- |
| Вступ | `RoleChip`, `next/image` | Розмітка з `h1` (обгортка `Section` дає `h2`) |
| Досвід, Принципи | `Section`, `text-title`, `text-body`, `rounded-card` | Картки «назва + текст» |
| З чим я допомагаю | нічого | Стрічка; токени `animate-marquee` і `animate-marquee-paused` в `@theme` |
| Трохи про мене | `next/image`, `text-body` | Двоколонкова розмітка, список |
| Заклик | `Button` | Картка зі світінням |

`Section` лежить у `src/components/sections/`: це обгортка сторінок, не компонент системи.
