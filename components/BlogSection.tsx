import Link from "next/link";
import { ScrollWord } from "@/components/ScrollWord";
import { getMessages } from "@/data/messages";
import { href, type Lang } from "@/lib/i18n";
import { getArticles } from "@/app/blog/utils";
import { ArticleCover, coverColour } from "@/components/ArticleCover";

export default function BlogSection({ lang }: { lang: Lang }) {
  const text = getMessages(lang).blog;
  const posts = getArticles(lang).slice(0, 3);
  return (
    <section id="blog" className="py-24 md:py-36">
      <ScrollWord>{text.title}</ScrollWord>
      <div className="page-width mt-4 grid gap-8 md:mt-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <Link href={href(lang, "/blog")} className="inline-block underline decoration-foreground/25 underline-offset-4 hover:decoration-amber-500">
          {text.all}
        </Link>
      </div>
      <ul className="lg:col-span-9">
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-foreground/15">
            <Link href={href(lang, `/blog/${post.slug}`)} className="group flex items-center gap-5 py-6 md:gap-8">
              <span style={{ backgroundColor: coverColour(post.id) }} className="w-24 shrink-0 overflow-hidden rounded-xl md:w-44 md:rounded-2xl">
                <ArticleCover id={post.id} className="w-full" />
              </span>
              <span>
              <h3 className="text-xl font-medium tracking-tight decoration-amber-500 decoration-2 underline-offset-4 group-hover:underline md:text-2xl">{post.title}</h3>
              <p className="mt-2 line-clamp-2 max-w-[60ch] max-md:hidden leading-relaxed text-muted-foreground">{post.summary}</p>
              </span>
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
