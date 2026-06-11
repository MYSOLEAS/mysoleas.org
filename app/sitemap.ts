import type { MetadataRoute } from "next";
import { navLinks } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { getJournalPosts } from "@/lib/journal";

export default function sitemap(): MetadataRoute.Sitemap {
  const pageHrefs: string[] = ["/", ...navLinks.map((link) => link.href)];
  const pages = pageHrefs
    .filter((href, index, items) => items.indexOf(href) === index)
    .map((href) => ({
      url: `${siteConfig.url}${href}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: href === "/" ? 1 : 0.7,
    }));

  const posts = getJournalPosts().map((post) => ({
    url: `${siteConfig.url}/journal/${post.slug}`,
    lastModified: new Date(post.date),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...pages, ...posts];
}
