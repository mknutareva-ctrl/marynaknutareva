import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import { canPreview } from "@/lib/preview";

/** Вхід у превʼю за посиланням з адмінки: `/preview/start?slug=…` (опція `previewUrl`). */
export async function GET(request: Request) {
  const slug = new URL(request.url).searchParams.get("slug") ?? "";
  // Адреса для переходу складається з перевіреного slug, тож на чужий сайт не повести.
  if (!/^[a-z0-9-]+$/.test(slug)) return new Response("Invalid slug", { status: 400 });

  if (!(await canPreview())) {
    return new Response(
      '<!doctype html><meta charset="utf-8"><title>Превʼю</title>' +
        '<p>Щоб відкрити превʼю, увійдіть в <a href="/keystatic">адмінку</a> через GitHub ' +
        "і натисніть кнопку превʼю ще раз.</p>",
      { status: 401, headers: { "Content-Type": "text/html; charset=utf-8" } },
    );
  }

  (await draftMode()).enable();
  redirect(`/work/${slug}`);
}
