import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { fill, getMessages } from "@/data/messages";
import { getProjects } from "@/data/projects";
import { JsonLd } from "@/components/JsonLd";
import { asLang, href } from "@/lib/i18n";
import { projectSchema } from "@/lib/schema";
import { pageMetadata, samePath } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { Icons } from "@/components/icons";
import { Picture } from "@/components/Picture";
import { ScrollWord } from "@/components/ScrollWord";
import { ProjectScene } from "@/components/three-d/Slab";
import { Tilt } from "@/components/three-d/Tilt";

type Props = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => getProjects("en").map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, ...rest } = await params;
  const lang = asLang(rest.lang);
  const projects = getProjects(lang);
  const project = projects.find((p) => p.slug === slug);
  if (!project) return {};
  const stack = fill(getMessages(lang).project.stack, { stack: project.stack.slice(0, 3).join(", ") });
  const full = `${project.summary} ${stack}`;
  return pageMetadata({
    lang,
    paths: samePath(`/projects/${slug}`),
    title: `${project.name}, ${project.kind.split(",")[0].toLowerCase()} | Prince Ekpinse`,
    // Search results cut a description after about 160 characters.
    description: full.length > 160 ? project.summary : full,
    share: `project-${slug}`,
  });
}

export default async function ProjectPage({ params }: Props) {
  const { slug, ...rest } = await params;
  const lang = asLang(rest.lang);
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const text = getMessages(lang).project;
  const next = projects[(index + 1) % projects.length];

  return (
    <main>
      <JsonLd data={projectSchema(lang, project, getMessages(lang).projects.title)} />
      <Tilt>
        <header style={{ backgroundColor: project.theme.background, color: project.theme.text }} className="overflow-hidden">
          <div className="page-width grid items-center gap-x-8 pt-8 lg:min-h-svh lg:grid-cols-12 lg:pt-0">
            <div className="pb-8 lg:col-span-5 lg:pb-0">
              <Link href={href(lang, "/projects")} className="inline-flex items-center gap-2 text-sm underline-offset-4 hover:underline">
                <ArrowLeft className="size-4" />
                {text.back}
              </Link>
              <h1 className="mt-8 text-[2.75rem] leading-[0.95] font-semibold tracking-[-0.045em] md:text-8xl">{project.name}</h1>
              <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-pretty opacity-85">{project.intro}</p>
              {(project.link || project.code) && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {project.link && (
                    <a
                      href={project.link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: project.theme.text, color: project.theme.background }}
                      className="inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-medium transition-opacity hover:opacity-85"
                    >
                      {project.link.label}
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                  {project.code && (
                    <a
                      href={project.code.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={project.link ? undefined : { backgroundColor: project.theme.text, color: project.theme.background }}
                      className={cn("inline-flex items-center gap-2 rounded-xl px-6 py-3.5 font-medium transition-opacity hover:opacity-85", project.link && "inset-ring inset-ring-current/40")}
                    >
                      {project.code.label}
                      <Icons.github className="size-4" />
                    </a>
                  )}
                </div>
              )}
            </div>
            <div className="stage stage-tall lg:col-span-7">
              <ProjectScene project={project} large priority />
            </div>
          </div>
        </header>
      </Tilt>

      {project.story && (
        <section className="page-width grid pt-16 md:pt-28 lg:grid-cols-12">
          <div className="space-y-6 text-2xl leading-snug font-medium tracking-[-0.02em] text-pretty md:text-4xl lg:col-span-10">
            {project.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>
      )}

      <section className="pt-20 md:pt-32">
        <ScrollWord>{text.built}</ScrollWord>
        <div className="page-width mt-4 grid md:mt-8 lg:grid-cols-12">
        <div className="lg:col-span-9 lg:col-start-4">
          <ul className="border-b border-foreground/15">
            {project.built.map((item) => (
              <li key={item} className="border-t border-foreground/15 py-5 text-lg leading-relaxed text-pretty md:text-xl">{item}</li>
            ))}
          </ul>
          <p className="mt-6 text-muted-foreground">{fill(text.stack, { stack: project.stack.join(", ") })}</p>
        </div>
        </div>
      </section>

      <section aria-label={text.screenshots} className="page-width space-y-14 pt-20 md:space-y-24 md:pt-32">
        {(project.phones ? project.desktop : project.desktop.slice(1)).map((s) => (
          <figure key={s.src}>
            <Tilt className="rise">
              <Picture src={s.src} alt={s.alt} sizes="(min-width: 1280px) 1200px, 94vw" className="h-auto w-full drop-shadow-[0_24px_30px_rgb(40_20_10/0.18)]" />
            </Tilt>
            <figcaption className="mt-4 text-muted-foreground">{s.caption}</figcaption>
          </figure>
        ))}
        <div className="flex snap-x gap-4 overflow-x-auto pb-4 md:mx-auto md:max-w-[60rem] md:flex-wrap md:justify-center md:gap-x-10 md:gap-y-14 md:overflow-visible">
          {project.mobile.map((s) => (
            <figure key={s.src} className="w-[62vw] max-w-[17rem] shrink-0 snap-center">
              <Picture src={s.src} alt={s.alt} sizes="(min-width: 768px) 272px, 62vw" className="h-auto w-full drop-shadow-[0_18px_22px_rgb(40_20_10/0.2)]" />
              <figcaption className="mt-3 text-center text-muted-foreground">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      <Link
        href={href(lang, `/projects/${next.slug}`)}
        style={{ backgroundColor: next.theme.background, color: next.theme.text }}
        className="group mt-24 block pb-24 md:mt-36"
      >
        <div className="page-width flex items-end justify-between gap-6 py-16 md:py-24">
          <span>
            <span className="opacity-75">{text.next}</span>
            <span className="mt-2 block text-4xl font-semibold tracking-[-0.04em] md:text-8xl">{next.name}</span>
          </span>
          <ArrowRight className="mb-2 size-10 shrink-0 transition-transform group-hover:translate-x-2 md:size-16" />
        </div>
      </Link>
    </main>
  );
}
