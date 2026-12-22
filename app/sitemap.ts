import type { MetadataRoute } from "next";
import { getArticlePaths, getArticles } from "@/app/blog/utils";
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
  const dates = Object.fromEntries(getArticles("en").map((a) => [`/blog/${a.slug}`, a.publishedAt]));
  const articles = getArticlePaths().flatMap((paths) =>
    LANGS.map((lang) => ({
      url: url(href(lang, paths[lang])),
      lastModified: dates[paths.en],
      alternates: { languages: { en: url(paths.en), fr: url(href("fr", paths.fr)) } },
    })),
  );
  return [...pages, ...articles];
}
