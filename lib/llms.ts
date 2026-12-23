import { getArticles } from "@/app/blog/utils";
import { RESUME, SITE_URL, SOCIAL } from "@/data/links";
import { getCatalogue, getProjects } from "@/data/projects";
import { getProfile } from "@/data/resume";
import { href } from "@/lib/i18n";

/** The site as Markdown for AI assistants, in the format of llmstxt.org. Built from the same data as the pages. */

const url = (path: string) => SITE_URL + path;
const link = (name: string, to: string, note: string) => `- [${name}](${to}): ${note}`;
const source = ({ code }: { code?: { href: string; label: string } }) => (code ? ` ${code.label}: ${code.href}` : "");

function head() {
  const { name, title, location, about, stack, languages, work } = getProfile("en");
  return `# ${name}

> ${name} (prince0xdev) is a ${title.toLowerCase()} based in ${location}, building web and mobile products with React, React Native, Next.js and Laravel that stay fast on a phone and light on data.

This is the official website of ${name}. It is available in English (${SITE_URL}) and French (${url("/fr")}).

- Current position: ${work[0].title} at ${work[0].company} (${work[0].period})
${stack.map(({ label, items }) => `- ${label}: ${items.join(", ")}`).join("\n")}
- Languages: ${languages}
- Contact: the form at ${url("/#contact")}

Prince's own introduction: "${about[0]}"
`;
}

export function llms() {
  const featured = getProjects("en");
  const others = getCatalogue("en").filter((item) => !item.page);
  return `${head()}
## Main pages

${link("Home", url("/"), "profile, experience, featured projects and contact form")}
${link("Projects", url("/projects"), "every project, with its purpose and its tools")}
${link("Blog", url("/blog"), "articles on learning to code, client work and building in public")}
${link("Resume", url(RESUME), "Google Doc, in French")}
${link("Full text of the site", url("/llms-full.txt"), "projects, experience and complete articles in one file")}

## Featured projects

${featured.map((p) => link(p.name, url(`/projects/${p.slug}`), `${p.kind}. ${p.summary} Built with ${p.stack.join(", ")}.${source(p)}`)).join("\n")}

## Other projects

${others.map((p) => (p.link ? link(p.name, p.link.href, `${p.text} Built with ${p.stack}.${source(p)}`) : `- ${p.name}: ${p.text} Built with ${p.stack}.${source(p)}`)).join("\n")}

## Articles

${getArticles("en").map((a) => link(a.title, url(`/blog/${a.slug}`), `${a.summary} (${a.publishedAt})`)).join("\n")}

## Profiles

${SOCIAL.map((s) => link(s.name, s.url, `${s.name} profile of Prince Ekpinse`)).join("\n")}

## Optional

${getArticles("fr").map((a) => link(a.title, url(href("fr", `/blog/${a.slug}`)), "article in French")).join("\n")}
`;
}

/** Articles hold two components of the site: links stay, the pictures become their description. */
const plain = (content: string) =>
  content
    .replace(/<Phones [^>]*alt="([^"]*)"[^>]*\/>/g, "[Picture: $1]")
    .replace(/\]\(\//g, `](${SITE_URL}/`)
    .replace(/^(#+) /gm, "##$1 ");

export function llmsFull() {
  const { work, education, certifications } = getProfile("en");
  return `${head()}
## Experience

${work.map((job) => `### ${job.title}, ${job.company} (${job.period})\n\n${job.about}\n${job.highlights.map((h) => `\n- ${h}`).join("")}`).join("\n\n")}

## Education

${education.map((e) => `- ${e.degree}, ${e.school} (${e.period})`).join("\n")}
${certifications.map((c) => `- Certification: ${c.name}`).join("\n")}

## Featured projects

${getProjects("en")
  .map(
    (p) =>
      `### ${p.name}\n\n${p.kind}. ${p.summary}\n\nPage: ${url(`/projects/${p.slug}`)}${p.link ? `\nLink: ${p.link.href}` : ""}${p.code ? `\n${p.code.label}: ${p.code.href}` : ""}\n\n${[p.intro, ...(p.story ?? [])].join("\n\n")}\n\n${p.built.map((b) => `- ${b}`).join("\n")}\n\nBuilt with: ${p.stack.join(", ")}`,
  )
  .join("\n\n")}

## Articles

${getArticles("en")
  .map((a) => `### ${a.title}\n\nPublished on ${a.publishedAt} at ${url(`/blog/${a.slug}`)}\n\n${plain(a.content).trim()}`)
  .join("\n\n")}
`;
}
