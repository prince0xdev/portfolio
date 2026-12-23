import { SITE_URL, SOCIAL } from "@/data/links";
import type { CatalogueItem, Project } from "@/data/projects";
import type { Profile } from "@/data/resume";
import type { Article } from "@/app/blog/utils";
import { href, type Lang } from "@/lib/i18n";
import { sharePicture } from "@/lib/seo";

/** Descriptions in the schema.org vocabulary: who made the site and what each page is about. */

const PERSON = `${SITE_URL}/#prince`;
const SITE = `${SITE_URL}/#site`;
const at = (lang: Lang, path: string) => SITE_URL + href(lang, path);
const graph = (...nodes: object[]) => ({ "@context": "https://schema.org", "@graph": nodes });
/** Repeated on every page, because a reader may land on only one of them. */
const author = { "@type": "Person", "@id": PERSON, name: "Prince Ekpinse", url: SITE_URL };

const breadcrumb = (lang: Lang, steps: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: steps.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: at(lang, path) })),
});

export function homeSchema(lang: Lang, profile: Profile, description: string) {
  const [job] = profile.work;
  return graph(
    { "@type": "WebSite", "@id": SITE, url: SITE_URL, name: profile.name, inLanguage: ["en", "fr"], author: { "@id": PERSON } },
    { "@type": "ProfilePage", "@id": `${at(lang, "/")}#page`, url: at(lang, "/"), inLanguage: lang, isPartOf: { "@id": SITE }, mainEntity: { "@id": PERSON } },
    {
      ...author,
      alternateName: "prince0xdev",
      description,
      image: `${SITE_URL}/ekpinse.webp`,
      jobTitle: profile.title,
      address: { "@type": "PostalAddress", addressLocality: "Abomey-Calavi", addressCountry: "BJ" },
      worksFor: { "@type": "Organization", name: job.company, url: job.href },
      alumniOf: { "@type": "CollegeOrUniversity", name: profile.education[0].school },
      knowsAbout: profile.stack.flatMap(({ items }) => items),
      knowsLanguage: ["fr", "en", "fon"],
      sameAs: SOCIAL.map(({ url }) => url),
    },
  );
}

export const projectsSchema = (lang: Lang, title: string, items: CatalogueItem[]) =>
  graph(
    {
      "@type": "CollectionPage",
      url: at(lang, "/projects"),
      name: title,
      inLanguage: lang,
      author,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: items.length,
        itemListElement: items.map((item, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: { "@type": "CreativeWork", name: item.name, description: item.text, url: item.page ? at(lang, item.page) : item.link?.href },
        })),
      },
    },
    breadcrumb(lang, [["Prince Ekpinse", "/"], [title, "/projects"]]),
  );

export const projectSchema = (lang: Lang, project: Project, list: string) =>
  graph(
    {
      "@type": "CreativeWork",
      url: at(lang, `/projects/${project.slug}`),
      name: project.name,
      headline: `${project.name}, ${project.kind}`,
      description: `${project.summary} ${project.intro}`,
      inLanguage: lang,
      keywords: project.stack,
      image: SITE_URL + sharePicture(lang, `project-${project.slug}`),
      author,
      sameAs: [project.link, project.code].flatMap((link) => link?.href ?? []),
    },
    breadcrumb(lang, [["Prince Ekpinse", "/"], [list, "/projects"], [project.name, `/projects/${project.slug}`]]),
  );

const posting = (lang: Lang, article: Article) => ({
  "@type": "BlogPosting",
  url: at(lang, `/blog/${article.slug}`),
  headline: article.title,
  description: article.summary,
  datePublished: article.publishedAt,
  inLanguage: lang,
  image: SITE_URL + sharePicture(lang, `article-${article.id}`),
  author,
});

export const blogSchema = (lang: Lang, title: string, articles: Article[]) =>
  graph(
    { "@type": "Blog", url: at(lang, "/blog"), name: title, inLanguage: lang, author, blogPost: articles.map((a) => posting(lang, a)) },
    breadcrumb(lang, [["Prince Ekpinse", "/"], [title, "/blog"]]),
  );

export const articleSchema = (lang: Lang, article: Article, list: string) =>
  graph(
    { ...posting(lang, article), mainEntityOfPage: at(lang, `/blog/${article.slug}`), wordCount: article.content.split(/\s+/).length },
    breadcrumb(lang, [["Prince Ekpinse", "/"], [list, "/blog"], [article.title, `/blog/${article.slug}`]]),
  );
