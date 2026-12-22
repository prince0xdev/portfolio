import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "@/data/projects";
import { ScrollWord } from "@/components/ScrollWord";
import { ProjectScene } from "@/components/three-d/Slab";
import { Tilt } from "@/components/three-d/Tilt";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  const title = `${project.name} | Prince Ekpinse`;
  const images = [(project.desktop[0] ?? project.mobile[0]).src];
  return {
    title,
    description: project.summary,
    alternates: { canonical: `/projects/${slug}` },
    openGraph: { title, description: project.summary, url: `/projects/${slug}`, images },
    twitter: { card: "summary_large_image", title, description: project.summary, images },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = PROJECTS.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = PROJECTS[index];
  const next = PROJECTS[(index + 1) % PROJECTS.length];

  return (
    <main>
      <Tilt>
        <header style={{ backgroundColor: project.theme.background, color: project.theme.text }} className="overflow-hidden">
          <div className="page-width grid items-center gap-x-8 pt-8 lg:min-h-svh lg:grid-cols-12 lg:pt-0">
            <div className="lg:col-span-5">
              <Link href="/projects" className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline">
                <ArrowLeft className="size-4" />
                All projects
              </Link>
              <h1 className="mt-8 text-6xl leading-[0.92] font-semibold tracking-[-0.045em] md:text-8xl">{project.name}</h1>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-pretty opacity-85">{project.intro}</p>
              {project.link && (
                <a
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ backgroundColor: project.theme.text, color: project.theme.background }}
                  className="mt-8 inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-medium transition-opacity hover:opacity-85"
                >
                  {project.link.label}
                  <ArrowUpRight className="size-4" />
                </a>
              )}
            </div>
            <div className="stage stage-tall lg:col-span-7">
              <ProjectScene project={project} large priority />
            </div>
          </div>
        </header>
      </Tilt>

      <section className="pt-20 md:pt-32">
        <ScrollWord>What I built</ScrollWord>
        <div className="page-width mt-4 grid md:mt-8 lg:grid-cols-12">
        <div className="lg:col-span-9 lg:col-start-4">
          <ul className="border-b border-foreground/15">
            {project.built.map((item) => (
              <li key={item} className="border-t border-foreground/15 py-5 text-lg leading-relaxed text-pretty md:text-xl">{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">Built with {project.stack.join(", ")}.</p>
        </div>
        </div>
      </section>

      <section aria-label="Screenshots" className="page-width space-y-14 pt-20 md:space-y-24 md:pt-32">
        {project.desktop.slice(1).map((s) => (
          <figure key={s.src}>
            <Tilt className="rise">
              <Image src={s.src} alt={s.alt} width={1440} height={900} sizes="(min-width: 1280px) 1200px, 94vw" className="w-full rounded-xl shadow-[0_24px_60px_rgb(40_20_10/0.16)] md:rounded-2xl" />
            </Tilt>
            <figcaption className="mt-4 text-muted-foreground">{s.caption}</figcaption>
          </figure>
        ))}
        <div className="flex snap-x gap-4 overflow-x-auto pb-4 md:justify-center md:gap-10">
          {project.mobile.map((s) => (
            <figure key={s.src} className="w-[62vw] max-w-[17rem] shrink-0 snap-center">
              <Image src={s.src} alt={s.alt} width={780} height={1688} sizes="(min-width: 768px) 272px, 62vw" className="aspect-[780/1688] w-full rounded-[1.6rem] border-4 border-[#17181c] object-cover object-top" />
              <figcaption className="mt-3 text-center text-muted-foreground">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Link
        href={`/projects/${next.slug}`}
        style={{ backgroundColor: next.theme.background, color: next.theme.text }}
        className="group mt-24 block pb-24 md:mt-36"
      >
        <div className="page-width flex items-end justify-between gap-6 py-16 md:py-24">
          <span>
            <span className="opacity-75">Next project</span>
            <span className="mt-2 block text-5xl font-semibold tracking-[-0.04em] md:text-8xl">{next.name}</span>
          </span>
          <ArrowRight className="mb-2 size-10 shrink-0 transition-transform group-hover:translate-x-2 md:size-16" />
        </div>
      </Link>
    </main>
  );
}
