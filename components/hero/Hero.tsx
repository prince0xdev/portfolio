import Image from "next/image";
import { RESUME } from "@/data/links";
import { getMessages } from "@/data/messages";
import { getProfile } from "@/data/resume";
import type { Lang } from "@/lib/i18n";
import { Relief } from "./Relief";

export default function Hero({ lang }: { lang: Lang }) {
  const { name, location, tagline } = getProfile(lang);
  const text = getMessages(lang).hero;
  const [firstName, lastName] = name.split(" ");

  return (
    <section className="relative flex min-h-svh flex-col overflow-x-clip md:justify-center">
      <div className="relative z-10 page-width pt-8 md:pointer-events-none md:pt-0 md:pb-16">
        <div className="hero-rise flex items-center gap-3">
          <Image
            src="/avatar.webp" unoptimized
            alt=""
            width={44}
            height={44}
            className="size-11 rounded-full object-cover"
          />
          <p className="text-sm text-muted-foreground">{location}</p>
        </div>

        <h1 className="hero-rise mt-5 text-[clamp(3rem,15vw,5rem)] leading-[0.88] font-semibold tracking-[-0.045em] [animation-delay:60ms] md:mt-7 md:text-[clamp(5.5rem,10.5vw,10rem)]">
          {firstName}
          <br />
          {lastName}
        </h1>

        <p className="hero-rise mt-5 max-w-[27rem] text-base leading-relaxed text-pretty text-foreground/75 [animation-delay:120ms] md:mt-8 md:text-lg">
          {tagline}
        </p>

        <div className="hero-rise pointer-events-auto mt-6 flex w-fit flex-wrap gap-1.5 sm:gap-3 [animation-delay:180ms] md:mt-9">
          <a
            href="#projects"
            className="rounded-xl bg-foreground px-3 py-3 sm:px-5 text-sm font-medium text-background transition-colors hover:bg-amber-500 hover:text-neutral-950 md:px-6 md:text-base"
          >
            {text.projects}
          </a>
          <a
            href={RESUME}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-[#ffb02e] px-3 py-3 sm:px-5 text-sm font-medium transition-colors hover:bg-[#ffc154] md:px-6 md:text-base"
          >
            {text.resume}
          </a>
          <a
            href="#contact"
            className="rounded-xl border border-foreground/25 px-3 py-3 sm:px-5 text-sm font-medium transition-colors hover:border-foreground md:px-6 md:text-base"
          >
            {text.contact}
          </a>
        </div>
      </div>

      <div className="relative mb-14 min-h-[20rem] flex-1 md:mb-0 md:absolute md:inset-y-0 md:right-0 md:w-[58%] md:max-w-[62rem]">
        <Relief />
      </div>
    </section>
  );
}
