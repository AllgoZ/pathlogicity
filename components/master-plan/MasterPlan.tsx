"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import type { Zone } from "@/lib/content/types";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { ArrowLink } from "@/components/ui/Button";
import { ContentSlot } from "@/components/ui/ContentSlot";
import { Icon } from "@/components/ui/Icon";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { OFFICIAL_PLAN, officialZones } from "./officialZones";
import { LIFT, ZoneLift } from "./ZoneLift";

const { width: W, height: H, src: PLAN_SRC } = OFFICIAL_PLAN;

/** Paint order: big, low zones first so small ones sit on top and stay hoverable. */
const PAINT_ORDER = ["green", "roads", "yards", "warehousing", "rail", "commercial", "icd"];
/** the colour each zone has on the drawing (its legend swatch), shown on its chip */
const SWATCH: Record<string, string> = { warehousing: "#fee2cb", rail: "#f5d482", icd: "#c8e8f8", commercial: "#0082c4", yards: "#c4c3b4", roads: "#111113", green: "#00a553" };

/** the zone that rises once by itself when the drawing first comes into view, to show that the plan works in 3D */
const DEMO_ZONE = "warehousing";

/**
 * §03 — Explore Path Logicity. The client's OFFICIAL master plan is the interface:
 * zones are traced from the drawing itself (scripts/generate-plan-zones.py), so
 * hovering or selecting one lights up the real layout and washes out the rest.
 * The zone list stays the primary, keyboard/screen-reader control.
 */
