"use client";

import { useEffect, useRef } from "react";
import { Tilt } from "./Tilt";

const COLUMNS = 6;
const ROWS = 4;
/** Last tile's delay plus its own turn, see .wall-tile in globals.css. */
const TURN_MS = 7 * 45 + 90 + 700;

const picture = (id: string, width: number) =>
  `/_next/image?url=${encodeURIComponent(`/wall/${id}.webp`)}&w=${width}&q=75`;

/** A wall of tiles that turn over, one after the other, to show picture `id`. */
export function TileWall({ id }: { id: string }) {
  const wall = useRef<HTMLDivElement>(null);
  const state = useRef({ shown: "", wanted: "", turn: 0, busy: false });

  useEffect(() => {
    const s = state.current;
    s.wanted = id;

    async function next() {
      if (s.busy || s.wanted === s.shown || !wall.current) return;
      s.busy = true;
      const target = s.wanted;
      const url = picture(target, window.innerWidth < 768 ? 750 : 1200);
      // Turn only once the picture is ready, so no tile shows up empty.
      const image = new Image();
      image.src = url;
      const loaded = await image.decode().then(() => true, () => false);
      if (!wall.current) return;
      if (s.wanted === target && loaded) {
        s.turn += 1;
        wall.current.style.setProperty(s.turn % 2 ? "--back" : "--front", `url("${url}")`);
        wall.current.style.setProperty("--turn", String(s.turn));
        s.shown = target;
        await new Promise((done) => {
          window.setTimeout(done, TURN_MS);
        });
      } else if (!loaded && s.wanted === target) {
        s.busy = false;
        return;
      }
      s.busy = false;
      void next();
    }
    void next();
  }, [id]);

  return (
    <Tilt className="wall-stage">
      <div ref={wall} className="wall" aria-hidden="true">
        <div className="wall-grid">
          {Array.from({ length: COLUMNS * ROWS }, (_, i) => (
            <div
              key={i}
              className="wall-tile"
              style={{ "--x": i % COLUMNS, "--y": Math.floor(i / COLUMNS) } as React.CSSProperties}
            >
              <span className="wall-face wall-front" />
              <span className="wall-face wall-back" />
              <span className="wall-side wall-left" />
              <span className="wall-side wall-right" />
            </div>
          ))}
        </div>
      </div>
    </Tilt>
  );
}
