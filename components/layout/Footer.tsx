"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileTextIcon, FolderIcon, HomeIcon, NotebookIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { RESUME, SOCIAL } from "@/data/links";
import type { Messages } from "@/data/messages";
import { href, withoutLang, type Lang } from "@/lib/i18n";
import { Dock, DockIcon } from "../magicui/dock";

const item =
  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-amber-500/10 hover:text-amber-600";

/** A function, not a component: the Dock only enlarges its direct DockIcon children. */
function dockItem(label: string, children: React.ReactNode) {
  return (
    <DockIcon key={label} className="max-sm:max-w-9 max-sm:p-0!">
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side="top">
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </DockIcon>
  );
}

export default function Footer({ lang, labels }: { lang: Lang; labels: Messages["nav"] }) {
  const other: Lang = lang === "en" ? "fr" : "en";
  const switchLabel = other === "fr" ? "Lire en français" : "Read in English";
  const page = withoutLang(usePathname());
  const pages = [
    { path: "/", icon: HomeIcon, label: labels.home },
    { path: "/projects", icon: FolderIcon, label: labels.projects },
    { path: "/blog", icon: NotebookIcon, label: labels.blog },
  ];

  return (
    <footer className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex h-24 items-end justify-center pb-4">
      <Dock className="pointer-events-auto relative z-10 flex h-12 items-center gap-0.5 rounded-2xl border border-border/60 bg-background/80 px-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md sm:gap-2 sm:px-2">
        {pages.map(({ path, icon: Icon, label }) =>
          dockItem(
            label,
            <Link href={href(lang, path)} aria-label={label} className={item}>
              <Icon className="size-4" />
            </Link>,
          ),
        )}
        {dockItem(
          labels.resume,
          <a href={RESUME} target="_blank" rel="noopener noreferrer" aria-label={labels.resume} className={item}>
            <FileTextIcon className="size-4" />
          </a>,
        )}

        <Separator orientation="vertical" className="mx-0.5 h-5 sm:mx-1" />

        {SOCIAL.map(({ name, url, icon: Icon }) =>
          dockItem(
            name,
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={name} className={item}>
              <Icon className="size-4" />
            </a>,
          ),
        )}

        <Separator orientation="vertical" className="mx-0.5 h-5 sm:mx-1" />

        {dockItem(
          switchLabel,
          // A full page load, so the page's language changes with its text.
          <a
            href={href(other, page)}
            lang={other}
            hrefLang={other}
            aria-label={switchLabel}
            onClick={() => {
              document.cookie = `lang=${other}; path=/; max-age=31536000; samesite=lax`;
            }}
            className={`${item} text-sm font-semibold text-foreground`}
          >
            {other.toUpperCase()}
          </a>,
        )}
      </Dock>
    </footer>
  );
}
