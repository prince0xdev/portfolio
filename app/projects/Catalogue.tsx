"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { TileWall } from "@/components/three-d/TileWall";
import { CATALOGUE, type Group } from "@/data/projects";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | Group)[] = ["All", "Products", "Tools", "Practice"];

export function Catalogue() {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState(CATALOGUE[0].id);
  const top = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  const items = filter === "All" ? CATALOGUE : CATALOGUE.filter((item) => item.group === filter);
  const position = Math.max(0, items.findIndex((item) => item.id === active));

  // The project crossing the reading line is the one shown on the wall. On a
  // phone the wall fills the top of the screen, so the line sits lower.
  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    let observer: IntersectionObserver;
    const watch = () => {
      observer?.disconnect();
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries.find((e) => e.isIntersecting);
          if (entry) setActive((entry.target as HTMLElement).dataset.id!);
        },
        { rootMargin: wide.matches ? "-50% 0px -49.9% 0px" : "-66% 0px -33.9% 0px" },
      );
      list.current?.querySelectorAll("li").forEach((li) => observer.observe(li));
    };
    watch();
    wide.addEventListener("change", watch);
    return () => {
      observer.disconnect();
      wide.removeEventListener("change", watch);
    };
  }, [filter]);

  function choose(next: (typeof FILTERS)[number]) {
    setFilter(next);
    setActive((next === "All" ? CATALOGUE : CATALOGUE.filter((item) => item.group === next))[0].id);
    top.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={top} className="page-width scroll-mt-4 pb-32">
      <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2 pb-6 lg:pb-0">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => choose(name)}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors md:px-5 md:text-base",
              filter === name ? "border-foreground bg-foreground text-background" : "border-foreground/25 hover:border-foreground",
            )}
          >
            {name}
          </button>
        ))}
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-14">
        <div className="sticky top-0 z-10 -mx-5 bg-gray-100 px-5 pt-3 pb-4 lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:bg-transparent lg:px-0 lg:py-0">
          <TileWall id={active} />
          <p aria-hidden="true" className="mt-4 flex justify-between gap-4 text-sm text-muted-foreground lg:mt-8 lg:text-base">
            <span>{items[position].name}</span>
            <span className="tabular-nums">{position + 1} of {items.length}</span>
          </p>
        </div>

        <ol ref={list} className="lg:col-span-5 lg:py-[16svh]">
          {items.map((item) => (
            <li
              key={item.id}
              data-id={item.id}
              className={cn(
                "flex min-h-[46svh] flex-col justify-center py-8 transition-opacity duration-500 lg:min-h-[68svh]",
                item.id !== active && "lg:opacity-45 lg:focus-within:opacity-100",
              )}
            >
              <p className="text-muted-foreground">{item.kind}</p>
              <h2 className="mt-2 text-4xl leading-none font-semibold tracking-[-0.04em] text-balance md:text-6xl">{item.name}</h2>
              <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-pretty">{item.text}</p>
              <p className="mt-3 max-w-[30rem] text-muted-foreground">{item.stack}</p>
              {(item.page || item.link) && (
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {item.page && (
                    <Link href={item.page} className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-amber-500 hover:text-neutral-950">
                      See the project
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                  {item.link && (
                    <a href={item.link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-medium underline decoration-amber-500 decoration-2 underline-offset-4">
                      {item.link.label}
                      <ArrowUpRight className="size-4" />
                    </a>
                  )}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
