import type { Metadata } from "next";
import Link from "next/link";
import { formatDate, getArticles, type Article } from "@/app/blog/utils";
import { ArticleCover, coverColour } from "@/components/ArticleCover";
import Header from "@/components/layout/Header";
import { ScrollWord } from "@/components/ScrollWord";
import { fill, getMessages } from "@/data/messages";
import { JsonLd } from "@/components/JsonLd";
import { asLang, href, type Lang } from "@/lib/i18n";
import { blogSchema } from "@/lib/schema";
import { pageMetadata, samePath } from "@/lib/seo";
import { cn } from "@/lib/utils";

type Props = { params: Promise<{ lang: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const lang = asLang((await params).lang);
  const { metaTitle: title, metaDescription: description } = getMessages(lang).blog;
  return pageMetadata({ lang, paths: samePath("/blog"), title, description, share: "blog" });
}

function Card({ article, lang, wide }: { article: Article; lang: Lang; wide?: boolean }) {
  return (
    <li className={cn(wide && "col-span-full")}>
      <Link
        href={href(lang, `/blog/${article.slug}`)}
        className={cn("group block rounded-3xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-500", wide && "lg:grid lg:grid-cols-12 lg:items-center lg:gap-12")}
      >
        <div style={{ backgroundColor: coverColour(article.id) }} className={cn("overflow-hidden rounded-3xl", wide && "lg:col-span-7")}>
          <ArticleCover id={article.id} className="w-full" />
        </div>
        <div className={cn("pt-5", wide && "lg:col-span-5 lg:pt-0")}>
          <p className="text-muted-foreground">
            {formatDate(article.publishedAt, lang)}, {fill(getMessages(lang).blog.minutes, { n: article.minutes })}
          </p>
          <h2
            className={cn(
              "mt-2 font-semibold tracking-[-0.03em] text-balance decoration-amber-500 decoration-[0.08em] underline-offset-[0.14em] group-hover:underline",
              wide ? "text-3xl leading-[1.08] md:text-5xl" : "text-2xl leading-tight",
            )}
          >
            {article.title}
          </h2>
          <p className={cn("mt-3 leading-relaxed text-pretty text-foreground/75", wide && "md:text-lg")}>{article.summary}</p>
        </div>
      </Link>
    </li>
  );
}

export default async function BlogPage({ params }: Props) {
  const lang = asLang((await params).lang);
  const articles = getArticles(lang);
  return (
    <>
      <JsonLd data={blogSchema(lang, getMessages(lang).blog.title, getArticles(lang))} />
      <div className="page-width pt-6">
        <Header lang={lang} />
      </div>
      <ScrollWord as="h1">{getMessages(lang).blog.title}</ScrollWord>
      <ul className={cn("page-width mt-6 grid gap-x-6 gap-y-14 pb-36 md:mt-10 md:gap-y-20", (articles.length - 1) % 3 ? "md:grid-cols-2" : "lg:grid-cols-3")}>
        {articles.map((article, i) => (
          <Card key={article.id} article={article} lang={lang} wide={i === 0} />
        ))}
      </ul>
    </>
  );
}
