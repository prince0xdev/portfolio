import type { Metadata } from "next";
import { href, type Lang } from "@/lib/i18n";

interface Page {
  lang: Lang;
  /** Address in each language, without the /fr prefix. */
  paths: Record<Lang, string>;
  title: string;
  description: string;
  /** Name of its preview in app/share: home, projects, blog, project-<slug> or article-<id>. */
  share: string;
  /** Set for an article. */
  publishedAt?: string;
}

export const samePath = (path: string) => ({ en: path, fr: path });
export const sharePicture = (lang: Lang, name: string) => `/share/${lang}/${name}.jpg`;

/** Everything search engines, social networks and assistants read about a page. */
export function pageMetadata({ lang, paths, title, description, share, publishedAt }: Page): Metadata {
  const url = href(lang, paths[lang]);
  const images = [{ url: sharePicture(lang, share), width: 1200, height: 630, alt: title, type: "image/jpeg" }];
  const shared = {
    title,
    description,
    url,
    images,
    siteName: "Prince Ekpinse",
    locale: lang === "fr" ? "fr_FR" : "en_US",
    alternateLocale: lang === "fr" ? "en_US" : "fr_FR",
  };
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { en: href("en", paths.en), fr: href("fr", paths.fr), "x-default": paths.en },
      types: { "text/plain": [{ url: "/llms.txt", title: "Summary of the site for AI assistants" }] },
    },
    openGraph: publishedAt ? { ...shared, type: "article", publishedTime: publishedAt, authors: ["Prince Ekpinse"] } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images, creator: "@prince0xdev" },
  };
}
