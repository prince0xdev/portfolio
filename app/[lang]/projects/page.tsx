import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import { ScrollWord } from "@/components/ScrollWord";
import { fill, getMessages } from "@/data/messages";
import { getCatalogue } from "@/data/projects";
import { JsonLd } from "@/components/JsonLd";
import { asLang } from "@/lib/i18n";
import { projectsSchema } from "@/lib/schema";
import { pageMetadata, samePath } from "@/lib/seo";
import { Catalogue } from "./Catalogue";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const text = getMessages(lang).projects;
  return pageMetadata({ lang, paths: samePath("/projects"), title: text.metaTitle, description: text.metaDescription, share: "projects" });
}

export default async function ProjectsPage({ params }: Props) {
  const lang = asLang((await params).lang);
  const text = getMessages(lang).projects;
  const items = getCatalogue(lang);
  return (
    <main className="overflow-x-clip">
      <JsonLd data={projectsSchema(lang, text.title, items)} />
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
