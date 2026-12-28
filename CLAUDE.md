@AGENTS.md

# Портфоліо Марини Кнутарєвої

## Проєкт і стек

Сайт-портфоліо UX/UI-дизайнерки, українською. Дизайн-система живе в коді: токени в CSS, компоненти в `src/components`, історії в Storybook.

- Next.js (App Router), TypeScript, Tailwind CSS 4 (токени в `@theme`, без `tailwind.config`).
- Шрифт: Manrope через `next/font`, файл `src/app/fonts.ts`, утиліта `font-sans`.
- CMS: Keystatic (на сайті GitHub-режим, локально файли проєкту), адмінка `/keystatic` (див. «Кейси (Keystatic)»).
- Анімації: GSAP (`gsap`, `@gsap/react`), див. «Анімації (GSAP)».
- Команди: `npm run dev` (сайт), `npm run storybook` (порт 6006), `npm run build-storybook`, `npm run lint`.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel публікує кожен пуш), тому перед пушем питай мене.

## Кольори

Усі токени в `src/app/globals.css`, блок `@theme static`. Стандартна палітра Tailwind скинута (`--color-*: initial`), тож існують лише ці кольори. Клас = утиліта + назва: `bg-accent`, `text-ink-muted`, `border-line`.

| Токен | Для чого |
| --- | --- |
| `canvas` | фон сторінки |
| `surface` | картки, чіп ролі, друга кнопка, заливка поля, текст на `accent` |
| `surface-header` | фон шапки й відкритого меню |
| `line` | розділювачі, рамки карток, hover другої кнопки, чіп стану |
| `border-field` | межа поля вводу (3,5:1 на білому) |
| `accent` | єдиний акцент: основна кнопка, активна мова й пункт меню, чіп ролі, текст підзаголовка над заголовком секції |
| `ink` | основний текст, hover основної кнопки, контур фокуса |
| `ink-muted` | приглушений текст: опис, пояснення, placeholder |
| `danger` | текст помилки й межа поля в стані помилки |
| `glow` | декоративне світіння hero, підкладка під обкладинкою |
| `shadow` | основа тіней, окремо як колір не вживається |

## Типографіка

Токен `--text-*` задає розмір, висоту рядка, трекінг і жирність разом: потрібен лише `text-<назва>`, без `font-medium`, `tracking-*`, `leading-*` (їх скинуто).

| Клас | Розмір | Жирність | Де |
| --- | --- | --- | --- |
| `text-giant` | 128–256px (за шириною екрана) | 700 | цифри «404» |
| `text-display` | 64px | 500 | H1 |
| `text-display-sm` | 48px | 500 | H1 на 1024–1279 (`lg:`), від 1280 `xl:text-display` |
| `text-heading` | 36px | 600 | заголовок секції |
| `text-title` | 20px | 600 | назва в картці |
| `text-lead` | 20px | 400 | підзаголовок hero |
| `text-button` | 20px | 600 | текст великої кнопки |
| `text-body` | 16px | 500 | основний текст, підписи полів |
| `text-nav` | 16px | 500 | меню, текст звичайної кнопки |
| `text-caption` | 12px | 700 | UA/EN, чіп, помилка, пояснення |

## Відступи, радіуси й пропорції

- **Відступи в компонентах:** кроки Tailwind 2, 3, 4, 6, 8 = 8, 12, 16, 24, 32 px (`p-4`, `gap-2`, `px-6 py-3`). Власні значення відступів не оголошуємо.
- **Лише для сторінок:** `max-w-page` (1296px), `py-section` (96px), `px-page-x` / `py-page-x` (72px), `size-glow` (коло світіння: 384px від 1440, нижче пропорційно ширині екрана), `size-glow-sm` (менше коло для карток: 192px від 1440, так само пропорційно), `size-digit` (круг замість нуля на 404: 112–208px за шириною екрана); розмиття `blur-glow` теж зменшується пропорційно.
- **Радіуси:** `rounded-control` (8px, кнопки й поля), `rounded-card` (16px, картки), `rounded-full` (круг, вбудоване).
- **Тіні:** `shadow-chip`, `shadow-control` (кнопки), `shadow-card` (портрет у hero).
- **Розмиття:** `blur-glow` (64px), `blur-glow-wide` (48px, кола на фоні «Про мене» й «Контактів» до 1024), `backdrop-blur-header` (12px).
- **Пропорції:** `aspect-cover` (4/3, обкладинка роботи), `aspect-portrait` (3/4, портрет). Решта `aspect-*` Tailwind не скинута.

