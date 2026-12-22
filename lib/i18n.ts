export const LANGS = ["en", "fr"] as const;
export type Lang = (typeof LANGS)[number];

/** A text in every language, written side by side so none is forgotten. */
export type Text = Record<Lang, string>;
export const t = (en: string, fr: string): Text => ({ en, fr });

export const asLang = (value: string): Lang => (value === "fr" ? "fr" : "en");

/** Address of a page in a language: English has no prefix, French lives under /fr. */
export const href = (lang: Lang, path: string) => (lang === "en" ? path : path === "/" ? "/fr" : `/fr${path}`);

/** The same page without its language prefix. */
export const withoutLang = (pathname: string) => pathname.replace(/^\/(en|fr)(?=\/|$)/, "") || "/";

/** Canonical and hreflang links for a page that exists in every language. */
export const alternates = (lang: Lang, path: string) => ({
  canonical: href(lang, path),
  languages: { en: href("en", path), fr: href("fr", path), "x-default": path },
});

/** Non-breaking spaces where French needs them: "Bonjour !", "45 Ko", "10 000". */
export const typeset = (text: string) =>
  text
    .replace(/ (?=[:;?!»])/g, "\u00a0")
    .replace(/« /g, "«\u00a0")
    .replace(/(\d) (?=\d{3}\b|Ko\b)/g, "$1\u00a0");

/** Replaces every { en, fr } pair inside `value` with the text in `lang`. */
export function localize<T>(value: unknown, lang: Lang): T {
  const walk = (v: unknown): unknown => {
    if (Array.isArray(v)) return v.map(walk);
    if (!v || typeof v !== "object") return v;
    if ("en" in v && "fr" in v) return lang === "fr" ? typeset((v as Text).fr) : (v as Text).en;
    return Object.fromEntries(Object.entries(v).map(([key, item]) => [key, walk(item)]));
  };
  return walk(value) as T;
}
