import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/links";

/** Open to every robot, search engines and AI assistants alike. */
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
