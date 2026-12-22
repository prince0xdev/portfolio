import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/About";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import { getMessages } from "@/data/messages";
import { getProfile } from "@/data/resume";
import { JsonLd } from "@/components/JsonLd";
import { asLang } from "@/lib/i18n";
import { homeSchema } from "@/lib/schema";
import { pageMetadata, samePath } from "@/lib/seo";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { metaTitle: title, metaDescription: description } = getMessages(lang).home;
  return pageMetadata({ lang, paths: samePath("/"), title, description, share: "home" });
}

export default async function Home({ params }: Props) {
  const lang = asLang((await params).lang);
  return (
    <main>
      <JsonLd data={homeSchema(lang, getProfile(lang), getMessages(lang).home.metaDescription)} />
      <Hero lang={lang} />
      <ProjectsSection lang={lang} />
      <ExperienceSection lang={lang} />
      <AboutSection lang={lang} />
      <BlogSection lang={lang} />
      <ContactSection text={getMessages(lang).contact} />
    </main>
  );
}
