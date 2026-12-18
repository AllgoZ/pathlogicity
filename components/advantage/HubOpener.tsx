"use client";

import { useCallback, useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { gsap, MQ } from "@/lib/motion/gsap";
import { useMotion } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";

const W = 1600;
const H = 900;
const CX = 800;
const CY = 450;

/** Deterministic routes converging from every edge onto one hub. */
const ROUTES = (() => {
  const pts: [number, number][] = [];
  for (let i = 0; i < 7; i++) pts.push([90 + i * 236, -10]);
  for (let i = 0; i < 7; i++) pts.push([150 + i * 220, H + 10]);
  for (let i = 0; i < 4; i++) pts.push([-10, 110 + i * 230]);
  for (let i = 0; i < 4; i++) pts.push([W + 10, 160 + i * 200]);
  return pts.map(([x, y], i) => {
    const bend = ((i * 37) % 11) / 11 - 0.5;
    const mx = (x + CX) / 2 + (CY - y) * bend * 0.35;
    const my = (y + CY) / 2 + (x - CX) * bend * 0.35;
    // stop short of the hub so the type has air
    const ang = Math.atan2(CY - my, CX - mx);
    const ex = CX - Math.cos(ang) * 46;
    const ey = CY - Math.sin(ang) * 46;
    // client pinwheel: gold · green · blue, with indigo hairlines between
    const tone = i % 9 === 0 ? "y" : i % 4 === 1 ? "g" : i % 3 === 0 ? "b" : "p";
    return { d: `M ${x} ${y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`, tone };
  });
})();

const NS = "http://www.w3.org/2000/svg";
const TONES = ["var(--color-yellow-400)", "var(--color-green-500)", "var(--color-blue-500)", "var(--color-indigo-700)"];
const EVERY = 2600; // ms between routes when nobody is sending any
const SHOWN = 7; // routes on screen at once

/** A curve from any point into the hub, stopping at its ring. */
function routeInto(x: number, y: number, side: number) {
  const mx = (x + CX) / 2 - (CY - y) * 0.2 * side;
  const my = (y + CY) / 2 + (CX - x) * 0.2 * side;
  const a = Math.atan2(CY - my, CX - mx);
  return `M ${x.toFixed(1)} ${y.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${(CX - Math.cos(a) * 46).toFixed(1)} ${(CY - Math.sin(a) * 46).toFixed(1)}`;
}

const node = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>) => {
  const el = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, String(v)));
  return el;
};

/**
 * §06a — ONE HUB. EVERY ROUTE. Round 11: the visitor can prove it. A mouse aims a route at the hub from wherever it is,
 * and a click (or a tap) sends a parcel down it; left alone, parcels arrive from all sides on their own.
 */