export function MasterPlan({ zones }: { zones: Zone[] }) {
  const section = useRef<HTMLElement>(null);
  const planWrap = useRef<HTMLDivElement>(null);
  const panner = useRef<HTMLDivElement>(null);
  const [panned, setPanned] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [hover, setHover] = useState<string | null>(null);
  const [demo, setDemo] = useState<"up" | "down" | null>(null);
  const touched = useRef(false);
  // a chosen zone holds the picture until it is closed or another is chosen; hover previews when nothing is chosen
  const raised = active ?? (demo ? DEMO_ZONE : null); // the zone that has a block, standing or on its way down
  const settling = active === null && demo === "down";
  const shown = raised ?? hover;
  const lifted = raised !== null && !settling && Boolean(officialZones[raised]);
  const shownZone = zones.find((z) => z.id === shown) ?? null;
  const zone = zones.find((z) => z.id === active) ?? null;

  // First time most of the plan is seen: one zone rises in 3D and settles back, then it is the visitor's.
  useEffect(() => {
    const el = planWrap.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timers: ReturnType<typeof setTimeout>[] = [];
    const at = (ms: number, step: "up" | "down" | null) => timers.push(setTimeout(() => !touched.current && setDemo(step), ms));
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio < 0.65) return;
        io.disconnect();
        at(400, "up");
        at(3400, "down");
        at(4200, null);
      },
      { threshold: 0.7 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      timers.forEach(clearTimeout);
    };
  }, []);

  // Phones / tablets: the drawing is wider than the card and pans sideways; glide it to the lit zone.
  useEffect(() => {
    const el = panner.current;
    if (!el || !shown || !window.matchMedia("(max-width: 1023.98px)").matches) return;
    const target = (officialZones[shown].anchor[0] / W) * el.scrollWidth - el.clientWidth / 2;
    el.scrollTo({ left: Math.max(0, target), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  }, [shown]);

  // a choice (click, tap or keyboard) ends the demonstration, or stops it starting; a pointer resting or passing does not
  const takeOver = () => {
    touched.current = true;
    setDemo(null);
  };
  const select = (id: string) => {
    takeOver();
    setActive((a) => (a === id ? null : id));
  };
  const enter = (id: string) => setHover(id);

  return (
    <section ref={section} id="explore" data-stage="explore" aria-labelledby="explore-title" className="relative overflow-clip bg-stone section-pad">
      <div className="shell relative grid-12 gap-y-8">
        <SectionHeader
          className="col-span-4 sm:col-span-8 lg:col-span-7"
          chapter="Explore Path Logicity"
          id="explore-title"
          lines={["Explore the", "*Ecosystem*"]}
        />
        <div className="col-span-4 self-end sm:col-span-8 lg:col-span-4 lg:col-start-9">
          <div className="border-l-[3px] border-yellow-400 pl-5">
            <p className="t-label text-indigo-700">The official master plan</p>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-steel-700">Hover or tap a zone on the drawing, or pick one from the list.</p>
          </div>
        </div>
      </div>

      <div className="shell relative mt-12 lg:mt-16">
        {/* Zone chips — the accessible primary control, keyed to the drawing's own legend colours */}
        <p className="t-label hidden text-steel-700 lg:block">{zones.length} Zones</p>
        <ul className="no-scrollbar -mx-[var(--margin)] flex gap-2 overflow-x-auto px-[var(--margin)] pb-1 lg:mx-0 lg:mt-3 lg:flex-wrap lg:overflow-visible lg:px-0">
          {zones.map((z) => {
            const on = active === z.id;
            const lit = shown === z.id;
            return (
              <li key={z.id} className="shrink-0">
                <button
                  type="button"
                  aria-pressed={on}
                  aria-expanded={on}
                  onClick={() => select(z.id)}
                  onMouseEnter={() => enter(z.id)}
                  onMouseLeave={() => setHover(null)}
                  onFocus={() => {
                    takeOver();
                    enter(z.id);
                  }}
                  onBlur={() => setHover(null)}
                  className={`flex h-11 items-center gap-2.5 border px-4 text-left transition-colors duration-300 ${
                    on ? "border-yellow-400 bg-yellow-400 text-ink" : lit ? "border-indigo-700 bg-paper text-indigo-700" : "border-ink/15 bg-paper text-ink/80 hover:border-indigo-700 hover:text-indigo-700"
                  }`}
                >
                  <span aria-hidden className="h-3.5 w-3.5 shrink-0 rounded-[3px] ring-1 ring-ink/25" style={{ background: SWATCH[z.id] }} />
                  <span className="whitespace-nowrap text-[0.875rem] font-bold">{z.name}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* The official drawing. Desktop: its width follows the window's height, so the whole plan stays on screen
            under the header and the zone list, and the zone card sits beside it instead of on top of it */}
        <div className="mt-4 lg:flex lg:items-start lg:gap-4" style={{ "--plan-ratio": W / H } as CSSProperties}>
          <div ref={planWrap} className="card relative overflow-hidden lg:sticky lg:top-28 lg:min-w-0 lg:flex-[0_1_max(34rem,calc((100svh_-_14rem)*var(--plan-ratio)))]">
            <figure onMouseLeave={() => setHover(null)}>
              <div ref={panner} onScroll={() => !panned && setPanned(true)} className="no-scrollbar max-lg:overflow-x-auto">
              {/* choosing a zone tips the whole plan back, like a table, so the raised block reads in depth */}
              <div
                className="relative will-change-transform transition-transform duration-700 ease-[var(--ease-out-expo)] [--tilt:28deg] [transform-origin:50%_42%] max-lg:w-[185%] max-lg:[--tilt:18deg]"
                style={{ transform: lifted ? "perspective(1800px) rotateX(var(--tilt)) scale(0.97)" : undefined }}
              >
              <Image
                src={PLAN_SRC}
                alt="Official Path Logicity master plan: warehouses, surface parking, commercial areas, open warehouses, CFS shed, utilities, transit warehouse and the railway terminal, with the access road, trumpet road and both entries"
                width={W}
                height={H}
                sizes="(min-width: 1024px) 72vw, 100vw"
                priority={false}
                className="block h-auto w-full select-none"
                draggable={false}
              />
              {/* the rest of the plan, softly out of focus behind the chosen zone */}
              <Image
                src={PLAN_SRC}
                alt=""
                aria-hidden
                width={W}
                height={H}
                sizes="(min-width: 1024px) 72vw, 100vw"
                className={`pointer-events-none absolute inset-0 h-full w-full select-none will-change-[opacity] blur-[2.5px] saturate-[0.75] transition-[opacity,visibility] duration-700 max-lg:blur-[2px] ${lifted ? "visible opacity-100" : "invisible opacity-0"}`}
                draggable={false}
              />
              <svg aria-hidden viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid meet">
                <defs>
                  {shown ? (
                    <clipPath id="plan-zone-clip">
                      <path d={officialZones[shown].d} clipRule="evenodd" />
                    </clipPath>
                  ) : null}
                </defs>
                {/* fade the rest (it stays readable), then lift the chosen zone in full colour with a soft shadow */}
                <rect width={W} height={H} fill="#f9fafd" className="transition-opacity duration-500" opacity={lifted ? 0.3 : shown && !raised ? 0.55 : 0} />
                {shown && !raised ? (
                  <g key={shown} style={{ filter: "saturate(1.35) drop-shadow(0 8px 22px rgb(26 28 70 / 0.55))", animation: "fade-in .5s var(--ease-out-expo) both" }}>
                    <image href={PLAN_SRC} width={W} height={H} clipPath="url(#plan-zone-clip)" />
                  </g>
                ) : null}
                {/* hit targets */}
                {PAINT_ORDER.map((id) =>
                  officialZones[id] ? (
                    <path
                      key={id}
                      d={officialZones[id].d}
                      fillRule="evenodd"
                      fill="transparent"
                      className="cursor-pointer"
                      onPointerEnter={(e) => e.pointerType === "mouse" && enter(id)}
                      onPointerLeave={(e) => e.pointerType === "mouse" && setHover(null)}
                      onClick={() => select(id)}
                    />
                  ) : null,
                )}
                {/* pressing the raised top puts it back */}
                {lifted && raised ? <path d={officialZones[raised].d} fillRule="evenodd" fill="transparent" transform={`translate(0 ${-LIFT})`} className="cursor-pointer" onClick={() => select(raised)} /> : null}
              </svg>
              {raised && officialZones[raised] ? <ZoneLift key={raised} id={raised} d={officialZones[raised].d} src={PLAN_SRC} width={W} height={H} settle={settling} /> : null}

              {/* marker + name tag for the lit zone */}
              {shown && shownZone && !settling ? (
                <div
                  aria-hidden
                  className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2"
                  style={{ left: `${(officialZones[shown].anchor[0] / W) * 100}%`, top: `${((officialZones[shown].anchor[1] - (lifted ? LIFT : 0)) / H) * 100}%` }}
                >
                  <span className="relative flex h-3 w-3">
                    <span className="absolute inset-0 rounded-full bg-yellow-400 animate-pulse-soft" />
                    <span className="relative h-3 w-3 rounded-full border-2 border-paper bg-yellow-400 shadow" />
                  </span>
                  <span className={`t-micro absolute top-1/2 -translate-y-1/2 whitespace-nowrap bg-ink px-2.5 py-1 text-paper shadow-lg ${officialZones[shown].anchor[0] > W * 0.62 ? "right-4" : "left-4"}`}>
                    {shownZone.index} · {shownZone.name}
                  </span>
                </div>
              ) : null}
              </div>
              </div>
              {/* phones / tablets: a one-time hint that the drawing pans */}
              <p
                aria-hidden
                className={`t-micro pointer-events-none absolute left-3 top-3 z-20 flex items-center gap-2 bg-ink/85 px-3 py-1.5 text-paper transition-opacity duration-500 lg:hidden ${panned ? "opacity-0" : "opacity-100"}`}
              >
                <Icon name="arrow-right" size={12} className="rotate-180" />
                Drag to pan
                <Icon name="arrow-right" size={12} />
              </p>

              <figcaption className="t-micro flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-t border-ink/10 px-4 py-3 text-steel-500">
                <span>Official master plan · Path Logicity, Dobbaspet</span>
                <span className="hidden sm:inline">Hover or tap a zone to light it up</span>
                <ContentSlot>Zone ↔ legend mapping to be confirmed by the client</ContentSlot>
              </figcaption>
            </figure>
          </div>

          {/* Detail panel: beside the drawing on desktop, under it on phones and tablets */}
          <div className="mt-4 lg:mt-0 lg:min-w-[17rem] lg:max-w-[30rem] lg:flex-1 xl:min-w-[20rem]">
            {zone ? <ZonePanel zone={zone} onClose={() => setActive(null)} /> : <ZoneHint />}
          </div>
        </div>
      </div>
    </section>
  );
}

function ZoneHint() {
  return (
    <div className="border border-ink/10 bg-paper p-5">
      <p className="t-label text-indigo-700">Seven zones, one connected ecosystem</p>
      <p className="mt-2 text-sm text-steel-700">Tap a zone on the plan or choose one above.</p>
    </div>
  );
}

/** Specification sheets for named buildings: what they share, then each one's size, docks and PDF */
function Buildings({ data }: { data: NonNullable<Zone["buildings"]> }) {
  return (
    <div className="mt-6">
      <h4 className="t-label text-indigo-700">{data.title}</h4>
      <dl className="mt-3 border-t border-ink/10">
        {data.specs.map((s) => (
          <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2">
            <dt className="t-micro shrink-0 text-steel-500">{s.label}</dt>
            <dd className="text-right text-sm font-semibold text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
      <ul className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(7.75rem,1fr))] gap-2">
        {data.units.map((u) => (
          <li key={u.name} className="flex flex-col border border-ink/10 bg-porcelain p-2.5">
            <p className="text-sm font-bold text-ink">{u.name}</p>
            <p className="tnum mt-1 text-[0.8125rem] text-steel-700">{u.area}</p>
            <p className="tnum text-[0.8125rem] text-steel-700">{u.docks} docks</p>
            <a href={u.sheet.url} download className="mt-2 flex min-h-11 items-center gap-2 text-sm font-semibold text-indigo-700 underline decoration-yellow-400 decoration-2 underline-offset-4">
              <Icon name="download" size={16} className="shrink-0" />
              Spec sheet
              <span className="sr-only"> for {u.name} (PDF download)</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function ZonePanel({ zone, onClose }: { zone: Zone; onClose: () => void }) {
  return (
    <div
      key={zone.id}
      className="relative border border-ink/10 bg-paper shadow-[0_18px_40px_-20px_rgb(26_28_70/0.3)] [animation:wipe-in_.6s_var(--ease-out-expo)_both]"
      aria-live="polite"
    >
      <span aria-hidden className="absolute -top-px left-0 h-[2px] w-16 bg-yellow-400" />
      <div className="p-6">
        <div className="flex items-start justify-between">
          <h3 className="t-m text-ink">
            <span className="tnum text-indigo-700">{zone.index}</span> · {zone.name}
          </h3>
          <button type="button" onClick={onClose} aria-label="Close zone details" className="-m-2 p-2 text-steel-500 hover:text-ink">
            <Icon name="x" size={16} />
          </button>
        </div>
        <p className="mt-3 text-[0.9375rem] font-bold leading-snug text-ink">{zone.short}</p>
        <p className="mt-2 text-[0.9375rem] leading-relaxed text-steel-700">{zone.text}</p>
        {zone.specs ? (
          <dl className="mt-4 border-t border-ink/10">
            {zone.specs.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-4 border-b border-ink/10 py-2">
                <dt className="t-micro shrink-0 text-steel-500">{s.label}</dt>
                <dd className="text-right text-sm font-semibold text-ink">{s.value}</dd>
              </div>
            ))}
          </dl>
        ) : null}
        {zone.buildings ? <Buildings data={zone.buildings} /> : null}
      </div>
      {zone.media.src ? (
        <AssetSlot slot={zone.media.slot} spec={zone.media.spec} ratio="16/7" compact variant={2} label={zone.media.alt} src={zone.media.src} focus="center" sizes="(min-width: 1024px) 30rem, 100vw">
          {zone.media.credit ? <p className="t-micro absolute right-3 top-3 z-10 bg-midnight/70 px-2.5 py-1 text-paper backdrop-blur-md">{zone.media.credit}</p> : null}
        </AssetSlot>
      ) : (
        <p className="slot-annotation px-5 pb-3">
          <ContentSlot>Zone image — to be supplied</ContentSlot>
        </p>
      )}
      <div className="px-5 py-3">
        <ArrowLink href="/logicity-advantage">Explore the site</ArrowLink>
      </div>
    </div>
  );
}
