import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig = {
  pageExtensions: ["js", "jsx", "md", "mdx", "ts", "tsx"],

  // The resume lives in a Google Doc, so it can be updated without a deploy.
  async redirects() {
    return ["/resume", "/cv", "/fr/resume", "/fr/cv", "/resume-prince-ekpinse.pdf"].map((source) => ({
      source,
      destination: "https://docs.google.com/document/d/1jBCDqjX-NQ72pB-3cKbdo3tJUOjtl6xt3aSIewswy4M/edit?usp=sharing",
      permanent: false,
    }));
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
