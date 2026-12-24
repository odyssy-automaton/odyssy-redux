import type { MetadataRoute } from "next";
import { getPosts } from "@/lib/journal";
import { SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE.url },
    { url: `${SITE.url}/archive` },
    { url: `${SITE.url}/journal` },
    ...getPosts().filter((p) => !p.sample).map((p) => ({ url: `${SITE.url}/journal/${p.slug}`, lastModified: p.date })),
  ];
}
