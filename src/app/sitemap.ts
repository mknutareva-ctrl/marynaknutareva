import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";
import { getWorks } from "@/lib/work";

// Сторінки, що є обома мовами (шлях без `/en`).
const pages = ["/", "/work", "/about", "/contact"];

/** `/sitemap.xml`: усі сторінки й опубліковані кейси (без чернеток) обома мовами. */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const works = await getWorks("uk");
  const paths = [...pages, ...works.map(({ slug }) => `/work/${slug}`)];
  return paths.flatMap((path) => {
    const uk = `${siteUrl}${path === "/" ? "" : path}`;
    const en = `${siteUrl}/en${path === "/" ? "" : path}`;
    const alternates = { languages: { uk, en } };
    return [
      { url: uk, alternates },
      { url: en, alternates },
    ];
  });
}
