"use client";

import { useRef } from "react";
import type { MetricData } from "@/lib/content/types";
import { useIsoLayoutEffect } from "@/lib/motion/hooks";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";

const DWELL = 2800;

/**
 * PATH's track record, counted (round 11): one square for every plaza, amenity, project, bridge and car park, all on the
 * same scale, so the figures can be compared by eye. Point at a line (or press it) to light its squares; left alone it
 * goes down the list by itself.
 */
export function TrackRecord({ record }: { record: MetricData[] }) {
  const root = useRef<HTMLDivElement>(null);
  const auto = useAutoplay(root, record.length);
  const max = Math.max(...record.map((m) => m.value));
  const item = record[auto.index];

  // the squares are laid down the first time the list comes into view (they are simply there without JS or motion)
  const built = useRef(false);
  useIsoLayoutEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    const squares = el.querySelectorAll<HTMLElement>("[data-sq]");
    squares.forEach((s) => (s.style.opacity = "0"));
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || built.current) return;
        built.current = true;
        io.disconnect();
        squares.forEach((s) => {
          s.style.opacity = "";
          s.animate([{ opacity: 0, transform: "scale(0.2)" }, { opacity: 1, transform: "scale(1)" }], { duration: 420, delay: Number(s.dataset.sq) * 18, easing: "cubic-bezier(0.16, 1, 0.3, 1)", fill: "backwards" });
        });
      },
      { threshold: 0.25 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      squares.forEach((s) => (s.style.opacity = ""));
    };
  }, []);

  return (
    <div ref={root} {...auto.hold} className="mt-4 grid gap-x-12 gap-y-6 border-t border-ink/15 pt-6 lg:grid-cols-12">
      <div className="flex items-end justify-between gap-4 lg:col-span-3 lg:flex-col lg:items-start lg:justify-between">
        <p key={auto.index} className="[animation:fade-up_.5s_var(--ease-out-expo)_both]">
          <span className="tnum block font-display text-[clamp(3rem,6vw,5.5rem)] font-extrabold leading-none tracking-[-0.04em] text-indigo-700">{item.value}</span>
          <span className="mt-2 block text-[1.0625rem] font-bold text-ink">{item.unit}</span>
        </p>
        <div className="flex items-center gap-3">
          <AutoplayToggle stopped={auto.stopped} onToggle={auto.toggle} label="the track record" />
          <p className="t-micro text-steel-700 max-lg:hidden">One square each</p>
        </div>
      </div>

      <ul className="lg:col-span-9">
        {record.map((m, i) => {
          const on = i === auto.index;
          return (
            <li key={m.unit} className="relative border-b border-ink/10 last:border-b-0">
              <button
                type="button"
                aria-pressed={on}
                onClick={() => auto.take(i)}
                onPointerEnter={(e) => e.pointerType === "mouse" && auto.show(i)}
                className="group grid min-h-11 w-full cursor-pointer grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 py-2.5 text-left sm:grid-cols-[11rem_1fr_2.5rem]"
              >
                <span className={`text-[0.875rem] font-semibold transition-colors ${on ? "text-ink" : "text-steel-700 group-hover:text-ink"}`}>{m.unit}</span>
                {/* every row is divided into as many places as the largest figure, so one square is the same size everywhere */}
                <span aria-hidden className="col-span-2 row-start-2 grid gap-[2px] sm:col-span-1 sm:col-start-2 sm:row-start-1 sm:gap-[3px]" style={{ gridTemplateColumns: `repeat(${max}, minmax(0, 1fr))` }}>
                  {Array.from({ length: m.value }, (_, k) => (
                    <span key={k} data-sq={k} className={`h-3.5 rounded-[1px] transition-colors duration-500 sm:h-4 ${on ? "bg-yellow-400" : "bg-indigo-700/25"}`} style={{ transitionDelay: on ? `${k * 8}ms` : "0ms" }} />
                  ))}
                </span>
                <span className={`tnum col-start-2 row-start-1 text-right font-display text-[1.0625rem] font-bold sm:col-start-3 ${on ? "text-indigo-700" : "text-steel-500"}`}>{m.value}</span>
              </button>
              {on && auto.auto ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", DWELL, auto.playing)} className="absolute -bottom-px left-0 h-[2px] w-full origin-left bg-indigo-700" /> : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