## Компоненти

Лежать у `src/components/<Назва>.tsx`, поруч `<Назва>.stories.tsx`. Опис пропсів у JSDoc над типом.

| Компонент | Варіанти й пропси | Стани |
| --- | --- | --- |
| `Button` | `variant`: `primary` / `secondary` / `link` (текст без заливки, стрілку `→` додають у текст); `size`: `md` / `lg`; з `href` це посилання (`next/link`), з `newTab` воно відкривається в новій вкладці | hover, focus, disabled (`disabled` + `disabledReason`) |
| `FormField` | `label` (обов'язковий), `error` (перед текстом прихований префікс «Помилка:», інший текст через `errorPrefix`), `id` (власний, id помилки `<id>-error`), `multiline` (+ `rows`, за замовчуванням 4) дає `<textarea>`, решта пропсів `<input>` / `<textarea>`, зокрема `autoComplete` | hover, focus, disabled, error |
| `WorkCard` | `brand`, `description`, `href`, `image` (`{ src, width, height }`), необов'язкові `title`, `role`, `year`, `tags`, `status`, `imageAlt`, `headingLevel` | hover, focus (уся картка є посиланням) |
| `Navigation` | `items`, `label`, `menuLabel`; активний пункт сам визначає через `usePathname`; до 1024 згортається в кнопку-іконку «Меню» (disclosure), її закривають Esc, вибір пункту й зміна адреси; поля натискання кнопки й пунктів від 44px. Той самий файл дає `NavigationHomeLink` (ім'я-логотип) | hover, focus, active (`aria-current="page"`), меню відкрите / закрите |
| `Header` | `name`, `items`, `language` (`UA` / `EN`), `languageHrefs` (адреси поточної сторінки обома мовами); логотип, навігація, перемикач мови | hover, focus, активна мова |
| `RoleChip` | `children` (назва ролі) | не інтерактивний |
| `ServiceCard` | `image`, `title`, `description`, необов'язковий `imageAlt` | не інтерактивний |
| `ProcessNote` | `children` (короткий текст у акцентній картці) | не інтерактивний |

Деталі:

- `Button` без `href` приймає `disabled`, `onClick`, `type`; з `href` вони заборонені типами (`disabled?: never`).
- `FormField` у стані помилки: `aria-invalid`, межа `danger`, іконка й текст під полем, зв'язок через `aria-describedby`.
- Текст інтерфейсу українською, мова чипів і підписів — як у макеті.

## Правила

1. Кольори, розміри тексту, радіуси, тіні й пропорції тільки з токенів `@theme`.
2. Класів, яких немає в `@theme`, не використовувати: `text-white`, `bg-black`, `text-lg`, `rounded-lg`, `shadow-md`, `font-bold`, `max-w-3xl`.
3. Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах). Токени розкладки (`max-w-page`, `py-section`, `px-page-x`, `size-glow`) тільки на сторінках.
4. Довільні значення в квадратних дужках заборонені: `p-[13px]`, `h-[150px]`, `text-[#1f4d46]`.
5. Нових кольорів не додавати. Потрібен інший колір — спитай мене.
6. Готові компоненти використовувати замість нових: кнопка це `Button`, поле це `FormField`.
7. Кожен інтерактивний елемент має стани default, hover, focus, disabled; поле форми ще й помилку. Фокус: `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink`.
8. Вимкнена кнопка через `aria-disabled` (не `disabled`), з поясненням `disabledReason`. Стилі hover обмежувати `not-aria-disabled:`.
9. Картинки лежать у `src/assets` і імпортуються (`import logo from "@/assets/logo.svg"`), у `next/image` іде імпортований об'єкт.
10. Після змін у компоненті оновлювати його історію й документацію в Storybook (скіл `storybook`). Змінив токен — перевір `src/stories/Tokens.mdx`.
11. Ширини курсу в класах Tailwind: 375 без префікса, 768 `md:`, 1024 `lg:`, 1440 `xl:` (діє від 1280). `sm:` і `2xl:` не використовувати.
12. Секції сторінок лежать у `src/components/sections/`, одна секція один компонент. Це не компоненти системи: історій у Storybook вони не потребують.
13. Шапка і футер — лише в `src/app/RootDocument.tsx` (через `SiteShell`), сторінки їх не повторюють. Кореневих layout сайту два: `src/app/(uk)/layout.tsx` (`lang="uk"`) і `src/app/en/layout.tsx` (`lang="en"`); адмінка має свій, `src/app/(admin)/layout.tsx`, без шапки, футера й `globals.css`; 404 в `src/app/global-not-found.tsx`, а для неіснуючих адрес під `/en` в `src/app/en/not-found.tsx` (через `rewrites` у `next.config.ts` і сторінку `en/page-not-found`); текст обох спільний, `sections/NotFoundMessage.tsx`.

### Прийняті винятки (аудит не піднімає їх повторно)

- Позиції кіл світіння в hero (`-top-16`, `-left-20`, `bottom-16`, `top-16`, `left-1/3`) і на фоні сторінок «Про мене» та «Контакти» (`GlowBackground`; ще `top-1/4`, `top-1/3`, `top-1/2`, `top-2/3`, `top-3/4`, `right-0`): декоративне позиціонування поза набором 8–32 px.
- Логотип `h-10` (40px) у шапці (на 1024–1279 `lg:h-8`, 32px, щоб українське меню не стискало логотип) й `gap-16` (64px) між блоками тексту в hero.
- Фото Луни в секції «Трохи про мене» квадратне (`aspect-square`, стандартний клас Tailwind, не токен `@theme`): у пропорції `aspect-portrait` воно було зависоким.
- Фото у вступі сторінки «Контакти» теж квадратне (`aspect-square`): інші пропорції обрізали б малюнок.
- Посилання-логотип у шапці без hover: лише focus.
- Службові утиліти поза `@theme`: `z-10`, `z-20`, `opacity-50`, `bg-surface-header/80`, `outline-2 outline-offset-2`, `underline-offset-4`, `sr-only` (візуально прихований текст для скрінрідера, префікс «Помилка:» у `FormField`, поле-пастка від ботів у формі заявки), `resize-y` (розтягування багаторядкового поля).
- Відступи поза набором нічим не блокуються (Tailwind 4 це не дозволяє): правило тримається на цьому файлі й аудиті, лінтера немає.
- Двомовність: `/` (UA) і `/en` (EN) збирає один компонент `HomePage` (`src/components/sections/HomePage.tsx`) з тих самих секцій; кожна секція приймає `locale` (`uk` за замовчуванням). Тексти сторінки лежать у `src/lib/content.ts`, тексти форми в `src/lib/contact-form.ts`. EN для Послуг і «Про мене» дослівно з `docs/homepage.md`, решта EN-текстів складена як чернетка, яку Марина погодила; змінюючи текст, правити обидві мови. Тексти списку робіт і сторінки кейсу теж у `content.ts` (`work`).

## Анімації (GSAP)

- Для анімацій на сайті використовуємо GSAP; інших бібліотек анімацій не додавати. Перед роботою з анімаціями дивись скіл `motion` (наші правила руху) і скіли `gsap-*` (насамперед `gsap-react` і `gsap-scrolltrigger`).
- Налаштування одне: `src/lib/gsap.ts` (реєстрація плагінів). `gsap`, `ScrollTrigger`, `useGSAP` імпортувати тільки з `@/lib/gsap`; новий плагін реєструвати там само.
- Код анімацій живе в клієнтських компонентах-обгортках у `src/components/motion/` (`"use client"`; теку створити з першою анімацією). Секції й сторінки лишаються серверними та лише загортають у них свій вміст.
- Анімацію запускати через `useGSAP` зі `scope` на власний елемент: тоді вона прибирається сама при переході на іншу сторінку.
- `prefers-reduced-motion: reduce` (людям шкодить рух): прибираємо зсуви, масштабування, розкриття `clip-path`, паралакс і малювання ліній; лишається лише плавне проявлення (`opacity`) і перехід між сторінками (crossfade). У GSAP це `gsap.matchMedia()` з двома умовами (`full`: `no-preference`, `calm`: `reduce`), у Tailwind `motion-reduce:` скидає `translate` і `scale`. Новий рух завжди має гілку `calm` без переміщення. Вміст ніколи не лишається прихованим.
- Вміст не ховати через CSS чи класи: без JavaScript він має бути видимим. Початковий стан задає сам GSAP (`from` / `fromTo`). Єдиний виняток — перший екран (нижче).
- Анімувати `transform` і `opacity`, не розміри й відступи (фото першого екрана розкривається через `clip-path`). `markers` ScrollTrigger у коміт не потрапляють.
- Вихід першого екрана: `motion/IntroAnimation.tsx` (~1,4 с, не довше 1,5 с). Секція загортає в нього вміст і позначає елементи `data-intro`: `eyebrow`, `title` (по словах, `SplitText`), `item`, `media`. Нова сторінка теж має так робити.
- Поява при скролі: `motion/ScrollReveal.tsx`. Обгортає вміст кожної сторінки (`HomePage`, `AboutPage`, `ContactPage`, `WorkPage`, `CasePage`) і футер. Нову секцію лише позначати атрибутом `data-reveal`: `title` (заголовки, по словах), `item` (абзаци, рядки списків, картки, кнопки), `line` (лінії зліва направо; лінія — окремий елемент `h-px bg-line`, не `border`), `media` (фото, розкривається згори). На першому екрані — `data-intro`, не `data-reveal`.
- Одна поява триває 500–800 мс, кожен елемент з'являється один раз (`data-revealed`, `once`).
- Обгортки в `motion/` не роблять `display: contents`: Next тоді не прокручує нову сторінку нагору.
- Фото трохи рухається за скролом: `data-parallax` на рамці з `overflow-hidden`.
- Щоб екран не блимав, `motion/intro-gate.ts` (скрипт у `<head>`) до старту ставить `data-intro-pending` на `<html>`, а `globals.css` ховає `[data-intro]`. Без JavaScript атрибута немає (з вимкненим рухом він є, екран проявляється без зсувів); якщо анімація не стартувала за 3 с, вміст показується без неї.

## Кейси (Keystatic)

- Конфіг: `keystatic.config.ts` у корені (колекція `work`). Сховище: у продакшн-збірці `github` (`mknutareva-ctrl/marynaknutareva`), у `npm run dev` — `local`. GitHub-режим локально вмикає `NEXT_PUBLIC_KEYSTATIC_GITHUB=1`.
- Кейси: `content/work/<slug>/`: `index.mdoc` (поля й український текст) і `contentEn.mdoc` (англійський текст).
- Картинки кейсів: `public/images/work/<slug>/` (обкладинка й картинка для шерингу). Теку `<slug>` Keystatic додає сам. Картинки з текстів — окремо, в `public/images/work-uk/<slug>/` і `public/images/work-en/<slug>/`: у спільній теці GitHub-режим не зберігає однаково названі файли. Це виняток із правила 9: у `src/assets` вони не лежать.
- Адмінка: `src/app/(admin)/layout.tsx` і `src/app/(admin)/keystatic/`, її API в `src/app/api/keystatic/[...params]/route.ts`. Адмінка англійською.
- GitHub-режиму потрібні `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG` (файли `.env*` і Vercel). Без перших трьох збірка проходить, а `/api/keystatic` віддає 503.
- Збереження на живому сайті — це коміт прямо в `main` (гілок в адмінці не створювати), він запускає деплой. Перед локальною роботою роби `git pull`.
- Slug вводиться окремим полем: лише `a-z`, `0-9` і дефіс.
- Сайт показує лише опубліковані кейси (без `draft`), за полем `order`. Читає їх тільки `src/lib/work.ts` (`getWorks`, `getWork`): іншими шляхами кейси не брати, щоб чернетки не просочилися.
- Сторінки: `/work`, `/work/[slug]` і `/en/work`, `/en/work/[slug]` (секції `WorkPage`, `CasePage`); блок на головній `Works` показує перші три. Чернетка за прямою адресою віддає 404.
- Без жодного опублікованого кейсу `generateStaticParams` віддає заглушку `_none` (з Cache Components порожній масив ламає збірку).
- Розміри картинок для `next/image` читаються з файлів (`sharp`). Текст кейсу малює `CaseBody` (Markdoc); новий тип блоку з редактора (таблиця, код) потребує там свого оформлення.
- Нові та змінені кейси з'являються на опублікованому сайті лише після деплою.
- Превʼю чернеток: кнопка в редакторі (`previewUrl`) веде на `/preview/start?slug=…`, той вмикає Draft Mode; читання в `src/lib/preview.ts` (`getCase`): на живому сайті прямо з GitHub з токеном із cookie `keystatic-gh-access-token` і лише з правом запису, локально з файлів. Картинки віддає `/preview/image`, плашка з виходом — `sections/PreviewBanner.tsx`. Поза превʼю чернеток не видно.

## SEO і шеринг

- Метадані сторінок збирає `src/lib/metadata.ts`: `metadataBase` (адреса живого сайту), спільна картинка `public/og-default.jpg`, `pageMetadata`. Нова сторінка має свій `title` через `pageMetadata` (Next замінює `openGraph` з layout цілком, тому `openGraph` вручну не писати).
- Картинка кейсу для шерингу — поле OG в адмінці; якщо порожнє, спільна.
- `src/app/robots.ts` і `src/app/sitemap.ts` дають `/robots.txt` та `/sitemap.xml`. Кейси в карту потрапляють самі (лише опубліковані); нову сторінку додавай у список `pages` у `sitemap.ts`.

## Форма заявки

- Серверна функція (Server Action) `submitContact` лежить у `src/app/contact/actions.ts`; тексти (UA й EN), типи й перевірка полів у `src/lib/contact-form.ts`, мова приходить у дію прихованим полем `locale`, форма в `src/components/sections/ContactForm.tsx`.
- Порядок: пастка для ботів, перевірка полів, лист. Лист надсилається через Resend (`resend.emails.send()`, клієнт створюється всередині функції): від `onboarding@resend.dev`, отримувач у `CONTACT_EMAIL`, `replyTo` — пошта відвідувача, текст простий (`text`).
- Будь-який збій (немає ключа, виняток, `error` у відповіді Resend) обробляється однаково: статус `failed`, форма зберігає введене, над нею повідомлення про збій; помилка йде в `console.error` на сервері без ключа.
- Ключ лежить у змінній `RESEND_API_KEY`, адреса отримувача в `CONTACT_EMAIL`: обидві в `.env.local` і в змінних середовища Vercel. Файли `.env*` у `.gitignore`.
- Файли `.env*` не читаємо й не відкриваємо; ключ у код і в документацію не записуємо.

## Посилання

- План сайту: `docs/plan-saitu-portfolio.html`
- Опис головної сторінки (блоки, тексти, поведінка на 375/768/1024/1440): `docs/homepage.md`
- Спільне для всіх сторінок (шапка з навігацією, футер): `docs/layout.md`
- Опис сторінки «Про мене» (`/about` і `/en/about`: секції, тексти, поведінка на 375/768/1024/1440): `docs/about.md`
- Опис сторінки «Контакти» (`/contact` і `/en/contact`: секції, тексти, поведінка на 375/768/1024/1440): `docs/contact.md`
- Storybook: `npm run storybook`, http://localhost:6006. Історії `Components/*` лежать поруч із компонентами, токени на сторінці `Foundations/Tokens` (`src/stories/Tokens.mdx`), конфіг у `.storybook/`.
