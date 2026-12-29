"use client";

import { useEffect, useRef, useState } from "react";
import type { Destination } from "@/lib/content/types";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { INDIA, project } from "./indiaOutline";

/** The two port links are the client's facts (their distances come from the content). */
const PORTS: { id: string; name: string; at: [number, number]; side: "left" | "right"; bend: number }[] = [
  { id: "chennai", name: "Chennai Port", at: [80.29, 13.09], side: "right", bend: 0.3 },
  { id: "mangalore", name: "Mangalore Port", at: [74.82, 12.92], side: "left", bend: -0.3 },
];
const HUB: [number, number] = [77.24, 13.23]; // Dobbaspet

const { width: W, height: H } = INDIA;
const [HX, HY] = project(...HUB);
/** A bowed line from the hub to a point on the drawing. */
const curve = (x: number, y: number, bend: number) => {
  const mx = (HX + x) / 2 + (y - HY) * bend;
  const my = (HY + y) / 2 - (x - HX) * bend;
  return `M ${HX} ${HY} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x} ${y}`;
};
const LINKS = PORTS.map((p) => {
  const [x, y] = project(...p.at);
  return { ...p, x, y, d: curve(x, y, p.bend) };
});
/** Far locations that keep a dotted line, so the reach reads before anything is lit. An illustration, not planned routes. */
const REACH_LINES = ["Delhi-NCR", "Kolkata", "Guwahati", "Nagpur", "Hyderabad", "Mumbai", "Rajkot"];
/** Lines bow away from the middle of the country; Chennai follows its port link. */
const bendFor = (name: string, x: number) => (name === "Chennai" ? 0.3 : x < HX - 10 ? -0.16 : 0.14);

const PORT = "#7ee2a4";
const REACH = "var(--color-yellow-400)";
/** ms each location stays lit before the next one */
const DWELL = 2200;
const SIDE_CLASS = {
  // on a narrow map there is no room west of the coast, so that name sits under its dot
  left: "-translate-x-[calc(100%+12px)] -translate-y-1/2 text-right @max-[32rem]:-translate-x-1/2 @max-[32rem]:translate-y-2.5 @max-[32rem]:text-center",
  right: "translate-x-3 -translate-y-1/2 text-left",
} as const;
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;

/** A parcel travelling the lit line. It is started on mount so that each new line begins at the hub. */
function Parcel({ d }: { d: string }) {
  const motion = useRef<SVGAnimateMotionElement>(null);
  useEffect(() => motion.current?.beginElement(), []);
  return (
    <circle r="11" fill="white" stroke={REACH} strokeWidth="6">
      <animateMotion ref={motion} begin="indefinite" dur="1.6s" repeatCount="indefinite" path={d} />
    </circle>
  );
}

/**
 * §07.1 — PM Gati Shakti on a map of India. Client round 15: all 35 Multimodal Logistics Park locations, with this park as
 * the hub and its two port links. One location at a time is named, with a line drawn to it from the hub and a parcel on its
 * way, until the visitor chooses one; the list under the map is the keyboard and screen-reader control.
 */
