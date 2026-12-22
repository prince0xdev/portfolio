import fs from "fs";
import path from "path";
import { LANGS, typeset, type Lang } from "@/lib/i18n";
import type { CoverId } from "@/components/ArticleCover";

type Metadata = {
  /** Same in both languages: links an article to its translation and its cover. */
  id: CoverId;
  title: string;
  publishedAt: string;
  summary: string;
  /** For search results, about 150 characters, when the summary is too long or too short. */
  description?: string;
};

export interface Article extends Metadata {
  slug: string;
  content: string;
  /** Reading time. */
  minutes: number;
}

const FOLDER = path.join(process.cwd(), "app", "blog", "posts");

function read(lang: Lang, file: string): Article {
  const source = fs.readFileSync(path.join(FOLDER, lang, file), "utf-8");
  const [, head, text] = /^---\s*([\s\S]*?)\s*---\s*([\s\S]*)$/.exec(source)!;
  const set = (value: string) => (lang === "fr" ? typeset(value) : value);
  const body = set(text);
  const metadata = Object.fromEntries(
    head.split("\n").map((line) => {
      const at = line.indexOf(":");
      return [line.slice(0, at).trim(), line.slice(at + 1).trim().replace(/^['"](.*)['"]$/, "$1")];
    }),
  ) as Metadata;
  return {
    ...metadata,
    title: set(metadata.title),
    summary: set(metadata.summary),
    description: metadata.description && set(metadata.description),
    slug: path.basename(file, ".mdx"),
    // The page already shows the title.
    content: body.replace(/^# .*\n/, ""),
    minutes: Math.max(1, Math.round(body.split(/\s+/).length / 200)),
  };
}

/** Articles in a language, newest first. */
export const getArticles = (lang: Lang) =>
  fs
    .readdirSync(path.join(FOLDER, lang))
    .filter((file) => file.endsWith(".mdx"))
    .map((file) => read(lang, file))
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

/** The path of every article in each language: { en: "/blog/…", fr: "/blog/…" }. */
export function getArticlePaths(): Record<Lang, string>[] {
  const all = LANGS.map((lang) => [lang, getArticles(lang)] as const);
  return all[0][1].map(
    ({ id }) => Object.fromEntries(all.map(([lang, list]) => [lang, `/blog/${list.find((a) => a.id === id)!.slug}`])) as Record<Lang, string>,
  );
}

export const formatDate = (date: string, lang: Lang) =>
  new Date(`${date.slice(0, 10)}T00:00:00Z`).toLocaleDateString(lang === "fr" ? "fr-FR" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
