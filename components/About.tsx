import { ScrollWord } from "@/components/ScrollWord";
import { RESUME } from "@/data/links";
import { getMessages } from "@/data/messages";
import { getProfile } from "@/data/resume";
import type { Lang } from "@/lib/i18n";

export default function AboutSection({ lang }: { lang: Lang }) {
  const profile = getProfile(lang);
  const text = getMessages(lang).about;
  return (
    <section id="about" className="pt-24 md:pt-36">
      <ScrollWord>{text.title}</ScrollWord>
      <div className="page-width mt-4 grid md:mt-8 lg:grid-cols-12">
      <div className="lg:col-span-9 lg:col-start-4">
        {profile.about.map((paragraph, i) => (
          <p key={paragraph} className={i === 0 ? "text-xl leading-snug font-medium tracking-tight text-pretty md:text-4xl" : "mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground"}>
            {paragraph}
          </p>
        ))}
        <a
          href={RESUME}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-xl bg-[#ffb02e] px-6 py-3 font-medium transition-colors hover:bg-[#ffc154]"
        >
          {text.resume}
        </a>

        <dl className="mt-14 grid gap-x-10 gap-y-8 border-t border-foreground/15 pt-8 sm:grid-cols-2">
          {profile.stack.map((group) => (
            <div key={group.label}>
              <dt className="text-sm text-muted-foreground">{group.label}</dt>
              <dd className="mt-1 text-lg leading-relaxed">{group.items.join(", ")}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-muted-foreground">{text.languages}</dt>
            <dd className="mt-1 text-lg leading-relaxed">{profile.languages}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">{text.education}</dt>
            {profile.education.map((e) => (
              <dd key={e.school} className="mt-1 mb-3 leading-relaxed">
                <span className="text-lg">{e.degree}</span>
                <br />
                <span className="text-muted-foreground">{e.school}, {e.period}</span>
              </dd>
            ))}
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">{text.certifications}</dt>
            {profile.certifications.map((c) => (
              <dd key={c.name} className="mt-1 mb-3 text-lg">
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline decoration-foreground/25 underline-offset-4 hover:decoration-amber-500">{c.name}</a>
              </dd>
            ))}
          </div>
        </dl>
      </div>
      </div>
    </section>
  );
}
