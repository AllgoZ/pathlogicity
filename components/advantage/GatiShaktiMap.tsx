"use client";

import { useRef, useState } from "react";
import type { Destination } from "@/lib/content/types";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { INDIA, project } from "./indiaOutline";

/**
 * Where the map draws a line to. `port` links are the client's (their distances come from the content). The cities are only
 * an illustration of national reach: they are not planned routes, and no other logistics park is marked.
 */
const PLACES: { id: string; name: string; at: [number, number]; side: "left" | "right" | "above" | "below"; port?: boolean; bend: number }[] = [
  { id: "chennai", name: "Chennai Port", at: [80.29, 13.09], side: "right", port: true, bend: 0.3 },
  { id: "hyderabad", name: "Hyderabad", at: [78.49, 17.39], side: "right", bend: 0.14 },
  { id: "kolkata", name: "Kolkata", at: [88.36, 22.57], side: "right", bend: 0.2 },
  { id: "guwahati", name: "Guwahati", at: [91.74, 26.14], side: "above", bend: 0.24 },
  { id: "nagpur", name: "Nagpur", at: [79.09, 21.15], side: "right", bend: 0.14 },
  { id: "delhi", name: "Delhi NCR", at: [77.21, 28.61], side: "right", bend: 0.1 },
  { id: "ahmedabad", name: "Ahmedabad", at: [72.57, 23.02], side: "above", bend: -0.16 },
  { id: "mumbai", name: "Mumbai", at: [72.88, 19.08], side: "left", bend: -0.2 },
  { id: "mangalore", name: "Mangalore Port", at: [74.82, 12.92], side: "left", port: true, bend: -0.3 },
];
const HUB: [number, number] = [77.24, 13.23]; // Dobbaspet

const { width: W, height: H } = INDIA;
const [HX, HY] = project(...HUB);
const LINKS = PLACES.map((p) => {
  const [x, y] = project(...p.at);
  const mx = (HX + x) / 2 + (y - HY) * p.bend;
  const my = (HY + y) / 2 - (x - HX) * p.bend;
  return { ...p, x, y, d: `M ${HX} ${HY} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x} ${y}` };
});

const PORT = "#7ee2a4";
const REACH = "var(--color-yellow-400)";
/** ms each link stays lit before the next one */
const DWELL = 2200;
const PLACE_CLASS = {
  // on a narrow map there is no room west of the coast, so those names sit under their dots
  left: "-translate-x-[calc(100%+12px)] -translate-y-1/2 text-right @max-[32rem]:-translate-x-1/2 @max-[32rem]:translate-y-2.5 @max-[32rem]:text-center",
  right: "translate-x-3 -translate-y-1/2 text-left",
  above: "-translate-x-1/2 -translate-y-[calc(100%+10px)] text-center",
  below: "-translate-x-1/2 translate-y-2.5 text-center",
} as const;
const pct = (v: number, of: number) => `${((v / of) * 100).toFixed(2)}%`;

/**
 * §07.1 — PM Gati Shakti on a map of India (client feedback v5: the vision of connected logistics parks across the country,
 * in place of the Bangalore map that §07 already shows). Lines draw out from Dobbaspet on first view, then light one at a
 * time until the visitor chooses one.
 */
