import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import { ScrollWord } from "@/components/ScrollWord";
import { fill, getMessages } from "@/data/messages";
import { getCatalogue } from "@/data/projects";
import { alternates, asLang, href } from "@/lib/i18n";
import { Catalogue } from "./Catalogue";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const text = getMessages(lang).projects;
  const title = `${text.metaTitle} | Prince Ekpinse`;
  const description = text.metaDescription;
  return {
    title,
    description,
    alternates: alternates(lang, "/projects"),
    openGraph: { title, description, url: href(lang, "/projects"), images: ["/opengraph.png"] },
    twitter: { card: "summary_large_image", title, description, images: ["/opengraph.png"] },
  };
}

export default async function ProjectsPage({ params }: Props) {
  const lang = asLang((await params).lang);
  const text = getMessages(lang).projects;
  const items = getCatalogue(lang);
  return (
    <main className="overflow-x-clip">
      <div className="page-width pt-6">
        <Header lang={lang} />
      </div>
      <ScrollWord as="h1">{text.title}</ScrollWord>
      <div className="page-width pb-8 md:pb-12">
        <p className="mt-4 max-w-[34rem] text-lg leading-relaxed text-pretty text-foreground/75 md:text-xl">
          {fill(text.intro, { n: items.length })}
        </p>
      </div>
      <Catalogue catalogue={items} text={text} lang={lang} />
    </main>
  );
}
