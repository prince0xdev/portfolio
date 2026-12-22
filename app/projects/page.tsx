import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import { CATALOGUE } from "@/data/projects";
import { Catalogue } from "./Catalogue";

const title = "Projects | Prince Ekpinse";
const description = "Online stores, web services, a mobile app and developer tools built by Prince Ekpinse.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/projects" },
  openGraph: { title, description, url: "/projects", images: ["/opengraph.png"] },
  twitter: { card: "summary_large_image", title, description, images: ["/opengraph.png"] },
};

export default function ProjectsPage() {
  return (
    <main>
      <div className="page-width pt-6 pb-8 md:pb-12">
        <Header />
        <h1 className="text-[clamp(4rem,15vw,12rem)] leading-[0.85] font-semibold tracking-[-0.055em]">Projects</h1>
        <p className="mt-8 max-w-[34rem] text-lg leading-relaxed text-pretty text-foreground/75 md:mt-14 md:text-xl">
          {CATALOGUE.length} things I have built: products people use, small tools, and designs I coded to get better.
        </p>
      </div>
      <Catalogue />
    </main>
  );
}
