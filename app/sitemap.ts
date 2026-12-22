import type { MetadataRoute } from "next";
import { getBlogPosts } from "@/app/blog/utils";
import { SITE_URL } from "@/data/links";
import { getProjects } from "@/data/projects";
import { href, LANGS } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => SITE_URL + (path === "/" ? "" : path);
  const paths = ["/", "/projects", "/blog", ...getProjects("en").map((p) => `/projects/${p.slug}`)];
  const pages = paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: url(href(lang, path)),
      lastModified: new Date().toISOString().split("T")[0],
      alternates: { languages: { en: url(path), fr: url(href("fr", path)) } },
    })),
  );
  const articles = getBlogPosts().map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));
  return [...pages, ...articles];
}
