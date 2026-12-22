import { getMessages } from "@/data/messages";
import { getProfile } from "@/data/resume";
import type { Lang } from "@/lib/i18n";
import { ScrollWord } from "@/components/ScrollWord";
import { LogoTile } from "./three-d/Slab";

export default function ExperienceSection({ lang }: { lang: Lang }) {
  const { work } = getProfile(lang);
  return (
    <section id="experience" className="pt-24 md:pt-36">
      <ScrollWord>{getMessages(lang).experience.title}</ScrollWord>
      <div className="page-width mt-4 grid md:mt-8 lg:grid-cols-12">
      <ol className="lg:col-span-9 lg:col-start-4">
        {work.map((job) => (
          <li key={job.company} className="job grid grid-cols-[4.5rem_1fr] gap-x-5 border-t border-foreground/15 py-8 md:grid-cols-[6rem_1fr] md:gap-x-8">
            <LogoTile src={job.logo} name={job.company} />
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="text-xl font-semibold tracking-tight md:text-2xl">
                  {job.href ? (
                    <a href={job.href} target="_blank" rel="noopener noreferrer" className="decoration-amber-500 decoration-2 underline-offset-4 hover:underline">
                      {job.company}
                    </a>
                  ) : (
                    job.company
                  )}
                </h3>
                <p className="text-sm text-muted-foreground tabular-nums">{job.period}</p>
              </div>
              <p className="mt-1 font-medium">{job.title}</p>
              <p className="mt-3 max-w-[60ch] leading-relaxed text-muted-foreground">{job.about}</p>
              {job.highlights.length > 0 && (
                <ul className="mt-3 max-w-[60ch] list-disc space-y-1.5 pl-5 leading-relaxed marker:text-amber-500">
                  {job.highlights.map((h) => <li key={h}>{h}</li>)}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
      </div>
    </section>
  );
}
