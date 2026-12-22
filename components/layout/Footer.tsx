"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { FileTextIcon, FolderIcon, HomeIcon, NotebookIcon } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { RESUME, SOCIAL } from "@/data/links";
import { href, withoutLang, type Lang } from "@/lib/i18n";
import { Dock, DockIcon } from "../magicui/dock";
import { Menu, type MenuContent } from "./Menu";

const item =
  "flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-amber-500/10 hover:text-amber-600";

/** A function, not a component: the Dock only enlarges its direct DockIcon children. */
function dockItem(label: string, children: React.ReactNode, className = "", key = label) {
  return (
    <DockIcon key={key} className={`max-sm:max-w-9 max-sm:p-0! ${className}`}>
      <Tooltip>
        <TooltipTrigger asChild>{children}</TooltipTrigger>
        <TooltipContent side="top">
          <p>{label}</p>
        </TooltipContent>
      </Tooltip>
    </DockIcon>
  );
}

export default function Footer(content: MenuContent) {
  const { lang, labels, articles } = content;
  const other: Lang = lang === "en" ? "fr" : "en";
  const switchLabel = other === "fr" ? "Lire en français" : "Read in English";
  const pathname = usePathname();
  const page = withoutLang(pathname);

  // Remembers where it was opened, so going to another page closes the menu.
  const [openedOn, setOpenedOn] = useState<string | null>(null);
  const open = openedOn === pathname;
  const close = () => setOpenedOn(null);
  const footer = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  function toggle() {
    const box = button.current!.getBoundingClientRect();
    footer.current!.style.setProperty("--menu-x", `${box.left + box.width / 2}px`);
    footer.current!.style.setProperty("--menu-y", `${box.top + box.height / 2}px`);
    setOpenedOn(open ? null : pathname);
  }

  // While the menu is open the page behind it cannot be scrolled or focused.
  useEffect(() => {
    if (!open) return;
    const behind = [...document.body.children].filter((el) => el !== footer.current && !el.hasAttribute("inert"));
    behind.forEach((el) => el.setAttribute("inert", ""));
    document.documentElement.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpenedOn(null);
      button.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      behind.forEach((el) => el.removeAttribute("inert"));
      document.documentElement.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pages = [
    { path: "/", icon: HomeIcon, label: labels.home },
    { path: "/projects", icon: FolderIcon, label: labels.projects },
    { path: "/blog", icon: NotebookIcon, label: labels.blog },
  ];

  return (
    <footer ref={footer} className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex h-24 items-end justify-center pb-4">
      <Menu {...content} page={page} open={open} onClose={close} />
      <Dock className="pointer-events-auto relative z-10 flex h-12 items-center gap-0.5 rounded-2xl border border-border/60 bg-background/80 px-1.5 shadow-[0_0_0_1px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.08)] backdrop-blur-md sm:gap-2 sm:px-2">
        {pages.map(({ path, icon: Icon, label }) =>
          dockItem(
            label,
            <Link href={href(lang, path)} onClick={close} aria-label={label} aria-current={page === path ? "page" : undefined} className={`${item} aria-[current=page]:text-foreground`}>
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
            "max-sm:hidden",
          ),
        )}

        <Separator orientation="vertical" className="mx-0.5 h-5 max-sm:hidden sm:mx-1" />

        {dockItem(
          switchLabel,
          // A full page load, so the page's language changes with its text.
          <a
            href={href(other, articles.find((a) => a[lang] === page)?.[other] ?? page)}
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
        {dockItem(
          open ? labels.close : labels.open,
          <button
            ref={button}
            type="button"
            aria-label={open ? labels.close : labels.open}
            aria-expanded={open}
            aria-controls="menu"
            onClick={toggle}
            className="burger flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-[#ffb02e] transition-colors hover:bg-[#ffc154]"
          >
            <span />
            <span />
          </button>,
          "",
          "menu",
        )}
      </Dock>
    </footer>
  );
}
