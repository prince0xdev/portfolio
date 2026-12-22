import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { CATALOGUE, PROJECTS, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectScene } from "./three-d/Slab";
import { Tilt } from "./three-d/Tilt";

function Panel({ project, wide }: { project: Project; wide?: boolean }) {
  const { theme } = project;
  return (
    <Tilt className={cn("group relative", wide ? "lg:col-span-12" : "lg:col-span-6")}>
      <Link
        href={`/projects/${project.slug}`}
        style={{ backgroundColor: theme.background, color: theme.text }}
        className={cn(
          "flex h-full flex-col overflow-hidden rounded-3xl outline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-500",
          wide && "lg:min-h-[34rem] lg:flex-row lg:items-center",
        )}
      >
        <div className={cn("p-6 md:p-10", wide && "lg:w-[36%] lg:shrink-0 lg:pr-0")}>
          <p className="text-sm opacity-75">{project.kind}</p>
          <h3 className="mt-2 text-4xl font-semibold tracking-[-0.03em] md:text-5xl">{project.name}</h3>
          <p className="mt-4 max-w-[26rem] text-base leading-relaxed text-pretty opacity-85">{project.summary}</p>
          <span className="mt-6 inline-flex items-center gap-2 text-sm font-medium">
            See the project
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

export default function ProjectsSection() {
  const [first, second, third, last] = PROJECTS;
  return (
    <section id="projects" className="page-width scroll-mt-10 pt-20 md:pt-28">
      <h2 className="section-title">Projects</h2>
      <div className="mt-8 grid gap-4 md:mt-12 md:gap-6 lg:grid-cols-12">
        <Panel project={first} wide />
        <Panel project={second} />
        <Panel project={third} />
        <Panel project={last} wide />
      </div>

      <Link
        href="/projects"
        className="group mt-4 flex items-center justify-between gap-6 rounded-3xl bg-[#a4452b] p-6 text-white outline-offset-4 focus-visible:outline-2 focus-visible:outline-amber-500 md:mt-6 md:p-10"
      >
        <span className="text-3xl font-semibold tracking-[-0.03em] text-balance md:text-5xl">
          See all {CATALOGUE.length} projects
        </span>
        <ArrowRight className="size-9 shrink-0 text-[#ffb02e] transition-transform group-hover:translate-x-2 md:size-14" />
      </Link>
    </section>
  );
}
