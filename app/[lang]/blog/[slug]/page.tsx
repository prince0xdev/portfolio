import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { formatDate, getArticlePaths, getArticles } from "@/app/blog/utils";
import { ArticleCover, coverColour } from "@/components/ArticleCover";
import { CustomMDX } from "@/components/mdx";
import { SITE_URL } from "@/data/links";
import { fill, getMessages } from "@/data/messages";
import { asLang, href } from "@/lib/i18n";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = ({ params }: { params: { lang: string } }) => getArticles(asLang(params.lang)).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, ...rest } = await params;
  const lang = asLang(rest.lang);
  const article = getArticles(lang).find((a) => a.slug === slug);
  if (!article) return {};
  const path = `/blog/${slug}`;
  const both = getArticlePaths().find((paths) => paths[lang] === path)!;
  const { title, summary: description, publishedAt: publishedTime } = article;
  const images = [`/covers/${article.id}.png`];
  return {
    title,
    description,
    alternates: { canonical: href(lang, path), languages: { en: href("en", both.en), fr: href("fr", both.fr), "x-default": both.en } },
    openGraph: { title, description, type: "article", publishedTime, url: href(lang, path), images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

export default async function ArticlePage({ params }: Props) {
  const { slug, ...rest } = await params;
  const lang = asLang(rest.lang);
  const articles = getArticles(lang);
  const index = articles.findIndex((a) => a.slug === slug);
  if (index < 0) notFound();
  const article = articles[index];
  const next = articles[(index + 1) % articles.length];
  const text = getMessages(lang).blog;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: article.title,
            inLanguage: lang,
            datePublished: article.publishedAt,
            description: article.summary,
            image: `${SITE_URL}/covers/${article.id}.png`,
            url: SITE_URL + href(lang, `/blog/${slug}`),
            author: { "@type": "Person", name: "Prince Ekpinse", url: SITE_URL },
          }),
        }}
      />
      <header style={{ backgroundColor: coverColour(article.id) }} className="overflow-hidden text-neutral-950">
        <div className="page-width grid items-center gap-x-10 pt-8 lg:min-h-[36rem] lg:grid-cols-12 lg:py-12">
          <div className="lg:col-span-7">
            <Link href={href(lang, "/blog")} className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline">
              <ArrowLeft className="size-4" />
              {text.all}
            </Link>
            <h1 className="mt-8 text-4xl leading-[1.04] font-semibold tracking-[-0.04em] text-balance md:text-6xl">{article.title}</h1>
            <p className="mt-6">
              {formatDate(article.publishedAt, lang)}, {fill(text.minutes, { n: article.minutes })}
            </p>
          </div>
          <ArticleCover id={article.id} className="w-full lg:col-span-5" />
        </div>
      </header>

      <article className="article page-width">
        <CustomMDX source={article.content} />
      </article>

      <Link href={href(lang, `/blog/${next.slug}`)} style={{ backgroundColor: coverColour(next.id) }} className="group mt-24 block overflow-hidden pb-24 text-neutral-950 md:mt-32">
        <div className="page-width grid items-center gap-x-10 pt-12 md:grid-cols-12 md:pt-8">
          <span className="md:col-span-8">
            <span>{text.next}</span>
            <span className="mt-2 block text-3xl leading-[1.08] font-semibold tracking-[-0.035em] text-balance md:text-5xl">{next.title}</span>
            <ArrowRight className="mt-6 size-10 transition-transform group-hover:translate-x-2 md:size-12" />
          </span>
          <ArticleCover id={next.id} className="w-full max-md:mt-4 md:col-span-4" />
        </div>
      </Link>
    </>
  );
}
