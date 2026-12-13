import { readFile } from "node:fs/promises";
import path from "node:path";
import { createReader } from "@keystatic/core/reader";
import Markdoc, { type Config, type RenderableTreeNode } from "@markdoc/markdoc";
import { cacheLife } from "next/cache";
import sharp from "sharp";
import keystaticConfig from "../../keystatic.config";
import { content, type Locale } from "./content";

/** Картинка з `public/` зі справжніми розмірами файлу (для `next/image`). */
export type WorkImage = { src: string; width: number; height: number };

export type Work = {
  slug: string;
  title: string;
  role: string;
  year: number;
  tags: string[];
  summary: string;
  status: string;
  duration: string;
  link: string | null;
  cover: WorkImage;
  coverAlt: string;
  og: WorkImage | null;
};

export type WorkWithContent = Work & { body: RenderableTreeNode };

const reader = createReader(process.cwd(), keystaticConfig);

// Збірка тримає дані «назавжди» (нові кейси приходять із новим деплоєм). У `npm run dev`
// правки з адмінки мають з'являтися одразу, тому там запис майже відразу застаріває.
function keepFresh() {
  if (process.env.NODE_ENV === "development") cacheLife({ stale: 300, revalidate: 1, expire: 86400 });
  else cacheLife("max");
}

async function readImage(src: string): Promise<WorkImage> {
  // Файл читається в пам'ять: зі шляхом sharp тримав би його відкритим, і на Windows
  // картинку не вдалося б замінити чи видалити, поки працює `npm run dev`.
  const file = path.join(process.cwd(), "public", decodeURI(src));
  const { width, height, orientation = 1 } = await sharp(await readFile(file)).metadata();
  // EXIF-орієнтація 5–8 означає, що картинку показують повернутою на 90°.
  // Оптимізатор Next не знаходить файл, якщо в назві лишити `+` (а також `#` чи `?`) некодованим.
  const url = src.replace(/[+#?]/g, encodeURIComponent);
  return orientation >= 5 ? { src: url, width: height, height: width } : { src: url, width, height };
}

/** Лише опубліковані кейси, за полем «Order». Єдине місце, де сайт читає кейси: чернетки відсіюються тут. */
async function readPublished() {
  const all = await reader.collections.work.all();
  return all
    .filter(({ entry }) => !entry.draft)
    .sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.slug.localeCompare(b.slug));
}

type Entry = Awaited<ReturnType<typeof readPublished>>[number]["entry"];

async function toWork(slug: string, entry: Entry, locale: Locale): Promise<Work> {
  const en = locale === "en";
  return {
    slug,
    title: en ? entry.titleEn : entry.titleUk,
    role: en ? entry.roleEn : entry.roleUk,
    year: entry.year as number,
    tags: [...(en ? entry.topicsEn : entry.topicsUk)],
    summary: en ? entry.summaryEn : entry.summaryUk,
    status: content[locale].work.statuses[entry.status],
    duration: en ? entry.durationEn : entry.durationUk,
    link: entry.link,
    cover: await readImage(entry.cover),
    coverAlt: en ? entry.coverAltEn : entry.coverAltUk,
    og: entry.og ? await readImage(entry.og) : null,
  };
}

export async function getWorks(locale: Locale): Promise<Work[]> {
  "use cache";
  keepFresh();
  const published = await readPublished();
  return Promise.all(published.map(({ slug, entry }) => toWork(slug, entry, locale)));
}

/** Опублікований кейс із текстом, або `null`: чернетки й неіснуючі адреси. */
export async function getWork(slug: string, locale: Locale): Promise<WorkWithContent | null> {
  "use cache";
  keepFresh();
  const found = (await readPublished()).find((item) => item.slug === slug);
  if (!found) return null;

  const { node } = await (locale === "en" ? found.entry.contentEn() : found.entry.contentUk());

  // Розміри кожної картинки з тексту читаються з файлу й ідуть атрибутами в дерево.
  const sizes = new Map<string, WorkImage>();
  for (const child of node.walk()) {
    if (child.type === "image") sizes.set(child.attributes.src, await readImage(child.attributes.src));
  }

  const markdocConfig: Config = {
    nodes: {
      // Без обгортки <article>: її ставить сторінка.
      document: { ...Markdoc.nodes.document, render: undefined },
      image: {
        render: "CaseImage",
        attributes: {
          src: { type: String, required: true },
          alt: { type: String },
          width: { type: Number },
          height: { type: Number },
        },
        transform(image) {
          const size = sizes.get(image.attributes.src);
          return new Markdoc.Tag("CaseImage", { alt: image.attributes.alt ?? "", ...size });
        },
      },
      heading: {
        ...Markdoc.nodes.heading,
        transform(heading, config) {
          // h1 на сторінці один (назва кейсу), тому заголовки тексту починаються з h2.
          const level = Math.max(2, heading.attributes.level);
          return new Markdoc.Tag(level === 2 ? "CaseHeading" : "CaseSubheading", {}, heading.transformChildren(config));
        },
      },
      paragraph: { ...Markdoc.nodes.paragraph, render: "CaseParagraph" },
      list: {
        ...Markdoc.nodes.list,
        transform(list, config) {
          return new Markdoc.Tag(list.attributes.ordered ? "CaseOrderedList" : "CaseList", {}, list.transformChildren(config));
        },
      },
      link: { ...Markdoc.nodes.link, render: "CaseLink" },
      blockquote: { ...Markdoc.nodes.blockquote, render: "CaseQuote" },
      hr: { render: "CaseDivider" },
    },
  };

  // Дерево з класів Markdoc → прості об'єкти, щоб їх можна було покласти в кеш.
  const body = JSON.parse(JSON.stringify(Markdoc.transform(node, markdocConfig))) as RenderableTreeNode;
  return { ...(await toWork(slug, found.entry, locale)), body };
}

/**
 * Адреси для `generateStaticParams`: лише опубліковані кейси. З Cache Components порожній масив
 * ламає збірку, тому без жодного кейсу віддаємо заглушку з символом, якого не буває в slug:
 * сторінка для неї показує 404.
 */
export async function getWorkParams() {
  const works = await getWorks("uk");
  return works.length > 0 ? works.map(({ slug }) => ({ slug })) : [{ slug: "_none" }];
}
