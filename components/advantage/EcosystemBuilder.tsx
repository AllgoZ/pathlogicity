"use client";

import { useRef, useState } from "react";
import type { Homepage } from "@/lib/content";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { Icon } from "@/components/ui/Icon";

const STEP = 1500; // ms between one part and the next
const WHOLE = 4200; // ms the finished equation stays before it starts again

/**
 * ROAD + RAIL + WAREHOUSING + COMMERCIAL + ICD = ONE ECOSYSTEM, as something the visitor builds (round 11). Each tile is a
 * switch; the yellow box fills by a fifth for every part and completes at five. Left alone it assembles itself, one part
 * at a time; a press takes over.
 */
export function EcosystemBuilder({ parts }: { parts: Homepage["gatiShakti"]["equation"] }) {
  const root = useRef<HTMLDivElement>(null);
  const n = parts.length;
  // steps 0…n = that many parts in; one more step holds the finished equation
  const auto = useAutoplay(root, n + 2);
  const [mine, setMine] = useState<boolean[] | null>(null);
  const on = mine ?? parts.map((_, i) => auto.reduced || i < auto.index);
  const count = on.filter(Boolean).length;
  const whole = count === n;

  const flip = (i: number) => {
    auto.stop();
    setMine(on.map((v, k) => (k === i ? !v : v)));
  };

  return (
    <div ref={root} {...auto.hold} className="mt-16 lg:mt-20">
      <div className="flex flex-wrap items-stretch gap-px bg-ink/10 shadow-[var(--shadow-card)] lg:flex-nowrap">
        {parts.map((t, i) => (
          <button
            key={t.label}
            type="button"
            aria-pressed={on[i]}
            onClick={() => flip(i)}
            className={`group relative flex grow basis-[calc(50%-1px)] cursor-pointer flex-col gap-4 px-5 py-7 text-left transition-colors duration-500 sm:basis-[calc(33.333%-1px)] lg:basis-0 lg:px-7 lg:py-9 ${on[i] ? "bg-indigo-700 text-paper" : "bg-paper text-ink hover:bg-indigo-50"}`}
          >
            <Icon name={t.icon} size={30} className={`transition-colors duration-500 ${on[i] ? "text-yellow-400" : "text-indigo-700"}`} />
            <span className="text-[clamp(1rem,1.2vw,1.1875rem)] font-bold">{t.label}</span>
            <span aria-hidden className={`absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-full border transition-all duration-500 ease-[var(--ease-out-expo)] ${on[i] ? "border-yellow-400 bg-yellow-400 text-ink" : "border-ink/20 text-steel-500 group-hover:border-indigo-700"}`}>
              <Icon name={on[i] ? "check" : "plus"} size={12} strokeWidth={2.5} />
            </span>
          </button>
        ))}
        <div className="relative flex w-full items-center gap-5 overflow-hidden bg-paper px-6 py-7 text-ink lg:w-auto lg:flex-[1.5] lg:py-9">
          <span aria-hidden className="absolute inset-0 origin-bottom bg-yellow-400 transition-transform duration-700 ease-[var(--ease-out-expo)]" style={{ transform: `scaleY(${count / n})` }} />
          <span aria-hidden className="relative text-4xl font-light leading-none">
            =
          </span>
          <p className="relative text-[clamp(1.125rem,1.5vw,1.5rem)] font-bold leading-[1.1]">
            One
            <br />
            ecosystem
            <span className="t-micro mt-2 block font-semibold text-ink/75">
              {count} of {n}
            </span>
          </p>
          {/* the client's pinwheel arrives when the equation is whole */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/client/logo-mark-160.png"
            alt=""
            width={40}
            height={46}
            className={`relative ml-auto h-[46px] w-10 transition-all duration-700 ease-[var(--ease-out-expo)] ${whole ? "rotate-0 scale-100 opacity-100" : "-rotate-180 scale-50 opacity-0"}`}
          />
        </div>
      </div>
      <div className="mt-3 flex items-center justify-between gap-4">
        <p className="t-micro text-steel-700">Press a part to add it or take it out.</p>
        <div className="relative">
          <AutoplayToggle stopped={auto.stopped} onToggle={() => (auto.stopped && setMine(null), auto.toggle())} label="the equation" />
          {auto.auto ? (
            <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", auto.index > n - 1 ? WHOLE : STEP, auto.playing)} className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left bg-yellow-400" />
          ) : null}
        </div>
      </div>
    </div>
  );
}
