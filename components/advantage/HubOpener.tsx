"use client";

import { useEffect, useRef, useState } from "react";
import type { Destination, IconName, Mode } from "@/lib/content/types";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useMediaQuery, useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";

/** this map's own colours (client feedback v5: the maps should not all look alike). Brand blue, green and indigo; no orange. */
const TONE: Record<Mode, string> = { road: "#2b2a9c", rail: "#0a74c2", air: "#a3418f", port: "#1b7a43" };
const MODE_LABEL: Record<Mode, string> = { road: "Road", rail: "Rail", air: "Air", port: "Ports" };

type Side = "left" | "right" | "below";
type Spot = { x: number; y: number; side: Side };

/**
 * Where each connection sits round the hub. A schematic: the directions follow the client's location map, the lengths do not
 * stand for distance. `wide` is drawn on a 1000 × 760 board, `tall` (phones) on 400 × 580.
 */
const BOARD = {
  wide: { w: 1000, h: 760, cx: 500, cy: 385, hub: 62, rings: [165, 285] },
  tall: { w: 400, h: 580, cx: 200, cy: 270, hub: 40, rings: [100, 170] },
};
const SPOTS: Record<string, { wide: Spot; tall: Spot; bend: number }> = {
  sidings: { wide: { x: 285, y: 135, side: "left" }, tall: { x: 82, y: 72, side: "below" }, bend: -0.16 },
  nh648: { wide: { x: 700, y: 105, side: "right" }, tall: { x: 300, y: 60, side: "below" }, bend: 0.2 },
  kia: { wide: { x: 760, y: 280, side: "right" }, tall: { x: 335, y: 178, side: "below" }, bend: -0.22 },
  chennai: { wide: { x: 815, y: 500, side: "right" }, tall: { x: 334, y: 342, side: "below" }, bend: 0.18 },
  nh48: { wide: { x: 710, y: 665, side: "right" }, tall: { x: 300, y: 478, side: "below" }, bend: -0.16 },
  dodbele: { wide: { x: 500, y: 640, side: "below" }, tall: { x: 190, y: 402, side: "below" }, bend: 0.14 },
  strr: { wide: { x: 270, y: 620, side: "left" }, tall: { x: 68, y: 478, side: "below" }, bend: 0.16 },
  mangalore: { wide: { x: 185, y: 385, side: "left" }, tall: { x: 62, y: 262, side: "below" }, bend: -0.14 },
};
/**
 * The journeys shown in turn: cargo comes in by one connection, is handled at the hub and leaves by another. Every
 * connection starts one journey and ends one. They are illustrations of multimodal movement, not scheduled services.
 */
const JOURNEYS: [from: string, to: string][] = [
  ["chennai", "nh48"],
  ["nh648", "kia"],
  ["sidings", "mangalore"],
  ["strr", "dodbele"],
  ["kia", "nh648"],
  ["mangalore", "sidings"],
  ["dodbele", "strr"],
  ["nh48", "chennai"],
];
/** client round 15: this map is framed around cargo workflows. The client named one; the others are read from their two ends. */
const WORKFLOWS: Record<string, { name: string; handled: string }> = {
  "chennai>nh48": { name: "Import via Chennai Port → Bonded ICD → NH-48 distribution", handled: "Bonded ICD" },
};
/** what marks each kind of connection. Ships and planes stay at their ports: the links to the hub are driven. */
const GLYPH: Record<Mode, IconName> = { road: "truck", rail: "train", air: "plane", port: "ship" };

/** ms: cargo drives in, is handled at the hub, drives out, and rests before the next journey */
const IN = 2600;
const HANDLE = 1400;
const OUT = 2600;
const REST = 900;
const CYCLE = IN + HANDLE + OUT + REST;
type Stage = 0 | 1 | 2 | 3; // in, at the hub, out, delivered

