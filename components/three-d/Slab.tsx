import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Project, Shot } from "@/data/projects";

/** A screen with real thickness: stacked layers behind the picture. */
function Slab({ shot, phone, className, sizes, priority }: {
  shot: Shot;
  phone?: boolean;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className={cn("slab", phone ? "slab-phone" : "slab-screen", className)}>
      {Array.from({ length: 7 }, (_, i) => (
        <span key={i} className="slab-layer" style={{ "--i": 7 - i } as React.CSSProperties} />
      ))}
      <Image
        src={shot.src}
        alt={shot.alt}
        width={phone ? 780 : 1440}
        height={phone ? 1688 : 900}
        sizes={sizes}
        priority={priority}
        className="slab-face"
      />
    </div>
  );
}

/** Desktop screen with a phone in front, or three phones for a mobile app. */
export function ProjectScene({ project, large, priority }: { project: Project; large?: boolean; priority?: boolean }) {
  const { desktop, mobile } = project;
  const phone = "(min-width: 768px) 220px, 30vw";

  if (!desktop.length) {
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
