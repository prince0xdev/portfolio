"use client";

import Lenis from "lenis";
import { useEffect } from "react";

/** Wheel scrolling with inertia. Touch screens keep their native scrolling. */
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, autoRaf: true, anchors: true, stopInertiaOnNavigate: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
