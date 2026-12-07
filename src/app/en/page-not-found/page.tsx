import { notFound } from "next/navigation";

/**
 * Сюди `next.config.ts` (rewrites, `fallback`) веде всі неіснуючі адреси під `/en`,
 * щоб 404 рендерилась в англійському layout: з `en/not-found.tsx` і статусом 404.
 */
export default function MissingEnglishPage() {
  notFound();
}
