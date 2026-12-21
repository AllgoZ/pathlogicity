"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import type { Destination, Mode } from "@/lib/content/types";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useMediaQuery, useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";

/** this map's own colours (client feedback v5: the maps should not all look alike). Brand blue, green and indigo; no orange. */
const TONE: Record<Mode, string> = { road: "#2b2a9c", rail: "#0a74c2", air: "#a3418f", port: "#1f8a4c" };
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
/** the order parcels arrive in when nobody is choosing: round the compass */
const ORDER = ["nh648", "kia", "chennai", "nh48", "dodbele", "strr", "mangalore", "sidings"];

const NS = "http://www.w3.org/2000/svg";
const EVERY = 2600; // ms between routes when nobody is sending any
const SHOWN = 7; // sent routes on screen at once

const node = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) => {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
};

/** A curve from any point into the hub, stopping at its ring. */
function routeInto(board: (typeof BOARD)["wide"], x: number, y: number, bend: number) {
  const { cx, cy, hub } = board;
  const mx = (x + cx) / 2 - (cy - y) * bend;
  const my = (y + cy) / 2 + (cx - x) * bend;
  const a = Math.atan2(cy - my, cx - mx);
  return `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${(cx - Math.cos(a) * hub).toFixed(1)} ${(cy - Math.sin(a) * hub).toFixed(1)}`;
}

/** what to say under a connection's name: the client's distance where there is one, otherwise the client's own note */
const detail = (d: Destination) => (d.distanceKm ? `${d.distanceKm} km` : d.subtitle);

/**
 * §06a — ONE HUB. EVERY ROUTE. Client feedback v5: a map of the Path Logicity hub and what surrounds it (it was abstract
 * route art). It keeps round 11's controls: a mouse aims a route at the hub from anywhere on the map and a click or tap sends
 * a parcel down it; a named connection can be chosen; left alone, parcels arrive from each connection in turn.
 */
