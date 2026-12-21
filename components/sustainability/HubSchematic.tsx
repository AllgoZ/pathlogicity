import type { Benefit } from "@/lib/content/types";

/**
 * A schematic of a logistics hub with one layer per business benefit (round 11). It is a diagram of the idea, not of the
 * Path Logicity site: nothing on it is to scale, and it is labelled so on screen. All movement is transform, opacity and
 * dash offset.
 */

type On = Record<Benefit["id"], boolean>;

const INK = "var(--color-ink)";
const INDIGO = "var(--color-indigo-700)";
const ORANGE = "var(--color-orange-300)";
const move = "transition-[translate,opacity,scale,fill,stroke,stroke-dashoffset] duration-700 ease-[var(--ease-out-expo)] motion-reduce:transition-none";

/**
 * The section's palette: indigo, two blues and light orange. `ink` marks the light fills and lines that take dark lettering.
 */

/** the four capabilities: apart (scattered) until "lower cost" brings them together */
const BLOCKS = [
  { name: "Warehousing", x: 232, y: 150, from: [-92, -52], tone: "var(--color-indigo-700)", ink: false },
  { name: "ICD", x: 326, y: 150, from: [96, -46], tone: "var(--color-blue-500)", ink: false },
  { name: "Rail terminal", x: 232, y: 230, from: [-86, 62], tone: "var(--color-indigo-300)", ink: true },
  { name: "Commercial", x: 326, y: 230, from: [100, 56], tone: ORANGE, ink: true },
] as const;
const W = 82;
const H = 64;
const centre = (i: number, apart: boolean) => {
  const b = BLOCKS[i];
  return [b.x + W / 2 + (apart ? b.from[0] : 0), b.y + H / 2 + (apart ? b.from[1] : 0)];
};
/** the hauls between capabilities, in the order goods pass through them */
const HAULS = [
  [0, 2],
  [2, 1],
  [1, 3],
];
const haulPath = (apart: boolean) => HAULS.map(([a, b]) => `M ${centre(a, apart).join(" ")} L ${centre(b, apart).join(" ")}`).join(" ");

/** the ways in: each draws from the edge to the park */
const LINKS = [
  { label: "Road", d: "M 0 222 H 176", tone: "var(--color-indigo-700)", ink: false, tx: 12, ty: 212 },
  { label: "Rail", d: "M 628 0 L 472 108", tone: "var(--color-blue-500)", ink: false, tx: 582, ty: 58 },
  { label: "Air", d: "M 12 16 L 176 108", tone: ORANGE, ink: true, tx: 46, ty: 22 },
  { label: "Ports", d: "M 640 330 L 472 310", tone: "var(--color-indigo-400)", ink: true, tx: 570, ty: 308 },
];

/** the loop the trucks drive */
const LOOP = "M 214 122 H 434 Q 456 122 456 144 V 300 Q 456 322 434 322 H 214 Q 192 322 192 300 V 144 Q 192 122 214 122 Z";