export function HubOpener() {
  const ref = useRef<HTMLElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const layer = useRef<SVGGElement>(null);
  const aim = useRef<SVGPathElement>(null);
  const sent = useRef(0);
  const frames = useRef(new Set<number>());
  const auto = useAutoplay(ref, 1000);

  /** client coordinates → the drawing's own, whatever the screen has cropped */
  const local = (x: number, y: number) => {
    const m = svg.current?.getScreenCTM();
    return m ? new DOMPoint(x, y).matrixTransform(m.inverse()) : null;
  };

  const send = useCallback((x: number, y: number) => {
    const g = layer.current;
    if (!g || Math.hypot(x - CX, y - CY) < 90) return;
    const k = sent.current++;
    const tone = TONES[k % TONES.length];
    const route = node("g", {});
    const line = node("path", { d: routeInto(x, y, k % 2 ? 1 : -1), fill: "none", stroke: tone, "stroke-width": 2.5, "stroke-linecap": "round", pathLength: 1 });
    const pin = node("circle", { cx: x, cy: y, r: 7, fill: "var(--color-paper)", stroke: tone, "stroke-width": 3 });
    const parcel = node("rect", { x: -8, y: -8, width: 16, height: 16, rx: 3, fill: tone, stroke: "var(--color-paper)", "stroke-width": 2, transform: `translate(${x} ${y})` });
    route.append(line, pin, parcel);
    g.append(route);
    while (g.childNodes.length > SHOWN) g.firstChild?.remove();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      parcel.remove();
      return;
    }
    line.style.strokeDasharray = "1 1";
    line.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 650, easing: "cubic-bezier(0.65, 0, 0.35, 1)", fill: "both" });
    const length = line.getTotalLength();
    const t0 = performance.now();
    const tick = (t: number) => {
      frames.current.delete(id);
      const p = Math.min(1, Math.max(0, (t - t0 - 200) / 1300));
      const at = line.getPointAtLength((p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2) * length);
      parcel.setAttribute("transform", `translate(${at.x} ${at.y})`);
      if (p < 1) return void frames.current.add((id = requestAnimationFrame(tick)));
      parcel.remove();
      const ring = node("circle", { cx: CX, cy: CY, r: 46, fill: "none", stroke: tone, "stroke-width": 2 });
      route.append(ring);
      ring.animate([{ r: "46px", opacity: 0.9 }, { r: "120px", opacity: 0 }], { duration: 700, easing: "ease-out", fill: "both" });
      route.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, delay: 900, fill: "both" }).onfinish = () => route.remove();
    };
    let id = requestAnimationFrame(tick);
    frames.current.add(id);
  }, []);

  /** from somewhere round the edge, the golden angle apart so they never bunch */
  const fromAnywhere = useCallback(() => {
    const a = sent.current * 2.399963;
    send(CX + Math.cos(a) * (330 + (sent.current % 3) * 90), CY + Math.sin(a) * 330);
  }, [send]);

  useEffect(() => {
    if (auto.index) fromAnywhere();
  }, [auto.index, fromAnywhere]);

  useEffect(() => {
    const running = frames.current;
    return () => running.forEach(cancelAnimationFrame);
  }, []);

  const onMove = (e: PointerEvent) => {
    if (e.pointerType !== "mouse" || auto.reduced) return;
    const at = local(e.clientX, e.clientY);
    const over = (e.target as Element).closest("button");
    if (at) aim.current?.setAttribute("d", over || Math.hypot(at.x - CX, at.y - CY) < 90 ? "" : routeInto(at.x, at.y, 1));
  };
  const onClick = (e: MouseEvent) => {
    if ((e.target as Element).closest("a, button")) return;
    const at = local(e.clientX, e.clientY);
    if (at) send(at.x, at.y);
  };

  useMotion(ref, (mm) => {
    const q = gsap.utils.selector(ref);
    mm.add(MQ.desktop, () => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 45%", scrub: 0.6 } });
      tl.from(q("[data-hub-route]"), { strokeDashoffset: 1, ease: "none", stagger: { each: 0.02, from: "random" }, duration: 0.7 }, 0)
        .from(q("[data-hub-node]"), { scale: 0, opacity: 0, transformOrigin: "50% 50%", duration: 0.2 }, 0.62)
        .from(q("[data-hub-type]"), { opacity: 0, y: (i) => (i === 0 ? 30 : -30), duration: 0.3 }, 0.55)
        .from(q("[data-hub-mark]"), { rotation: -270, scale: 0.2, opacity: 0, svgOrigin: `${CX} ${CY}`, duration: 0.3, ease: "back.out(1.6)" }, 0.6)
        .fromTo(q("[data-hub-pulse]"), { attr: { r: 44 }, opacity: 0.9 }, { attr: { r: 220 }, opacity: 0, duration: 0.3, ease: "power2.out" }, 0.82);
    });
    mm.add(MQ.mobile, () => {
      gsap.from(q("[data-hub-route]"), {
        strokeDashoffset: 1,
        duration: 1.6,
        ease: "power2.inOut",
        stagger: { each: 0.03, from: "random" },
        scrollTrigger: { trigger: ref.current, start: "top 70%", once: true },
      });
    });
  });

  return (
    <section
      ref={ref}
      id="advantage"
      data-stage="understand"
      aria-labelledby="advantage-title"
      {...auto.hold}
      onPointerMove={onMove}
      onPointerLeave={() => {
        auto.hold.onPointerLeave();
        aim.current?.setAttribute("d", "");
      }}
      onClick={onClick}
      className="relative flex min-h-[78svh] cursor-crosshair items-center overflow-hidden bg-porcelain text-ink lg:min-h-[92vh]"
    >
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(38%_42%_at_50%_50%,rgb(255_214_10/0.16),transparent_70%),radial-gradient(70%_60%_at_100%_100%,rgb(32_31_133/0.08),transparent_70%)]" />
      <svg aria-hidden className="absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" fill="none">
        {ROUTES.map((r, i) => (
          <path
            key={i}
            data-hub-route
            d={r.d}
            pathLength={1}
            strokeDasharray="1 1"
            stroke={r.tone === "y" ? "var(--color-yellow-400)" : r.tone === "g" ? "rgb(68 158 53 / 0.75)" : r.tone === "b" ? "rgb(0 102 177 / 0.7)" : "rgb(32 31 133 / 0.2)"}
            strokeWidth={r.tone === "p" ? 1 : 1.6}
            className={i >= 12 ? "max-lg:hidden" : ""}
          />
        ))}
        <g data-hub-node>
          {/* the hub is the client's own pinwheel mark */}
          <circle cx={CX} cy={CY} r="44" fill="var(--color-paper)" stroke="var(--color-yellow-400)" strokeWidth="1.5" />
          <circle cx={CX} cy={CY} r="58" stroke="rgb(32 31 133 / 0.25)" strokeDasharray="2 6" />
          <image data-hub-mark href="/client/logo-mark-160.png" x={CX - 22} y={CY - 25.4} width="44" height="50.8" />
          <circle data-hub-pulse cx={CX} cy={CY} r="44" stroke="var(--color-yellow-400)" strokeWidth="1.5" opacity="0" />
        </g>
      </svg>
      <div aria-hidden className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,transparent_0%,transparent_34%,rgb(249_250_253/0.92)_84%)]" />

      <div className="shell absolute inset-x-0 top-14 lg:top-20">
        <p className="t-label text-ink">
          The Logicity Advantage
        </p>
      </div>
      {/* the visitor's routes, above the fade so they read right to the edge */}
      <svg ref={svg} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" fill="none">
        <path ref={aim} stroke="var(--color-indigo-700)" strokeWidth="1.5" strokeDasharray="3 7" />
        <g ref={layer} />
      </svg>

      <div className="shell relative w-full text-center">
        <h2 id="advantage-title" className="t-xl text-ink">
          <span data-hub-type className="block">One hub.</span>
          <span aria-hidden className="block h-[clamp(90px,16vh,170px)]" />
          <span data-hub-type className="block">
            <em>Every route.</em>
          </span>
        </h2>
      </div>

      <div className="absolute inset-x-0 bottom-8 flex flex-col items-center gap-3 px-6 text-center lg:bottom-12">
        <p className="t-label text-steel-700">
          <span className="pointer-coarse:hidden">Click anywhere: every route leads to the hub.</span>
          <span className="hidden pointer-coarse:inline">Tap anywhere: every route leads to the hub.</span>
        </p>
        <div className="relative flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              auto.stop();
              fromAnywhere();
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
    </section>
  );
}
