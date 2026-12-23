"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Icons } from "@/components/icons";
import { PrintDeck } from "@/components/three-d/PrintDeck";
import { fill, type Messages } from "@/data/messages";
import type { CatalogueItem, Group } from "@/data/projects";
import { href, type Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const FILTERS: ("All" | Group)[] = ["All", "Products", "Tools", "Practice"];

export function Catalogue({ catalogue, text, lang }: { catalogue: CatalogueItem[]; text: Messages["projects"]; lang: Lang }) {
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [active, setActive] = useState(0);
  const top = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLOListElement>(null);

  const items = useMemo(() => (filter === "All" ? catalogue : catalogue.filter((item) => item.group === filter)), [catalogue, filter]);
  const ids = useMemo(() => items.map((item) => item.id), [items]);
  const position = Math.min(active, items.length - 1);

  function choose(next: (typeof FILTERS)[number]) {
    setFilter(next);
    setActive(0);
    top.current?.scrollIntoView({ block: "start" });
  }

  return (
    <div ref={top} className="page-width scroll-mt-4 pb-32">
      <div role="group" aria-label={text.filter} className="flex flex-wrap gap-2 pb-6 lg:pb-0">
        {FILTERS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter === name}
            onClick={() => choose(name)}
            className={cn(
              "rounded-xl border px-3 py-2 text-sm sm:px-4 font-medium transition-colors md:px-5 md:text-base",
              filter === name ? "border-foreground bg-foreground text-background" : "border-foreground/25 hover:border-foreground",
            )}
          >
            {text.groups[name]}
          </button>
        ))}
      </div>

      <div className="lg:grid lg:grid-cols-12 lg:gap-14">
        <div className="sticky top-0 z-10 -mx-5 bg-gray-100 px-5 pt-8 pb-3 after:absolute after:inset-x-0 after:top-full after:h-8 after:bg-linear-to-b after:from-gray-100 after:to-transparent lg:order-2 lg:col-span-7 lg:mx-0 lg:flex lg:h-svh lg:flex-col lg:justify-center lg:bg-transparent lg:px-0 lg:py-0 lg:after:hidden">
          <PrintDeck key={filter} ids={ids} list={list} onChange={setActive} />
          <p aria-hidden="true" className="mt-4 flex justify-between gap-4 text-sm text-muted-foreground lg:mt-10 lg:text-base">
            <span>{items[position].name}</span>
            <span className="tabular-nums">{fill(text.of, { i: position + 1, n: items.length })}</span>
          </p>
        </div>

        <ol ref={list} className="lg:col-span-5 lg:py-[16svh]">
          {items.map((item, i) => (
            <li
              key={item.id}
              className={cn(
                "flex min-h-[46svh] flex-col justify-center py-8 transition-opacity duration-500 lg:min-h-[68svh]",
                i !== position && "lg:opacity-45 lg:focus-within:opacity-100",
              )}
            >
              <p className="text-muted-foreground">{item.kind}</p>
              <h2 className="mt-2 text-3xl leading-none font-semibold tracking-[-0.04em] text-balance md:text-6xl">{item.name}</h2>
              <p className="mt-5 max-w-[30rem] text-lg leading-relaxed text-pretty">{item.text}</p>
              <p className="mt-3 max-w-[30rem] text-muted-foreground">{item.stack}</p>
              {(item.page || item.link || item.code) && (
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {item.page && (
                    <Link href={href(lang, item.page)} className="group inline-flex items-center gap-2 rounded-xl bg-foreground px-5 py-3 font-medium text-background transition-colors hover:bg-amber-500 hover:text-neutral-950">
                      {text.see}
                      <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  )}
                  {[item.link, item.code].map(
                    (link) =>
                      link && (
                        <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 py-2 font-medium underline decoration-amber-500 decoration-2 underline-offset-4">
                          {link.label}
                          {link === item.code ? <Icons.github className="size-4" /> : <ArrowUpRight className="size-4" />}
                        </a>
                      ),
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