export function GatiShaktiMap({ destinations, mmlps }: { destinations: Destination[]; mmlps: [name: string, lon: number, lat: number][] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const parks = mmlps.filter(([name]) => name !== "Bengaluru").map(([name, lon, lat]) => {
    const [x, y] = project(lon, lat);
    return { name, x, y };
  });
  const auto = useAutoplay(stage, parks.length);
  const [hover, setHover] = useState<string | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const active = hover ?? (auto.auto ? (parks[auto.index]?.name ?? null) : chosen);
  const lit = parks.find((p) => p.name === active);
  const litPath = lit ? curve(lit.x, lit.y, bendFor(lit.name, lit.x)) : null;
  const reach = parks.filter((p) => REACH_LINES.includes(p.name)).map((p) => ({ id: p.name, d: curve(p.x, p.y, bendFor(p.name, p.x)) }));
  const km = (id: string) => destinations.find((d) => d.id === id)?.distanceKm ?? null;
  const choose = (name: string) => {
    setChosen(name);
    auto.take(parks.findIndex((p) => p.name === name));
  };

  useMotion(root, (mm) => {
    mm.add(MQ.motion, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } });
      tl.from(q("[data-gland]"), { opacity: 0, scale: 0.94, transformOrigin: "50% 50%", duration: 0.9, ease: "power3.out" })
        .from(q("[data-gmask]"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut", stagger: 0.14 }, 0.4)
        .from(q("[data-gpin]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2.4)", stagger: 0.03 }, 0.8);
    });
  });

  return (
    <figure ref={root}>
      <div ref={stage} {...auto.hold} className="card @container relative mx-auto w-full max-w-[40rem] overflow-hidden bg-[radial-gradient(70%_60%_at_20%_90%,rgb(10_116_194/0.14),transparent_70%),radial-gradient(60%_55%_at_90%_10%,rgb(31_138_76/0.14),transparent_70%)] bg-paper p-2 sm:p-4">
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label={`Map of India with the ${mmlps.length} Multimodal Logistics Park locations, Path Logicity at Dobbaspet and its links to the ports of Mangalore and Chennai`}
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="gs-land" x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0" stopColor="#4a3fb5" />
                <stop offset="0.55" stopColor="#25318f" />
                <stop offset="1" stopColor="#0f5d78" />
              </linearGradient>
              {[...reach, ...LINKS].map((l) => (
                <mask key={l.id} id={`gs-${l.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                  <path data-gmask d={l.d} pathLength={1} strokeDasharray="1 1" fill="none" stroke="white" strokeWidth="24" strokeLinecap="round" />
                </mask>
              ))}
            </defs>

            <path data-gland d={INDIA.d} fill="url(#gs-land)" stroke="#1b1d63" strokeWidth="1.5" strokeLinejoin="round" />

            {reach.map((l) => (
              <g key={l.id} mask={`url(#gs-${l.id})`} className="transition-opacity duration-500" opacity={litPath ? 0.35 : 0.7}>
                <path d={l.d} fill="none" stroke={REACH} strokeWidth="4" strokeLinecap="round" strokeDasharray="2 13" />
              </g>
            ))}

            {LINKS.map((l) => (
              <g key={l.id} mask={`url(#gs-${l.id})`}>
                <path d={l.d} fill="none" stroke={PORT} strokeWidth="5" strokeLinecap="round" />
              </g>
            ))}

            {/* the line to the named location draws out from the hub, then a parcel runs along it */}
            {lit && litPath ? (
              <g key={lit.name} className="pointer-events-none">
                <path d={litPath} pathLength={1} strokeDasharray="1 1" fill="none" stroke={REACH} strokeWidth="7" strokeLinecap="round" className="[animation:draw_600ms_ease-out_both]" />
                {auto.reduced ? null : <Parcel d={litPath} />}
              </g>
            ) : null}

            {parks.map((p) => (
              <circle
                key={p.name}
                data-gpin
                cx={p.x}
                cy={p.y}
                r={active === p.name ? 15 : 8.5}
                fill={active === p.name ? "var(--color-yellow-400)" : "white"}
                stroke={active === p.name ? "white" : "#1b1d63"}
                strokeWidth="3"
                className="cursor-pointer"
                onPointerEnter={(e) => e.pointerType === "mouse" && setHover(p.name)}
                onPointerLeave={() => setHover(null)}
                onClick={() => choose(p.name)}
              />
            ))}

            {/* the hub */}
            <circle cx={HX} cy={HY} r="34" fill="var(--color-yellow-400)" opacity="0.3" className="animate-pulse-soft" style={{ transformOrigin: `${HX}px ${HY}px` }} />
            <circle cx={HX} cy={HY} r="17" fill="var(--color-yellow-400)" stroke="white" strokeWidth="6" />
          </svg>

          <p
            className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-[calc(100%+14px)] whitespace-nowrap rounded-full bg-yellow-400 px-2.5 py-1 text-[0.625rem] font-extrabold text-ink shadow-lg sm:px-3 sm:text-[0.75rem]"
            style={{ left: pct(HX, W), top: pct(HY, H) }}
          >
            Path Logicity · Dobbaspet
          </p>

          {LINKS.map((l) => (
            <span key={l.id} aria-hidden className={`pointer-events-none absolute z-10 block w-max rounded-[3px] bg-paper/95 px-2 py-1 text-[0.625rem] font-bold leading-tight text-ink shadow-sm sm:text-[0.75rem] ${SIDE_CLASS[l.side]}`} style={{ left: pct(l.x, W), top: pct(l.y, H) }}>
              {l.name}
              {km(l.id) ? <span className="tnum block text-indigo-700">~{km(l.id)} km</span> : null}
            </span>
          ))}

          {lit ? (
            <span aria-hidden className="pointer-events-none absolute z-30 block w-max -translate-x-1/2 -translate-y-[calc(100%+12px)] rounded-[3px] bg-ink px-2.5 py-1 text-[0.6875rem] font-bold text-paper shadow-lg sm:text-[0.8125rem]" style={{ left: pct(lit.x, W), top: pct(lit.y, H) }}>
              {lit.name}
            </span>
          ) : null}
        </div>
        {/* the beat between names (no timers: see useAutoplay) */}
        {auto.auto ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", DWELL, auto.playing)} className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-yellow-400" /> : null}
      </div>

      <figcaption className="mx-auto mt-4 max-w-[40rem]">
        <div className="flex items-start justify-between gap-4">
          <p className="text-[0.8125rem] leading-snug text-steel-700">
            <span className="block font-semibold">{mmlps.length} Multimodal Logistics Park locations</span>
            Bengaluru is Path Logicity. Positions are approximate and by city or region. The yellow lines illustrate national reach; they are not planned routes.
          </p>
          <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the map's locations" className="bg-paper" />
        </div>
        <ul aria-label="Logistics park locations" className="mt-3 flex flex-wrap gap-1.5">
          {mmlps.map(([name]) => {
            const hub = name === "Bengaluru";
            const on = active === name;
            return (
              <li key={name}>
                {hub ? (
                  <span className="flex min-h-7 items-center rounded-full bg-yellow-400 px-2.5 text-[0.75rem] font-extrabold text-ink">{name}</span>
                ) : (
                  <button
                    type="button"
                    aria-pressed={auto.stopped && chosen === name}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover(name)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(name)}
                    onBlur={() => setHover(null)}
                    onClick={() => choose(name)}
                    className={`min-h-7 cursor-pointer rounded-full border px-2.5 text-[0.75rem] font-semibold transition-colors ${on ? "border-indigo-700 bg-indigo-700 text-paper" : "border-ink/15 bg-paper text-ink hover:border-indigo-700"}`}
                  >
                    {name}
                  </button>
                )}
              </li>
            );
          })}
        </ul>
      </figcaption>
    </figure>
  );
}
