import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { fill, getMessages } from "@/data/messages";
import { getCatalogue, getProjects, type Project } from "@/data/projects";
import { href, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Picture } from "@/components/Picture";
import { ScrollWord } from "@/components/ScrollWord";
import { ProjectScene } from "./three-d/Slab";
import { Tilt } from "./three-d/Tilt";

/** Pictures fanned out behind the link to every project. */
const FAN = ["h-calendar", "youtube-generator", "virtual-r", "tokena-card"];

function Panel({ project, lang, wide, flip }: { project: Project; lang: Lang; wide?: boolean; flip?: boolean }) {
  const { theme } = project;
  return (
    <Tilt className={cn("group relative", wide ? "lg:col-span-12" : "lg:col-span-6")}>
      <Link
        href={href(lang, `/projects/${project.slug}`)}
        style={{ backgroundColor: theme.background, color: theme.text }}
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-3xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-500",
          wide && "lg:min-h-[34rem] lg:items-center",
          wide && (flip ? "lg:flex-row-reverse" : "lg:flex-row"),
        )}
      >
        <div className={cn("p-6 md:p-10", wide && "lg:w-[36%] lg:shrink-0", wide && (flip ? "lg:pl-0" : "lg:pr-0"))}>
          <p className="text-sm opacity-75">{project.kind}</p>
          <h3 className="mt-2 text-3xl font-semibold tracking-[-0.03em] md:text-5xl">{project.name}</h3>
          <p className="mt-4 max-w-[26rem] text-base leading-relaxed text-pretty opacity-85">{project.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
            {getMessages(lang).projects.see}
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
        <div className={cn("stage", wide ? "lg:h-[34rem] lg:flex-1" : "mt-auto")}>
          <ProjectScene project={project} large={wide} />
        </div>
      </Link>
    </Tilt>
  );
}

export default function ProjectsSection({ lang }: { lang: Lang }) {
  const text = getMessages(lang).projects;
  const [first, second, third, fourth, fifth, sixth, last] = getProjects(lang);
  return (
    <section id="projects" className="scroll-mt-4 pt-16 md:pt-24">
      <ScrollWord>{text.title}</ScrollWord>
      <div className="page-width">
      <div className="mt-4 grid gap-4 md:mt-6 md:gap-6 lg:grid-cols-12">
        <Panel lang={lang} project={first} wide />
        <Panel lang={lang} project={second} />
        <Panel lang={lang} project={third} />
        <Panel lang={lang} project={fourth} wide flip />
        <Panel lang={lang} project={fifth} />
        <Panel lang={lang} project={sixth} />
        <Panel lang={lang} project={last} wide />
      </div>

      <Tilt className="mt-4 md:mt-6">
        <Link
          href={href(lang, "/projects")}
          className="group relative flex flex-col overflow-hidden rounded-3xl bg-[#ffd98f] outline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-500 lg:h-[24rem] lg:flex-row lg:items-center"
        >
          <span className="flex items-center justify-between gap-6 p-6 text-3xl leading-none font-semibold tracking-[-0.04em] text-balance md:p-10 md:text-6xl lg:w-[42%] lg:flex-col lg:items-start">
            {fill(text.all, { n: getCatalogue(lang).length })}
            <ArrowRight className="size-10 shrink-0 transition-transform group-hover:translate-x-2 md:size-14" />
          </span>
          <span aria-hidden="true" className="fan relative block h-60 md:h-80 lg:h-full lg:flex-1">
            {FAN.map((id, n) => (
              <span key={id} className="fan-print" style={{ "--n": n } as React.CSSProperties}>
                <Picture src={`/wall/${id}.webp`} alt="" sizes="(min-width: 1024px) 440px, 58vw" className="absolute inset-0 size-full object-cover object-top" />
              </span>
            ))}
          </span>
        </Link>
      </Tilt>
      </div>
    </section>
  );
}
