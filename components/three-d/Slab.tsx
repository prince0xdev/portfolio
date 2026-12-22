import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project, Shot } from "@/data/projects";

/**
 * A device with real thickness: copies of its own picture stacked behind it.
 * They share one download, so nothing shows before the picture is there.
 */
function Slab({ shot, phone, className, sizes, priority }: {
  shot: Shot;
  phone?: boolean;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const image = { src: shot.src, width: shot.width, height: shot.height, sizes, loading: priority ? ("eager" as const) : undefined };
  return (
    <div className={cn("slab", phone ? "slab-phone" : "slab-screen", className)}>
      {/* eslint-disable-next-line @next/next/no-img-element -- 2 KB, a live CSS shadow is slower and gets clipped in 3D */}
      <img src={`/devices/shadow-${phone ? "phone" : "screen"}.webp`} alt="" loading={image.loading ?? "lazy"} className="slab-shadow" />
      {[4, 3, 2, 1].map((i) => (
        <Image key={i} {...image} alt="" className="slab-layer" style={{ "--i": i } as React.CSSProperties} />
      ))}
      <Image {...image} alt={shot.alt} fetchPriority={priority ? "high" : undefined} className="slab-face" />
    </div>
  );
}

/** Desktop screen with a phone in front, or three phones when the app is the subject. */
export function ProjectScene({ project, large, priority }: { project: Project; large?: boolean; priority?: boolean }) {
  const { desktop, mobile, phones } = project;
  const phone = "(min-width: 768px) 280px, 48vw";

  if (phones) {
    return (
      <div className="scene scene-phones">
        <Slab phone shot={mobile[1]} sizes={phone} className="phone-left" />
        <Slab phone shot={mobile[2]} sizes={phone} className="phone-right" />
        <Slab phone shot={mobile[0]} sizes={phone} className="phone-front" priority={priority} />
      </div>
    );
  }
  return (
    <div className="scene scene-desk">
      <Slab shot={desktop[0]} sizes={large ? "(min-width: 768px) 760px, 88vw" : "(min-width: 768px) 520px, 88vw"} priority={priority} />
      <Slab phone shot={mobile[0]} sizes={phone} className="phone-over" />
    </div>
  );
}

/** Company logo as a thick tile that turns on hover. */
export function LogoTile({ src, name }: { src?: string; name: string }) {
  return (
    <div className="logo-tile" aria-hidden="true">
      <div className="logo-body">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} className="logo-layer" style={{ "--i": 6 - i } as React.CSSProperties} />
        ))}
        <span className="logo-face">
          {src ? (
            // eslint-disable-next-line @next/next/no-img-element -- tiny logos, some of them SVG
            <img src={src} alt="" loading="lazy" className="size-full object-contain" />
          ) : (
            <span className="text-[2.6rem] leading-none font-semibold text-neutral-950">{name[0]}</span>
          )}
        </span>
      </div>
    </div>
  );
}
