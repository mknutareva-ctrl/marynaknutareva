import type { Metadata } from "next";
import { CasePage } from "@/components/sections/CasePage";
import { content } from "@/lib/content";
import { pageMetadata } from "@/lib/metadata";
import { getCase } from "@/lib/preview";
import { getWorkParams } from "@/lib/work";

// Чернетки й неіснуючі адреси мають віддавати справжній статус 404: ensureStatic змушує дочекатися
// готової сторінки, а не віддавати спершу заготовку з кодом 200. Перевірка
// миттєвої навігації в `npm run dev` на notFound() реагує помилкою, тож для цього маршруту її вимкнено.
export const instant = false;
export const ensureStatic = "navigation";

export function generateStaticParams() {
  return getWorkParams();
}

export async function generateMetadata({ params }: PageProps<"/en/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = await getCase(slug, "en");
  if (!work) return {};
  return pageMetadata({
    locale: "en",
    title: `${work.title} — ${content.en.work.metaTitleSuffix}`,
    ogTitle: work.title,
    description: work.summary,
    // Без картинки в полі OG лишається спільна.
    image: work.og ? { url: work.og.src, width: work.og.width, height: work.og.height } : undefined,
  });
}

export default async function Case({ params }: PageProps<"/en/work/[slug]">) {
  const { slug } = await params;
  return <CasePage slug={slug} locale="en" />;
}