/** A curve from any point into the hub, stopping at its ring. */
function routeInto(board: (typeof BOARD)["wide"], x: number, y: number, bend: number) {
  const { cx, cy, hub } = board;
  const mx = (x + cx) / 2 - (cy - y) * bend;
  const my = (y + cy) / 2 + (cx - x) * bend;
  const a = Math.atan2(cy - my, cx - mx);
  return `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${(cx - Math.cos(a) * hub).toFixed(1)} ${(cy - Math.sin(a) * hub).toFixed(1)}`;
}

/** put a vehicle `dist` along a route (0 = the far end, `length` = the hub), facing the way it travels and keeping left */
function place(el: SVGGElement | null, path: SVGPathElement, length: number, dist: number, inbound: boolean, scale: number, lane: number) {
  if (!el) return;
  if (dist < 0 || dist > length) return void el.setAttribute("opacity", "0");
  const at = path.getPointAtLength(dist);
  const a = path.getPointAtLength(Math.max(0, dist - 2));
  const b = path.getPointAtLength(Math.min(length, dist + 2));
  const heading = Math.atan2(b.y - a.y, b.x - a.x) + (inbound ? 0 : Math.PI);
  const x = at.x + Math.sin(heading) * lane;
  const y = at.y - Math.cos(heading) * lane;
  // fade in and out at both ends, so nothing pops up on top of a marker
  const edge = Math.min(1, dist / 30, (length - dist) / 30);
  el.setAttribute("opacity", String(Math.max(0, edge)));
  el.setAttribute("transform", `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((heading * 180) / Math.PI).toFixed(1)}) scale(${scale})`);
}

const ease = (p: number) => (p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);

/** A lorry from above, facing right: the box it carries, then the cab. */
function Truck({ box, cab }: { box: string; cab: string }) {
  return (
    <>
      <rect x="-19" y="-8" width="25" height="16" rx="2" fill={box} stroke="#fff" strokeWidth="2" />
      <path d="M-13 -8v16M-7 -8v16M-1 -8v16" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" />
      <rect x="8" y="-7" width="11" height="14" rx="3.5" fill={cab} stroke="#fff" strokeWidth="2" />
      <rect x="13.5" y="-4.5" width="2.5" height="9" rx="1" fill="#fff" />
    </>
  );
}

/** what to say under a connection's name. Distances belong to the Road · Rail · Air · Ports map further down (round 15). */
const detail = (d: Destination) => d.subtitle;

/**
 * §06a — ONE HUB. EVERY ROUTE. A map of the Path Logicity hub and what surrounds it (client feedback v5). Round 14 (client:
 * "the hub animation is not relevant"): it now shows what a multimodal hub does. A gold container drives in from one
 * connection, is handled at the hub and drives out by another, while other traffic runs on the rest of the links. The
 * three steps are written out beside the map. Choosing a connection starts its journey; left alone they go round.
 */