export function GatiShaktiMap({ destinations }: { destinations: Destination[] }) {
  const root = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const auto = useAutoplay(stage, LINKS.length);
  const [hover, setHover] = useState<string | null>(null);
  const active = hover ?? (auto.reduced ? null : LINKS[auto.index]?.id ?? null);
  const km = (id: string) => destinations.find((d) => d.id === id)?.distanceKm ?? null;

  useMotion(root, (mm) => {
    mm.add(MQ.motion, () => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: "top 72%", once: true } });
      tl.from(q("[data-gland]"), { opacity: 0, scale: 0.94, transformOrigin: "50% 50%", duration: 0.9, ease: "power3.out" })
        .from(q("[data-gmask]"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut", stagger: 0.14 }, 0.4)
        .from(q("[data-gpin]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.4, ease: "back.out(2.4)", stagger: 0.14 }, 1.1);
    });
  });

  return (
    <figure ref={root}>
      <div ref={stage} {...auto.hold} className="card @container relative mx-auto w-full max-w-[40rem] overflow-hidden bg-[radial-gradient(70%_60%_at_20%_90%,rgb(10_116_194/0.14),transparent_70%),radial-gradient(60%_55%_at_90%_10%,rgb(31_138_76/0.14),transparent_70%)] bg-paper p-2 sm:p-4">
        <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
          <svg
            viewBox={`0 0 ${W} ${H}`}
            role="img"
            aria-label="Map of India showing Path Logicity at Dobbaspet, its links to the ports of Mangalore and Chennai, and illustrative lines to major cities"
            className="absolute inset-0 h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="gs-land" x1="0" y1="0" x2="0.6" y2="1">
                <stop offset="0" stopColor="#4a3fb5" />
                <stop offset="0.55" stopColor="#25318f" />
                <stop offset="1" stopColor="#0f5d78" />
              </linearGradient>
              {LINKS.map((l) => (
                <mask key={l.id} id={`gs-${l.id}`} maskUnits="userSpaceOnUse" x="0" y="0" width={W} height={H}>
                  <path data-gmask d={l.d} pathLength={1} strokeDasharray="1 1" fill="none" stroke="white" strokeWidth="24" strokeLinecap="round" />
                </mask>
              ))}
            </defs>

            <path data-gland d={INDIA.d} fill="url(#gs-land)" stroke="#1b1d63" strokeWidth="1.5" strokeLinejoin="round" />

            {LINKS.map((l) => {
              const on = active === l.id;
              const tone = l.port ? PORT : REACH;
              return (
                <g key={l.id} mask={`url(#gs-${l.id})`} className="transition-opacity duration-500" opacity={active && !on ? 0.4 : 1}>
                  <path d={l.d} fill="none" stroke={tone} strokeWidth={on ? 8 : 4} strokeLinecap="round" strokeDasharray={l.port ? undefined : "2 13"} />
                </g>
              );
            })}

            {/* a parcel on its way down the lit line */}
            {active && !auto.reduced
              ? LINKS.filter((l) => l.id === active).map((l) => (
                  <circle key={l.id} r="11" fill="white" stroke={l.port ? PORT : REACH} strokeWidth="6">
                    <animateMotion dur="1.6s" repeatCount="indefinite" path={l.d} />
                  </circle>
                ))
              : null}

            {LINKS.map((l) => (
              <circle key={l.id} data-gpin cx={l.x} cy={l.y} r={active === l.id ? 13 : 9} fill="white" stroke={l.port ? "#1f8a4c" : "#2b2a9c"} strokeWidth="5" />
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

          <ul aria-label="Places on the map">
            {LINKS.map((l) => {
              const on = active === l.id;
              const d = l.port ? km(l.id) : null;
              return (
                <li key={l.id} className={`absolute z-10 ${on ? "z-30" : ""}`} style={{ left: pct(l.x, W), top: pct(l.y, H) }}>
                  {/* the hit area sits on the dot; the name sits beside it */}
                  <button
                    type="button"
                    aria-label={`${l.name}${d ? `, ${d} km` : ""}: show the line`}
                    aria-pressed={on}
                    onPointerEnter={(e) => e.pointerType === "mouse" && setHover(l.id)}
                    onPointerLeave={() => setHover(null)}
                    onFocus={() => setHover(l.id)}
                    onBlur={() => setHover(null)}
                    onClick={() => auto.take(LINKS.indexOf(l))}
                    className="absolute h-8 w-8 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full"
                  />
                  <span
                    aria-hidden
                    className={`pointer-events-none absolute block w-max rounded-[3px] px-2 py-1 text-[0.625rem] font-bold leading-tight shadow-sm transition-colors duration-300 sm:text-[0.75rem] ${PLACE_CLASS[l.side]} ${
                      on ? "bg-yellow-400 text-ink" : `bg-paper/95 text-ink ${l.port ? "" : "max-sm:hidden"}`
                    }`}
                  >
                    {l.name}
                    {d ? <span className={`tnum block ${on ? "text-ink" : "text-indigo-700"}`}>{d} km</span> : null}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
        {/* the beat between lines (no timers: see useAutoplay) */}
        {auto.auto ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", DWELL, auto.playing)} className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-yellow-400" /> : null}
      </div>

      <figcaption className="mx-auto mt-4 flex max-w-[40rem] items-start justify-between gap-4">
        <div className="text-[0.8125rem] leading-snug text-steel-700">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-semibold">
            <li className="flex items-center gap-2">
              <span aria-hidden className="h-1.5 w-6 rounded-full" style={{ background: "#1f8a4c" }} /> Port links
            </li>
            <li className="flex items-center gap-2">
              <span aria-hidden className="w-6 border-t-[3px] border-dotted border-indigo-700" /> National reach
            </li>
          </ul>
          <p className="mt-1.5">An illustration of the vision. The dotted lines are not planned routes or sites.</p>
        </div>
        <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the map's lines" className="bg-paper" />
      </figcaption>
    </figure>
  );
}
