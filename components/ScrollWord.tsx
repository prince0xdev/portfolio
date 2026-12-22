"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * A giant heading that comes in from the right as the page scrolls, then stays
 * put once it reaches the left margin. A page's h1 makes that entrance on load.
 */
export function ScrollWord({ as: Tag = "h2", children, className }: { as?: "h1" | "h2"; children: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || Tag === "h1" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;

    const apply = () => {
      frame = 0;
      const rect = el.getBoundingClientRect();
      const height = window.innerHeight;
      // 1 as the heading enters at the bottom, 0 from 55% of the screen upwards.
      const left = (rect.top - height * 0.55) / (height * 0.45);
      word.current!.style.transform = `translate3d(${(Math.max(0, Math.min(1, left)) * 80).toFixed(2)}vw, 0, 0)`;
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
  }, [Tag]);

  return (
    <div ref={box} className={cn("overflow-x-clip", className)}>
      <Tag className="page-width">
        <span ref={word} className={cn("scroll-word", Tag === "h1" && "word-enter")}>{children}</span>
      </Tag>
    </div>
  );
}
