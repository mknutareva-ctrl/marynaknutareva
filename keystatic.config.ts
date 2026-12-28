import { collection, config, fields } from "@keystatic/core";

/** Обкладинка й картинка для шерингу. Теку з slug кейсу Keystatic додає сам. */
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
} as const;

// Картинки кожного тексту лежать окремо. У спільній теці однакові назви файлів (зокрема cover чи
// og) дають два однакові шляхи в коміті, і GitHub відхиляє збереження.
const workImagesUk = {
  directory: "public/images/work-uk",
  publicPath: "/images/work-uk/",
} as const;
const workImagesEn = {
  directory: "public/images/work-en",
  publicPath: "/images/work-en/",
} as const;

const tag = fields.text({
  label: "Tag",
  description: "One word or short phrase. Example: «Вебсайт» or “website”.",
  validation: { isRequired: true },
});

// На живому сайті (продакшн-збірка) адмінка зберігає прямо в репозиторій на GitHub.
// У `npm run dev` пише файли в проєкт, а GitHub-режим вмикається змінною
// NEXT_PUBLIC_KEYSTATIC_GITHUB=1. Обидві змінні Next підставляє і в клієнтський код.
const useGitHub =
  process.env.NODE_ENV === "production" || process.env.NEXT_PUBLIC_KEYSTATIC_GITHUB === "1";

export default config({
  storage: useGitHub
    ? { kind: "github", repo: "mknutareva-ctrl/marynaknutareva" }
    : { kind: "local" },
  locale: "en-US",
  collections: {
    work: collection({
      label: "Work",
      path: "content/work/*/",
      slugField: "slug",
      // Текст кейсу по центру, решта полів збоку.
      entryLayout: "content",
      format: { contentField: "contentUk" },
      columns: ["order", "draft"],
      // Кнопка превʼю в редакторі кейсу: показує збережену версію, зокрема чернетку.
      previewUrl: "/preview/start?slug={slug}",
      // Порядок полів у формі: тексти кейсу, картинки, наприкінці порядок і чернетка.
      schema: {
        titleUk: fields.text({
          label: "Title (Ukrainian)",
          description:
            "Heading of the card and the case page, in Ukrainian. For a study project, add «(навчальний проєкт)» at the end. Example: «dr. OLENA: сайт спеціаліста з Longevity».",
          validation: { isRequired: true },
        }),
        titleEn: fields.text({
          label: "Title (English)",
          description:
            "The same heading in English. For a study project, add “(learning project)” at the end. Example: “dr. OLENA: website for a longevity specialist”.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The end of the page link, the same for both languages. Small Latin letters, digits and hyphens only. Do not add “study project”. Example: dr-olena gives /work/dr-olena.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a–z), digits and hyphens. No spaces.",
            },
          },
        }),
        sphere: fields.select({
          label: "Field",
          description: "Pick the area of the project. Not shown on the site yet. Example: Health & longevity.",
          options: [
            { label: "Health & longevity", value: "health" },
            { label: "Beauty & care", value: "beauty" },
            { label: "Education", value: "education" },
            { label: "Events & communities", value: "events" },
          ],
          defaultValue: "health",
        }),
        status: fields.select({
          label: "Project status",
          description: "Pick the current stage. It is shown on the card and the case page. Example: In development.",
          options: [
            { label: "Design in progress", value: "design-in-progress" },
            { label: "Design ready", value: "design-ready" },
            { label: "In development", value: "in-development" },
            { label: "Launched", value: "launched" },
          ],
          defaultValue: "design-in-progress",
        }),
        year: fields.integer({
          label: "Year",
          description: "The year the work was done, four digits. Example: 2026.",
          validation: { isRequired: true },
        }),
        durationUk: fields.text({
          label: "Duration (Ukrainian)",
          description: "Optional. How long your work took, in Ukrainian. Example: «2 місяці».",
        }),
        durationEn: fields.text({
          label: "Duration (English)",
          description: "Optional. The same in English. Example: “2 months”.",
        }),
        roleUk: fields.text({
          label: "Your role (Ukrainian)",
          description: "What you did in the project, in Ukrainian. Example: «UX/UI-дизайнерка».",
          validation: { isRequired: true },
        }),
        roleEn: fields.text({
          label: "Your role (English)",
          description: "The same in English. Example: “UX/UI designer”.",
          validation: { isRequired: true },
        }),
        topicsUk: fields.array(tag, {
          label: "Tags (Ukrainian)",
          description:
            "Short words about the project, one per item. Shown on the card and the case page. Example: «Вебсайт», «Здоров'я».",
          itemLabel: (props) => props.value,
        }),
        topicsEn: fields.array(tag, {
          label: "Tags (English)",
          description: "The same tags in English, in the same order. Example: “website”, “health”.",
          itemLabel: (props) => props.value,
        }),
        summaryUk: fields.text({
          label: "Short description (Ukrainian)",
          description:
            "One or two sentences, up to 160 characters. Shown on the card, the case page and in search results. Example: «Структура й дизайн сайту для продажу консультацій спеціаліста з Longevity».",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        summaryEn: fields.text({
          label: "Short description (English)",
          description:
            "The same in English, up to 160 characters. Example: “Structure and design of a website for selling longevity consultations”.",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        link: fields.url({
          label: "Project link",
          description:
            "Optional. Full address of the live website or Figma prototype, if you are allowed to show it. Example: https://example.com.",
        }),
        linkEn: fields.url({
          label: "Project link (English)",
          description:
            "Optional. Fill in only if the English page must lead to a different address. If empty, “Project link” is used. Example: https://example.com/en.",
        }),
        contentUk: fields.markdoc({
          label: "Case text (Ukrainian)",
          description:
            "The task, your contribution and process, the solution. Add pictures as WebP. A caption is a short line without a full stop right under a picture. Example: «**Задача.** Створити сайт для продажу консультацій».",
          options: { image: workImagesUk },
        }),
        contentEn: fields.markdoc({
          label: "Case text (English)",
          description:
            "The same text in English. Add pictures as WebP; you can use the same files as in the Ukrainian text. A caption is a short line without a full stop right under a picture. Example: “**Task.** Create a website for selling consultations.”",
          options: { image: workImagesEn },
        }),
        cover: fields.image({
          label: "Cover picture",
          description: "The picture on the card and the case page. WebP, best in 4:3. Example: cover.webp, 1600 × 1200.",
          ...workImages,
          validation: { isRequired: true },
        }),
        coverAltUk: fields.text({
          label: "Cover description (Ukrainian)",
          description:
            "Say what is in the picture; screen readers read it aloud. Example: «Макет сайту dr. OLENA на ноутбуці».",
          validation: { isRequired: true },
        }),
        coverAltEn: fields.text({
          label: "Cover description (English)",
          description: "The same description in English. Example: “dr. OLENA website mockup on a laptop”.",
          validation: { isRequired: true },
        }),
        og: fields.image({
          label: "Sharing picture",
          description:
            "Optional. Shown when the link is sent in a messenger. JPG or PNG. Example: og.png, 1200 × 630. If empty, the shared site picture is used.",
          ...workImages,
        }),
        order: fields.integer({
          label: "Order in the list",
          description: "A whole number, 1 comes first. Do not repeat another work's number. Example: 1.",
          validation: { isRequired: true },
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick to hide this work from the site. Example: tick it while the text is not ready.",
          defaultValue: false,
        }),
      },
    }),
  },
});
