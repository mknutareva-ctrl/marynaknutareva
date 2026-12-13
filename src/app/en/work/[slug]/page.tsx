import type { Metadata } from "next";
import { CasePage } from "@/components/sections/CasePage";
import { content } from "@/lib/content";
import { getWork, getWorkParams } from "@/lib/work";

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
  const work = await getWork(slug, "en");
  if (!work) return {};
  const image = work.og ?? work.cover;
  return {
    title: `${work.title} — ${content.en.work.metaTitleSuffix}`,
    description: work.summary,
    openGraph: {
      title: work.title,
      description: work.summary,
      images: [{ url: image.src, width: image.width, height: image.height }],
    },
  };
}

export default async function Case({ params }: PageProps<"/en/work/[slug]">) {
  const { slug } = await params;
  return <CasePage slug={slug} locale="en" />;
}
