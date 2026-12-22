import { DATA } from "@/data/resume";

export default function AboutSection() {
  return (
    <section id="about" className="page-width grid gap-8 pt-24 md:pt-36 lg:grid-cols-12">
      <h2 className="section-title lg:col-span-4">About</h2>
      <div className="lg:col-span-8">
        {DATA.about.map((text, i) => (
          <p key={text} className={i === 0 ? "text-2xl leading-snug font-medium tracking-tight text-pretty md:text-4xl" : "mt-6 max-w-[56ch] text-lg leading-relaxed text-muted-foreground"}>
            {text}
          </p>
        ))}
        <a
          href="/resume"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex rounded-full border border-foreground/25 px-6 py-3 font-medium transition-colors hover:border-foreground"
        >
          Read my resume (in French)
        </a>

        <dl className="mt-14 grid gap-x-10 gap-y-8 border-t border-foreground/15 pt-8 sm:grid-cols-2">
          {DATA.stack.map((group) => (
            <div key={group.label}>
              <dt className="text-sm text-muted-foreground">{group.label}</dt>
              <dd className="mt-1 text-lg leading-relaxed">{group.items.join(", ")}</dd>
            </div>
          ))}
          <div>
            <dt className="text-sm text-muted-foreground">Languages</dt>
            <dd className="mt-1 text-lg leading-relaxed">{DATA.languages}</dd>
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Education</dt>
            {DATA.education.map((e) => (
              <dd key={e.school} className="mt-1 mb-3 leading-relaxed">
                <span className="text-lg">{e.degree}</span>
                <br />
                <span className="text-muted-foreground">{e.school}, {e.period}</span>
              </dd>
            ))}
          </div>
          <div>
            <dt className="text-sm text-muted-foreground">Certifications</dt>
            {DATA.certifications.map((c) => (
              <dd key={c.name} className="mt-1 mb-3 text-lg">
                <a href={c.href} target="_blank" rel="noopener noreferrer" className="underline decoration-foreground/25 underline-offset-4 hover:decoration-amber-500">{c.name}</a>
              </dd>
            ))}
          </div>
        </dl>
      </div>
    </section>
  );
}
