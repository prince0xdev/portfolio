import type { Metadata } from "next";
import Hero from "@/components/hero/Hero";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import AboutSection from "@/components/About";
import BlogSection from "@/components/BlogSection";
import ContactSection from "@/components/ContactSection";
import { getMessages } from "@/data/messages";
import { alternates, asLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { alternates: alternates(asLang((await params).lang), "/") };
}

export default async function Home({ params }: Props) {
  const lang = asLang((await params).lang);
  return (
    <main>
      <Hero lang={lang} />
      <ProjectsSection lang={lang} />
      <ExperienceSection lang={lang} />
      <AboutSection lang={lang} />
      <BlogSection lang={lang} />
      <ContactSection text={getMessages(lang).contact} />
    </main>
  );
}