export function HubOpener({ destinations }: { destinations: Destination[] }) {
  const ref = useRef<HTMLElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const paths = useRef(new Map<string, SVGPathElement>());
  const truck = useRef<SVGGElement>(null);
  const train = useRef<(SVGGElement | null)[]>([]);
  const traffic = useRef(new Map<string, SVGGElement>());
  const handling = useRef<SVGCircleElement>(null);
  const clock = useRef(0);
  const idle = useRef(0); // the other traffic's own clock, so it never jumps when a journey changes
  const wide = useMediaQuery("(min-width: 768px)");
  const key = wide ? "wide" : "tall";
  const board = BOARD[key];
  const byId = (id: string) => destinations.find((d) => d.id === id);
  const journeys = JOURNEYS.filter(([a, b]) => byId(a) && byId(b));
  const stops = journeys.map(([from]) => byId(from)!);
  const auto = useAutoplay(ref, journeys.length);
  const [hover, setHover] = useState<string | null>(null);
  const [frozen, setFrozen] = useState(false); // the pause button: everything holds still
  const [run, setRun] = useState(0); // a fresh choice starts its journey from the beginning
  const [stage, setStage] = useState<Stage>(0);
  const [from, to] = journeys[auto.index] ?? journeys[0];
  const origin = byId(from)!;
  const target = byId(to)!;
  const flow = WORKFLOWS[`${from}>${to}`];
  const moving = !auto.reduced && auto.inView && !frozen;

  useEffect(() => {
    clock.current = 0;
    setStage(0);
  }, [auto.index, run]);

  useEffect(() => {
    if (!moving) return;
    const scale = wide ? 1.35 : 0.78;
    const lane = wide ? 9 : 6;
    let last = performance.now();
    let frame = 0;
    let shown: Stage = 0;
    const tick = (now: number) => {
      const dt = Math.min(50, now - last);
      last = now;
      clock.current = (clock.current + dt) % CYCLE;
      idle.current += dt;
      const c = clock.current;
      const s: Stage = c < IN ? 0 : c < IN + HANDLE ? 1 : c < IN + HANDLE + OUT ? 2 : 3;
      if (s !== shown) setStage((shown = s));

      // the journey's own container: in along the first link, out along the second
      const inbound = s === 0;
      const leg = paths.current.get(inbound ? from : to);
      const rail = (inbound ? origin : target).mode === "rail";
      truck.current?.setAttribute("opacity", "0");
      train.current.forEach((w) => w?.setAttribute("opacity", "0"));
      if (leg && (s === 0 || s === 2)) {
        const length = leg.getTotalLength();
        const p = ease(inbound ? c / IN : (c - IN - HANDLE) / OUT);
        const dist = inbound ? p * length : (1 - p) * length;
        if (rail) train.current.forEach((w, i) => place(w, leg, length, dist + (inbound ? -1 : 1) * i * 27 * scale, inbound, scale, 0));
        else place(truck.current, leg, length, dist, inbound, scale * 1.15, lane);
      }
      handling.current?.setAttribute("stroke-dashoffset", String(s === 1 ? 1 - (c - IN) / HANDLE : s === 0 ? 1 : 0));
      handling.current?.setAttribute("opacity", s === 1 ? "1" : "0");

      // everyone else: one vehicle a link, going one way or the other
      stops.forEach((d, i) => {
        const el = traffic.current.get(d.id);
        const path = paths.current.get(d.id);
        if (!el || !path) return;
        if (d.id === from || d.id === to) return void el.setAttribute("opacity", "0");
        const length = path.getTotalLength();
        const p = (idle.current / (6500 + (i % 3) * 900) + i * 0.37) % 1;
        const goesIn = i % 2 === 0;
        place(el, path, length, (goesIn ? p : 1 - p) * length, goesIn, scale * 0.82, lane);
      });
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // the stops and the two ends follow from the journey's index
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [moving, wide, from, to, run]);

  const choose = (id: string) => {
    const i = journeys.findIndex(([a]) => a === id);
    if (i < 0) return;
    setFrozen(false);
    setRun((n) => n + 1);
    auto.take(i);
  };

  useMotion(
    ref,
    (mm) => {
      const q = gsap.utils.selector(ref);
      mm.add(MQ.motion, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: map.current, start: "top 75%", once: true } });
        tl.from(q("[data-hub-route]"), { strokeDashoffset: 1, duration: 1.1, ease: "power2.inOut", stagger: 0.06 })
          .from(q("[data-hub-deco]"), { opacity: 0, duration: 0.3 }, 0.9)
          .from(q("[data-hub-node]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.06, duration: 0.45, ease: "back.out(2)" }, 0.3)
          .from(q("[data-hub-mark]"), { rotation: -270, scale: 0.2, opacity: 0, transformOrigin: "50% 50%", duration: 0.8, ease: "back.out(1.6)" }, 0.8);
      });
    },
    [wide],
  );

  const steps = [
    { label: "Comes in", name: origin.name, note: MODE_LABEL[origin.mode], tone: TONE[origin.mode], icon: GLYPH[origin.mode] },
    { label: "Handled at", name: "Path Logicity Hub", note: flow?.handled ?? "Warehousing · ICD · Yards", tone: "#d9a800", icon: "warehouse" as IconName },
    { label: "Goes out", name: target.name, note: MODE_LABEL[target.mode], tone: TONE[target.mode], icon: GLYPH[target.mode] },
  ];
  const { w, h, cx, cy, hub } = board;

  return (
    <section
      ref={ref}
      id="advantage"
      data-stage="understand"
      aria-labelledby="advantage-title"
      {...auto.hold}
      className="relative overflow-hidden bg-porcelain py-[clamp(72px,10vh,128px)] text-ink"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(48%_55%_at_68%_50%,rgb(10_116_194/0.1),transparent_70%),radial-gradient(34%_40%_at_90%_8%,rgb(163_65_143/0.08),transparent_70%),radial-gradient(40%_45%_at_42%_100%,rgb(31_138_76/0.1),transparent_70%)]" />

      <div className="shell relative grid-12 items-center gap-y-8">
        <div className="col-span-4 sm:col-span-8 lg:col-span-4">
          <p className="t-label text-ink">The Logicity Advantage</p>
          <h2 id="advantage-title" className="t-xl mt-5 text-ink">
            <span className="block">One Hub.</span>{" "}
            <span className="block">
              <em>Every Route.</em>
            </span>
          </h2>
          <p className="t-label mt-6 text-steel-700">Cargo workflows: choose a connection and follow its cargo through the hub.</p>
          <p className="mt-3 max-w-[22rem] text-[0.9375rem] font-bold leading-snug text-indigo-700 lg:min-h-[3.9em]">
            {flow?.name ?? `${origin.name} → Path Logicity → ${target.name}`}
          </p>

          <ol aria-label="One journey through the hub" className="mt-5 max-w-[22rem] max-sm:grid max-sm:max-w-none max-sm:grid-cols-3 max-sm:gap-2">
            {steps.map((s, i) => {
              const on = auto.reduced || stage === i || (stage === 3 && i === 2);
              return (
                <li key={s.label} aria-current={!auto.reduced && on ? "step" : undefined} className="relative flex gap-3.5 pb-3 last:pb-0 max-sm:flex-col max-sm:items-center max-sm:gap-1.5 max-sm:pb-0 max-sm:text-center">
                  {i < 2 ? <span aria-hidden className={`absolute bottom-0 left-[21px] top-11 w-[2px] max-sm:bottom-auto max-sm:left-[calc(50%+26px)] max-sm:top-[21px] max-sm:h-[2px] max-sm:w-[calc(100%-44px)] transition-colors duration-500 ${stage > i ? "bg-yellow-400" : "bg-ink/10"}`} /> : null}
                  <span
                    aria-hidden
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border-2 transition-[background-color,color,transform] duration-300"
                    style={{ borderColor: s.tone, background: on ? s.tone : "#fff", color: on ? "#fff" : s.tone, transform: on ? "scale(1)" : "scale(0.86)" }}
                  >
                    <Icon name={s.icon} size={20} />
                  </span>
                  <span key={`${auto.index}-${i}`} className="min-w-0 [animation:fade-up_.5s_var(--ease-out-expo)_both]">
                    <span className="t-micro block text-steel-500">{s.label}</span>
                    <span className="block text-[0.9375rem] font-bold leading-tight text-ink">{s.name}</span>
                    <span className="block text-[0.75rem] text-steel-700">{s.note}</span>
                  </span>
                </li>
              );
            })}
          </ol>

          <ul aria-label="Map key" className="mt-5 flex flex-wrap gap-x-5 gap-y-2 max-sm:hidden">
            {(Object.keys(TONE) as Mode[]).map((m) => (
              <li key={m} className="flex items-center gap-2 text-[0.875rem] font-bold text-ink">
                <span aria-hidden className="h-1.5 w-6 rounded-full" style={{ background: TONE[m] }} />
                {MODE_LABEL[m]}
              </li>
            ))}
          </ul>
          <div className="relative mt-6 flex w-fit items-center gap-2">
            <button
              type="button"
              onClick={() => choose(journeys[(auto.index + 1) % journeys.length][0])}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 border border-ink/20 bg-paper px-5 text-[0.875rem] font-bold text-ink transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper"
            >
              <Icon name="network" size={18} />
              Next journey
            </button>
            <AutoplayToggle
              stopped={frozen}
              onToggle={() => {
                if (!frozen) auto.stop();
                else if (auto.stopped) auto.toggle();
                setFrozen(!frozen);
              }}
              label="the journeys"
              className="cursor-pointer bg-paper"
            />
            {/* the beat between journeys (no timers: see useAutoplay) */}
            {auto.auto ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", CYCLE, auto.playing)} className="absolute -bottom-2 left-0 h-[2px] w-full origin-left bg-yellow-400" /> : null}
          </div>
        </div>

        <div className="col-span-4 sm:col-span-8 lg:col-span-8">
          <div ref={map} className="relative mx-auto w-full max-w-[1000px]" style={{ aspectRatio: `${w} / ${h}` }}>
            <svg aria-hidden className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${w} ${h}`} fill="none">
              {board.rings.map((r) => (
                <circle key={r} cx={cx} cy={cy} r={r} stroke="rgb(43 42 156 / 0.22)" strokeDasharray="3 9" strokeWidth="1.5" />
              ))}

              {stops.map((d) => {
                const spot = SPOTS[d.id];
                const at = spot[key];
                const path = routeInto(board, at.x, at.y, spot.bend);
                const tone = TONE[d.mode];
                const used = d.id === from || d.id === to;
                const lit = hover ? hover === d.id : used;
                const thick = (wide ? 1 : 0.7) * (lit ? 13 : 9);
                return (
                  <g key={`${key}-${d.id}`} className="transition-opacity duration-500" opacity={lit ? 1 : 0.38}>
                    <path
                      ref={(el) => {
                        if (el) paths.current.set(d.id, el);
                      }}
                      data-hub-route
                      d={path}
                      pathLength={1}
                      strokeDasharray="1 1"
                      stroke={tone}
                      strokeWidth={d.mode === "air" || d.mode === "port" ? thick * 0.6 : thick}
                      strokeLinecap="round"
                    />
                    {/* each mode has its own line: road markings, rail sleepers, a flight's dashes, a sea lane's dots */}
                    <path
                      data-hub-deco
                      d={path}
                      stroke="var(--color-porcelain)"
                      strokeWidth={d.mode === "road" ? 1.8 : d.mode === "rail" ? thick * 0.55 : thick}
                      strokeDasharray={d.mode === "road" ? "11 11" : d.mode === "rail" ? "3 8" : d.mode === "air" ? "9 13" : "3 9"}
                    />
                  </g>
                );
              })}

              {/* other traffic on the links the journey is not using */}
              {stops.map((d) => (
                <g
                  key={`${key}-t-${d.id}`}
                  ref={(el) => {
                    if (el) traffic.current.set(d.id, el);
                  }}
                  opacity="0"
                >
                  <Truck box={TONE[d.mode]} cab="var(--color-ink)" />
                </g>
              ))}

              {/* the journey's gold container: by lorry, or behind a locomotive where the link is rail */}
              <g ref={truck} opacity="0">
                <Truck box="var(--color-yellow-400)" cab="var(--color-ink)" />
              </g>
              {[0, 1, 2].map((i) => (
                <g
                  key={i}
                  ref={(el) => {
                    train.current[i] = el;
                  }}
                  opacity="0"
                >
                  <rect x="-12" y="-8" width="24" height="16" rx={i ? 2 : 6} fill={i ? "var(--color-yellow-400)" : "var(--color-ink)"} stroke="#fff" strokeWidth="2" />
                </g>
              ))}

              {/* where each link starts, marked with what calls there */}
              {stops.map((d) => {
                const at = SPOTS[d.id][key];
                const tone = TONE[d.mode];
                const r = wide ? 22 : 14;
                const size = wide ? 24 : 16;
                const on = hover ? hover === d.id : d.id === from || d.id === to;
                return (
                  <g key={`${key}-n-${d.id}`}>
                    {d.id === to && stage === 3 ? <circle cx={at.x} cy={at.y} r={r} stroke="var(--color-yellow-400)" strokeWidth="5" className="origin-center [transform-box:fill-box] [animation:ripple_.9s_ease-out_both]" /> : null}
                    <g data-hub-node>
                      <circle cx={at.x} cy={at.y} r={r} fill={on ? tone : "#fff"} stroke={tone} strokeWidth="3" className="transition-[fill] duration-500" />
                      <Icon name={GLYPH[d.mode]} size={size} x={at.x - size / 2} y={at.y - size / 2} strokeWidth={1.8} style={{ color: on ? "#fff" : tone }} />
                    </g>
                  </g>
                );
              })}

              {/* the hub: the client's own pinwheel mark, the one gold thing on the map */}
              <circle cx={cx} cy={cy} r={hub * 1.45} fill="var(--color-yellow-400)" opacity="0.2" />
              <circle cx={cx} cy={cy} r={hub} fill="#fff" stroke="var(--color-yellow-400)" strokeWidth={wide ? 6 : 4} />
              <image data-hub-mark href="/client/logo-mark-160.png" x={cx - hub * 0.5} y={cy - hub * 0.58} width={hub} height={hub * 1.155} />

              {/* the handling ring fills while the container is at the hub */}
              <circle ref={handling} cx={cx} cy={cy} r={hub + (wide ? 14 : 9)} stroke="var(--color-indigo-700)" strokeWidth={wide ? 7 : 5} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" opacity="0" transform={`rotate(-90 ${cx} ${cy})`} />
            </svg>

            <p
              className="pointer-events-none absolute z-10 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink px-3 py-1 text-[0.6875rem] font-bold text-paper shadow-lg md:px-4 md:py-1.5 md:text-[0.8125rem]"
              style={{ left: `${(cx / w) * 100}%`, top: `${((cy + hub + (wide ? 8 : 4)) / h) * 100}%` }}
            >
              Path Logicity Hub
            </p>

            <ul aria-label="Connections around Path Logicity">
              {stops.map((d) => {
                const at = SPOTS[d.id][key];
                const on = hover ? hover === d.id : d.id === from || d.id === to;
                // the name sits beside its point (or under it), and its own box lines up towards the point
                const place =
                  at.side === "right" ? "translate-x-6 -translate-y-1/2" : at.side === "left" ? "flex justify-end -translate-x-[calc(100%+24px)] -translate-y-1/2" : "flex justify-center -translate-x-1/2 translate-y-3 md:translate-y-6";
                return (
                  <li key={d.id} className={`absolute z-10 w-[6.75rem] md:w-[9.5rem] lg:w-[8.5rem] xl:w-[11rem] ${place}`} style={{ left: `${(at.x / w) * 100}%`, top: `${(at.y / h) * 100}%` }}>
                    <button
                      type="button"
                      aria-pressed={auto.stopped && from === d.id}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(d.id)}
                      onPointerLeave={() => setHover(null)}
                      onFocus={() => setHover(d.id)}
                      onBlur={() => setHover(null)}
                      onClick={() => choose(d.id)}
                      className={`inline-flex min-h-11 cursor-pointer flex-col justify-center rounded-[3px] px-2 py-1 transition-colors duration-300 ${at.side === "right" ? "items-start text-left" : at.side === "left" ? "items-end text-right" : "items-center text-center"} ${on ? "bg-paper shadow-[var(--shadow-card)]" : "bg-porcelain/80 hover:bg-paper"}`}
                    >
                      <span className="text-[0.6875rem] font-extrabold leading-tight md:text-[0.875rem]" style={{ color: TONE[d.mode] }}>
                        {d.name}
                      </span>
                      <span className="mt-0.5 text-[0.625rem] leading-snug text-steel-700 md:text-[0.75rem]">{detail(d)}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
          <p className="t-micro mt-4 text-center text-steel-500">Illustrative movements on a schematic of the hub&apos;s connections · not to scale</p>
        </div>
      </div>
    </section>
  );
}
