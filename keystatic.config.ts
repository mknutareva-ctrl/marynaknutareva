import { collection, config, fields } from "@keystatic/core";

/** Картинки кейсу. Теку з slug кейсу Keystatic додає сам. */
const workImages = {
  directory: "public/images/work",
  publicPath: "/images/work/",
} as const;

export default config({
  // Локальний режим: адмінка пише файли прямо в проєкт. GitHub підключимо пізніше.
  storage: { kind: "local" },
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
      schema: {
        titleUk: fields.text({
          label: "Title (Ukrainian)",
          description:
            "Heading of the card and the case page. For a study project, add «(навчальний проєкт)» at the end.",
          validation: { isRequired: true },
        }),
        titleEn: fields.text({
          label: "Title (English)",
          description:
            "The same heading for the English site. For a study project, add “(learning project)” at the end.",
          validation: { isRequired: true },
        }),
        slug: fields.text({
          label: "Page address (slug)",
          description:
            "The end of the page link, for example dr-olena gives /work/dr-olena. The same for both languages. Use only small Latin letters, digits and hyphens. Do not add “study project” here.",
          validation: {
            isRequired: true,
            pattern: {
              regex: /^[a-z0-9-]+$/,
              message: "Use only small Latin letters (a–z), digits and hyphens. No spaces.",
            },
          },
        }),
        roleUk: fields.text({
          label: "Your role (Ukrainian)",
          description: "What exactly you did in the project, for example «UX/UI-дизайнерка (End-to-End)».",
          validation: { isRequired: true },
        }),
        roleEn: fields.text({
          label: "Your role (English)",
          description: "For example “UX/UI designer (End-to-End)”.",
          validation: { isRequired: true },
        }),
        sphere: fields.select({
          label: "Field",
          description: "Shown above the title on the card and used for filtering.",
          options: [
            { label: "Health & longevity", value: "health" },
            { label: "Beauty & care", value: "beauty" },
            { label: "Education", value: "education" },
            { label: "Events & communities", value: "events" },
          ],
          defaultValue: "health",
        }),
        status: fields.select({
          label: "Status",
          description: "The label on the card and the case page.",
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
          description: "When the work was done, for example 2026.",
          validation: { isRequired: true },
        }),
        order: fields.integer({
          label: "Order",
          description:
            "Place of this work in the list: 1 comes first. Check that no other work has the same number.",
          validation: { isRequired: true },
        }),
        topicsUk: fields.array(
          fields.text({ label: "Tag", validation: { isRequired: true } }),
          {
            label: "Tags (Ukrainian)",
            description:
              "Shown on the card. One tag per line, for example «сайт», «лендінг», «інтернет-магазин», «платформа».",
            itemLabel: (props) => props.value,
          },
        ),
        topicsEn: fields.array(
          fields.text({ label: "Tag", validation: { isRequired: true } }),
          {
            label: "Tags (English)",
            description:
              "The same tags for the English site, for example “website”, “landing page”, “online store”, “platform”.",
            itemLabel: (props) => props.value,
          },
        ),
        summaryUk: fields.text({
          label: "Short description (Ukrainian)",
          description: "Up to 160 characters. Shown on the card and in search results.",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        summaryEn: fields.text({
          label: "Short description (English)",
          description: "Up to 160 characters. Shown on the card and in search results.",
          multiline: true,
          validation: { isRequired: true, length: { max: 160 } },
        }),
        durationUk: fields.text({
          label: "Duration (Ukrainian)",
          description: "Optional, for example «2 місяці».",
        }),
        durationEn: fields.text({
          label: "Duration (English)",
          description: "Optional, for example “2 months”.",
        }),
        cover: fields.image({
          label: "Cover picture",
          description: "The picture on the card.",
          ...workImages,
          validation: { isRequired: true },
        }),
        coverAltUk: fields.text({
          label: "Cover description (Ukrainian)",
          description:
            "Say in words what is in the picture. Read aloud by screen readers and shown if the picture does not load.",
          validation: { isRequired: true },
        }),
        coverAltEn: fields.text({
          label: "Cover description (English)",
          description: "The same description in English.",
          validation: { isRequired: true },
        }),
        link: fields.url({
          label: "Link",
          description: "Optional. The live website or a Figma prototype, if you are allowed to show it.",
        }),
        og: fields.image({
          label: "Sharing picture",
          description:
            "Optional. What people see when the link is sent in a messenger. If empty, the shared site picture is used.",
          ...workImages,
        }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Tick to keep this work hidden from the site.",
          defaultValue: false,
        }),
        contentUk: fields.markdoc({
          label: "Case text (Ukrainian)",
          description: "For the Ukrainian site: the task, your contribution and process, the solution.",
          options: { image: workImages },
        }),
        contentEn: fields.markdoc({
          label: "Case text (English)",
          description:
            "For the English site. If a picture here differs from one in the Ukrainian text, give its file a different name.",
          options: { image: workImages },
        }),
      },
    }),
  },
});
