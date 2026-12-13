"use server";

import { draftMode } from "next/headers";
import { redirect } from "next/navigation";
import type { Locale } from "@/lib/content";

/** Кнопка «Вийти з превʼю». Веде до списку робіт: сторінка чернетки після виходу віддала б 404. */
export async function exitPreview(locale: Locale) {
  (await draftMode()).disable();
  redirect(locale === "en" ? "/en/work" : "/work");
}
