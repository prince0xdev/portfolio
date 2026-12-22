import Link from "next/link";
import { ScrollWord } from "@/components/ScrollWord";
import { getBlogPosts } from "@/app/blog/utils";

export default function BlogSection() {
  const posts = getBlogPosts().slice(0, 3);
  return (
    <section className="py-24 md:py-36">
      <ScrollWord>My blog</ScrollWord>
      <div className="page-width mt-4 grid gap-8 md:mt-8 lg:grid-cols-12">
      <div className="lg:col-span-3">
        <Link href="/blog" className="inline-block underline decoration-foreground/25 underline-offset-4 hover:decoration-amber-500">
          All articles (in French)
        </Link>
      </div>
      <ul className="lg:col-span-9" lang="fr">
        {posts.map((post) => (
          <li key={post.slug} className="border-t border-foreground/15">
            <Link href={`/blog/${post.slug}`} className="group block py-6">
              <h3 className="text-xl font-medium tracking-tight decoration-amber-500 decoration-2 underline-offset-4 group-hover:underline md:text-2xl">{post.metadata.title}</h3>
              <p className="mt-2 line-clamp-2 max-w-[60ch] leading-relaxed text-muted-foreground">{post.metadata.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
      </div>
    </section>
  );
}
