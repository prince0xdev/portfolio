import createMDX from "@next/mdx";
import type { NextConfig } from "next";

// Articles were in French only, without a language in their address.
const FRENCH = ["je-ne-fais-que-avec-ce-que-j-ai", "on-perd-trop-de-donnees", "pourquoi-je-construis-en-public", "construire-mon-portfolio-en-public"];
const OLD_NAME = "i-build-my-porfolio-in-pubic";
const MOVED_ARTICLES = [
  ...FRENCH.map((slug) => ({ source: `/blog/${slug}`, destination: `/fr/blog/${slug}`, permanent: true })),
  ...["/blog", "/fr/blog"].map((blog) => ({ source: `${blog}/${OLD_NAME}`, destination: `/fr/blog/${FRENCH[3]}`, permanent: true })),
];

const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  // The resume lives in a Google Doc, so it can be updated without a deploy.
  async redirects() {
    return ["/resume", "/cv", "/fr/resume", "/fr/cv", "/resume-prince-ekpinse.pdf"].map((source) => ({
      source,
      destination: "https://docs.google.com/document/d/1jBCDqjX-NQ72pB-3cKbdo3tJUOjtl6xt3aSIewswy4M/edit?usp=sharing",
      permanent: false,
    })).concat(MOVED_ARTICLES);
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

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.jsdelivr.net",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "seeklogo.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "assets.vercel.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "upload.wikimedia.org",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "images.svgrepo.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
        pathname: "/**",
      },
      
      {
        protocol: "https",
        hostname: "cdn-images-1.medium.com",
        pathname: "/**",
      },
    ],
  },
} satisfies NextConfig;

const withMDX = createMDX({});

export default withMDX(nextConfig);
