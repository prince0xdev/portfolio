import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { MORE_PROJECTS, PROJECTS, type Project } from "@/data/projects";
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

      <h3 className="mt-16 text-2xl font-semibold tracking-tight md:mt-24">More projects</h3>
      <ul className="mt-6 grid gap-x-10 md:grid-cols-2">
        {MORE_PROJECTS.map((p) => {
          const row = (
            <>
              <span className="flex items-baseline justify-between gap-4">
                <span className="text-lg font-medium">{p.name}</span>
                {p.href && <ArrowUpRight className="size-4 shrink-0 self-center text-muted-foreground transition-colors group-hover:text-amber-600" />}
              </span>
              <span className="mt-1 block text-muted-foreground">{p.text}</span>
              <span className="mt-1 block text-sm text-muted-foreground">{p.stack}</span>
            </>
          );
          return (
            <li key={p.name} className="border-t border-foreground/15">
              {p.href ? (
                <a href={p.href} target="_blank" rel="noopener noreferrer" className="group block py-5">{row}</a>
              ) : (
                <div className="py-5">{row}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
