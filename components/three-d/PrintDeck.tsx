"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { Picture } from "@/components/Picture";

/** Resting angle of each print, so the pile looks laid by hand. */
const ANGLES = [-2.5, 4, -5, 3, -3.5, 5];

const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/** Transform of a print, `d` places from the top of the pile (negative: already thrown). */
function place(d: number, angle: number) {
  if (d < 0) {
    const t = -d;
    return `translate3d(${t * 135}%, ${t * -22}%, ${t * 160}px) rotateY(${t * -40}deg) rotateZ(${angle * 0.4 + t * 24}deg)`;
  }
  const spread = Math.min(d, 1);
  return `translate3d(${d * 2.5}%, ${d * -5}%, ${d * -70}px) rotateZ(${angle * (0.4 + spread * 0.9)}deg)`;
}

/**
 * A pile of pictures driven by the list beside it: scrolling to the next
 * project throws the top print away and shows the one below.
 */
export function PrintDeck({
  ids,
  list,
  onChange,
}: {
  ids: string[];
  list: RefObject<HTMLElement | null>;
  onChange: (index: number) => void;
}) {
  const deck = useRef<HTMLDivElement>(null);
  const [reached, setReached] = useState(2);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let last = -1;

    const apply = () => {
      frame = 0;
      const rows = [...(list.current?.children ?? [])].map((row) => row.getBoundingClientRect());
      const prints = [...(deck.current?.children ?? [])] as HTMLElement[];
      if (!rows.length) return;

      // Where the reading line falls in the list: 2.5 is halfway from the third
      // project to the fourth. On a phone the pile covers the top of the screen.
      const line = window.innerHeight * (wide.matches ? 0.5 : 0.68);
      const middle = rows.map((r) => r.top + r.height / 2);
      let i = middle.findLastIndex((y) => y <= line);
      let f = 0;
      if (i < 0) i = 0;
      else if (i < rows.length - 1) f = (line - middle[i]) / (middle[i + 1] - middle[i]);
      // The print stays put while its project is being read, and leaves in between.
      const u = clamp((f - 0.28) / 0.44, 0, 1);
      const turn = still ? Math.round(u) : u * u * (3 - 2 * u);

      prints.forEach((print, n) => {
        const d = n - i - turn;
        print.style.transform = place(clamp(d, -1, 3), ANGLES[n % ANGLES.length]);
        print.style.opacity = String(clamp(3 - d, 0, 1));
        print.style.visibility = d <= -1 || d >= 3 ? "hidden" : "visible";
      });

      const active = Math.round(i + turn);
      if (active !== last) {
        last = active;
        onChange(active);
        setReached((r) => Math.max(r, active + 2));
      }
    };
    const queue = () => {
      frame ||= requestAnimationFrame(apply);
    };
    queue();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, [ids, list, onChange]);

  return (
    <div ref={deck} className="deck" aria-hidden="true">
      {ids.map((id, n) => (
        <div
          key={id}
          className="deck-print"
          style={{ zIndex: ids.length - n, transform: place(Math.min(n, 3), ANGLES[n % ANGLES.length]), opacity: n < 3 ? 1 : 0 }}
        >
          {/* Pictures load two projects ahead, not all at once. */}
          {n <= reached && (
            <Picture src={`/wall/${id}.webp`} alt="" loading="eager" sizes="(min-width: 1024px) 660px, 88vw" className="absolute inset-0 size-full object-cover object-top" />
          )}
        </div>
      ))}
    </div>
  );
}
