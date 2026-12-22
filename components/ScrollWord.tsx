"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A giant heading that slides sideways as the page scrolls. It is centred on
 * its resting place mid-screen, or at the top of the page if it starts there.
 */
export function ScrollWord({ as: Tag = "h2", children, className }: { as?: "h1" | "h2"; children: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const apply = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const screen = window.innerHeight;
      const at = (top: number) => (top + rect.height / 2 - screen / 2) / screen;
      const atPageTop = at(rect.top + window.scrollY);
      const shift = at(rect.top) - Math.min(0, atPageTop);
      word.current!.style.transform = `translate3d(${(Math.max(-1, Math.min(1, shift)) * 60).toFixed(2)}vw, 0, 0)`;
    };
    const queue = () => {
      frame ||= requestAnimationFrame(apply);
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        window.addEventListener("scroll", queue, { passive: true });
        queue();
      } else {
        window.removeEventListener("scroll", queue);
      }
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={box} className={cn("overflow-x-clip", className)}>
      <Tag className="page-width">
        <span ref={word} className="scroll-word">{children}</span>
      </Tag>
    </div>
  );
}
