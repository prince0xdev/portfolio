"use client";

import { useEffect, useRef } from "react";

/**
 * Feeds the CSS 3D scenes: --rx / --ry follow the pointer, --p goes from -1 to
 * 1 as the element crosses the screen. Only listens while it is visible.
 */
export function Tilt({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let px = 0;
    let py = 0;

    const apply = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const p = (box.top + box.height / 2 - window.innerHeight / 2) / ((window.innerHeight + box.height) / 2);
      el.style.setProperty("--p", Math.max(-1, Math.min(1, p)).toFixed(3));
      el.style.setProperty("--ry", px.toFixed(3));
      el.style.setProperty("--rx", py.toFixed(3));
    };
    const queue = () => {
      frame ||= requestAnimationFrame(apply);
    };
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      px = ((e.clientX - box.left) / box.width) * 2 - 1;
      py = ((e.clientY - box.top) / box.height) * 2 - 1;
      queue();
    };
    const leave = () => {
      px = py = 0;
      queue();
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
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", queue);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