export function HubOpener({ destinations }: { destinations: Destination[] }) {
  const ref = useRef<HTMLElement>(null);
  const map = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const layer = useRef<SVGGElement>(null);
  const aim = useRef<SVGPathElement>(null);
  const sent = useRef(0);
  const frames = useRef(new Set<number>());
  const wide = useMediaQuery("(min-width: 768px)");
  const key = wide ? "wide" : "tall";
  const board = BOARD[key];
  const stops = ORDER.map((id) => destinations.find((d) => d.id === id)).filter((d): d is Destination => Boolean(d));
  const auto = useAutoplay(ref, stops.length);
  const [hover, setHover] = useState<string | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const riding = auto.auto && auto.inView ? stops[auto.index]?.id : null;
  const active = hover ?? riding ?? chosen;

  /** client coordinates → the board's own */
  const local = (x: number, y: number) => {
    const m = svg.current?.getScreenCTM();
    return m ? new DOMPoint(x, y).matrixTransform(m.inverse()) : null;
  };

  /** draw a route and run a parcel down it to the hub. `pin` marks a starting point that has no node of its own. */
  const send = useCallback(
    (d: string, tone: string, pin?: [number, number]) => {
      const g = layer.current;
      if (!g) return;
      sent.current++;
      const route = node("g", {});
      const line = node("path", { d, fill: "none", stroke: tone, "stroke-width": 3, "stroke-linecap": "round", pathLength: 1 });
      const parcel = node("rect", { x: -9, y: -9, width: 18, height: 18, rx: 4, fill: tone, stroke: "#fff", "stroke-width": 2.5, opacity: 0 });
      route.append(line);
      if (pin) route.append(node("circle", { cx: pin[0], cy: pin[1], r: 7, fill: "#fff", stroke: tone, "stroke-width": 3 }));
      route.append(parcel);
      g.append(route);
      while (g.childNodes.length > SHOWN) g.firstChild?.remove();
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      line.style.strokeDasharray = "1 1";
      line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" });
      const length = line.getTotalLength();
      const t0 = performance.now();
      const tick = (t: number) => {
        frames.current.delete(id);
        const p = Math.min(1, Math.max(0, (t - t0 - 200) / 1300));
        const at = line.getPointAtLength((p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2) * length);
        parcel.setAttribute("opacity", "1");
        parcel.setAttribute("transform", `translate(${at.x} ${at.y})`);
        if (p < 1) return void frames.current.add((id = requestAnimationFrame(tick)));
        parcel.remove();
        const ring = node("circle", { cx: board.cx, cy: board.cy, r: board.hub, fill: "none", stroke: tone, "stroke-width": 3 });
        route.append(ring);
        ring.animate([{ r: `${board.hub}px`, opacity: 0.9 }, { r: `${board.hub * 2}px`, opacity: 0 }], { duration: 700, easing: "ease-out", fill: "both" });
        route.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 900, fill: "both" }).onfinish = () => route.remove();
      };
      let id = requestAnimationFrame(tick);
      frames.current.add(id);
    },
    [board],
  );

  /** a parcel from a named connection */
  const sendFrom = (id: string) => {
    const spot = SPOTS[id];
    const d = destinations.find((x) => x.id === id);
    if (spot && d) send(routeInto(board, spot[key].x, spot[key].y, spot.bend), TONE[d.mode]);
  };

  const beat = useRef(auto.index);
  useEffect(() => {
    if (beat.current === auto.index) return;
    beat.current = auto.index;
    if (auto.auto) sendFrom(stops[auto.index].id);
    // only the beat drives this
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [auto.index]);

  useEffect(() => {
    const running = frames.current;
    return () => running.forEach(cancelAnimationFrame);
  }, []);

  const overHub = (x: number, y: number) => Math.hypot(x - board.cx, y - board.cy) < board.hub * 1.6;
  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || auto.reduced) return;
    const at = local(e.clientX, e.clientY);
    const over = (e.target as Element).closest("button");
    if (at) aim.current?.setAttribute("d", over || overHub(at.x, at.y) ? "" : routeInto(board, at.x, at.y, 0.2));
  };
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button")) return;
    const at = local(e.clientX, e.clientY);
    if (!at || overHub(at.x, at.y)) return;
    auto.stop();
    const tone = Object.values(TONE)[sent.current % 4];
    send(routeInto(board, at.x, at.y, sent.current % 2 ? 0.2 : -0.2), tone, [at.x, at.y]);
  };

  useMotion(
    ref,
    (mm) => {
      const q = gsap.utils.selector(ref);
      mm.add(MQ.desktop, () => {
        const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 80%", end: "center 55%", scrub: 0.6 } });
        tl.from(q("[data-hub-route]"), { strokeDashoffset: 1, ease: "none", stagger: 0.04, duration: 0.55 }, 0)
          .from(q("[data-hub-deco]"), { opacity: 0, duration: 0.2 }, 0.6)
          .from(q("[data-hub-node]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", stagger: 0.04, duration: 0.2 }, 0.35)
          .from(q("[data-hub-mark]"), { rotation: -270, scale: 0.2, opacity: 0, transformOrigin: "50% 50%", duration: 0.3, ease: "back.out(1.6)" }, 0.55);
      });
      mm.add(MQ.mobile, () => {
        gsap.from(q("[data-hub-route]"), { strokeDashoffset: 1, duration: 1.4, ease: "power2.inOut", stagger: 0.08, scrollTrigger: { trigger: map.current, start: "top 75%", once: true } });
      });
    },
    [wide],
  );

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
            <span className="block">One hub.</span>
            <span className="block">
              <em>Every route.</em>
            </span>
          </h2>
          <p className="t-label mt-6 text-steel-700">
            <span className="pointer-coarse:hidden">Click the map: every route leads to the hub.</span>
            <span className="hidden pointer-coarse:inline">Tap the map: every route leads to the hub.</span>
          </p>
          <ul aria-label="Map key" className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {(Object.keys(TONE) as Mode[]).map((m) => (
              <li key={m} className="flex items-center gap-2 text-[0.875rem] font-bold text-ink">
                <span aria-hidden className="h-1.5 w-6 rounded-full" style={{ background: TONE[m] }} />
                {MODE_LABEL[m]}
              </li>
            ))}
          </ul>
          <div className="relative mt-7 flex w-fit items-center gap-2">
            <button
              type="button"
              onClick={() => {
                auto.stop();
                const next = stops[sent.current % stops.length];
                setChosen(next.id);
                sendFrom(next.id);
              }}
              className="flex min-h-11 cursor-pointer items-center gap-2.5 border border-ink/20 bg-paper px-5 text-[0.875rem] font-bold text-ink transition-colors hover:border-indigo-700 hover:bg-indigo-700 hover:text-paper"
            >
              <Icon name="network" size={18} />
              Send a route
            </button>
            <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the arriving routes" className="cursor-pointer bg-paper" />
            {/* the beat between routes (no timers: see useAutoplay) */}
            {auto.auto ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", EVERY, auto.playing)} className="absolute -bottom-2 left-0 h-[2px] w-full origin-left bg-yellow-400" /> : null}
          </div>
        </div>

        <div className="col-span-4 sm:col-span-8 lg:col-span-8">
          <div
            ref={map}
            onPointerMove={onMove}
            onPointerLeave={() => aim.current?.setAttribute("d", "")}
            onClick={onClick}
            className="relative mx-auto w-full max-w-[1000px] cursor-crosshair"
            style={{ aspectRatio: `${w} / ${h}` }}
          >
            <svg ref={svg} aria-hidden className="absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${w} ${h}`} fill="none">
              {board.rings.map((r) => (
                <circle key={r} cx={cx} cy={cy} r={r} stroke="rgb(43 42 156 / 0.22)" strokeDasharray="3 9" strokeWidth="1.5" />
              ))}

              {stops.map((d) => {
                const spot = SPOTS[d.id];
                const at = spot[key];
                const path = routeInto(board, at.x, at.y, spot.bend);
                const tone = TONE[d.mode];
                const dim = active !== null && active !== d.id;
                const thick = (wide ? 1 : 0.7) * (active === d.id ? 13 : 9);
                return (
                  <g key={`${key}-${d.id}`} className="transition-opacity duration-500" opacity={dim ? 0.55 : 1}>
                    <path data-hub-route d={path} pathLength={1} strokeDasharray="1 1" stroke={tone} strokeWidth={d.mode === "air" || d.mode === "port" ? thick * 0.6 : thick} strokeLinecap="round" />
                    {/* each mode has its own line: road markings, rail sleepers, a flight's dashes, a sea lane's dots */}
                    <path
                      data-hub-deco
                      d={path}
                      stroke="var(--color-porcelain)"
                      strokeWidth={d.mode === "road" ? 1.8 : d.mode === "rail" ? thick * 0.55 : thick}
                      strokeDasharray={d.mode === "road" ? "11 11" : d.mode === "rail" ? "3 8" : d.mode === "air" ? "9 13" : "3 9"}
                    />
                    <circle cx={at.x} cy={at.y} r={wide ? 27 : 17} fill={tone} opacity={active === d.id ? 0.28 : 0.14} />
                    <circle data-hub-node cx={at.x} cy={at.y} r={wide ? 11 : 8} fill="#fff" stroke={tone} strokeWidth={wide ? 5 : 4} />
                  </g>
                );
              })}

              {/* the hub: the client's own pinwheel mark, the one gold thing on the map */}
              <circle cx={cx} cy={cy} r={hub * 1.45} fill="var(--color-yellow-400)" opacity="0.2" />
              <circle cx={cx} cy={cy} r={hub} fill="#fff" stroke="var(--color-yellow-400)" strokeWidth={wide ? 6 : 4} />
              <image data-hub-mark href="/client/logo-mark-160.png" x={cx - hub * 0.5} y={cy - hub * 0.58} width={hub} height={hub * 1.155} />

              <path ref={aim} stroke="var(--color-indigo-700)" strokeWidth="1.8" strokeDasharray="3 7" />
              <g ref={layer} />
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
                const on = active === d.id;
                // the name sits beside its point (or under it), and its own box lines up towards the point
                const place =
                  at.side === "right" ? "translate-x-5 -translate-y-1/2" : at.side === "left" ? "flex justify-end -translate-x-[calc(100%+20px)] -translate-y-1/2" : "flex justify-center -translate-x-1/2 translate-y-3 md:translate-y-6";
                return (
                  <li key={d.id} className={`absolute z-10 w-[6.75rem] md:w-[9.5rem] lg:w-[8.5rem] xl:w-[11rem] ${place}`} style={{ left: `${(at.x / w) * 100}%`, top: `${(at.y / h) * 100}%` }}>
                    <button
                      type="button"
                      aria-pressed={chosen === d.id}
                      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(d.id)}
                      onPointerLeave={() => setHover(null)}
                      onFocus={() => setHover(d.id)}
                      onBlur={() => setHover(null)}
                      onClick={() => {
                        auto.stop();
                        setChosen(d.id);
                        sendFrom(d.id);
                      }}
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
          <p className="t-micro mt-4 text-center text-steel-500">Schematic of the hub&apos;s connections · not to scale</p>
        </div>
      </div>
    </section>
  );
}
