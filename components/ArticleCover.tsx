/** Covers drawn with the shapes of the site's motif, one idea per article. */

const INK = "#0a0a0a";

/** Six days of work: every column is one tile taller. */
function Days() {
  const colours = ["#fff3d9", "#ff7a3d", "#fff3d9", INK, "#fff3d9", "#ff7a3d"];
  return colours.map((colour, day) => {
    const x = 60 + day * 80;
    const top = 340 - (day + 1) * 48;
    return (
      <g key={day} className="cover-part" style={{ "--n": day } as React.CSSProperties}>
        {Array.from({ length: day + 1 }, (_, i) => (
          <rect key={i} x={x} y={340 - (i + 1) * 48} width={76} height={44} rx={5} fill={i % 2 ? colours[(day + 2) % 6] : colour} />
        ))}
        {day === 5 && <path d={`M${x} ${top - 4}h76l-38 -44z`} fill={INK} />}
      </g>
    );
  });
}

/** A house built from whatever blocks were at hand. */
function House() {
  return (
    <>
      <g className="cover-part" style={{ "--n": 0 } as React.CSSProperties}>
        <rect x={170} y={210} width={126} height={130} rx={6} fill="#fff" />
        <path d="M206 340v-52a27 27 0 0 1 54 0v52z" fill={INK} />
      </g>
      <g className="cover-part" style={{ "--n": 1 } as React.CSSProperties}>
        <rect x={302} y={210} width={128} height={62} rx={6} fill="#0f8a5f" />
        <path d="M302 340a64 64 0 0 1 128 0z" fill="#ffb02e" />
      </g>
      <g className="cover-part" style={{ "--n": 2 } as React.CSSProperties}>
        <path d="M150 204h300l-150 -128z" fill={INK} />
        <circle cx={300} cy={158} r={22} fill="#cdec5f" />
      </g>
      <g className="cover-part" style={{ "--n": 3 } as React.CSSProperties}>
        <rect x={378} y={76} width={40} height={74} rx={4} fill="#fff" />
        <circle cx={398} cy={50} r={13} fill="#fff" />
        <circle cx={424} cy={26} r={8} fill="#fff" />
      </g>
    </>
  );
}

/** Data piling up as dots, with a strand of DNA running through it. */
function Strand() {
  const steps = Array.from({ length: 13 }, (_, i) => i);
  return (
    <>
      {Array.from({ length: 84 }, (_, i) => {
        const [column, row] = [i % 14, Math.floor(i / 14)];
        return <circle key={i} cx={38 + column * 40.3} cy={50 + row * 60} r={3 + (column / 13) * 15} fill="#c3bff7" />;
      })}
      <g className="cover-part" style={{ "--n": 1 } as React.CSSProperties}>
        {steps.map((i) => {
          const x = 60 + i * 40;
          const y = Math.sin(i * 0.62) * 92;
          return (
            <g key={i}>
              <path d={`M${x} ${200 - y}V${200 + y}`} stroke={INK} strokeWidth={5} />
              <circle cx={x} cy={200 - y} r={15} fill="#4b35e0" />
              <circle cx={x} cy={200 + y} r={15} fill="#ffb02e" />
            </g>
          );
        })}
      </g>
    </>
  );
}

/** An open eye: work that everyone can watch. */
function Eye() {
  return (
    <>
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i} className="cover-part" style={{ "--n": Math.abs(i - 4) } as React.CSSProperties}>
          <path d="M300 34l17 42h-34z" fill={i % 2 ? "#ffb02e" : "#d62f5e"} transform={`rotate(${(i - 4) * 19} 300 270)`} />
        </g>
      ))}
      <path d="M100 236Q300 40 500 236Q300 420 100 236z" fill="#fff" />
      <g className="cover-part" style={{ "--n": 0 } as React.CSSProperties}>
        <circle cx={300} cy={232} r={78} fill="#d62f5e" />
        <circle cx={300} cy={232} r={40} fill={INK} />
        <circle cx={318} cy={214} r={12} fill="#fff" />
      </g>
    </>
  );
}

/** An old phone that came apart, and the one rebuilt block by block beside it. */
function Rebuilt() {
  const part = (n: number) => ({ className: "cover-part", style: { "--n": n } as React.CSSProperties });
  return (
    <>
      <g {...part(0)}>
        <g transform="rotate(-14 180 210)">
          <path d="M112 78a20 20 0 0 1 20 -20h96a20 20 0 0 1 20 20v104l-34 22l-30 -26l-36 30l-36 -22z" fill={INK} />
          <path d="M126 78h108v88l-22 14l-28 -24l-36 30l-22 -14z" fill="#fff" />
        </g>
      </g>
      <g {...part(1)}>
        <g transform="rotate(-7 180 260)">
          <path d="M112 224l36 22l36 -30l30 26l34 -22v96a20 20 0 0 1 -20 20h-96a20 20 0 0 1 -20 -20z" fill={INK} />
          <path d="M126 250l22 14l36 -30l28 24l22 -14v62h-108z" fill="#fff" />
        </g>
      </g>
      <rect x={344} y={36} width={172} height={328} rx={28} fill={INK} />
      <g {...part(2)}>
        <rect x={358} y={62} width={144} height={66} rx={8} fill="#ffb02e" />
        <circle cx={391} cy={95} r={18} fill={INK} />
      </g>
      <g {...part(3)}>
        <rect x={358} y={136} width={68} height={92} rx={8} fill="#fff" />
        <path d="M434 228a68 92 0 0 1 68 -92v92z" fill="#ff7a3d" />
      </g>
      <g {...part(4)}>
        <path d="M358 304l36 -62l36 62z" fill="#cdec5f" />
        <path d="M430 304l36 -62l36 62z" fill="#fff" />
        <rect x={358} y={312} width={144} height={34} rx={8} fill="#cdec5f" />
      </g>
    </>
  );
}

const COVERS = {
  template: { background: "#9fdcf2", Art: Rebuilt },
  portfolio: { background: "#ffc154", Art: Days },
  hosting: { background: "#cdec5f", Art: House },
  data: { background: "#dcdafa", Art: Strand },
  public: { background: "#f8c9d6", Art: Eye },
};

export type CoverId = keyof typeof COVERS;
export const coverColour = (id: CoverId) => COVERS[id].background;

export function ArticleCover({ id, className }: { id: CoverId; className?: string }) {
  const { Art } = COVERS[id];
  return (
    <svg viewBox="0 0 600 400" aria-hidden="true" className={className}>
      <Art />
    </svg>
  );
}
