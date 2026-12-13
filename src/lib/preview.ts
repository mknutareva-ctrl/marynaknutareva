import { createReader } from "@keystatic/core/reader";
import { createGitHubReader } from "@keystatic/core/reader/github";
import { cookies, draftMode } from "next/headers";
import { cache } from "react";
import keystaticConfig from "../../keystatic.config";
import type { Locale } from "./content";
import { buildWork, getWork, measureImage, readImage, type ImageLoader, type WorkWithContent } from "./work";

// Превʼю чернеток. На живому сайті кейс і картинки беруться прямо з GitHub (гілка main), тому
// збережене в адмінці видно без деплою. У `npm run dev` (сховище `local`) — з файлів проєкту.

const { storage } = keystaticConfig;
const repo = storage.kind === "github" ? (storage.repo as `${string}/${string}`) : null;

const imagePath = /^\/images\/work(-uk|-en)?\//;

/**
 * Токен GitHub із cookie, яку Keystatic ставить після входу. Репозиторій публічний, тому самого
 * входу замало: потрібне право запису в нього.
 */
const getEditorToken = cache(async (): Promise<string | null> => {
  const token = (await cookies()).get("keystatic-gh-access-token")?.value;
  if (!token || !repo) return null;
  const response = await fetch(`https://api.github.com/repos/${repo}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  if (!response.ok) return null;
  const { permissions } = (await response.json()) as { permissions?: { push?: boolean } };
  return permissions?.push ? token : null;
});

/** Чи може цей запит дивитися чернетки (без огляду на режим превʼю). */
export async function canPreview() {
  return repo === null || (await getEditorToken()) !== null;
}

/** Файл картинки кейсу з репозиторію, або `null`: чужий шлях, немає доступу чи файлу. */
export async function fetchPreviewImage(src: string): Promise<Response | null> {
  const token = await getEditorToken();
  if (!repo || !token || !imagePath.test(src) || src.split("/").includes("..")) return null;
  const file = src.split("/").map(encodeURIComponent).join("/");
  const response = await fetch(`https://raw.githubusercontent.com/${repo}/HEAD/public${file}`, {
    headers: { Authorization: `Bearer ${token}` },
    cache: "no-store",
  });
  return response.ok ? response : null;
}

export function isPreviewImage(src: string) {
  return src.startsWith("/preview/");
}

const loadGitHubImage: ImageLoader = async (src) => {
  const path = decodeURI(src);
  const response = await fetchPreviewImage(path);
  if (!response) throw new Error(`Preview: picture not found in the repository: ${path}`);
  const url = `/preview/image?path=${encodeURIComponent(path)}`;
  return measureImage(url, new Uint8Array(await response.arrayBuffer()));
};

/** Кейс для сторінки: звичайним відвідувачам лише опублікований, у превʼю — будь-який і свіжий. */
export async function getCase(slug: string, locale: Locale): Promise<WorkWithContent | null> {
  const { isEnabled } = await draftMode();
  if (!isEnabled) return getWork(slug, locale);

  // Локально файли проєкту і так свіжі, а картинки лежать на диску.
  if (!repo) {
    const entry = await createReader(process.cwd(), keystaticConfig).collections.work.read(slug);
    if (!entry) return null;
    return buildWork(slug, entry, locale, readImage);
  }

  const token = await getEditorToken();
  // Вхід застарів: показуємо те саме, що й усім.
  if (!token) return getWork(slug, locale);
  const entry = await createGitHubReader(keystaticConfig, { repo, token }).collections.work.read(slug);
  return entry ? buildWork(slug, entry, locale, loadGitHubImage) : null;
}
