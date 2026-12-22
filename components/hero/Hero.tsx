import Image from "next/image";
import { DATA } from "@/data/resume";
import { Relief } from "./Relief";

export default function Hero() {
  const [firstName, lastName] = DATA.name.split(" ");

  return (
    <section className="relative flex min-h-svh flex-col overflow-x-clip md:justify-center">
      <div className="relative z-10 page-width pt-8 md:pointer-events-none md:pt-0 md:pb-16">
        <div className="hero-rise flex items-center gap-3">
          <Image
            src="/ekpinse.webp"
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
          <p className="text-sm text-muted-foreground">{DATA.location}</p>
        </div>

        <h1 className="hero-rise mt-5 text-[clamp(3.6rem,18vw,5.5rem)] leading-[0.88] font-semibold tracking-[-0.045em] [animation-delay:60ms] md:mt-7 md:text-[clamp(5.5rem,10.5vw,10rem)]">
          {firstName}
          <br />
          {lastName}
        </h1>

        <p className="hero-rise mt-5 max-w-[27rem] text-base leading-relaxed text-pretty text-foreground/75 [animation-delay:120ms] md:mt-8 md:text-lg">
          {DATA.tagline}
        </p>

        <div className="hero-rise pointer-events-auto mt-6 flex w-fit flex-wrap gap-3 [animation-delay:180ms] md:mt-9">
          <a
            href="#projects"
            className="rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-colors hover:bg-amber-500 hover:text-neutral-950 md:px-6 md:text-base"
          >
            See my projects
          </a>
          <a
            href="#contact"
            className="rounded-full border border-foreground/25 px-5 py-3 text-sm font-medium transition-colors hover:border-foreground md:px-6 md:text-base"
          >
            Get in touch
          </a>
        </div>
      </div>

      <div className="relative mb-14 min-h-[20rem] flex-1 md:mb-0 md:absolute md:inset-y-0 md:right-0 md:w-[58%] md:max-w-[62rem]">
        <Relief />
      </div>
    </section>
  );
}
