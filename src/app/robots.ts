import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/metadata";

/** `/robots.txt`: сайт відкритий для пошукових роботів, крім адмінки, її API й превʼю чернеток. */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/keystatic", "/api/", "/preview/"] },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
