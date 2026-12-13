import { draftMode } from "next/headers";
import { fetchPreviewImage } from "@/lib/preview";

const types: Record<string, string> = {
  avif: "image/avif",
  gif: "image/gif",
  jpeg: "image/jpeg",
  jpg: "image/jpeg",
  png: "image/png",
  webp: "image/webp",
};

/** Картинка кейсу з GitHub для превʼю: нових файлів на сайті до деплою ще немає. */
export async function GET(request: Request) {
  const path = new URL(request.url).searchParams.get("path") ?? "";
  const type = types[path.split(".").pop()?.toLowerCase() ?? ""];
  const { isEnabled } = await draftMode();
  const file = isEnabled && type ? await fetchPreviewImage(path) : null;
  if (!file) return new Response("Not found", { status: 404 });
  return new Response(file.body, {
    headers: {
      "Content-Type": type,
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
