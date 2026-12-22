"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "pending" | "3d" | "image";

/** Should this visitor get the live 3D, or the still image? */
function pickMode(): Exclude<Mode, "pending"> {
  // ?3d=on / ?3d=off force a mode, to compare them on a real phone.
  const forced = new URLSearchParams(window.location.search).get("3d");
  if (forced === "off") return "image";
  if (!window.WebGL2RenderingContext) return "image";
  if (forced === "on") return "3d";

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  const slowNetwork = /2g/.test(nav.connection?.effectiveType ?? "");
  if (nav.connection?.saveData || slowNetwork) return "image";
  if ((nav.deviceMemory ?? 8) <= 2) return "image";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "image";
  return "3d";
}

export function Relief() {
  const host = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Mode>("pending");

  useEffect(() => {
    if (pickMode() === "image") {
      setMode("image");
      return;
    }

    let cancelled = false;
    let dispose: (() => void) | null = null;
    // Created here rather than in JSX: a disposed WebGL canvas cannot be reused.
    const canvas = document.createElement("canvas");
    canvas.className =
      "absolute inset-0 size-full cursor-pointer opacity-0 transition-opacity duration-500 [touch-action:pan-y]";
    const forced = window.location.search.includes("3d=on");

    const load = async () => {
      try {
        const { createReliefScene } = await import("./relief-scene");
        if (cancelled || !host.current) return;
        host.current.appendChild(canvas);
        dispose = createReliefScene(canvas, {
          adaptive: !forced,
          onFirstFrame: () => canvas.classList.remove("opacity-0"),
          onTooSlow: () => {
            if (cancelled) return;
            canvas.remove();
            setMode("image");
          },
        });
        if (!dispose) throw new Error("Relief scene unavailable");
        setMode("3d");
      } catch {
        if (cancelled) return;
        canvas.remove();
        setMode("image");
      }
    };

    // Text, fonts and styles first; the 3D code only once the page has loaded.
    const whenLoaded = () => {
      if (!cancelled) void load();
    };
    if (document.readyState === "complete") whenLoaded();
    else window.addEventListener("load", whenLoaded, { once: true });

    return () => {
      cancelled = true;
      window.removeEventListener("load", whenLoaded);
      dispose?.();
      canvas.remove();
    };
  }, []);

  return (
    <div ref={host} aria-hidden="true" className="absolute inset-0">
      {mode === "image" && (
        // eslint-disable-next-line @next/next/no-img-element -- already sized and compressed
        <img src="/hero-relief.webp" alt="" className="absolute inset-0 size-full object-contain p-[6%] md:p-[13%]" />
      )}
    </div>
  );
}
