import { makeRouteHandler } from "@keystatic/next/route-handler";
import config from "../../../../../keystatic.config";

// У GitHub-режимі поза `npm run dev` Keystatic кидає помилку вже під час імпорту, якщо немає
// ключів, і ламає збірку. Тому без ключів обробник не створюємо, а відповідаємо поясненням.
const missingKeys =
  config.storage.kind === "github" &&
  process.env.NODE_ENV !== "development" &&
  !(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
    process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
    process.env.KEYSTATIC_SECRET
  );

function notConfigured() {
  return new Response("Keystatic is not configured: GitHub environment variables are missing.", {
    status: 503,
  });
}

export const { GET, POST } = missingKeys
  ? { GET: notConfigured, POST: notConfigured }
  : makeRouteHandler({ config });