export function HubSchematic({ on, animate }: { on: On; animate: boolean }) {
  const apart = !on.cost;
  return (
    <>
      <svg viewBox="0 0 640 440" className="block h-auto w-full max-sm:[&_[data-block]]:hidden max-sm:[&_[data-way]]:[font-size:25px]" role="img" aria-label="Schematic of a logistics hub; each switch adds its layer">
        {/* the park */}
        <path d="M 190 96 H 470 L 486 120 V 334 L 462 350 H 178 L 164 326 V 120 Z" fill="var(--color-paper)" stroke="rgb(32 31 133 / 0.35)" strokeWidth="1.5" strokeDasharray="6 5" />

        {/* faster connectivity: the ways in */}
        {LINKS.map((l, i) => (
          <g key={l.label}>
            <path d={l.d} fill="none" stroke="rgb(17 18 51 / 0.1)" strokeWidth="3" />
            <path d={l.d} fill="none" stroke={l.tone} strokeWidth="4" pathLength={1} strokeDasharray="1 1" className={move} style={{ strokeDashoffset: on.connectivity ? 0 : 1, transitionDelay: `${i * 90}ms` }} />
            <text data-way x={l.tx} y={l.ty} fontSize="14" fontWeight="700" fill={on.connectivity ? (l.ink ? INK : l.tone) : "var(--color-steel-500)"} className={move}>
              {l.label}
            </text>
          </g>
        ))}

        {/* scalability: room to grow */}
        {[
          { x: 500, y: 140, w: 92, h: 66 },
          { x: 500, y: 218, w: 92, h: 66 },
          { x: 250, y: 364, w: 140, h: 54 },
        ].map((p, i) => (
          <g key={i} className={`${move} [transform-box:fill-box] origin-center`} style={{ opacity: on.scalability ? 1 : 0, scale: on.scalability ? "1" : "0.6", transitionDelay: `${i * 110}ms` }}>
            <rect x={p.x} y={p.y} width={p.w} height={p.h} fill="rgb(255 165 76 / 0.16)" stroke={ORANGE} strokeWidth="2" strokeDasharray="7 5" />
            <path d={`M ${p.x + p.w / 2 - 9} ${p.y + p.h / 2} h 18 M ${p.x + p.w / 2} ${p.y + p.h / 2 - 9} v 18`} stroke={INK} strokeWidth="2.5" />
          </g>
        ))}

        {/* faster turnaround: a loop road, with vehicles going round it */}
        <path d={LOOP} fill="none" stroke="rgb(17 18 51 / 0.1)" strokeWidth="10" />
        <g className={move} style={{ opacity: on.tat ? 1 : 0 }}>
          <path d={LOOP} fill="none" stroke={ORANGE} strokeWidth="3" />
          {[0, 1, 2, 3].map((i) => (
            <rect key={i} x="-10" y="-6" width="20" height="12" rx="2" fill={INK} stroke={ORANGE} strokeWidth="2" transform={animate && on.tat ? undefined : `translate(${[250, 456, 390, 192][i]} ${[122, 200, 322, 250][i]})`}>
              {animate && on.tat ? <animateMotion dur="6s" begin={`-${i * 1.5}s`} repeatCount="indefinite" path={LOOP} rotate="auto" /> : null}
            </rect>
          ))}
        </g>

        {/* the hauls between capabilities: long while they are apart, short once they are one */}
        <path d={haulPath(true)} fill="none" stroke="rgb(17 18 51 / 0.35)" strokeWidth="2" strokeDasharray="4 6" className={move} style={{ opacity: apart ? 1 : 0 }} />
        <path d={haulPath(false)} fill="none" stroke={ORANGE} strokeWidth="5" className={move} style={{ opacity: apart ? 0 : 1, transitionDelay: apart ? "0ms" : "450ms" }} />

        {/* the capabilities */}
        {BLOCKS.map((b, i) => (
          <g key={b.name} className={move} style={{ translate: apart ? `${b.from[0]}px ${b.from[1]}px` : "0px 0px", transitionDelay: `${i * 60}ms` }}>
            <rect x={b.x} y={b.y} width={W} height={H} rx="3" className={move} fill={on.efficiency ? b.tone : "var(--color-stone)"} stroke={on.efficiency ? b.tone : "rgb(32 31 133 / 0.4)"} strokeWidth="1.5" />
            <text data-block x={b.x + W / 2} y={b.y + H / 2 + 4} textAnchor="middle" fontSize={b.name.length > 10 ? 11 : 12} fontWeight="700" className={move} fill={on.efficiency ? (b.ink ? INK : "var(--color-paper)") : INDIGO}>
              {b.name}
            </text>
          </g>
        ))}

        {/* one operation: the parts read as one */}
        <rect x="222" y="140" width="196" height="164" rx="8" fill="none" stroke={INDIGO} strokeWidth="2.5" pathLength={1} strokeDasharray="1 1" className={move} style={{ strokeDashoffset: on.efficiency && !apart ? 0 : 1, opacity: on.efficiency && !apart ? 1 : 0 }} />
      </svg>
      {/* phones: the drawing is too small for names inside the blocks, so they are keyed underneath */}
      <ul aria-hidden className="mt-2 flex flex-wrap gap-x-4 gap-y-1 sm:hidden">
        {BLOCKS.map((b) => (
          <li key={b.name} className="t-micro flex items-center gap-2 font-semibold text-ink">
            <span className="block h-2.5 w-2.5 rounded-[2px] transition-colors duration-700" style={{ background: on.efficiency ? b.tone : "rgb(32 31 133 / 0.25)" }} />
            {b.name}
          </li>
        ))}
      </ul>
    </>
  );
}
