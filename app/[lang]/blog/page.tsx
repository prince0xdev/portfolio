import type { Metadata } from "next";
import { getBlogPosts } from "@/app/blog/utils";
import BlogList from "@/components/post";
import { ScrollWord } from "@/components/ScrollWord";
import { getMessages } from "@/data/messages";
import { alternates, asLang } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  return {
    title: "Blog | Prince Ekpinse",
    description: getMessages(lang).blog.metaDescription,
    alternates: alternates(lang, "/blog"),
  };
}

export default async function BlogPage({ params }: Props) {
  const lang = asLang((await params).lang);
  const text = getMessages(lang).blog;
  const posts = getBlogPosts().map(({ slug, metadata }) => ({ slug, metadata }));
  return (
    <section>
      <ScrollWord as="h1" className="relative left-1/2 mb-6 w-screen -translate-x-1/2">{text.title}</ScrollWord>
      <BlogList posts={posts} text={text} lang={lang} />
    </section>
  );
}
