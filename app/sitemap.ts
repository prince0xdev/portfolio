import { getBlogPosts } from "@/app/blog/utils";
import { PROJECTS } from "@/data/projects";
import { DATA } from "@/data/resume";

export const baseUrl = DATA.url;

export default async function sitemap() {
  const blogs = getBlogPosts().map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: post.metadata.publishedAt,
  }));
  const routes = ["", "/projects", "/blog", ...PROJECTS.map((p) => `/projects/${p.slug}`)].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString().split("T")[0],
  }));
  return [...routes, ...blogs];
}
