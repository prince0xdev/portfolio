import type { NextConfig } from "next";

// Articles were in French only, without a language in their address.
const FRENCH = ["je-ne-fais-que-avec-ce-que-j-ai", "on-perd-trop-de-donnees", "pourquoi-je-construis-en-public", "construire-mon-portfolio-en-public"];
const OLD_NAME = "i-build-my-porfolio-in-pubic";
const MOVED_ARTICLES = [
  ...FRENCH.map((slug) => ({ source: `/blog/${slug}`, destination: `/fr/blog/${slug}`, permanent: true })),
  ...["/blog", "/fr/blog"].map((blog) => ({ source: `${blog}/${OLD_NAME}`, destination: `/fr/blog/${FRENCH[3]}`, permanent: true })),
];

// The first address of the site. Google still reads its own file there, to follow the move.
const OLD_ADDRESS = {
  source: "/:path((?!google[0-9a-f]+\\.html).*)",
  has: [{ type: "host" as const, value: "prince0xdev.vercel.app" }],
  destination: "https://www.ekpinse.me/:path",
  permanent: true,
};

const nextConfig = {
  // The resume lives in a Google Doc, so it can be updated without a deploy.
  async redirects() {
    const resume = ["/resume", "/cv", "/fr/resume", "/fr/cv", "/resume-prince-ekpinse.pdf"].map((source) => ({
      source,
      destination: "https://docs.google.com/document/d/1jBCDqjX-NQ72pB-3cKbdo3tJUOjtl6xt3aSIewswy4M/edit?usp=sharing",
      permanent: false,
    }));
    return [OLD_ADDRESS, ...resume, ...MOVED_ARTICLES];
  },

  // Pictures are renamed when they change, so browsers may keep them.
  async headers() {
    return [
      {
        source: "/:folder(devices|wall|sized|covers)/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=2592000, stale-while-revalidate=31536000" }],
      },
    ];
  },
} satisfies NextConfig;

export default nextConfig;
