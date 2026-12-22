"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EMAIL, RESUME, SOCIAL } from "@/data/links";
import type { Messages } from "@/data/messages";
import { href, type Lang } from "@/lib/i18n";

export interface MenuContent {
  lang: Lang;
  labels: Messages["nav"];
  /** Sections of the home page, by element id. */
  sections: { id: string; name: string }[];
  projects: { slug: string; name: string }[];
  /** Path of each article in every language. */
  articles: Record<Lang, string>[];
}

const underline = "decoration-2 underline-offset-4 hover:underline aria-[current=page]:underline";

/** Full-screen menu that grows out of its button in the bottom bar. */
export function Menu({ lang, labels, sections, projects, page, open, onClose }: MenuContent & { page: string; open: boolean; onClose: () => void }) {
  const home = href(lang, "/");
  const pages = [
    { path: "/", name: labels.home },
    { path: "/projects", name: labels.allProjects },
    ...projects.map(({ slug, name }) => ({ path: `/projects/${slug}`, name })),
    { path: "/blog", name: labels.blog },
  ];

  return (
    <nav id="menu" aria-label="Menu" data-open={open} data-lenis-prevent className="menu pointer-events-auto">
      <div aria-hidden="true" className="menu-motif" />
      <div className="relative page-width grid min-h-full content-end gap-x-10 gap-y-7 pt-8 pb-24 md:pb-32 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-7">
          <p className="menu-item text-sm font-medium">{labels.sections}</p>
          <ul className="mt-2">
            {sections.map(({ id, name }, i) => {
              const style = { "--n": i + 1 } as React.CSSProperties;
              const look = "menu-item menu-word";
              return (
                <li key={id}>
                  {/* On the home page a plain anchor, so the scroll is smooth. */}
                  {page === "/" ? (
                    <a href={`#${id}`} onClick={onClose} style={style} className={look}>{name}</a>
                  ) : (
                    <Link href={`${home}#${id}`} onClick={onClose} style={style} className={look}>{name}</Link>
                  )}
                </li>
              );
            })}
          </ul>
        </div>

        <div className="menu-item lg:col-span-5 lg:pb-3" style={{ "--n": 4 } as React.CSSProperties}>
          <p className="text-sm font-medium">{labels.pages}</p>
          <ul className="mt-2 grid grid-cols-2 gap-x-6 text-lg font-medium md:text-xl">
            {pages.map(({ path, name }) => (
              <li key={path}>
                <Link href={href(lang, path)} onClick={onClose} aria-current={page === path ? "page" : undefined} className={`inline-block py-1.5 ${underline}`}>
                  {name}
                </Link>
              </li>
            ))}
            <li>
              <a href={RESUME} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-1 py-1.5 ${underline}`}>
                {labels.resume}
                <ArrowUpRight className="size-4 shrink-0" />
              </a>
            </li>
          </ul>
          <ul className="mt-4 flex flex-wrap gap-x-5 border-t border-foreground/20 pt-3">
            {SOCIAL.map(({ name, url }) => (
              <li key={name}>
                <a href={url} target="_blank" rel="noopener noreferrer" className={`inline-block py-1.5 ${underline}`}>{name}</a>
              </li>
            ))}
            <li>
              <a href={`mailto:${EMAIL}`} className={`inline-block py-1.5 ${underline}`}>Email</a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}
