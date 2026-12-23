"use client";

import { useRef, useState } from "react";
import type { Benefit } from "@/lib/content/types";
import { progressStyle, useAutoplay } from "@/lib/motion/useAutoplay";
import { AutoplayToggle } from "@/components/ui/AutoplayToggle";
import { ArrowLink } from "@/components/ui/Button";
import { RevealLines } from "@/components/ui/Reveal";
import { HubSchematic } from "./HubSchematic";

const STEP = 2200; // ms between one switch and the next
const WHOLE = 5000; // ms with everything on, before it starts again
/**
 * §08b — Infrastructure that delivers business value (round 11: "switch on"). Each benefit is a switch that adds its layer
 * to one schematic of a hub, so the five read as one system. They switch on by themselves, one after another, until the
 * visitor flips one.
 *
 * Colour: every switch and title is the same indigo, with light orange as the only accent (asked for after round 13; client
 * feedback v5 had said "orange not preferable", so check with the client if it comes up).
 */
export function BusinessValue({ benefits }: { benefits: Benefit[] }) {
  const section = useRef<HTMLElement>(null);
  const n = benefits.length;
  // steps 0…n = that many switched on; one more step holds the finished picture
  const auto = useAutoplay(section, n + 2);
  const [mine, setMine] = useState<boolean[] | null>(null);
  const flags = mine ?? benefits.map((_, i) => auto.reduced || i < auto.index);
  const on = Object.fromEntries(benefits.map((b, i) => [b.id, flags[i]])) as Record<Benefit["id"], boolean>;
  const count = flags.filter(Boolean).length;
  const nextUp = auto.auto && auto.index < n ? auto.index : -1;

  const flip = (i: number) => {
    auto.stop();
    setMine(flags.map((v, k) => (k === i ? !v : v)));
  };

  return (
    <section ref={section} id="business-value" data-stage="believe" aria-labelledby="bv-title" className="relative bg-stone section-pad">
      <div className="shell grid-12 gap-y-8">
        <div className="col-span-4 sm:col-span-8 lg:col-span-8">
          <p className="t-label flex items-center gap-2.5 text-ink">
            <span aria-hidden className="text-indigo-700">•</span> Business value
          </p>
          <RevealLines id="bv-title" lines={["Infrastructure", "That Delivers", "*Business Value*"]} className="t-xl mt-5 text-ink" />
        </div>
        <div className="col-span-4 flex items-end sm:col-span-8 lg:col-span-3 lg:col-start-10 lg:justify-end">
          <ArrowLink href="/sustainability#business-value" className="min-h-11 [&_span>span]:bg-orange-300">
            Explore sustainability
          </ArrowLink>
        </div>
      </div>

      <div {...auto.hold} className="shell mt-12 grid items-start gap-8 lg:mt-20 lg:grid-cols-12 lg:gap-12">
        <figure className="card relative order-first p-3 sm:p-5 lg:order-last lg:col-span-7">
          <HubSchematic on={on} animate={!auto.reduced && auto.inView} />
          <figcaption className="mt-2 flex items-center justify-between gap-4 border-t border-ink/10 pt-3">
            <span className="t-micro text-steel-500">Schematic, not to scale</span>
            <span className="flex items-center gap-4">
              <span className="t-micro tnum font-bold text-indigo-700">
                {count} of {n} on
              </span>
              <span className="relative">
                <AutoplayToggle stopped={auto.stopped} onToggle={() => (auto.stopped && setMine(null), auto.toggle())} label="the schematic" />
                {/* the last step has no switch to carry the beat */}
                {auto.auto && auto.index >= n ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", WHOLE, auto.playing)} className="absolute -bottom-1.5 left-0 h-[2px] w-full origin-left bg-orange-300" /> : null}
              </span>
            </span>
          </figcaption>
        </figure>

        <ul className="border-t border-ink/15 lg:col-span-5">
          {benefits.map((b, i) => (
            <li key={b.id} className="relative border-b border-ink/15">
              <button type="button" role="switch" aria-checked={flags[i]} onClick={() => flip(i)} className="group flex w-full cursor-pointer items-start gap-4 py-4 text-left lg:py-5">
                <span aria-hidden className={`relative mt-0.5 block h-6 w-11 shrink-0 rounded-full transition-colors duration-300 ${flags[i] ? "bg-indigo-700" : "bg-ink/15 group-hover:bg-ink/25"}`}>
                  <span className={`absolute left-0.5 top-0.5 block h-5 w-5 rounded-full shadow-sm transition-all duration-500 ease-[var(--ease-out-expo)] ${flags[i] ? "translate-x-5 bg-orange-300" : "translate-x-0 bg-paper"}`} />
                </span>
                <span>
                  <span className="block font-display text-[1.25rem] font-extrabold leading-tight text-indigo-700">
                    {b.title}
                  </span>
                  <span className={`mt-1.5 block text-[0.9375rem] font-semibold leading-relaxed transition-colors ${flags[i] ? "text-ink" : "text-steel-700"}`}>{b.text}</span>
                </span>
              </button>
              {i === nextUp ? <span key={auto.index} aria-hidden onAnimationEnd={auto.next} style={progressStyle("fill-x", STEP, auto.playing)} className="absolute -bottom-px left-0 h-[3px] w-full origin-left bg-orange-300" /> : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
